
from pathlib import Path
import json, pickle, threading
import numpy as np
import pandas as pd
from flask import Flask, request, jsonify, send_from_directory

ROOT = Path(__file__).resolve().parent
PACKAGE = ROOT.parent
app = Flask(__name__, static_folder=str(ROOT / "static"))
app.config["MAX_CONTENT_LENGTH"] = 65536

payload = json.loads(
    (ROOT / "payload.json").read_text(encoding="utf-8")
)
with (PACKAGE / "data" / "recommendation_model.pkl").open("rb") as f:
    model = pickle.load(f)

catalog = np.asarray(model["catalog"], dtype=str)
positions = {a: i for i, a in enumerate(catalog)}
names = model["artist_names"]
search_names = [
    str(names.get(a) or a).casefold() for a in catalog
]
lock = threading.Lock()


def score(method, seeds):
    pop = model["popularity"]
    info = {"fallback": False, "ppr_converged": None}

    if method == "Popularity":
        return pop.copy(), info

    if not len(seeds):
        info["fallback"] = True
        return pop.copy(), info

    if method == "ItemCF":
        values = np.asarray(
            model["cosine_matrix"][:, seeds].sum(axis=1)
        ).ravel() / len(seeds)

    elif method == "Embedding":
        q = model["embedding"][seeds].mean(axis=0)
        norm = np.linalg.norm(q)
        values = (
            np.maximum(model["embedding"] @ (q / norm), 0)
            if norm > 1e-12 else np.zeros(len(catalog))
        )

    elif method == "PersonalizedPageRank":
        v = np.zeros(len(catalog))
        v[seeds] = 1 / len(seeds)
        values = v.copy()
        cfg = model["config"]
        alpha = cfg["ppr_alpha"]
        info["ppr_converged"] = False

        for _ in range(cfg["ppr_max_iterations"]):
            updated = (1-alpha)*v + alpha*(
                model["transition_transpose"] @ values
                + values[model["dangling_nodes"]].sum()*v
            )
            delta = np.abs(updated-values).sum()
            values = updated

            if delta < cfg["ppr_tolerance"]:
                info["ppr_converged"] = True
                break
    else:
        raise ValueError("Metode tidak dikenal.")

    if not np.isfinite(values).all():
        raise ValueError("Model menghasilkan skor tidak valid.")

    if values.max() <= 0:
        values = pop.copy()
        info["fallback"] = True

    return values, info


@app.get("/")
def home():
    return send_from_directory(ROOT, "index.html")


@app.get("/api/overview")
def overview():
    return jsonify(payload)


@app.get("/api/search")
def search():
    q = request.args.get("q", "").strip().casefold()[:120]

    if len(q) < 2:
        return jsonify([])

    rows = []
    for a, name in zip(catalog, search_names):
        if q in name or q == a:
            rows.append({
                "id": a,
                "name": str(names.get(a) or a),
            })
            if len(rows) == 30:
                break

    return jsonify(rows)


@app.get("/api/table/<int:index>")
def table(index):
    if not 0 <= index < len(payload["tables"]):
        return jsonify(error="Tabel tidak ditemukan."), 404

    path = PACKAGE / payload["tables"][index]["path"]
    frame = pd.read_csv(
        path, nrows=201, dtype=str
    ).fillna("")

    return jsonify(
        rows=frame.head(200).to_dict("records"),
        truncated=len(frame) > 200,
    )


@app.get("/download/<path:name>")
def download(name):
    allowed = set(payload["downloads"]) | {
        "report/laporan.html", "manifest.json"
    }

    if name not in allowed:
        return jsonify(error="Berkas tidak tersedia."), 404

    return send_from_directory(
        PACKAGE, name, as_attachment=True
    )


@app.post("/api/recommend")
def recommend():
    try:
        data = request.get_json(silent=True) or {}
        mode = data.get("mode", "artis")
        method = data.get(
            "method", model["best_method_from_validation"]
        )
        ids = list(dict.fromkeys(
            map(str, data.get("artists", []))
        ))
        genres = list(dict.fromkeys(data.get("genres", [])))
        k = int(data.get("k", 10))

        if (
            mode not in ["artis", "genre", "campuran"]
            or method not in payload["methods"]
        ):
            raise ValueError("Mode atau metode tidak dikenal.")

        if not 1 <= k <= 20 or len(ids) > 30:
            raise ValueError(
                "Gunakan 1–20 rekomendasi dan maksimal 30 artis masukan."
            )

        if mode != "genre" and not ids:
            raise ValueError("Pilih minimal satu artis.")

        if mode != "artis" and not genres:
            raise ValueError("Pilih minimal satu genre.")

        if any(g not in model["genres"] for g in genres):
            raise ValueError("Genre tidak dikenal.")

        seeds = np.array(
            [positions[a] for a in ids if a in positions],
            dtype=int,
        )

        with lock:
            info = {
                "fallback": False,
                "ppr_converged": None,
            }
            values = np.zeros(len(catalog))

            if mode != "genre":
                values, info = score(method, seeds)

            if mode != "artis":
                columns = [
                    model["genres"].index(g) for g in genres
                ]
                genre_score = np.asarray(
                    model["genre_matrix"][:, columns].mean(axis=1)
                ).ravel()

                if mode == "genre":
                    values = genre_score
                else:
                    values = (
                        0.7 * values / max(float(values.max()), 1e-12)
                        + 0.3 * genre_score
                        / max(float(genre_score.max()), 1e-12)
                    )

            values = np.asarray(values, dtype=float).copy()
            values[seeds] = -np.inf

            order = np.lexsort((
                np.arange(len(catalog)),
                -model["popularity"],
                -values,
            ))
            order = order[np.isfinite(values[order])]

            if mode == "genre":
                order = order[values[order] > 0]

            order = order[:k]

            rows = [
                {
                    "rank": rank,
                    "artist_id": catalog[i],
                    "name": str(names.get(catalog[i]) or catalog[i]),
                    "score": float(values[i]),
                }
                for rank, i in enumerate(order, 1)
            ]

        return jsonify(
            rows=rows,
            method=method,
            mode=mode,
            unknown=[a for a in ids if a not in positions],
            zero_score_items=sum(r["score"] == 0 for r in rows),
            **info,
        )

    except (ValueError, TypeError, KeyError) as exc:
        return jsonify(error=str(exc)), 400


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8050, debug=False)
