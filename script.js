const cv=document.getElementById('bg'),cx=cv.getContext('2d');
function rsz(){cv.width=innerWidth;cv.height=innerHeight;}rsz();window.addEventListener('resize',rsz);
const stars=Array.from({length:260},()=>({
  x:Math.random()*3000,y:Math.random()*window.innerHeight,
  vx:(Math.random()-.5)*.3,vy:-(Math.random()*1.8+.4),
  sz:Math.random()*2.5+.4,a:Math.random(),h:28+Math.random()*28
}));
let t2=0;
function draw(){
  cx.fillStyle='rgba(13,5,8,.19)';cx.fillRect(0,0,cv.width,cv.height);
  for(const s of stars){
    s.x+=s.vx;s.y+=s.vy;
    s.a=Math.max(.1,Math.min(1,s.a+Math.sin(t2*.03+s.x)*.006));
    if(s.y<-10){s.y=cv.height+10;s.x=Math.random()*cv.width;}
    cx.globalAlpha=s.a;
    cx.fillStyle=`hsl(${s.h},88%,68%)`;
    cx.beginPath();cx.arc(s.x,s.y,s.sz,0,Math.PI*2);cx.fill();
  }
  cx.globalAlpha=1;t2++;requestAnimationFrame(draw);
}
draw();

function removeBackground(imgEl,thr){
  const w=imgEl.naturalWidth,h=imgEl.naturalHeight;
  const off=document.createElement('canvas');
  off.width=w;off.height=h;
  const oc=off.getContext('2d');oc.drawImage(imgEl,0,0);
  const id=oc.getImageData(0,0,w,h),d=id.data;
  const vis=new Uint8Array(w*h);
  function isW(i){return d[i]>thr&&d[i+1]>thr&&d[i+2]>thr;}
  const q=[];
  for(let x=0;x<w;x++){q.push(x,0);q.push(x,h-1);}
  for(let y=1;y<h-1;y++){q.push(0,y);q.push(w-1,y);}
  let qi=0;
  while(qi<q.length){
    const x=q[qi++],y=q[qi++];
    if(x<0||x>=w||y<0||y>=h)continue;
    const p=y*w+x;if(vis[p])continue;vis[p]=1;
    const i=p*4;if(!isW(i))continue;
    const wt=(d[i]+d[i+1]+d[i+2])/3;
    d[i+3]=Math.min(d[i+3],Math.round((255-wt)/(255-thr)*255));
    q.push(x+1,y);q.push(x-1,y);q.push(x,y+1);q.push(x,y-1);
  }
  oc.putImageData(id,0,0);return off;
}