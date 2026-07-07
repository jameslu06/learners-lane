/* render.js — everything drawn to the canvas + menu previews */
/* -------------------- DRAW -------------------- */
function draw(){
  ctx.clearRect(0,0,W,H);
  if(map&&(screen==='play'||screen==='pause'||screen==='win')){
    ctx.save();
    ctx.translate(W/2-cam.x,H/2-cam.y);
    drawGround();drawTerrain();drawRoads();drawProps();drawStars();
    if(sel.mode==='lesson'&&screen==='play')drawTarget();
    drawLights();
    if(v)drawVehicle(ctx,v);
    ctx.restore();
    if(screen==='play'){if(sel.mode==='lesson')drawArrow();drawMinimap();updateHUD();drawFlash();}
  }
  requestAnimationFrame(loop);
}
function loop(){update();draw();}

function drawGround(){ctx.fillStyle=map.ground;ctx.fillRect(0,0,map.world.w,map.world.h);
  ctx.fillStyle='rgba(255,255,255,.03)';for(let y=0;y<map.world.h;y+=90)ctx.fillRect(0,y,map.world.w,45);}
function drawTerrain(){for(const t of map.terrain){
  if(t.type==='field'){ctx.fillStyle=t.c;ctx.fillRect(t.x,t.y,t.w,t.h);
    ctx.strokeStyle='rgba(0,0,0,.06)';ctx.lineWidth=2;for(let i=t.x+14;i<t.x+t.w;i+=16){ctx.beginPath();ctx.moveTo(i,t.y);ctx.lineTo(i,t.y+t.h);ctx.stroke();}}
  else if(t.type==='pond'){ctx.fillStyle='#4aa8d8';ctx.beginPath();ctx.ellipse(t.x,t.y,t.rx,t.ry,0,0,7);ctx.fill();
    ctx.strokeStyle='#3892c0';ctx.lineWidth=6;ctx.stroke();}
  else if(t.type==='river'){ctx.fillStyle='#4aa8d8';ctx.fillRect(t.x,t.y,t.w,t.h);
    ctx.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<t.w;i+=70)ctx.fillRect(t.x+i,t.y+t.h*0.4,34,6);}
  else if(t.type==='park'){ctx.fillStyle='#5fb85a';ctx.fillRect(t.x,t.y,t.w,t.h);}
}}
function drawRoads(){ctx.lineJoin='round';ctx.lineCap='round';
  ctx.strokeStyle='#3b3b44';for(const s of map.roads){ctx.lineWidth=s.w+12;line(s);}
  ctx.strokeStyle='#474751';for(const s of map.roads){ctx.lineWidth=s.w;line(s);}
  ctx.strokeStyle='#F4D35E';ctx.lineWidth=5;ctx.setLineDash([32,28]);for(const s of map.roads)if(s.w>=120)line(s);ctx.setLineDash([]);
  // lesson stop line
  if(sel.mode==='lesson'){const L=map.lessonLight;ctx.fillStyle='#fff';ctx.fillRect(L.x-ROAD_W/2,L.stopLineY,ROAD_W,12);}
}
function line(s){ctx.beginPath();ctx.moveTo(s.a.x,s.a.y);ctx.lineTo(s.b.x,s.b.y);ctx.stroke();}
function drawProps(){for(const p of map.props){
  if(p.type==='building'){ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(p.x+5,p.y+6,p.w,p.h);
    ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,p.w,p.h);
    ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(p.x,p.y,p.w,8);
    ctx.fillStyle='rgba(60,70,90,.5)';for(let wx=p.x+8;wx<p.x+p.w-8;wx+=16)for(let wy=p.y+14;wy<p.y+p.h-8;wy+=16)ctx.fillRect(wx,wy,7,9);}
  else if(p.type==='house'){ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(p.x+4,p.y+5,p.w,p.h);
    ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,p.w,p.h);
    ctx.fillStyle='#b5544a';ctx.beginPath();ctx.moveTo(p.x-4,p.y);ctx.lineTo(p.x+p.w/2,p.y-16);ctx.lineTo(p.x+p.w+4,p.y);ctx.closePath();ctx.fill();
    ctx.fillStyle='#6b4a2a';ctx.fillRect(p.x+p.w/2-6,p.y+p.h-16,12,16);}
  else if(p.type==='barn'){ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(p.x+5,p.y+6,p.w,p.h);
    ctx.fillStyle='#b5423a';ctx.fillRect(p.x,p.y,p.w,p.h);
    ctx.fillStyle='#8f3129';ctx.beginPath();ctx.moveTo(p.x-6,p.y);ctx.lineTo(p.x+p.w/2,p.y-26);ctx.lineTo(p.x+p.w+6,p.y);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.strokeRect(p.x+p.w/2-18,p.y+p.h-40,36,40);
    ctx.beginPath();ctx.moveTo(p.x+p.w/2,p.y+p.h-40);ctx.lineTo(p.x+p.w/2,p.y+p.h);ctx.stroke();}
  else if(p.type==='silo'){ctx.fillStyle='#c9cdd4';ctx.fillRect(p.x-16,p.y-70,32,140);
    ctx.fillStyle='#a9adb4';ctx.beginPath();ctx.arc(p.x,p.y-70,16,Math.PI,0);ctx.fill();}
  else if(p.type==='tree'){ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.ellipse(p.x+4,p.y+6,p.r,p.r*0.7,0,0,7);ctx.fill();
    ctx.fillStyle='#3f9a3a';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();
    ctx.fillStyle='#57b552';ctx.beginPath();ctx.arc(p.x-p.r*0.3,p.y-p.r*0.3,p.r*0.6,0,7);ctx.fill();}
  else if(p.type==='hay'){ctx.fillStyle='#e0cf7a';ctx.beginPath();ctx.arc(p.x,p.y,16,0,7);ctx.fill();
    ctx.strokeStyle='#c9b45a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y,10,0,7);ctx.stroke();}
  else if(p.type==='parked'){drawSimpleCar(p.x,p.y,p.vert?Math.PI/2:0,p.c);}
  else if(p.type==='rail'){ctx.strokeStyle='#d8d3c4';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+p.w,p.y);ctx.stroke();}
}}
function drawSimpleCar(x,y,ang,c){ctx.save();ctx.translate(x,y);ctx.rotate(ang);
  ctx.fillStyle='rgba(0,0,0,.15)';rr(-24,-13,48,26,7);ctx.fill();
  ctx.fillStyle=c;rr(-23,-12,46,24,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.3)';rr(-8,-9,16,18,4);ctx.fill();ctx.restore();}
function drawStars(){for(const s of map.stars){if(s.got)continue;
  const p=1+Math.sin(Date.now()/220+s.x)*0.15;star(s.x,s.y,11*p,'#FFC23C');}}
function star(x,y,r,c){ctx.save();ctx.translate(x,y);ctx.beginPath();
  for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr2=i%2?r*0.45:r;ctx.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2);}
  ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='#e0a11e';ctx.lineWidth=2;ctx.stroke();ctx.restore();}
