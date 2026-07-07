/* ui.js — menus, screen switching and boot */
/* -------------------- SCREEN WIRING -------------------- */
const $=id=>document.getElementById(id);
function show(id){['garage','mapselect','pause','win'].forEach(s=>$(s).classList.toggle('hidden',s!==id));
  const playing=(id===null);
  ['banner','hint','hud','pauseBtn'].forEach(e=>$(e).classList.toggle('hidden',!playing));}

// garage tabs + grid
function renderVehicles(){
  const grid=$('vehicleGrid'); grid.innerHTML='';
  VEHICLES.filter(x=>x.cls===sel.cls).forEach(veh=>{
    const el=document.createElement('div'); el.className='pick'+(veh.id===sel.vehicleId?' sel':'');
    const norm=(x,a,b)=>Math.round(Math.max(0,Math.min(1,(x-a)/(b-a)))*100);
    el.innerHTML=`<canvas width="150" height="74"></canvas><div class="name">${veh.name}</div>
      <div class="desc">${veh.desc}</div><div class="bars">
      <div class="bar"><div class="t">Speed</div><div class="track"><div class="fill" style="width:${norm(veh.maxSpeed,3.8,6.4)}%"></div></div></div>
      <div class="bar"><div class="t">Accel</div><div class="track"><div class="fill" style="width:${norm(veh.accel,.1,.21)}%"></div></div></div>
      <div class="bar"><div class="t">Handling</div><div class="track"><div class="fill" style="width:${norm(veh.turn,.037,.072)}%"></div></div></div>
      </div>`;
    el.addEventListener('click',()=>{sel.vehicleId=veh.id;renderVehicles();});
    grid.appendChild(el);
    drawVehiclePreview(el.querySelector('canvas'),veh);
  });
}
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));t.classList.add('active');
  sel.cls=t.dataset.cls; sel.vehicleId=VEHICLES.find(x=>x.cls===sel.cls).id; renderVehicles();}));

function renderMaps(){
  const grid=$('mapGrid'); grid.innerHTML='';
  MAP_DEFS.forEach(md=>{
    const el=document.createElement('div'); el.className='pick mapcard'+(md.id===sel.mapId?' sel':'');
    el.innerHTML=`<canvas width="200" height="130"></canvas><div class="name">${md.name}</div><div class="desc">${md.tag}</div>`;
    el.addEventListener('click',()=>{sel.mapId=md.id;renderMaps();});
    grid.appendChild(el);
    drawMapThumb(el.querySelector('canvas'),md.build());
  });
}
document.querySelectorAll('#modeToggle button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('#modeToggle button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  sel.mode=b.dataset.mode;}));

$('toMaps').addEventListener('click',()=>{screen='mapselect';show('mapselect');renderMaps();});
$('backGarage').addEventListener('click',()=>{screen='garage';show('garage');});
$('startDrive').addEventListener('click',startGame);
$('pauseBtn').addEventListener('click',openPause);
$('resume').addEventListener('click',()=>{screen='play';show(null);});
$('changeMap').addEventListener('click',()=>{screen='mapselect';show('mapselect');renderMaps();});
$('changeCar').addEventListener('click',()=>{screen='garage';show('garage');renderVehicles();});
$('freeRoam').addEventListener('click',()=>{sel.mode='free';startGame();});
$('winMaps').addEventListener('click',()=>{screen='mapselect';show('mapselect');renderMaps();});

function openPause(){screen='pause';$('pauseInfo').textContent=`${map.name} · ${VEHICLES.find(x=>x.id===sel.vehicleId).name} · ${sel.mode==='free'?'Free Drive':'Lessons'}`;show('pause');}

/* -------------------- BOOT -------------------- */
renderVehicles();
show('garage');
requestAnimationFrame(loop);
