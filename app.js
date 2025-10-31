
// Tabs interactivity
document.querySelectorAll('.tab-btn').forEach(btn=>{
  btn.addEventListener('click', ()=> {
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
    document.getElementById(tab).classList.add('active');
  });
});

// Mock searchable items
const data = [
  {name:'Perú Libre', motivo:'Sentencias y denuncias', estado:'Investigación'},
  {name:'Fuerza Popular', motivo:'Caso Odebrecht', estado:'Procesos'},
  {name:'APP', motivo:'Plagio y denuncias', estado:'Sospechas'}
];

const searchInput = document.getElementById('search');
const results = document.getElementById('results');
searchInput && searchInput.addEventListener('input', (e)=>{
  const q = e.target.value.toLowerCase().trim();
  results.innerHTML = '';
  if(!q) return;
  const found = data.filter(item=>item.name.toLowerCase().includes(q));
  if(found.length===0) results.innerHTML = '<p class="muted">No se encontraron resultados (reemplaza el dataset con información real).</p>';
  for(const f of found){
    const el = document.createElement('div');
    el.className='result-item card';
    el.innerHTML = `<h4>${f.name}</h4><p><strong>Motivo:</strong> ${f.motivo}</p><p><strong>Estado:</strong> ${f.estado}</p>`;
    results.appendChild(el);
  }
});

// Animated floating circles background
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w,h,particles=[];
function resize(){w=canvas.width=window.innerWidth;h=canvas.height=window.innerHeight;}
window.addEventListener('resize', resize);
resize();

function rand(min,max){return Math.random()*(max-min)+min}
function makeParticles(n=40){
  particles = [];
  for(let i=0;i<n;i++){
    particles.push({x:rand(0,w), y:rand(0,h), r:rand(8,40), vx:rand(-0.2,0.2), vy:rand(-0.1,0.1), alpha:rand(0.05,0.22)});
  }
}
makeParticles(60);

function draw(){
  ctx.clearRect(0,0,w,h);
  for(const p of particles){
    p.x += p.vx; p.y += p.vy;
    if(p.x<-100) p.x = w+100;
    if(p.x>w+100) p.x = -100;
    if(p.y<-100) p.y = h+100;
    if(p.y>h+100) p.y = -100;
    ctx.beginPath();
    ctx.fillStyle = 'rgba(94,227,211,'+p.alpha+')';
    ctx.ellipse(p.x,p.y,p.r,p.r*0.6, 0, 0, Math.PI*2);
    ctx.fill();
  }
  requestAnimationFrame(draw);
}
draw();

// Download summary stub
document.getElementById('download-data').addEventListener('click', ()=>{
  const content = [
    'Por Estos NO - Resumen (Elecciones Perú 2026)',
    '',
    'La decisión está en tus manos. Investiga. Cuestiona. Decide con conciencia.',
    '',
    'Visita: https://x.com/PorEstosNo2026'
  ].join('\n');
  const blob = new Blob([content], {type:'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download='Resumen_PorEstosNO_2026.txt';
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
});