function drawTarget(){const s=lessons[stageIndex];if(!s)return;
  if(s.type==='park'){const P=map.park;ctx.save();ctx.translate(P.x,P.y);ctx.rotate(P.angle);
    ctx.fillStyle='rgba(58,197,105,.22)';ctx.fillRect(-P.len/2,-P.wid/2,P.len,P.wid);
    ctx.strokeStyle='#F4D35E';ctx.lineWidth=5;ctx.strokeRect(-P.len/2,-P.wid/2,P.len,P.wid);
    ctx.fillStyle='rgba(255,255,255,.8)';ctx.font='bold 26px Fredoka';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('P',-P.len/2+16,0);ctx.restore();return;}
  const t=s.target,p=1+Math.sin(Date.now()/250)*0.12;
  ctx.beginPath();ctx.arc(t.x,t.y,(s.r||60)*p,0,7);ctx.strokeStyle='rgba(255,194,60,.9)';ctx.lineWidth=6;ctx.stroke();
  ctx.beginPath();ctx.arc(t.x,t.y,10,0,7);ctx.fillStyle='#FFC23C';ctx.fill();}
function drawLights(){
  const lessonActive=(sel.mode==='lesson'&&lessons[stageIndex]&&lessons[stageIndex].type==='light');
  for(const L of map.lights)trafficLight(L.x,L.y,L.phase);
  if(sel.mode==='lesson'){const L=map.lessonLight;trafficLight(L.x+ROAD_W/2+30,L.stopLineY-30,lessonActive?light.phase:'green');}
}
function trafficLight(x,y,phase){ctx.fillStyle='#2b2b33';ctx.fillRect(x-4,y,8,60);
  rr(x-18,y-70,36,76,9);ctx.fillStyle='#1f1f26';ctx.fill();
  const b=[['red','#E5484D',-46],['yellow','#F4D35E',-16],['green','#3AC569',14]];
  for(const[n,col,off]of b){const lit=phase===n;ctx.beginPath();ctx.arc(x,y-30+off+16,9,0,7);
    ctx.fillStyle=lit?col:'rgba(255,255,255,.12)';ctx.fill();
    if(lit){ctx.shadowColor=col;ctx.shadowBlur=16;ctx.fill();ctx.shadowBlur=0;}}}

