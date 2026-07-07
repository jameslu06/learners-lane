/* maps.js — road/geometry helpers and the three world builders */
/* -------------------- MAP BUILDERS -------------------- */
const ROAD_W=150;
function seg(ax,ay,bx,by,w){return{a:{x:ax,y:ay},b:{x:bx,y:by},w:w||ROAD_W};}
function distToSeg(px,py,s){const ax=s.a.x,ay=s.a.y,bx=s.b.x,by=s.b.y;const abx=bx-ax,aby=by-ay;
  const l2=abx*abx+aby*aby||1;let t=((px-ax)*abx+(py-ay)*aby)/l2;t=Math.max(0,Math.min(1,t));
  return Math.hypot(px-(ax+abx*t),py-(ay+aby*t));}
function nearestRoad(px,py,roads){let d=1e9;for(const s of roads){const dd=distToSeg(px,py,s);if(dd<d)d=dd;}return d;}
function starsAlong(roads,n,seed,avoid){const r=rnd(seed);const out=[];let tries=0;
  while(out.length<n&&tries<n*40){tries++;const s=roads[(r()*roads.length)|0];const t=r();
    const x=s.a.x+(s.b.x-s.a.x)*t, y=s.a.y+(s.b.y-s.a.y)*t;
    if(avoid&&Math.hypot(x-avoid.x,y-avoid.y)<160)continue;
    out.push({x,y,got:false});}
  return out;}

// ---- CITY (grid) ----
function buildCity(){
  const world={w:3900,h:3000};
  const VX=[400,1000,1600,2200,2800,3400], HY=[400,950,1500,2050,2600];
  const roads=[];
  for(const x of VX) roads.push(seg(x,300,x,2700));
  for(const y of HY) roads.push(seg(300,y,3500,y));
  // buildings in each block
  const props=[]; const r=rnd(11); const pal=['#c9c2b4','#b98a6a','#9aa7b1','#c7b29a','#a7b0a0'];
  for(let i=0;i<VX.length-1;i++)for(let j=0;j<HY.length-1;j++){
    const x0=VX[i]+ROAD_W/2+22,x1=VX[i+1]-ROAD_W/2-22,y0=HY[j]+ROAD_W/2+22,y1=HY[j+1]-ROAD_W/2-22;
    const cols=1+(r()*2|0), rows=1+(r()*2|0);
    for(let c=0;c<=cols;c++)for(let d=0;d<=rows;d++){
      if(r()<.35)continue;
      const bw=(x1-x0)/(cols+1)-14, bh=(y1-y0)/(rows+1)-14;
      const bx=x0+c*((x1-x0)/(cols+1))+7, by=y0+d*((y1-y0)/(rows+1))+7;
      if(bw>26&&bh>26)props.push({type:'building',x:bx,y:by,w:bw,h:bh,c:pal[(r()*pal.length)|0]});
    }
  }
  // ambient parked cars along some roads
  const pc=rnd(5);
  for(let k=0;k<26;k++){const s=roads[(pc()*roads.length)|0];const t=.15+pc()*.7;
    props.push({type:'parked',x:s.a.x+(s.b.x-s.a.x)*t,y:s.a.y+(s.b.y-s.a.y)*t,
      vert:Math.abs(s.b.y-s.a.y)>Math.abs(s.b.x-s.a.x),c:['#d94b4b','#4b6bd9','#efc14b','#5ab55a'][(pc()*4)|0]});}
  // ambient cycling lights at a few intersections (visual)
  const lights=[{x:1000,y:1500},{x:2200,y:950},{x:2800,y:2050}].map(p=>({...p,phase:'green',t:Math.random()*300}));
  // lesson light on vertical road x=1600 travelling up through y=1500 intersection
  const lessonLight={x:1600,stopLineY:1600,interY:1500,passY:1360};
  const route=[{x:400,y:2600},{x:1000,y:2600},{x:1000,y:1500},{x:1600,y:1500-0},
               {x:1600,y:1660},{x:1600,y:1300},{x:2200,y:1300},{x:2200,y:400},{x:2800,y:400}];
  const park={x:2800,y:560,len:110,wid:60,angle:0};
  const spawn={x:400,y:2600,angle:0};
  return {name:'Greenfield City',ground:'#6DBE5A',terrain:[],roads,props,lights,lessonLight,
    route,park,spawn,stars:starsAlong(roads,34,101,park),world};
}

