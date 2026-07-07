/* core.js — canvas setup, viewport sizing, seeded RNG */

/* ==========================================================================
   LEARNER'S LANE — open-world driving school
   Vanilla HTML5 Canvas. No libraries. Grew from James's p5.js traffic light.
   Structure:  VEHICLES catalog · MAPS builders · game state · update · draw
   ========================================================================== */
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
let W=0,H=0,DPR=1;
function resize(){DPR=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;
  canvas.width=W*DPR;canvas.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);}
addEventListener('resize',resize);resize();

const rnd=(s)=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