function drawVehicle(g,vv){g.save();g.translate(vv.x,vv.y);g.rotate(vv.angle);
  g.fillStyle='rgba(0,0,0,.18)';rrG(g,-vv.len/2+4,-vv.wid/2+5,vv.len,vv.wid,8);g.fill();
  if(vv.cls==='car')drawCarShape(g,vv);else drawBikeShape(g,vv);g.restore();}
function drawCarShape(g,vv){const L=vv.len,Wd=vv.wid,st=vv.style;
  g.fillStyle='#1c1c22';rrG(g,-L/2+6,-Wd/2-3,12,6,2);g.fill();rrG(g,-L/2+6,Wd/2-3,12,6,2);g.fill();
  rrG(g,L/2-18,-Wd/2-3,12,6,2);g.fill();rrG(g,L/2-18,Wd/2-3,12,6,2);g.fill();
  g.fillStyle=vv.color;const rad=st==='sports'?6:9;rrG(g,-L/2,-Wd/2,L,Wd,rad);g.fill();
  // cabin/roof
  g.fillStyle='rgba(255,255,255,.22)';
  const cabX=st==='suv'?-L/2+10:st==='sports'?-L/2+16:-L/2+12, cabW=st==='suv'?L*0.55:st==='sports'?L*0.32:L*0.42;
  rrG(g,cabX,-Wd/2+4,cabW,Wd-8,5);g.fill();
  g.fillStyle=st==='sports'?'#111':'#bfeaff';rrG(g,L/2-16,-Wd/2+4,8,Wd-8,3);g.fill();
  g.fillStyle='#FFF3B0';g.beginPath();g.arc(L/2-2,-Wd/2+5,3,0,7);g.arc(L/2-2,Wd/2-5,3,0,7);g.fill();
  // L-plate
  g.fillStyle='#FFC23C';rrG(g,-L/2+2,-6,12,12,3);g.fill();
  g.fillStyle='#E5484D';g.font='bold 11px Fredoka';g.textAlign='center';g.textBaseline='middle';g.fillText('L',-L/2+8,0);}
function drawBikeShape(g,vv){const L=vv.len,Wd=vv.wid,st=vv.style;
  g.fillStyle='#1c1c22';rrG(g,-L/2,-3,12,6,3);g.fill();rrG(g,L/2-12,-3,12,6,3);g.fill();
  g.fillStyle=vv.color;rrG(g,-L/2+8,-Wd/2,L-16,Wd,6);g.fill();
  if(st==='cruiser'){g.fillStyle=vv.accent;rrG(g,-L/2+10,-Wd/2+2,10,Wd-4,3);g.fill();}
  g.fillStyle='#2b2b33';rrG(g,-6,-Wd/2-1,16,Wd+2,4);g.fill();
  g.fillStyle='#3d3d47';g.beginPath();g.arc(2,0,6,0,7);g.fill();
  g.fillStyle=st==='scooter'?'#17B0A7':'#FFC23C';g.beginPath();g.arc(6,0,4.5,0,7);g.fill();
  g.strokeStyle='#1c1c22';g.lineWidth=2;g.beginPath();g.moveTo(L/2-10,-Wd/2-2);g.lineTo(L/2-10,Wd/2+2);g.stroke();
  g.fillStyle='#FFF3B0';g.beginPath();g.arc(L/2-2,0,3,0,7);g.fill();}

function drawArrow(){if(!v)return;const s=lessons[stageIndex];if(!s)return;const t=s.target;
  const ang=Math.atan2(t.y-v.y,t.x-v.x),d=Math.hypot(t.x-v.x,t.y-v.y);if(d<120)return;
  const r=Math.min(W,H)*0.33,cx=W/2+Math.cos(ang)*r,cy=H/2+Math.sin(ang)*r;
  ctx.save();ctx.translate(cx,cy);ctx.rotate(ang);ctx.fillStyle='rgba(255,194,60,.95)';
  ctx.beginPath();ctx.moveTo(16,0);ctx.lineTo(-10,-11);ctx.lineTo(-4,0);ctx.lineTo(-10,11);ctx.closePath();ctx.fill();ctx.restore();}

