/* game.js — engine loop, physics, lessons and game flow */
/* -------------------- START / RESPAWN -------------------- */
function startGame(){
  map=MAP_DEFS.find(m=>m.id===sel.mapId).build();
  const preset=VEHICLES.find(x=>x.id===sel.vehicleId);
  v={...preset,x:map.spawn.x,y:map.spawn.y,angle:map.spawn.angle,speed:0};
  cam.x=v.x;cam.y=v.y;stars=0;stageIndex=0;
  respawn={x:v.x,y:v.y,angle:v.angle};
  light={phase:'red',greenCountdown:0};
  buildLessons();
  screen='play';show(null);updateBanner();
}
function buildLessons(){
  if(sel.mode==='free'){lessons=[];return;}
  const R=map.route, L=map.lessonLight;
  lessons=[
    {type:'drive',target:R[1],r:70,text:'Press ↑ (or W) to accelerate and drive to the glowing marker.'},
    {type:'drive',target:R[3],r:75,text:'Steer with ← and → to follow the road toward the marker.'},
    {type:'light',target:{x:L.x,y:L.passY},r:70,text:'Traffic light ahead — stop at the white line and wait for GREEN.'},
    {type:'drive',target:R[7],r:85,text:'Great driving! Follow the road toward the parking spot.'},
    {type:'park',target:{x:map.park.x,y:map.park.y},r:0,text:'Final test: pull into the highlighted bay slowly and line up straight.'},
  ];
}
function respawnVehicle(){if(!v)return;v.x=respawn.x;v.y=respawn.y;v.angle=respawn.angle;v.speed=0;
  if(lessons[stageIndex]&&lessons[stageIndex].type==='light'){light.phase='red';light.greenCountdown=0;}}

/* -------------------- UPDATE -------------------- */
function update(){
  if(map){for(const L of map.lights){L.t++;const c=L.t%420;L.phase=c<200?'green':c<250?'yellow':'red';}}
  if(screen!=='play'||!v)return;
  const gas=keys['arrowup']||keys['w'],rev=keys['arrowdown']||keys['s'],
        lf=keys['arrowleft']||keys['a'],rt=keys['arrowright']||keys['d'],hb=keys[' '];
  if(gas)v.speed+=v.accel; if(rev)v.speed-=v.brake;
  v.speed*=hb?0.86:v.friction;
  v.speed=Math.max(-v.maxSpeed*0.5,Math.min(v.maxSpeed,v.speed));
  if(Math.abs(v.speed)>0.05){const dir=Math.sign(v.speed),grip=Math.min(1,Math.abs(v.speed)/(v.maxSpeed*0.6));
    if(lf)v.angle-=v.turn*grip*dir; if(rt)v.angle+=v.turn*grip*dir;}
  const onRoad=nearestRoad(v.x,v.y,map.roads)<ROAD_W*0.5+8;
  if(!onRoad)v.speed*=v.offroad;
  v.x+=Math.cos(v.angle)*v.speed; v.y+=Math.sin(v.angle)*v.speed;
  v.x=Math.max(20,Math.min(map.world.w-20,v.x)); v.y=Math.max(20,Math.min(map.world.h-20,v.y));
  cam.x+=(v.x-cam.x)*0.08; cam.y+=(v.y-cam.y)*0.08;

  // collect stars
  for(const s of map.stars){if(!s.got&&Math.hypot(v.x-s.x,v.y-s.y)<34){s.got=true;stars++;showFlash('⭐ +1');}}

  if(sel.mode==='lesson'){
    const st=lessons[stageIndex];
    if(st){
      if(st.type==='drive'){if(Math.hypot(v.x-st.target.x,v.y-st.target.y)<st.r)completeStage();}
      else if(st.type==='light')updateLight();
      else if(st.type==='park')updatePark();
    }
  }
  if(flash.t>0)flash.t--;
}
function updateLight(){
  const L=map.lessonLight, behind=v.y>L.stopLineY, stopped=Math.abs(v.speed)<0.15;
  if(light.phase==='red'){
    if(behind&&stopped){light.greenCountdown++; if(light.greenCountdown>90)light.phase='green';}
    else light.greenCountdown=0;
    if(!behind&&v.y<L.stopLineY-4){showFlash('🚦 Red means STOP! Back up behind the line.');light.greenCountdown=0;}
  }
  if(light.phase==='green'&&v.y<L.interY-40)completeStage();
}
function updatePark(){
  const P=map.park, dx=v.x-P.x, dy=v.y-P.y;
  const c=Math.cos(-P.angle),s=Math.sin(-P.angle),lx=dx*c-dy*s,ly=dx*s+dy*c;
  const inside=Math.abs(lx)<(P.len/2-v.len*0.12)&&Math.abs(ly)<(P.wid/2-v.wid*0.05);
  const aligned=Math.abs(angleDiff(v.angle,P.angle))<0.30||Math.abs(angleDiff(v.angle,P.angle+Math.PI))<0.30;
  if(inside&&aligned&&Math.abs(v.speed)<0.12){v.speed=0;winGame();}
}
function angleDiff(a,b){let d=(a-b)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d;}
function completeStage(){respawn={x:v.x,y:v.y,angle:v.angle};stageIndex++;
  if(stageIndex>=lessons.length){winGame();return;}
  if(lessons[stageIndex].type==='light')light={phase:'red',greenCountdown:0};
  showFlash('✅ Nice!');updateBanner();}
function winGame(){screen='win';$('winInfo').textContent=
  `${map.name} cleared with the ${VEHICLES.find(x=>x.id===sel.vehicleId).name}. Stars collected: ${stars}.`;show('win');}
function showFlash(t){flash.text=t;flash.t=100;}
function updateBanner(){const st=lessons[stageIndex];
  $('stepLabel').textContent = sel.mode==='free'?'Free Drive':('Lesson '+(stageIndex+1)+' of '+lessons.length);
  $('bannerText').textContent = sel.mode==='free'
    ? `Explore ${map.name} — collect the ⭐ stars and practise driving!`
    : (st?st.text:'');}
