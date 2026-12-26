// Signature: scattered data points resolve into the name
const cv=$('#name'),cx=cv.getContext('2d');let dots=[],mx=-999,my=-999;
function build(){const W=cv.width=cv.clientWidth,H=cv.height=cv.clientHeight,o=document.createElement('canvas');o.width=W;o.height=H;const c=o.getContext('2d'),lines=W<700?['PAVITHRA','S.']:['PAVITHRA S.'];c.font='700 100px Unbounded';const s=Math.min(100*W*.98/c.measureText(lines[0]).width,H*.8/lines.length);c.font=`700 ${s}px Unbounded`;c.textBaseline='middle';lines.forEach((t,i)=>c.fillText(t,0,H/2+(i-(lines.length-1)/2)*s*1.05));const d=c.getImageData(0,0,W,H).data,g=W<700?2:5;dots=[];for(let y=0;y<H;y+=g)for(let x=0;x<W;x+=g)if(d[(y*W+x)*4+3]>128)dots.push({x:still?x:Math.random()*W,y:still?y:Math.random()*H,tx:x,ty:y,r:g*(W<700?.6:.42),c:Math.random()<.12?'#FF7185':Math.random()<.08?'#B8AEFA':'#F8F5F0'});paint()}
function paint(){cx.clearRect(0,0,cv.width,cv.height);for(const p of dots){let dx=p.x-mx,dy=p.y-my,q=Math.hypot(dx,dy);if(q<70){p.x+=dx/q*7;p.y+=dy/q*7}p.x+=(p.tx-p.x)*.07;p.y+=(p.ty-p.y)*.07;cx.fillStyle=p.c;cx.fillRect(p.x,p.y,p.r*1.7,p.r*1.7)}}
document.fonts.load('700 50px Unbounded').finally(()=>{build();if(!still)(function loop(){if(scrollY<innerHeight)paint();requestAnimationFrame(loop)})()});
cv.onpointermove=e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top};cv.onpointerleave=()=>mx=my=-999;
let wd=innerWidth;addEventListener('resize',()=>{if(innerWidth!=wd){wd=innerWidth;build()}});
// Skill universe: draggable 3D sphere
if(!still){wall.classList.add('orbit');let a=0,v=.003,drag=null,hold=false;
const P=tiles.map((t,i)=>{const y=1-2*(i+.5)/tiles.length,r=Math.sqrt(1-y*y),f=i*2.39996;return[Math.cos(f)*r,y,Math.sin(f)*r]});
(function spin(){if(!hold&&drag===null)a+=v;const R=Math.min(wall.clientWidth/2-50,330),Y=wall.clientHeight/2-60;tiles.forEach((t,i)=>{const[x,y,z]=P[i],X=x*Math.cos(a)+z*Math.sin(a),Z=z*Math.cos(a)-x*Math.sin(a),s=.75+(Z+1)*.2;t.style.transform=`translate(${X*R}px,${y*Y}px) scale(${s})`;t.style.zIndex=Math.round(Z*10)+20;if(!t.classList.contains('dim'))t.style.opacity=.45+(Z+1)*.275;else t.style.opacity=''});requestAnimationFrame(spin)})();
wall.onpointerdown=e=>drag=e.clientX;addEventListener('pointerup',()=>drag=null);wall.addEventListener('pointermove',e=>{hold=!!e.target.closest('.tile');if(drag!==null){a+=(e.clientX-drag)*.006;drag=e.clientX}});wall.onpointerleave=()=>hold=false;
tiles.forEach((t,i)=>{t.onfocus=()=>{if(t.matches(':focus-visible')){a=Math.atan2(-P[i][0],P[i][2]);hold=true}};t.onblur=()=>hold=false})}
$('#certificates').addEventListener('pointermove',e=>{const s=e.currentTarget,r=s.getBoundingClientRect();s.style.setProperty('--sx',e.clientX-r.left+'px');s.style.setProperty('--sy',e.clientY-r.top+'px')});
