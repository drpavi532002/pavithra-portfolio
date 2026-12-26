// Project concept demos (clearly labelled, not screenshots)
const arts=$$('.art');
function demo(i,html){const a=arts[i];a.removeAttribute('aria-hidden');a.classList.add('demo');a.innerHTML=html+'<small>Interactive concept, not a screenshot</small>';return a}
const can=demo(0,'<div class="can">'+['OLED display','ESP32 controller','DS18B20 temperature sensor','PCM insulation','PUF layer','Lithium-ion battery'].map(x=>`<button>${x}</button>`).join('')+'</div>');
const now=new Date(),days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
demo(1,`<b>${now.toLocaleString('en',{month:'long',year:'numeric'})}</b><div class="cal">${Array.from({length:days},(_,i)=>`<button aria-pressed="false">${i+1}</button>`).join('')}</div><span>Tap a day to mark an event</span>`).onclick=e=>{if(e.target.matches('.cal button'))e.target.setAttribute('aria-pressed',e.target.classList.toggle('on'))};
demo(2,'<canvas width="480" height="300" aria-label="Grid: tap to add obstacles and watch the route change"></canvas><span>Tap the grid to add obstacles</span>');
const dc=arts[2].querySelector('canvas'),d=dc.getContext('2d'),W=16,H=10,walls=new Set([37,53,69,85,90,106,122,138]);
function find(){const q=[0],from={0:-1};for(const n of q){const x=n%W;for(const m of[x<W-1?n+1:-1,x?n-1:-1,n+W,n-W])if(m>=0&&m<W*H&&!walls.has(m)&&!(m in from)){from[m]=n;q.push(m)}}const p=[];for(let n=W*H-1;n in from&&n>=0;n=from[n])p.push(n);return p}
let route=find(),step=0;
function frame(){d.clearRect(0,0,480,300);for(let n=0;n<W*H;n++){d.fillStyle=walls.has(n)?'#B8AEFA':'#F8F5F014';d.fillRect(n%W*30+2,(n/W|0)*30+2,26,26)}const pt=n=>[n%W*30+15,(n/W|0)*30+15];d.strokeStyle='#FF7185';d.lineWidth=4;d.beginPath();route.forEach(n=>d.lineTo(...pt(n)));d.stroke();if(route.length){const n=route[route.length-1-(step++/8|0)%route.length];d.fillStyle='#fff';d.beginPath();d.arc(...pt(n),9,0,7);d.fill()}if(!still)requestAnimationFrame(frame)}
frame();
dc.onclick=e=>{const r=dc.getBoundingClientRect(),n=((e.clientY-r.top)/r.height*H|0)*W+((e.clientX-r.left)/r.width*W|0);if(n<=0||n>=W*H-1)return;walls.has(n)?walls.delete(n):walls.add(n);const p=find();if(!p.length)walls.delete(n);else route=p;step=0;if(still)frame()};
// Skill connections
if(!still)(function web(){const r=wall.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const c=net.getContext('2d');net.width=r.width;net.height=r.height;const p=tiles.filter(t=>!t.classList.contains('dim')).map(t=>{const q=t.getBoundingClientRect();return[q.x+q.width/2-r.x,q.y+q.height/2-r.y]});c.strokeStyle='#FF718544';p.forEach((a,i)=>p.slice(i+1).forEach(b=>{if(Math.hypot(a[0]-b[0],a[1]-b[1])<230){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}}))}requestAnimationFrame(web)})();
// Journey path draws with scroll
const path=$('#path');const grow=()=>{const r=path.getBoundingClientRect();path.style.setProperty('--p',Math.max(0,Math.min(100,(innerHeight*.7-r.top)/r.height*100))+'%')};addEventListener('scroll',grow);grow();
$$('#path .rv,.sih').forEach(e=>io.observe(e));
