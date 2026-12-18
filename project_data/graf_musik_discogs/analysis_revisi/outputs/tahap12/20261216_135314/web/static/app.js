
const $ = id => document.getElementById(id);
const esc = x => String(x ?? '').replace(
  /[&<>"']/g,
  c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;',
    '"':'&quot;',"'":'&#39;'
  }[c])
);

const selected = new Map();
let D, visibleNodes = [], timer = null;
let angle = 0, busyCamera = false;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

async function api(path, options={}) {
  const response = await fetch(path, options);
  const data = await response.json();
  if (!response.ok)
    throw Error(data.error || 'Permintaan gagal.');
  return data;
}

function table(target, rows) {
  if (!rows.length) {
    $(target).textContent='Tidak ada baris untuk ditampilkan.';
    return;
  }
  const columns=Object.keys(rows[0]);
  $(target).innerHTML=
    '<table><thead><tr>'+
    columns.map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+
    '</tr></thead><tbody>'+
    rows.map(row=>'<tr>'+
      columns.map(c=>'<td>'+
        esc(typeof row[c]==='number'
          ? Number(row[c].toFixed(5)) : row[c])+
        '</td>').join('')+
      '</tr>').join('')+
    '</tbody></table>';
}

function options(id, values, blank=false) {
  $(id).replaceChildren();
  if(blank) $(id).add(new Option('Semua genre',''));
  values.forEach(v=>
    $(id).add(new Option(v.label ?? v, v.value ?? v))
  );
}

function stopRotation(){
  clearInterval(timer);
  timer=null;
  $('rotate').textContent='Putar 3D';
  $('rotate').setAttribute('aria-pressed','false');
}

async function drawGraph(){
  stopRotation();
  const genre=$('graphGenre').value;
  visibleNodes=D.graph.nodes.filter(n=>!genre || n.genre===genre);

  const byId=new Map(visibleNodes.map(n=>[n.id,n]));
  const xyz={x:[],y:[],z:[]};
  let edges=0;

  D.graph.edges.forEach(e=>{
    const a=byId.get(e[0]),b=byId.get(e[1]);
    if(a&&b){
      edges++;
      ['x','y','z'].forEach(c=>xyz[c].push(a[c],b[c],null));
    }
  });

  const traces=[
    {
      type:'scatter3d',mode:'lines',...xyz,
      line:{width:1,color:'#718078'},
      hoverinfo:'skip',showlegend:false
    },
    {
      type:'scatter3d',mode:'markers',
      x:visibleNodes.map(n=>n.x),
      y:visibleNodes.map(n=>n.y),
      z:visibleNodes.map(n=>n.z),
      customdata:visibleNodes.map(n=>n.id),
      text:visibleNodes.map(n=>
        esc(n.name)+'<br>'+esc(n.genre)
      ),
      hovertemplate:'%{text}<extra></extra>',
      marker:{
        size:visibleNodes.map(n=>n.bridge?6:3.5),
        color:visibleNodes.map(n=>
          n.bridge?'#a13f21':'#205844'
        )
      },
      showlegend:false
    }
  ];

  await Plotly.react('graph',traces,{
    width:$('graph').clientWidth,
    height:$('graph').clientHeight,
    margin:{l:0,r:0,t:0,b:0},
    paper_bgcolor:'#fffdf8',
    scene:{
      xaxis:{visible:false},
      yaxis:{visible:false},
      zaxis:{visible:false},
      aspectmode:'data',
      camera:{eye:{x:1.5,y:1.5,z:1}}
    }
  },{responsive:true,displayModeBar:false});

  $('graphNote').textContent=
    `Tampil ${visibleNodes.length} artis dan ${edges} edge. `+
    D.graph.note;

  options('nodeSelect',visibleNodes.map(n=>({
    label:n.name,value:n.id
  })));

  $('useArtist').disabled=!visibleNodes.length;
  showNode();
}

