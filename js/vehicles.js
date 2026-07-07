/* vehicles.js — the catalogue of cars & bikes and their stats */
/* -------------------- VEHICLE CATALOG -------------------- */
// stats: maxSpeed, accel, brake, turn, friction, offroad(1=no penalty). len/wid/color/accent/style for looks.
const VEHICLES=[
 {id:'hatch', cls:'car', name:'Hatchback', style:'hatch', desc:'Friendly and forgiving — great for beginners.',
  maxSpeed:4.3,accel:.13,brake:.22,turn:.047,friction:.94,offroad:.90, len:46,wid:25,color:'#E5484D',accent:'#fff'},
 {id:'sedan', cls:'car', name:'Sedan',     style:'sedan', desc:'Smooth and comfy on long routes.',
  maxSpeed:4.7,accel:.12,brake:.22,turn:.041,friction:.945,offroad:.90, len:52,wid:26,color:'#2E74E8',accent:'#dbe9ff'},
 {id:'suv',   cls:'car', name:'SUV',       style:'suv',   desc:'Heavy and steady — handles grass well.',
  maxSpeed:4.4,accel:.11,brake:.24,turn:.038,friction:.95,offroad:.96, len:55,wid:30,color:'#3A8F4E',accent:'#e8f5ea'},
 {id:'sports',cls:'car', name:'Sports Car',style:'sports',desc:'Fast and twitchy — for confident drivers.',
  maxSpeed:5.8,accel:.18,brake:.26,turn:.052,friction:.93,offroad:.86, len:48,wid:24,color:'#F4A63C',accent:'#2B2B33'},
 {id:'scooter',cls:'bike',name:'Scooter',  style:'scooter',desc:'Slow, light and easy to balance.',
  maxSpeed:4.0,accel:.15,brake:.24,turn:.062,friction:.95,offroad:.90, len:34,wid:14,color:'#17B0A7',accent:'#fff'},
 {id:'sport', cls:'bike',name:'Sport Bike',style:'sport', desc:'Very fast — quick reactions needed.',
  maxSpeed:6.2,accel:.20,brake:.28,turn:.066,friction:.95,offroad:.86, len:40,wid:15,color:'#2E74E8',accent:'#111'},
 {id:'cruiser',cls:'bike',name:'Cruiser',  style:'cruiser',desc:'Heavy and stable at speed.',
  maxSpeed:4.9,accel:.14,brake:.24,turn:.050,friction:.955,offroad:.90,len:44,wid:17,color:'#8A5A2B',accent:'#ffd27a'},
 {id:'dirt',  cls:'bike',name:'Dirt Bike', style:'dirt',  desc:'Loves the countryside — best off-road grip.',
  maxSpeed:5.1,accel:.18,brake:.26,turn:.070,friction:.95,offroad:.99, len:38,wid:15,color:'#E5484D',accent:'#111'},
];