function drawMinimap(){const S=150,pad=14,x0=W-S-pad,y0=pad;const k=S/Math.max(map.world.w,map.world.h);
  ctx.save();ctx.globalAlpha=.92;ctx.fillStyle='rgba(30,30,38,.7)';rr2(x0-6,y0-6,S+12,S+12,10);ctx.fill();
  ctx.translate(x0,y0);ctx.fillStyle='#3f6e37';ctx.fillRect(0,0,map.world.w*k,map.world.h*k);
  ctx.strokeStyle='#c9c2ae';ctx.lineWidth=2;for(const s of map.roads){ctx.beginPath();ctx.moveTo(s.a.x*k,s.a.y*k);ctx.lineTo(s.b.x*k,s.b.y*k);ctx.stroke();}
  if(sel.mode==='lesson'){const P=map.park;ctx.fillStyle='#3AC569';ctx.fillRect(P.x*k-3,P.y*k-3,6,6);
    const s=lessons[stageIndex];if(s){ctx.fillStyle='#FFC23C';ctx.beginPath();ctx.arc(s.target.x*k,s.target.y*k,3.5,0,7);ctx.fill();}}
  else{ctx.fillStyle='#FFC23C';for(const st of map.stars)if(!st.got)ctx.fillRect(st.x*k-1.5,st.y*k-1.5,3,3);}
  if(v){ctx.fillStyle='#E5484D';ctx.beginPath();ctx.arc(v.x*k,v.y*k,4,0,7);ctx.fill();
    ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke();}
  ctx.restore();ctx.globalAlpha=1;}

function drawFlash(){if(flash.t<=0)return;ctx.globalAlpha=Math.min(1,flash.t/40);
  ctx.font='bold 28px Fredoka';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.lineWidth=6;ctx.strokeStyle='rgba(0,0,0,.55)';ctx.fillStyle='#fff';
  ctx.strokeText(flash.text,W/2,H*0.26);ctx.fillText(flash.text,W/2,H*0.26);ctx.globalAlpha=1;}
function updateHUD(){if(!v)return;$('speed').textContent=Math.round(Math.abs(v.speed)*16);
  $('gear').textContent=v.speed>0.1?'D':v.speed<-0.1?'R':'N';
  if(sel.mode==='free'){$('objLbl').textContent='Stars';$('objNum').textContent=stars;}
  else{$('objLbl').textContent='Lesson';$('objNum').textContent=Math.min(stageIndex+1,lessons.length)+'/'+lessons.length;}}

/* rounded-rect helpers */
function rr(x,y,w,h,r){rrG(ctx,x,y,w,h,r);} function rr2(x,y,w,h,r){rrG(ctx,x,y,w,h,r);}
function rrG(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}

/* -------------------- PREVIEW / THUMB DRAWING -------------------- */
function drawVehiclePreview(cv,veh){const g=cv.getContext('2d');g.clearRect(0,0,150,74);
  g.save();g.translate(75,42);g.rotate(-0.12);g.scale(1.4,1.4);
  g.fillStyle='rgba(0,0,0,.15)';rrG(g,-veh.len/2+4,-veh.wid/2+5,veh.len,veh.wid,8);g.fill();
  if(veh.cls==='car')drawCarShape(g,veh);else drawBikeShape(g,veh);g.restore();}

function drawMapThumb(cv,m){const g=cv.getContext('2d');const k=cv.width/m.world.w, ky=cv.height/m.world.h;
  const kk=Math.min(k,ky);g.clearRect(0,0,cv.width,cv.height);
  g.fillStyle=m.ground;g.fillRect(0,0,cv.width,cv.height);
  for(const t of m.terrain){if(t.type==='field'){g.fillStyle=t.c;g.fillRect(t.x*kk,t.y*kk,t.w*kk,t.h*kk);}
    else if(t.type==='river'){g.fillStyle='#4aa8d8';g.fillRect(t.x*kk,t.y*kk,t.w*kk,t.h*kk);}
    else if(t.type==='park'){g.fillStyle='#5fb85a';g.fillRect(t.x*kk,t.y*kk,t.w*kk,t.h*kk);}
    else if(t.type==='pond'){g.fillStyle='#4aa8d8';g.beginPath();g.ellipse(t.x*kk,t.y*kk,t.rx*kk,t.ry*kk,0,0,7);g.fill();}}
  g.strokeStyle='#5b5b64';g.lineWidth=Math.max(2,ROAD_W*kk*0.5);g.lineCap='round';
  for(const s of m.roads){g.beginPath();g.moveTo(s.a.x*kk,s.a.y*kk);g.lineTo(s.b.x*kk,s.b.y*kk);g.stroke();}
  g.fillStyle='#3AC569';g.beginPath();g.arc(m.park.x*kk,m.park.y*kk,4,0,7);g.fill();}