function showNode(){
  const n=visibleNodes.find(n=>n.id===$('nodeSelect').value);
  if(!n){
    $('nodeDetail').textContent='Tidak ada artis dalam filter ini.';
    return;
  }

  const detail={
    'Genre turunan':n.genre,
    'Komunitas Leiden':n.community ?? 'Tidak dinilai',
    'Penghubung kuat':
      n.bridge===null?'Tidak dinilai':n.bridge?'Ya':'Tidak',
    'Degree global':n.degree,
    'PageRank global':Number(n.pagerank).toPrecision(4)
  };

  $('nodeDetail').innerHTML=
    '<h3>'+esc(n.name)+'</h3><dl>'+
    Object.entries(detail).map(([k,v])=>
      '<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>'
    ).join('')+'</dl>';
}

function addArtist(id,name){
  if(selected.size>=30&&!selected.has(id)){
    $('recStatus').textContent='Maksimal 30 artis masukan.';
    return;
  }
  selected.set(id,name);
  renderSelected();
}

function renderSelected(){
  $('selected').replaceChildren();
  if(!selected.size)
    $('selected').textContent='Belum ada artis dipilih.';

  selected.forEach((name,id)=>{
    const b=document.createElement('button');
    b.textContent='Hapus '+name;
    b.onclick=()=>{
      selected.delete(id);
      renderSelected();
    };
    $('selected').append(b);
  });
}

async function drawChart(){
  const c=D.charts[$('chartSelect').value];
  $('chartNote').textContent=c.note;

  await Plotly.react('chart',c.figure.data,{
    ...c.figure.layout,
    width:$('chart').clientWidth,
    height:$('chart').clientHeight
  },{responsive:true,displaylogo:false});

  table('chartTable',c.rows);
}

let tableRequest=0;

async function loadTable(){
  const serial=++tableRequest;
  const i=Number($('tableSelect').value);
  $('tableNote').textContent='Memuat tabel…';

  try{
    const t=await api('api/table/'+i);
    if(serial!==tableRequest)return;

    table('dataTable',t.rows);

    $('tableDownload').href='download/'+
      D.tables[i].path.split('/').map(encodeURIComponent).join('/');

    $('tableNote').textContent=t.truncated
      ?'Menampilkan 200 baris pertama. Unduh CSV untuk seluruh baris.'
      :'Seluruh baris tabel ditampilkan.';
  }catch(e){
    $('tableNote').textContent=e.message;
  }
}

async function init(){
  try{
    D=await api('api/overview');

    $('stats').innerHTML=Object.entries(D.stats).map(([k,v])=>
      '<div><dt>'+esc(k)+'</dt><dd>'+
      esc(typeof v==='number'?v.toLocaleString('id-ID'):v)+
      '</dd></div>'
    ).join('');

    options(
      'graphGenre',
      [...new Set(D.graph.nodes.map(n=>n.genre))].sort(),
      true
    );

    options('method',D.methods);
    $('method').value=D.selected_method;

    options('recGenre',[
      {label:'Pilih genre',value:''},...D.genres
    ]);

    options('chartSelect',Object.keys(D.charts));

    options('tableSelect',D.tables.map((t,i)=>({
      label:t.label,value:i
    })));

    await drawGraph();

    $('graph').on('plotly_click',e=>{
      const id=e.points[0]?.customdata;
      if(id){
        $('nodeSelect').value=id;
        showNode();
      }
    });

    $('graph').addEventListener('pointerdown',stopRotation);

    await drawChart();
    await loadTable();

    $('status').textContent='Evaluasi utama: '+D.evaluation_note;
  }catch(e){
    $('status').textContent=
      'Dashboard belum berhasil dimuat: '+e.message;
  }
}

$('graphGenre').onchange=()=>
  drawGraph().catch(e=>$('status').textContent=e.message);

$('nodeSelect').onchange=showNode;

$('useArtist').onclick=()=>{
  const n=visibleNodes.find(n=>n.id===$('nodeSelect').value);
  if(n){
    addArtist(n.id,n.name);
    $('recStatus').textContent=n.name+
      ' ditambahkan. Model akan melaporkan jika ID tidak ada '+
      'dalam katalog train.';
  }
};

