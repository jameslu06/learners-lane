/* state.js — live game state and keyboard input */
/* -------------------- GAME STATE -------------------- */
let sel={cls:'car', vehicleId:'hatch', mapId:'city', mode:'lesson'};
let screen='garage';       // garage | mapselect | play | pause | win
let map=null, v=null, cam={x:0,y:0}, stageIndex=0, lessons=[], stars=0;
let respawn={x:0,y:0,angle:0};
let light={phase:'red',greenCountdown:0};
let flash={text:'',t:0};
const keys={};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys[k]=true;
  if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();
  if(k==='r'&&screen==='play')respawnVehicle();
  if(k==='escape'&&screen==='play')openPause();});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;});
