// Technology logo tags on projects
[['Java','Python','HTML5','CSS3'],['Python','HTML5','CSS3']].forEach((list,i)=>{const p=$$('.panel')[i+1];if(!p)return;p.querySelector('h3').insertAdjacentHTML('afterend','<div class="tags">'+list.map(n=>{const k=K.find(x=>x[0]==n);return`<span>${k&&k[1]?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${k[1]}"/></svg>`:''}${n}</span>`}).join('')+'</div>')});
// Viewer arrow keys (Escape closes natively)
box.addEventListener('keydown',e=>{if(e.key=='ArrowLeft')show(n-1);if(e.key=='ArrowRight')show(n+1)});
// Animated counters
function counters(){const el=$('#count'),a=shown.length,b=new Set(shown.map(c=>c[3])).size;let t=still?20:0;(function up(){el.innerHTML=`<b>${Math.round(a*t/20)}</b> exhibits in <b>${Math.max(1,Math.round(b*t/20))}</b> ${b==1?'category':'categories'}`;if(t++<20)requestAnimationFrame(up)})()}
$('#filters').addEventListener('click',counters);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){counters();o.disconnect()}}).observe($('#count'));