$('chartSelect').onchange=()=>
  drawChart().catch(e=>$('status').textContent=e.message);

$('tableSelect').onchange=loadTable;

$('resetCamera').onclick=()=>{
  stopRotation();
  Plotly.relayout('graph',{
    'scene.camera.eye':{x:1.5,y:1.5,z:1}
  });
};

$('rotate').disabled=reduced.matches;

$('rotate').onclick=()=>{
  if(timer){
    stopRotation();
    return;
  }
  if(reduced.matches)return;

  $('rotate').textContent='Hentikan putaran';
  $('rotate').setAttribute('aria-pressed','true');

  timer=setInterval(async()=>{
    if(busyCamera)return;
    busyCamera=true;
    angle+=.025;

    try{
      await Plotly.relayout('graph',{
        'scene.camera.eye':{
          x:1.8*Math.cos(angle),
          y:1.8*Math.sin(angle),
          z:1
        }
      });
    }finally{
      busyCamera=false;
    }
  },100);
};

reduced.addEventListener('change',()=>{
  stopRotation();
  $('rotate').disabled=reduced.matches;
});

document.addEventListener('visibilitychange',()=>{
  if(document.hidden)stopRotation();
});

$('searchForm').onsubmit=async e=>{
  e.preventDefault();
  $('searchStatus').textContent='Mencari artis…';
  $('searchResults').replaceChildren();

  try{
    const rows=await api(
      'api/search?q='+encodeURIComponent($('search').value)
    );

    $('searchStatus').textContent=rows.length
      ?'Hasil pencarian, maksimal 30 artis:'
      :'Artis tidak ditemukan dalam katalog train.';

    rows.forEach(a=>{
      const b=document.createElement('button');
      b.textContent='Tambah '+a.name+' ('+a.id+')';
      b.onclick=()=>addArtist(a.id,a.name);
      $('searchResults').append(b);
    });
  }catch(err){
    $('searchStatus').textContent=err.message;
  }
};

function updateMode(){
  const mode=$('mode').value;
  $('recGenre').disabled=mode==='artis';
  $('recGenre').required=mode!=='artis';
  $('method').disabled=mode==='genre';
}

$('mode').onchange=updateMode;
updateMode();

$('recommendForm').onsubmit=async e=>{
  e.preventDefault();
  $('recommendButton').disabled=true;
  $('recStatus').textContent='Menghitung rekomendasi…';
  $('recTable').replaceChildren();

  try{
    const r=await api('api/recommend',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        artists:[...selected.keys()],
        genres:$('recGenre').value?[$('recGenre').value]:[],
        mode:$('mode').value,
        method:$('method').value,
        k:Number($('k').value)
      })
    });

    table('recTable',r.rows);

    $('recStatus').textContent=
      `${r.rows.length} hasil. Skor bukan probabilitas. `+
      (r.mode==='genre'
        ?'Skor dari profil genre train. '
        :'Metode: '+r.method+'. ')+
      (r.fallback
        ?'Skor artis memakai fallback popularitas. ':'')+
      (r.unknown.length
        ?'ID masukan di luar katalog: '+r.unknown.join(', ')+'. ':'')+
      (r.zero_score_items
        ?'Ada '+r.zero_score_items+
          ' hasil berskor nol; urutan seri memakai popularitas train. '
        :'')+
      (r.ppr_converged===false
        ?'PPR belum mencapai toleransi.':'');

  }catch(err){
    $('recStatus').textContent=err.message;
  }finally{
    $('recommendButton').disabled=false;
  }
};

const observer=new ResizeObserver(entries=>{
  for(const entry of entries){
    const el=entry.target;
    if(el.data){
      Plotly.relayout(el,{
        width:el.clientWidth,
        height:el.clientHeight
      });
    }
  }
});

observer.observe($('graph'));
observer.observe($('chart'));

init();