// ---- COUNTRY (farmland) ----
function buildCountry(){
  const world={w:4000,h:3000};
  const roads=[
    seg(300,2500,1200,2500),seg(1200,2500,1500,2100),seg(1500,2100,1500,1400),
    seg(1500,1400,2000,1100),seg(2000,1100,2600,1100),seg(2600,1100,2900,700),
    seg(2900,700,3500,700), // main winding route
    seg(1500,2100,2600,2100),seg(2600,2100,2600,1100), // loop
    seg(700,2500,700,1600),seg(700,1600,1500,1600), // farm lane
  ];
  const terrain=[]; const r=rnd(23);
  const fieldC=['#d9c26a','#b6c26a','#c9a95a','#9fb85a','#e0cf8a'];
  for(let k=0;k<16;k++){const fx=200+r()*3300,fy=200+r()*2400,fw=300+r()*380,fh=220+r()*300;
    if(nearestRoad(fx+fw/2,fy+fh/2,roads)>ROAD_W)terrain.push({type:'field',x:fx,y:fy,w:fw,h:fh,c:fieldC[(r()*fieldC.length)|0]});}
  terrain.push({type:'pond',x:2300,y:2400,rx:180,ry:120});
  terrain.push({type:'pond',x:900,y:900,rx:150,ry:100});
  const props=[];
  props.push({type:'barn',x:760,y:1500,w:150,h:110});
  props.push({type:'silo',x:930,y:1470});
  props.push({type:'barn',x:2750,y:760,w:150,h:110});
  const tr=rnd(9);
  for(let k=0;k<120;k++){const tx=100+tr()*3800,ty=100+tr()*2800;
    if(nearestRoad(tx,ty,roads)>ROAD_W*0.75+30)props.push({type:'tree',x:tx,y:ty,r:15+tr()*12});}
  for(let k=0;k<8;k++)props.push({type:'hay',x:1600+k*130,y:1750+((k%2)*40)});
  const lights=[{x:1500,y:1600,phase:'green',t:0}];
  // lesson light: travelling up road x=1500 through y=1600
  const lessonLight={x:1500,stopLineY:1720,interY:1600,passY:1480};
  const route=[{x:300,y:2500},{x:1200,y:2500},{x:1500,y:2100},{x:1500,y:1780},
               {x:1500,y:1520},{x:1500,y:1400},{x:2000,y:1100},{x:2600,y:1100},{x:2750,y:900}];
  const park={x:2750,y:900,len:110,wid:60,angle:Math.PI/2}; // park facing the barn (downward)
  const spawn={x:300,y:2500,angle:0};
  return {name:'Country Roads',ground:'#7ec36a',terrain,roads,props,lights,lessonLight,
    route,park,spawn,stars:starsAlong(roads,30,202,park),world};
}

// ---- SUBURBS (river, bridge, park) ----
function buildSuburbs(){
  const world={w:3800,h:2900};
  const terrain=[];
  terrain.push({type:'river',x:0,y:1250,w:3800,h:190}); // horizontal river
  terrain.push({type:'park',x:2400,y:1700,w:900,h:800});
  terrain.push({type:'pond',x:2750,y:2050,rx:200,ry:130});
  const roads=[
    seg(500,2500,500,300),seg(500,300,3200,300),seg(3200,300,3200,2500),seg(3200,2500,500,2500),//outer loop
    seg(500,1345,3200,1345,150), // bridge road over river
    seg(1300,300,1300,2500),seg(2100,300,2100,2500), // cross streets
    seg(500,900,3200,900),seg(500,1900,3200,1900),
  ];
  const props=[]; const r=rnd(31); const pal=['#e0b9a0','#b9c9e0','#c9e0b9','#e0d3b9'];
  // little houses in blocks (not on river band)
  for(let k=0;k<70;k++){const hx=560+r()*2560,hy=360+r()*2020;
    if(hy>1180&&hy<1520)continue; if(hx>2400&&hy>1700)continue; // skip river & park
    if(nearestRoad(hx,hy,roads)>ROAD_W*0.6+16&&nearestRoad(hx,hy,roads)<520)
      props.push({type:'house',x:hx,y:hy,w:70+r()*40,h:56+r()*26,c:pal[(r()*pal.length)|0]});}
  // bridge rails
  props.push({type:'rail',x:500,y:1250,w:2700});
  props.push({type:'rail',x:500,y:1440,w:2700});
  const tr=rnd(4);
  for(let k=0;k<40;k++){const tx=2420+tr()*860,ty=1720+tr()*760; if(Math.hypot(tx-2750,ty-2050)>230)props.push({type:'tree',x:tx,y:ty,r:16+tr()*10});}
  const lights=[{x:1300,y:900,phase:'green',t:0},{x:2100,y:1900,phase:'red',t:120}];
  const lessonLight={x:1300,stopLineY:1020,interY:900,passY:780};
  const route=[{x:500,y:2500},{x:1300,y:2500},{x:1300,y:1900},{x:1300,y:1060},
               {x:1300,y:820},{x:1300,y:300},{x:2100,y:300},{x:2100,y:1500},{x:2600,y:1700}];
  const park={x:2600,y:1720,len:110,wid:60,angle:0};
  const spawn={x:500,y:2500,angle:0};
  return {name:'Riverside Suburbs',ground:'#74c07f',terrain,roads,props,lights,lessonLight,
    route,park,spawn,stars:starsAlong(roads,30,303,park),world};
}

const MAP_DEFS=[
  {id:'city',    name:'Greenfield City', tag:'Grid streets, buildings & traffic lights', build:buildCity},
  {id:'country', name:'Country Roads',   tag:'Farmland, barns, fields & winding lanes',  build:buildCountry},
  {id:'suburbs', name:'Riverside Suburbs',tag:'A river, a bridge and a big green park',   build:buildSuburbs},
];
