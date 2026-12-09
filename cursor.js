(() => {
'use strict';
// Target cursor inspired by the rotating corner-bracket cursor on pragnyanramtha.dev.
// Mouse-only, no dependency, no background motion on touch or reduced-motion devices.
const cursor=document.querySelector('.target-cursor'),dot=cursor.querySelector('.cursor-dot'),corners=[...cursor.querySelectorAll('.cursor-corner')];
const capability=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
let active=false,frame=0,px=0,py=0,x=0,y=0,angle=0,last=0,target=null;
const size=11,pad=4,rest=16;
let points=Array.from({length:4},()=>({x:0,y:0,a:0}));
const targetSelector='a[href],button:not(:disabled),summary,label[for],[role="button"]';
function resetCursor(){active=false;cancelAnimationFrame(frame);frame=0;last=0;target=null;cursor.classList.remove('visible');document.body.classList.remove('custom-cursor');}
function targetAt(){const el=document.elementFromPoint(px,py);return el?.closest(targetSelector)||null;}
function destination(t){
 if(t){const r=t.getBoundingClientRect();return [[r.left-pad,r.top-pad],[r.right+pad-size,r.top-pad],[r.right+pad-size,r.bottom+pad-size],[r.left-pad,r.bottom+pad-size]].map(([a,b])=>({x:a,y:b,a:0}));}
 const coords=[[-rest,-rest],[rest-size,-rest],[rest-size,rest-size],[-rest,rest-size]],rad=angle*Math.PI/180,co=Math.cos(rad),si=Math.sin(rad);
 return coords.map(([a,b])=>({x:x+a*co-b*si,y:y+a*si+b*co,a:angle}));
}
function render(now){if(!active)return;const dt=last?Math.min(now-last,40):16;last=now;target=targetAt();const speed=1-Math.exp(-dt/34),lock=1-Math.exp(-dt/48);x+=(px-x)*speed;y+=(py-y)*speed;if(!target)angle=(angle+dt*.18)%360;
 dot.style.transform=`translate3d(${x-2}px,${y-2}px,0)`;
 const dest=destination(target);dest.forEach((d,i)=>{const p=points[i];p.x+=(d.x-p.x)*lock;p.y+=(d.y-p.y)*lock;const delta=((d.a-p.a+540)%360)-180;p.a=(p.a+delta*lock+360)%360;corners[i].style.transform=`translate3d(${p.x}px,${p.y}px,0) rotate(${p.a}deg)`;});cursor.dataset.locked=String(!!target);frame=requestAnimationFrame(render);}
function move(e){if(!capability.matches||e.pointerType!=='mouse')return;px=e.clientX;py=e.clientY;if(!active){active=true;x=px;y=py;angle=0;last=0;target=targetAt();points=destination(target);cursor.classList.add('visible');document.body.classList.add('custom-cursor');frame=requestAnimationFrame(render);}}
window.addEventListener('pointermove',move,{passive:true});document.documentElement.addEventListener('pointerleave',resetCursor);window.addEventListener('blur',resetCursor);document.addEventListener('visibilitychange',()=>{if(document.hidden)resetCursor()});capability.addEventListener('change',resetCursor);document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')resetCursor()},{passive:true});

})();
