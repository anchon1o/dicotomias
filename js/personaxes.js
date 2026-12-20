/* Dicotomías · personaxes */
/* ===== debuxo base ===== */
const INK="#1b1730",R0=26,G=166,POS=[128,192,62,258];
const TEAM={a:"#ff4f5e",b:"#3d7bff"};
const FONT='"Bowlby One", Impact, sans-serif';
function el(g,cx,cy,rx,ry,rot=0){g.moveTo(cx+rx*Math.cos(rot),cy+rx*Math.sin(rot));g.ellipse(cx,cy,rx,ry,rot,0,Math.PI*2);}
function rr(g,x,y,w,h,r){g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
const pick=a=>a[Math.floor(Math.random()*a.length)];
function star(g,x,y,r,col){g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;const px=x+Math.cos(a)*q,py=y+Math.sin(a)*q;i?g.lineTo(px,py):g.moveTo(px,py);}g.closePath();g.fillStyle=col;g.fill();g.strokeStyle=INK;g.lineWidth=1.3;g.lineJoin="round";g.stroke();}
function burst(g,rx,ry,col){g.beginPath();const n=14;for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2,k=i%2?.7:1;const px=Math.cos(a)*rx*k,py=Math.sin(a)*ry*k;i?g.lineTo(px,py):g.moveTo(px,py);}g.closePath();g.fillStyle=col;g.fill();g.strokeStyle=INK;g.lineWidth=2.5;g.lineJoin="round";g.stroke();}
function fit(g,t,max){if(g.measureText(t).width<=max)return t;while(t.length>1&&g.measureText(t+"…").width>max)t=t.slice(0,-1);return t+"…";}

/* ===== obxectos ===== */
const OBJ={
 onion:{eyes:[[-9,-1],[9,-1]],kind:"cartoon",es:6.5,mouth:[0,12,9],top:-32,
  sil(g){const R=R0;g.moveTo(0,-R*1.12);g.bezierCurveTo(R*.35,-R*.8,R*1.05,-R*.55,R,R*.1);g.bezierCurveTo(R*.95,R*.75,R*.45,R*.98,0,R*.98);g.bezierCurveTo(-R*.45,R*.98,-R*.95,R*.75,-R,R*.1);g.bezierCurveTo(-R*1.05,-R*.55,-R*.35,-R*.8,0,-R*1.12);g.closePath();},
  detail(g){const R=R0;
   g.beginPath();this.sil(g);g.fillStyle="#e9a64c";g.fill();
   g.save();g.beginPath();this.sil(g);g.clip();
   g.beginPath();el(g,-9,-6,9,17,-.25);g.fillStyle="#f6c779";g.fill();
   g.strokeStyle="#b8722c";g.lineWidth=1.6;g.lineCap="round";
   for(const k of[-.8,-.42,.42,.8]){g.beginPath();g.moveTo(0,-R*1.08);g.quadraticCurveTo(R*k*1.25,-R*.1,R*k*.55,R*.98);g.stroke();}
   g.restore();
   g.strokeStyle="#5f8f34";g.lineWidth=3.2;g.lineCap="round";g.beginPath();g.moveTo(0,-R*1.08);g.quadraticCurveTo(5,-R*1.32,-1,-R*1.55);g.stroke();
   g.strokeStyle="#cdb47e";g.lineWidth=1.6;g.beginPath();for(const x of[-4,0,4]){g.moveTo(x*.6,R*.96);g.lineTo(x,R*1.12);}g.stroke();}},
 potato:{eyes:[[-9,-4],[9,-4]],kind:"cartoon",es:6.5,mouth:[0,9,9],top:-26,
  sil(g){const R=R0;for(let i=0;i<=48;i++){const a=i/48*Math.PI*2,r=R*(1+.07*Math.sin(3*a+1)+.05*Math.cos(5*a));const x=Math.cos(a)*r*1.12,y=Math.sin(a)*r*.92;i?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();},
  detail(g){g.beginPath();this.sil(g);g.fillStyle="#c8955a";g.fill();
   g.save();g.beginPath();this.sil(g);g.clip();
   g.beginPath();el(g,8,17,24,9);g.fillStyle="#ad7c46";g.fill();
   g.beginPath();el(g,-7,-10,15,8,-.2);g.fillStyle="#dcb07a";g.fill();g.restore();
   g.fillStyle="#87592d";for(const[x,y]of[[-18,7],[15,-13],[20,7],[-4,17],[-20,-9]]){g.beginPath();el(g,x,y,2.4,1.6,.4);g.fill();}}},
 dog:{eyes:[[-10,-6],[10,-6]],kind:"dot",es:6,mouth:[0,15,8],top:-28,
  sil(g){const R=R0;el(g,0,0,R,R*.95);el(g,-R*.88,-R*.05,8.5,17,.38);el(g,R*.88,-R*.05,8.5,17,-.38);},
  detail(g){const R=R0;
   g.beginPath();el(g,-R*.88,-R*.05,8.5,17,.38);el(g,R*.88,-R*.05,8.5,17,-.38);g.fillStyle="#7a4a2a";g.fill();
   g.beginPath();el(g,0,0,R,R*.95);g.fillStyle="#dca46a";g.fill();
   g.beginPath();el(g,10,-9,8.5,7.5);g.fillStyle="#b9814a";g.fill();
   g.beginPath();el(g,0,9,14,10.5);g.fillStyle="#f6e6cc";g.fill();
   g.beginPath();el(g,0,3.5,6,4.5);g.fillStyle="#2a1a12";g.fill();
   g.beginPath();el(g,-1.8,2.3,1.8,1.1);g.fillStyle="#fff";g.fill();}},
 cat:{eyes:[[-10,-3],[10,-3]],kind:"cat",es:6.5,mouth:[0,12,7],top:-34,
  sil(g){const R=R0;el(g,0,0,R*1.04,R*.9);g.moveTo(-R*.9,-R*.3);g.lineTo(-R*.62,-R*1.2);g.lineTo(-R*.12,-R*.78);g.closePath();g.moveTo(R*.9,-R*.3);g.lineTo(R*.62,-R*1.2);g.lineTo(R*.12,-R*.78);g.closePath();},
  detail(g){const R=R0;
   g.beginPath();this.sil(g);g.fillStyle="#f0a04b";g.fill();
   g.fillStyle="#ff9fb3";g.beginPath();g.moveTo(-R*.78,-R*.42);g.lineTo(-R*.62,-R*1.0);g.lineTo(-R*.3,-R*.72);g.closePath();g.moveTo(R*.78,-R*.42);g.lineTo(R*.62,-R*1.0);g.lineTo(R*.3,-R*.72);g.closePath();g.fill();
   g.strokeStyle="#c46f22";g.lineWidth=2.4;g.lineCap="round";g.beginPath();for(const x of[-6,0,6]){g.moveTo(x,-R*.82);g.lineTo(x*.8,-R*.55);}g.stroke();
   g.beginPath();el(g,0,9,12,7.5);g.fillStyle="#ffe2c0";g.fill();
   g.beginPath();g.moveTo(-3,4);g.lineTo(3,4);g.lineTo(0,7.5);g.closePath();g.fillStyle="#ff7f9a";g.fill();
   g.strokeStyle=INK;g.lineWidth=1;g.beginPath();for(const s of[-1,1]){g.moveTo(s*9,8);g.lineTo(s*27,4);g.moveTo(s*9,10.5);g.lineTo(s*27,11);}g.stroke();}},
 ball:{eyes:[[-9,-2],[9,-2]],kind:"cartoon",es:6.5,mouth:[0,11,9],top:-28,
  sil(g){el(g,0,0,R0,R0);},
  detail(g){const R=R0;
   g.save();g.beginPath();el(g,0,0,R,R);g.clip();
   g.fillStyle="#fff";g.fillRect(-R,-R,2*R,2*R);
   const lens=(c0,c1,col)=>{g.beginPath();g.moveTo(0,-R);g.quadraticCurveTo(c0,0,0,R);g.quadraticCurveTo(c1,0,0,-R);g.fillStyle=col;g.fill();};
   lens(-R*2.4,-R*.8,"#ff4f5e");lens(-R*.28,R*.28,"#3d7bff");lens(R*.8,R*2.4,"#ffcf33");
   g.beginPath();el(g,0,-R*.98,5,3);g.fillStyle="#fff";g.fill();
   g.beginPath();el(g,-11,-13,9,5,-.6);g.fillStyle="rgba(255,255,255,.55)";g.fill();
   g.beginPath();el(g,6,14,24,10);g.fillStyle="rgba(27,23,48,.12)";g.fill();
   g.restore();}},
 mount:{eyes:[[-8,4],[8,4]],kind:"cartoon",es:6,mouth:[0,15,8],top:-34,
  sil(g){const R=R0;g.moveTo(-R*1.15,R*.95);g.quadraticCurveTo(-R*.6,-R*.2,-R*.12,-R*1.15);g.quadraticCurveTo(0,-R*1.3,R*.12,-R*1.15);g.quadraticCurveTo(R*.6,-R*.2,R*1.15,R*.95);g.quadraticCurveTo(0,R*1.05,-R*1.15,R*.95);g.closePath();},
  detail(g){const R=R0;
   g.save();g.beginPath();this.sil(g);g.clip();
   g.fillStyle="#8394bd";g.fillRect(-R*1.3,-R*1.4,R*2.6,R*2.6);
   g.beginPath();g.moveTo(R*.05,-R*1.3);g.lineTo(R*1.3,R*1.1);g.lineTo(R*.2,R*1.1);g.closePath();g.fillStyle="#6c7ba6";g.fill();
   g.beginPath();g.moveTo(-R*.5,-R*.4);g.lineTo(-R*.28,-R*.24);g.lineTo(-R*.08,-R*.46);g.lineTo(R*.14,-R*.26);g.lineTo(R*.48,-R*.42);g.lineTo(0,-R*1.4);g.closePath();g.fillStyle="#fff";g.fill();
   g.fillStyle="#5fae5a";g.beginPath();g.moveTo(-R*1.3,R*.55);g.quadraticCurveTo(-R*.4,R*.38,0,R*.6);g.quadraticCurveTo(R*.5,R*.4,R*1.3,R*.58);g.lineTo(R*1.3,R*1.2);g.lineTo(-R*1.3,R*1.2);g.closePath();g.fill();
   g.restore();}},
 mosq:{eyes:[[-8,-7],[8,-7]],kind:"bug",es:7,mouth:[0,4,6],top:-30,
  sil(g){const R=R0;el(g,-R*.82,-R*.25,9,17,-.7);el(g,R*.82,-R*.25,9,17,.7);el(g,0,-4,R*.62,R*.56);el(g,0,R*.58,R*.32,R*.48);},
  detail(g){const R=R0;
   g.beginPath();el(g,-R*.82,-R*.25,9,17,-.7);el(g,R*.82,-R*.25,9,17,.7);g.fillStyle="#d7ecff";g.fill();
   g.strokeStyle="#9cb8d8";g.lineWidth=1;g.beginPath();g.moveTo(-R*.5,-R*.1);g.lineTo(-R*1.1,-R*.6);g.moveTo(R*.5,-R*.1);g.lineTo(R*1.1,-R*.6);g.stroke();
   g.beginPath();el(g,0,R*.58,R*.32,R*.48);g.fillStyle="#8a7560";g.fill();
   g.strokeStyle="#5e4c3c";g.lineWidth=2;g.beginPath();for(const y of[.45,.62,.79]){g.moveTo(-R*.28,R*y);g.lineTo(R*.28,R*y);}g.stroke();
   g.beginPath();el(g,0,-4,R*.62,R*.56);g.fillStyle="#a8927a";g.fill();
   g.strokeStyle=INK;g.lineWidth=1.6;g.lineCap="round";g.beginPath();g.moveTo(-5,-R*.62);g.quadraticCurveTo(-10,-R*.95,-15,-R*1.05);g.moveTo(5,-R*.62);g.quadraticCurveTo(10,-R*.95,15,-R*1.05);g.stroke();
   g.strokeStyle="#3a2e24";g.lineWidth=2;g.beginPath();g.moveTo(0,7);g.lineTo(0,24);g.stroke();}},
 fly:{eyes:[[-10,-6],[10,-6]],kind:"bug",es:9,mouth:[0,12,6],top:-30,
  sil(g){const R=R0;el(g,-R*.72,-R*.62,9,16,-1.0);el(g,R*.72,-R*.62,9,16,1.0);el(g,0,0,R*.86,R*.8);},
  detail(g){const R=R0;
   g.beginPath();el(g,-R*.72,-R*.62,9,16,-1.0);el(g,R*.72,-R*.62,9,16,1.0);g.fillStyle="#e3f0ff";g.fill();
   g.strokeStyle="#a9bfd9";g.lineWidth=1;g.beginPath();g.moveTo(-R*.4,-R*.4);g.lineTo(-R*1.05,-R*.85);g.moveTo(R*.4,-R*.4);g.lineTo(R*1.05,-R*.85);g.stroke();
   g.beginPath();el(g,0,0,R*.86,R*.8);g.fillStyle="#34453a";g.fill();
   g.save();g.beginPath();el(g,0,0,R*.86,R*.8);g.clip();
   g.beginPath();el(g,-8,8,12,8,-.4);g.fillStyle="#4f7a55";g.fill();
   g.beginPath();el(g,6,-14,10,5,.3);g.fillStyle="#6c9c6a";g.fill();g.restore();}},
 brick:{eyes:[[-10,-2],[10,-2]],kind:"cartoon",es:6.5,mouth:[0,12,9],top:-30,
  sil(g){const R=R0;rr(g,-R*1.08,-R*.68,R*2.16,R*1.6,5);rr(g,-R*.78,-R*1.05,R*.6,R*.5,4);rr(g,R*.18,-R*1.05,R*.6,R*.5,4);},
  detail(g){const R=R0;
   g.beginPath();this.sil(g);g.fillStyle="#e8333f";g.fill();
   g.save();g.beginPath();rr(g,-R*1.08,-R*.68,R*2.16,R*1.6,5);g.clip();
   g.fillStyle="#ff5a63";g.fillRect(-R*1.1,-R*.7,R*2.2,R*.28);
   g.fillStyle="#b9202b";g.fillRect(-R*1.1,R*.66,R*2.2,R*.3);g.restore();
   for(const x of[-R*.48,R*.48]){g.beginPath();el(g,x-3,-R*.86,4,2.4);g.fillStyle="#ff8a90";g.fill();}}},
 foot:{eyes:[[-8,0],[8,0]],kind:"cartoon",es:6,mouth:[0,13,8],top:-34,
  sil(g){const R=R0;el(g,0,R*.18,R*.74,R*.92);el(g,-R*.42,-R*.78,7.5,8.5);el(g,-R*.06,-R*.96,6,6.5);el(g,R*.26,-R*.92,5.3,5.8);el(g,R*.5,-R*.76,4.8,5.2);el(g,R*.68,-R*.54,4.2,4.6);},
  detail(g){const R=R0;
   g.beginPath();this.sil(g);g.fillStyle="#f2c2a0";g.fill();
   g.beginPath();el(g,R*.68,-R*.54,4.2,4.6);g.fillStyle="#ff8a8a";g.fill();
   g.fillStyle="#fde6da";for(const[x,y,r]of[[-R*.42,-R*.86,3.6],[-R*.06,-R*1.02,2.8],[R*.26,-R*.98,2.4],[R*.5,-R*.82,2.1],[R*.68,-R*.6,1.8]]){g.beginPath();el(g,x,y,r,r*.8);g.fill();}
   g.beginPath();el(g,-R*.35,R*.45,7,13,.2);g.fillStyle="rgba(200,130,100,.25)";g.fill();}}
};

/* ===== tanda 1: novos personaxes ===== */
const C=(g,col)=>{g.fillStyle=col;g.fill();};
function calyx(g){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?5:14;const x=Math.cos(a)*q*1.3,y=-19+Math.sin(a)*q*.55;i?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();}
function pillow(col,dark,dir){return{eyes:[[-9,-5],[9,-5]],kind:"cartoon",es:6,mouth:[0,6,8],top:-24,
 sil(g){g.moveTo(-28,-16);g.quadraticCurveTo(0,-25,28,-16);g.quadraticCurveTo(24,0,28,16);g.quadraticCurveTo(0,25,-28,16);g.quadraticCurveTo(-24,0,-28,-16);g.closePath();},
 detail(g){g.beginPath();this.sil(g);C(g,col);
  g.save();g.beginPath();this.sil(g);g.clip();g.fillStyle=dark;for(let x=-30;x<34;x+=10){g.beginPath();el(g,x,-17,1.8,1.8);el(g,x+5,19,1.8,1.8);g.fill();}g.restore();
  g.strokeStyle=dark;g.lineWidth=1.4;g.setLineDash([3,3]);g.beginPath();g.moveTo(-22,-13);g.quadraticCurveTo(0,-20,22,-13);g.stroke();g.setLineDash([]);
  g.save();g.translate(dir*16,12);g.scale(-dir,1);g.beginPath();g.moveTo(-8,0);g.lineTo(-1,-6);g.lineTo(-1,-2.5);g.lineTo(7,-2.5);g.lineTo(7,2.5);g.lineTo(-1,2.5);g.lineTo(-1,6);g.closePath();C(g,"#fff");g.strokeStyle=INK;g.lineWidth=1.5;g.stroke();g.restore();}};}
/* lado da cama: cama vista desde arriba coa cabeceira ABAIXO, coma se estiveses deitado mirando cara aos pés: esquerda = esquerda */
function bedSide(dir,col){return{eyes:[[-8,-6],[8,-6]],kind:"cartoon",es:5.5,mouth:[0,4,8],top:-32,
 sil(g){rr(g,-24,-30,48,56,6);rr(g,-28,22,56,10,4);},
 detail(g){g.beginPath();rr(g,-24,-30,48,56,6);C(g,"#b07444");
  g.beginPath();rr(g,-21,-27,42,50,4);C(g,"#f4f1ea");
  g.save();g.beginPath();rr(g,-21,-27,42,38,4);g.clip();
  g.fillStyle="#e3e5ec";g.fillRect(dir<0?0:-22,-28,22,40);
  g.fillStyle=col;g.fillRect(dir<0?-22:0,-28,22,40);
  g.beginPath();el(g,dir*10,-6,7,15);C(g,"rgba(0,0,0,.09)");g.restore();
  g.strokeStyle=INK;g.lineWidth=1.3;g.beginPath();g.moveTo(-21,11);g.lineTo(21,11);g.moveTo(0,-27);g.lineTo(0,11);g.stroke();
  for(const s of[-1,1]){g.beginPath();rr(g,s<0?-19:2,13,17,8,4);C(g,s===dir?"#ffffff":"#eef0f4");g.strokeStyle="#c9ccd6";g.lineWidth=1;g.stroke();}
  g.beginPath();el(g,dir*10.5,16,5,4.5);C(g,"#f2c2a0");g.beginPath();el(g,dir*10.5,13.5,5,2.6);C(g,"#6b3e22");
  g.beginPath();rr(g,-28,22,56,10,4);C(g,"#8a5a33");
  g.save();g.translate(dir*11,-21);g.scale(-dir,1);g.beginPath();g.moveTo(-8,0);g.lineTo(-1,-6);g.lineTo(-1,-2.5);g.lineTo(7,-2.5);g.lineTo(7,2.5);g.lineTo(-1,2.5);g.lineTo(-1,6);g.closePath();C(g,"#fff");g.strokeStyle=INK;g.lineWidth=1.5;g.stroke();g.restore();}};}
function toilet(cold){const tint=cold?"#e3f3ff":"#fff0e8",rim=cold?"#7fc8f5":"#ff8a5c";return{eyes:[[-7,-21],[7,-21]],kind:"cartoon",es:5,mouth:[0,6,8],top:-32,
 sil(g){rr(g,-18,-31,36,21,5);g.moveTo(-25,-9);g.lineTo(25,-9);g.quadraticCurveTo(23,14,8,18);g.lineTo(9,27);g.lineTo(-9,27);g.lineTo(-8,18);g.quadraticCurveTo(-23,14,-25,-9);g.closePath();},
 detail(g){g.beginPath();this.sil(g);C(g,tint);
  g.beginPath();rr(g,-18,-31,36,21,5);C(g,"#ffffff");g.strokeStyle="#cfd5de";g.lineWidth=1.2;g.stroke();
  g.beginPath();el(g,10,-27,3,1.6);C(g,"#c4cad4");
  g.beginPath();rr(g,-26,-12,52,6,3);C(g,rim);g.strokeStyle=INK;g.lineWidth=1.5;g.stroke();
  if(cold){g.fillStyle="#fff";for(const[x,h]of[[-18,8],[-9,5],[2,9],[13,6]]){g.beginPath();g.moveTo(x-2.5,-6);g.lineTo(x+2.5,-6);g.lineTo(x,-6+h);g.closePath();g.fill();g.strokeStyle="#7fc8f5";g.lineWidth=1;g.stroke();}
   for(const[x,y]of[[-15,10],[14,8],[0,16]]){g.beginPath();el(g,x,y,1.5,1.5);C(g,"#9fd6f7");}}
  else{g.strokeStyle="#ff8a5c";g.lineWidth=1.8;g.lineCap="round";for(const x of[-12,0,12]){g.beginPath();g.moveTo(x,-36);g.quadraticCurveTo(x+4,-40,x,-44);g.quadraticCurveTo(x-4,-48,x,-52);g.stroke();}
   g.beginPath();el(g,-14,6,4,2.5);el(g,14,6,4,2.5);C(g,"rgba(255,120,100,.4)");}}};}
function clock2(late){const col=late?"#ff6a5a":"#5cc488";return{eyes:[[-7,-7],[7,-7]],kind:"cartoon",es:5,mouth:[0,14,6],top:-30,
 sil(g){el(g,0,2,24,24);el(g,-16,-20,8,7,-.5);el(g,16,-20,8,7,.5);g.moveTo(-16,24);g.lineTo(-20,30);g.lineTo(-12,30);g.closePath();g.moveTo(16,24);g.lineTo(20,30);g.lineTo(12,30);g.closePath();},
 detail(g){g.beginPath();el(g,-16,-20,8,7,-.5);el(g,16,-20,8,7,.5);C(g,"#c9cbd6");
  g.beginPath();g.moveTo(-16,24);g.lineTo(-20,30);g.lineTo(-12,30);g.closePath();g.moveTo(16,24);g.lineTo(20,30);g.lineTo(12,30);g.closePath();C(g,"#8a8fa3");
  g.beginPath();el(g,0,2,24,24);C(g,col);
  g.beginPath();el(g,0,2,18,18);C(g,"#fff");
  g.strokeStyle=INK;g.lineWidth=1.2;g.beginPath();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.moveTo(Math.cos(a)*15,2+Math.sin(a)*15);g.lineTo(Math.cos(a)*17,2+Math.sin(a)*17);}g.stroke();
  const hand=(ang,len,w)=>{g.lineWidth=w;g.lineCap="round";g.beginPath();g.moveTo(0,6);g.lineTo(Math.sin(ang)*len,6-Math.cos(ang)*len);g.stroke();};
  g.strokeStyle=late?"#c8323f":"#1f8a4c";
  if(late){hand(Math.PI*2*20/60,9,1.8);hand(Math.PI*2*(9+20/60)/12,6,2.4);}else{hand(Math.PI*2*55/60,9,1.8);hand(Math.PI*2*(8+55/60)/12,6,2.4);}
  g.beginPath();el(g,0,6,1.8,1.8);C(g,INK);
  if(late){g.beginPath();g.moveTo(22,-10);g.quadraticCurveTo(27,-2,22,1);g.quadraticCurveTo(17,-2,22,-10);C(g,"#7fd0ff");}}};}
function ear(m,ring){return{eyes:[[-6,-8],[6,-8]],kind:"cartoon",es:5,mouth:[m*2,11,6],top:-28,
 sil(g){el(g,0,0,18,27);},
 detail(g){g.beginPath();el(g,0,0,18,27);C(g,"#f2c2a0");
  g.strokeStyle="#d9987a";g.lineWidth=4;g.lineCap="round";g.beginPath();g.moveTo(-m*4,-21);g.quadraticCurveTo(m*15,-21,m*13,0);g.quadraticCurveTo(m*11,14,m*3,17);g.stroke();
  g.beginPath();el(g,-m*8,4,3.5,4.5);C(g,"#c7836a");
  g.beginPath();el(g,0,20,9,6);C(g,"#f5ccad");
  if(ring){g.strokeStyle="#f2b632";g.lineWidth=2.4;g.beginPath();g.arc(0,30,4,0,Math.PI*2);g.stroke();}}};}
function shower(night){const col=night?"#3b4a8c":"#ffb84a";return{eyes:[[-8,-11],[8,-11]],kind:"cartoon",es:5.5,mouth:[0,-1,7],top:-36,
 sil(g){rr(g,-4,-36,8,12,3);g.moveTo(-25,3);g.quadraticCurveTo(-23,-26,0,-26);g.quadraticCurveTo(23,-26,25,3);g.closePath();for(const[x,y]of[[-14,14],[0,18],[14,14],[-7,26],[7,26]])el(g,x,y,3,4.2);},
 detail(g){g.beginPath();rr(g,-4,-36,8,12,3);C(g,"#c9cbd6");
  g.beginPath();g.moveTo(-25,3);g.quadraticCurveTo(-23,-26,0,-26);g.quadraticCurveTo(23,-26,25,3);g.closePath();C(g,col);
  g.beginPath();rr(g,-25,0,50,6,3);C(g,"#d9dce6");g.fillStyle="#8a90a3";for(let x=-20;x<=20;x+=5){g.beginPath();el(g,x,3,1,1);g.fill();}
  g.beginPath();for(const[x,y]of[[-14,14],[0,18],[14,14],[-7,26],[7,26]])el(g,x,y,3,4.2);C(g,"#7fd0ff");
  if(night){star(g,-13,-20,2.6,"#ffe37a");star(g,13,-20,2.2,"#ffe37a");g.beginPath();el(g,0,-20,4,4);C(g,"#ffe37a");g.beginPath();el(g,2,-21.5,3.4,3.4);C(g,col);}
  else{g.beginPath();el(g,0,-20,3.6,3.6);C(g,"#fff1a0");g.strokeStyle="#fff1a0";g.lineWidth=1.4;g.lineCap="round";g.beginPath();for(let i=0;i<8;i++){const a=i/8*Math.PI*2;g.moveTo(Math.cos(a)*5.2,-20+Math.sin(a)*5.2);g.lineTo(Math.cos(a)*7,-20+Math.sin(a)*7);}g.stroke();}}};}
Object.assign(OBJ,{
 mug:{eyes:[[-9,-3],[5,-3]],kind:"cartoon",es:5.5,mouth:[-2,9,8],top:-34,
  sil(g){rr(g,-22,-22,36,46,9);g.moveTo(14,-12);g.bezierCurveTo(32,-14,32,16,14,14);g.lineTo(14,7);g.bezierCurveTo(24,8,24,-6,14,-5);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#f4efe6");
   g.beginPath();g.rect(-22,6,36,7);C(g,"#e2463c");
   g.beginPath();el(g,-4,-19,15,3.5);C(g,"#6b3e22");
   g.strokeStyle="rgba(255,255,255,.95)";g.lineWidth=2;g.lineCap="round";for(const x of[-11,-3,5]){g.beginPath();g.moveTo(x,-27);g.quadraticCurveTo(x+4,-31,x,-35);g.quadraticCurveTo(x-4,-39,x,-43);g.stroke();}}},
 teapot:{eyes:[[-8,1],[8,1]],kind:"cartoon",es:5.5,mouth:[0,12,8],top:-30,
  sil(g){el(g,0,5,23,19);el(g,0,-14,11,5);el(g,0,-21,4,4);g.moveTo(17,2);g.lineTo(34,-14);g.lineTo(37,-10);g.lineTo(21,13);g.closePath();g.moveTo(-20,-6);g.bezierCurveTo(-36,-8,-36,18,-20,16);g.lineTo(-20,10);g.bezierCurveTo(-29,10,-29,-1,-20,0);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#4fae7a");
   g.beginPath();el(g,0,-14,11,5);C(g,"#3d8f63");g.beginPath();el(g,0,-21,4,4);C(g,"#ffcf33");
   g.beginPath();rr(g,-23,10,46,5,2);C(g,"#e9f7ef");
   g.beginPath();el(g,-11,-3,4.5,8,.5);C(g,"rgba(255,255,255,.35)");}},
 sun:{eyes:[[-8,-3],[8,-3]],kind:"cartoon",es:6,mouth:[0,9,9],top:-32,
  sil(g){el(g,0,0,21,21);for(let i=0;i<12;i++){const a=i/12*Math.PI*2,b=.16;g.moveTo(Math.cos(a-b)*19,Math.sin(a-b)*19);g.lineTo(Math.cos(a)*31,Math.sin(a)*31);g.lineTo(Math.cos(a+b)*19,Math.sin(a+b)*19);g.closePath();}},
  detail(g){g.beginPath();this.sil(g);C(g,"#ff9f1c");g.beginPath();el(g,0,0,21,21);C(g,"#ffd84a");
   g.beginPath();el(g,-13,6,4,2.5);el(g,13,6,4,2.5);C(g,"rgba(255,120,80,.45)");}},
 moon:{eyes:[[-8,0],[8,0]],kind:"cartoon",es:6,mouth:[0,11,8],top:-42,
  sil(g){el(g,0,2,24,24);g.moveTo(-20,-12);g.quadraticCurveTo(0,-30,18,-16);g.lineTo(30,-38);g.closePath();el(g,31,-40,5,5);},
  detail(g){g.beginPath();el(g,0,2,24,24);C(g,"#e3e9f6");
   g.fillStyle="#c6d0e6";for(const[x,y,r]of[[-12,14,4],[13,12,3],[4,19,2.5],[-16,0,2.5],[16,-2,2]]){g.beginPath();el(g,x,y,r,r);g.fill();}
   g.beginPath();g.moveTo(-20,-12);g.quadraticCurveTo(0,-30,18,-16);g.lineTo(30,-38);g.closePath();C(g,"#3d4fb0");
   g.beginPath();g.moveTo(-21,-11);g.quadraticCurveTo(0,-26,19,-15);g.lineTo(18,-11);g.quadraticCurveTo(0,-21,-20,-7);g.closePath();C(g,"#fff");
   g.beginPath();el(g,31,-40,5,5);C(g,"#fff");}},
 pillowL:bedSide(-1,"#ffd45c"),
 pillowR:bedSide(1,"#8fd6c9"),
 window:{eyes:[[-7,-4],[7,-4]],kind:"cartoon",es:5.5,mouth:[0,9,7],top:-30,
  sil(g){rr(g,-23,-29,46,58,21);},
  detail(g){g.beginPath();rr(g,-23,-29,46,58,21);C(g,"#e9edf3");
   g.save();g.beginPath();rr(g,-15,-21,30,42,14);g.clip();g.fillStyle="#8fd3ff";g.fillRect(-16,-22,32,44);
   g.beginPath();el(g,-4,14,9,4);el(g,5,12,7,4);el(g,-11,13,5,3);C(g,"#fff");
   g.fillStyle="#c9ced8";g.fillRect(-16,-22,32,9);g.fillStyle="#b3b9c6";g.fillRect(-16,-14,32,2);g.restore();
   g.beginPath();rr(g,-15,-21,30,42,14);g.strokeStyle="#b9c0cc";g.lineWidth=2;g.stroke();
   g.beginPath();el(g,-10,4,2.5,7,.3);C(g,"rgba(255,255,255,.45)");}},
 seat:{eyes:[[-8,-12],[8,-12]],kind:"cartoon",es:6,mouth:[0,0,8],top:-38,
  sil(g){rr(g,-20,-30,40,46,10);rr(g,-15,-37,30,13,5);rr(g,-25,10,50,14,6);},
  detail(g){g.beginPath();rr(g,-20,-30,40,46,10);C(g,"#5b6fb8");
   g.strokeStyle="#4a5c9e";g.lineWidth=1.5;g.beginPath();g.moveTo(-14,-20);g.lineTo(-14,10);g.moveTo(14,-20);g.lineTo(14,10);g.stroke();
   g.beginPath();rr(g,-15,-37,30,13,5);C(g,"#f1f1f1");
   g.beginPath();rr(g,-25,10,50,14,6);C(g,"#46579a");
   g.beginPath();rr(g,-6,14,12,5,2);C(g,"#cfd6ea");}},
 toiletC:toilet(true),
 toiletW:toilet(false),
 lettuce:{eyes:[[-9,-3],[9,-3]],kind:"cartoon",es:6.5,mouth:[0,10,9],top:-28,
  sil(g){for(let i=0;i<=60;i++){const a=i/60*Math.PI*2,r=R0*(1+.07*Math.sin(a*11));const x=Math.cos(a)*r*1.05,y=Math.sin(a)*r*.95;i?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#6db83f");
   g.beginPath();for(let i=0;i<=60;i++){const a=i/60*Math.PI*2,r=19*(1+.08*Math.sin(a*9+1));const x=Math.cos(a)*r,y=Math.sin(a)*r*.9-2;i?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();C(g,"#9bd65e");
   g.strokeStyle="#5aa034";g.lineWidth=1.4;g.lineCap="round";g.beginPath();for(const a of[-2.4,-1.6,-.8,0,.8,1.6,2.4,3.14]){g.moveTo(Math.cos(a)*13,Math.sin(a)*12);g.lineTo(Math.cos(a)*24,Math.sin(a)*22);}g.stroke();
   g.beginPath();el(g,0,0,10,9);C(g,"#c4ec86");}},
 tomato:{eyes:[[-9,1],[9,1]],kind:"cartoon",es:6.5,mouth:[0,13,9],top:-30,
  sil(g){el(g,0,3,R0*1.04,R0*.88);calyx(g);},
  detail(g){g.beginPath();el(g,0,3,R0*1.04,R0*.88);C(g,"#e8433a");
   g.save();g.beginPath();el(g,0,3,R0*1.04,R0*.88);g.clip();g.beginPath();el(g,8,22,26,10);C(g,"#c9322c");g.restore();
   g.beginPath();el(g,-13,-7,6,3.5,-.5);C(g,"rgba(255,255,255,.55)");
   g.beginPath();calyx(g);C(g,"#3f9a3a");
   g.strokeStyle="#2f7a2c";g.lineWidth=3;g.lineCap="round";g.beginPath();g.moveTo(0,-20);g.lineTo(2,-28);g.stroke();}},
 clockE:clock2(false),
 clockL:clock2(true),
 earL:ear(-1,true),
 earR:ear(1,false),
 ice:{eyes:[[-8,0],[8,0]],kind:"cartoon",es:6,mouth:[0,11,8],top:-26,
  sil(g){rr(g,-24,-24,48,48,10);},
  detail(g){g.beginPath();rr(g,-24,-24,48,48,10);C(g,"#a9ddff");
   g.beginPath();g.moveTo(-20,-20);g.lineTo(20,-20);g.lineTo(14,-13);g.lineTo(-14,-13);g.closePath();C(g,"#d6f0ff");
   g.beginPath();g.moveTo(20,-20);g.lineTo(20,20);g.lineTo(14,14);g.lineTo(14,-13);g.closePath();C(g,"#8ccdf5");
   g.strokeStyle="rgba(255,255,255,.85)";g.lineWidth=2.5;g.lineCap="round";g.beginPath();g.moveTo(-17,-6);g.lineTo(-17,8);g.moveTo(-12,-8);g.lineTo(-12,-4);g.stroke();}},
 flame:{eyes:[[-8,4],[8,4]],kind:"cartoon",es:6,mouth:[0,15,8],top:-36,
  sil(g){g.moveTo(2,-36);g.bezierCurveTo(16,-20,27,-6,23,12);g.bezierCurveTo(20,24,9,28,0,28);g.bezierCurveTo(-9,28,-21,24,-23,12);g.bezierCurveTo(-26,-2,-14,-10,-9,-24);g.bezierCurveTo(-4,-14,4,-18,2,-36);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#ff6a2a");
   g.beginPath();g.moveTo(1,-20);g.bezierCurveTo(12,-8,18,2,15,14);g.bezierCurveTo(12,23,6,25,0,25);g.bezierCurveTo(-6,25,-13,22,-15,13);g.bezierCurveTo(-17,3,-8,-4,-5,-12);g.bezierCurveTo(-2,-6,3,-10,1,-20);g.closePath();C(g,"#ffb12e");
   g.beginPath();el(g,0,16,9,8);C(g,"#fff0a0");}},
 cone:{eyes:[[-8,-13],[8,-13]],kind:"cartoon",es:5.5,mouth:[0,-4,7],top:-30,
  sil(g){el(g,0,-10,22,18);g.moveTo(-17,-1);g.lineTo(17,-1);g.lineTo(0,31);g.closePath();},
  detail(g){g.beginPath();g.moveTo(-17,-1);g.lineTo(17,-1);g.lineTo(0,31);g.closePath();C(g,"#e2a65a");
   g.save();g.clip();g.strokeStyle="#b97d3a";g.lineWidth=1.4;g.beginPath();for(let k=-30;k<40;k+=7){g.moveTo(k,-2);g.lineTo(k-20,32);g.moveTo(k-20,-2);g.lineTo(k,32);}g.stroke();g.restore();
   g.beginPath();el(g,0,-10,22,18);C(g,"#ff9fb8");
   g.beginPath();g.moveTo(-21,-5);g.quadraticCurveTo(-16,6,-12,-1);g.quadraticCurveTo(-8,10,-3,0);g.quadraticCurveTo(3,8,8,0);g.quadraticCurveTo(13,9,17,-1);g.quadraticCurveTo(20,2,21,-5);g.closePath();C(g,"#ff9fb8");
   g.beginPath();el(g,-9,-20,6,3,-.4);C(g,"rgba(255,255,255,.5)");
   g.beginPath();el(g,6,-28,4,4);C(g,"#d6243b");g.strokeStyle="#5f8f34";g.lineWidth=1.5;g.beginPath();g.moveTo(6,-31);g.quadraticCurveTo(8,-36,12,-37);g.stroke();}},
 tub:{eyes:[[-8,9],[8,9]],kind:"cartoon",es:5.5,mouth:[0,19,7],top:-24,
  sil(g){el(g,0,-6,20,14);g.moveTo(-23,-1);g.lineTo(23,-1);g.lineTo(17,27);g.lineTo(-17,27);g.closePath();rr(g,6,-28,6,20,3);},
  detail(g){g.beginPath();rr(g,6,-28,6,20,3);C(g,"#ff7fb0");
   g.beginPath();el(g,0,-6,20,14);C(g,"#8a5a3a");g.beginPath();el(g,-7,-11,6,3,-.3);C(g,"rgba(255,255,255,.35)");
   g.beginPath();g.moveTo(-23,-1);g.lineTo(23,-1);g.lineTo(17,27);g.lineTo(-17,27);g.closePath();C(g,"#fff");
   g.save();g.clip();g.fillStyle="#bcd8ff";for(let x=-24;x<26;x+=10){g.beginPath();g.moveTo(x,-1);g.lineTo(x+5,-1);g.lineTo(x+3,28);g.lineTo(x-2,28);g.closePath();g.fill();}g.restore();
   g.beginPath();rr(g,-24,-3,48,5,2);C(g,"#e9eef7");}},
 donut:{eyes:[[-9,-11],[9,-11]],kind:"cartoon",es:5.5,mouth:[0,12,8],top:-26,
  sil(g){el(g,0,0,R0,R0*.9);},
  detail(g){g.beginPath();el(g,0,0,R0,R0*.9);C(g,"#e3a35a");
   g.beginPath();for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,r=20+1.8*Math.sin(a*8);const x=Math.cos(a)*r,y=Math.sin(a)*r*.86-1;i?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();C(g,"#ff8fb8");
   const sp=["#fff","#3d7bff","#ffcf33","#5cc488"];[[-15,2,.4],[14,-2,-.6],[-3,-19,1],[16,9,.2],[-17,-8,-1],[6,17,.8],[-10,15,-.3],[18,-12,1.2]].forEach(([x,y,r],i)=>{g.save();g.translate(x,y);g.rotate(r);g.fillStyle=sp[i%4];g.fillRect(-2.5,-1,5,2);g.restore();});
   g.beginPath();el(g,0,0,6,5);C(g,"#b07438");g.strokeStyle=INK;g.lineWidth=1.2;g.stroke();}},
 toast:{eyes:[[-8,-6],[8,-6]],kind:"cartoon",es:5.5,mouth:[0,8,8],top:-34,
  sil(g){g.moveTo(-22,26);g.lineTo(-22,-10);g.quadraticCurveTo(-31,-30,-11,-29);g.quadraticCurveTo(0,-37,11,-29);g.quadraticCurveTo(31,-30,22,-10);g.lineTo(22,26);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#b8742f");
   g.save();g.scale(.84,.86);g.translate(0,1);g.beginPath();this.sil(g);C(g,"#f2c27a");g.restore();
   g.beginPath();g.moveTo(-14,-14);g.quadraticCurveTo(-6,-22,6,-18);g.quadraticCurveTo(17,-15,15,-2);g.quadraticCurveTo(18,12,8,16);g.quadraticCurveTo(-4,22,-12,14);g.quadraticCurveTo(-19,4,-14,-14);g.closePath();C(g,"rgba(226,83,62,.85)");
   g.strokeStyle="rgba(245,215,110,.95)";g.lineWidth=2;g.lineCap="round";g.beginPath();g.moveTo(-10,19);g.quadraticCurveTo(0,10,13,-12);g.stroke();
   g.fillStyle="#fff";for(const[x,y]of[[-6,-13],[10,4],[-12,6],[4,16],[12,-15]])g.fillRect(x,y,1.6,1.6);}},
 showerD:shower(false),
 showerN:shower(true)
});

/* ===== tanda 2: comida e casa ===== */
function chocBar(dark){const ch=dark?"#5a3320":"#f3e6c8",li=dark?"#7a4a2e":"#fff8e6",sh=dark?"#3e2214":"#d9c49c",lab=dark?"#c8323f":"#3d7bff";return{eyes:[[-8,-13],[8,-13]],kind:"cartoon",es:5.5,mouth:[0,-3,7],top:-30,
 sil(g){rr(g,-20,-28,40,56,5);},
 detail(g){g.beginPath();rr(g,-20,-28,40,56,5);C(g,ch);
  for(let r=0;r<3;r++)for(let c=0;c<2;c++){g.beginPath();rr(g,-17+c*17,-25+r*10,15,8.5,2);C(g,li);g.beginPath();rr(g,-17+c*17,-19+r*10,15,2.5,1);C(g,sh);}
  g.beginPath();rr(g,-21,6,42,23,4);C(g,lab);
  g.beginPath();g.moveTo(-21,6);for(let i=0;i<=14;i++)g.lineTo(-21+i*3,i%2?3:7);g.lineTo(21,9);g.lineTo(-21,9);g.closePath();C(g,"#d9dde6");
  g.strokeStyle="rgba(255,255,255,.7)";g.lineWidth=2;g.lineCap="round";g.beginPath();g.moveTo(-14,16);g.lineTo(14,16);g.moveTo(-10,21);g.lineTo(10,21);g.stroke();}};}
function egg(lace){return{eyes:[[-2,-4],[8,-4]],kind:"cartoon",es:4.2,mouth:[3,4,6],top:-22,
 sil(g){for(let i=0;i<=60;i++){const a=i/60*Math.PI*2,r=R0*(1+.1*Math.sin(5*a+1)+.05*Math.sin(9*a));const x=Math.cos(a)*r*1.12,y=Math.sin(a)*r*.82;i?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();},
 detail(g){g.beginPath();this.sil(g);C(g,lace?"#c27d34":"#ffffff");
  if(lace){g.save();g.scale(.84,.82);g.beginPath();this.sil(g);C(g,"#fffdf6");g.restore();
   g.fillStyle="#a8652a";for(let i=0;i<14;i++){const a=i/14*Math.PI*2;g.beginPath();el(g,Math.cos(a)*26,Math.sin(a)*19,1.6,1.2);g.fill();}}
  else{g.beginPath();el(g,-6,10,16,5);C(g,"#eef0f4");}
  g.beginPath();el(g,3,-1,12.5,11.5);C(g,"#ffb51e");g.strokeStyle="#e8950c";g.lineWidth=1.2;g.stroke();
  g.beginPath();el(g,-2,-8,4,2.5,-.4);C(g,"rgba(255,255,255,.7)");}};}
function bottle(fizz){const lab=fizz?"#2fb3a0":"#3d7bff";return{eyes:[[-6,-6],[6,-6]],kind:"cartoon",es:4.6,mouth:[0,21,6],top:-36,
 sil(g){rr(g,-14,-14,28,42,8);rr(g,-7,-26,14,14,3);rr(g,-8,-34,16,8,2);},
 detail(g){g.beginPath();rr(g,-14,-14,28,42,8);rr(g,-7,-26,14,14,3);C(g,"#d6f1ff");
  g.beginPath();rr(g,-8,-34,16,8,2);C(g,lab);
  g.beginPath();g.rect(-14,4,28,12);C(g,lab);
  g.strokeStyle="rgba(255,255,255,.85)";g.lineWidth=1.6;g.beginPath();g.moveTo(-10,10);g.quadraticCurveTo(-5,6,0,10);g.quadraticCurveTo(5,14,10,10);g.stroke();
  g.beginPath();el(g,-9,-4,2,7);C(g,"rgba(255,255,255,.7)");
  if(fizz){g.lineWidth=1.2;g.strokeStyle="#fff";for(const[x,y,r]of[[7,-18,2],[-2,-20,1.5],[4,-12,1.8],[8,22,2],[-6,24,1.5],[-8,-12,1.2]]){g.beginPath();el(g,x,y,r,r);g.stroke();}
   g.strokeStyle=INK;g.lineWidth=1;for(const[x,y,r]of[[4,-39,2],[-4,-43,1.6],[2,-48,1.2]]){g.beginPath();el(g,x,y,r,r);g.stroke();}}}};}
function popcorn(sweet){const stp=sweet?"#ff8fb8":"#ff4f5e",pc=sweet?"#eaa340":"#fff6dc",pd=sweet?"#c97f22":"#e2d2ad";const P=[[-14,-10,8],[-4,-17,9],[8,-15,9],[16,-8,7],[0,-8,10],[-9,-22,5],[13,-23,5]];return{eyes:[[-6,6],[6,6]],kind:"cartoon",es:4.8,mouth:[0,17,6],top:-30,
 sil(g){g.moveTo(-18,-6);g.lineTo(18,-6);g.lineTo(13,28);g.lineTo(-13,28);g.closePath();for(const[x,y,r]of P)el(g,x,y,r,r);},
 detail(g){for(const[x,y,r]of P){g.beginPath();el(g,x,y,r,r);C(g,pc);g.strokeStyle=pd;g.lineWidth=1.2;g.stroke();}
  g.beginPath();g.moveTo(-18,-6);g.lineTo(18,-6);g.lineTo(13,28);g.lineTo(-13,28);g.closePath();C(g,"#fff");
  g.save();g.clip();g.fillStyle=stp;for(let x=-20;x<22;x+=10){g.beginPath();g.moveTo(x,-7);g.lineTo(x+5,-7);g.lineTo(x+4,29);g.lineTo(x-1,29);g.closePath();g.fill();}g.restore();
  g.beginPath();rr(g,-19,-8,38,5,2);C(g,"#f1f1f1");g.strokeStyle=INK;g.lineWidth=1.2;g.stroke();
  if(!sweet){g.fillStyle="#9aa3b5";for(const[x,y]of[[-10,-14],[4,-20],[12,-12],[-2,-11],[-14,-7],[8,-17]])g.fillRect(x,y,1.4,1.4);}
  else{g.fillStyle="rgba(255,255,255,.55)";for(const[x,y,r]of P){g.beginPath();el(g,x-r*.3,y-r*.35,r*.3,r*.2);g.fill();}}}};}
function juice(pulp){return{eyes:[[-6,0],[6,0]],kind:"cartoon",es:4.8,mouth:[0,12,6],top:-36,
 sil(g){g.moveTo(-17,-24);g.lineTo(17,-24);g.lineTo(13,28);g.lineTo(-13,28);g.closePath();el(g,17,-24,9,9);},
 detail(g){g.beginPath();g.moveTo(-17,-24);g.lineTo(17,-24);g.lineTo(13,28);g.lineTo(-13,28);g.closePath();C(g,"#eaf6ff");
  g.save();g.clip();g.fillStyle="#ffa21f";g.fillRect(-20,-15,40,45);
  if(pulp){g.fillStyle="#ffd27a";for(let i=0;i<22;i++){g.beginPath();el(g,-14+hash(i*4.3)*28,-12+hash(i*9.1)*38,1.7,1,hash(i)*3);g.fill();}}
  else{g.beginPath();el(g,-9,4,2.5,14);C(g,"rgba(255,255,255,.35)");}
  g.restore();
  g.strokeStyle="#ff4f5e";g.lineWidth=3;g.lineCap="round";g.beginPath();g.moveTo(-5,-38);g.lineTo(-2,8);g.stroke();
  g.beginPath();el(g,17,-24,9,9);C(g,"#ff9f1c");g.beginPath();el(g,17,-24,7,7);C(g,"#ffd27a");
  g.strokeStyle="#ff9f1c";g.lineWidth=1;g.beginPath();for(let i=0;i<6;i++){const a=i/6*Math.PI*2;g.moveTo(17,-24);g.lineTo(17+Math.cos(a)*7,-24+Math.sin(a)*7);}g.stroke();}};}
function roll(over){return{eyes:[[-7,-9],[7,-9]],kind:"cartoon",es:5,mouth:[0,5,7],top:-28,
 sil(g){el(g,0,-4,22,22);rr(g,-34,-28,6,34,2);},
 detail(g){g.beginPath();rr(g,-34,-28,6,34,2);C(g,"#c9cbd6");g.beginPath();rr(g,-30,-7,30,5,2);C(g,"#a9adbd");
  const strip=p=>{g.lineCap="round";g.lineJoin="round";g.strokeStyle=INK;g.lineWidth=8;g.beginPath();p();g.stroke();g.strokeStyle="#fff";g.lineWidth=5;g.beginPath();p();g.stroke();};
  if(!over)strip(()=>{g.arc(0,-4,22,Math.PI*.5,Math.PI,false);g.lineTo(-22,32);});
  g.beginPath();el(g,0,-4,22,22);C(g,"#ffffff");g.strokeStyle="#dfe2ea";g.lineWidth=1.2;for(const r of[17,12]){g.beginPath();el(g,0,-4,r,r);g.stroke();}
  if(over)strip(()=>{g.arc(0,-4,22,-Math.PI*.5,0,false);g.lineTo(22,32);});}};}
function blind(up){return{eyes:[[-7,-2],[7,-2]],kind:"cartoon",es:5,mouth:[0,9,7],top:-36,
 sil(g){rr(g,-23,-28,46,56,4);rr(g,-26,-34,52,8,3);},
 detail(g){g.beginPath();rr(g,-23,-28,46,56,4);C(g,"#f4f4f7");
  g.save();g.beginPath();rr(g,-18,-23,36,46,2);g.clip();
  g.fillStyle="#8fd3ff";g.fillRect(-19,-24,38,48);g.beginPath();el(g,10,-12,5,5);C(g,"#ffd84a");g.beginPath();el(g,-8,15,8,3.5);el(g,0,14,6,3);C(g,"#fff");
  const h=up?6:47;g.fillStyle="#d8c7a0";g.fillRect(-19,-24,38,h);g.strokeStyle="#b9a57a";g.lineWidth=1;g.beginPath();for(let y=-20;y<-24+h;y+=4){g.moveTo(-19,y);g.lineTo(19,y);}g.stroke();
  if(!up){g.fillStyle="rgba(255,240,200,.85)";for(let y=-21;y<22;y+=4)for(let x=-14;x<16;x+=7)g.fillRect(x,y,1.2,1);}
  g.restore();
  g.beginPath();rr(g,-26,-34,52,8,3);C(g,"#e3e5ec");
  g.strokeStyle="#8a90a3";g.lineWidth=1.5;g.beginPath();g.moveTo(21,-26);g.lineTo(21,up?-4:18);g.stroke();}};}
Object.assign(OBJ,{
 chocD:chocBar(true),
 chocW:chocBar(false),
 crust:{eyes:[[-9,-1],[9,-1]],kind:"cartoon",es:6,mouth:[0,10,8],top:-24,
  sil(g){el(g,0,2,28,21);},
  detail(g){g.beginPath();el(g,0,2,28,21);C(g,"#b5682e");
   g.save();g.beginPath();el(g,0,2,28,21);g.clip();g.beginPath();el(g,-6,-6,22,12,-.2);C(g,"#cf803e");g.beginPath();el(g,6,19,26,9);C(g,"#94531f");g.restore();
   g.strokeStyle="#ecbf7a";g.lineWidth=3;g.lineCap="round";g.beginPath();for(const x of[-16,-2,12]){g.moveTo(x-4,-17);g.quadraticCurveTo(x+2,-16,x+6,-11);}g.stroke();
   g.fillStyle="rgba(255,255,255,.75)";for(const[x,y]of[[-19,5],[17,-6],[21,8],[-6,17],[4,-15]]){g.beginPath();el(g,x,y,1.3,1.3);g.fill();}}},
 crumb:{eyes:[[-9,-3],[9,-3]],kind:"cartoon",es:6,mouth:[0,9,8],top:-28,
  sil(g){for(let i=0;i<=56;i++){const a=i/56*Math.PI*2,r=R0*(.95+.08*Math.sin(a*7+.5));const x=Math.cos(a)*r*1.05,y=Math.sin(a)*r*.92;i?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#fbf1dc");
   g.fillStyle="#ead7ae";for(const[x,y,rx,ry]of[[-15,10,3,2],[14,12,2.5,2],[-4,18,2,1.5],[18,-4,2,2.5],[-19,-6,2,1.5],[4,-16,3,1.8],[-8,-17,1.8,1.4],[10,20,1.6,1.2]]){g.beginPath();el(g,x,y,rx,ry);g.fill();}
   g.beginPath();el(g,-10,-13,8,4,-.3);C(g,"rgba(255,255,255,.75)");}},
 eggLace:egg(true),
 eggPlain:egg(false),
 milk:{eyes:[[-7,-3],[7,-3]],kind:"cartoon",es:5,mouth:[0,6,7],top:-35,
  sil(g){rr(g,-17,-14,34,42,3);g.moveTo(-17,-14);g.lineTo(-12,-28);g.lineTo(12,-28);g.lineTo(17,-14);g.closePath();rr(g,-12,-33,24,6,1);},
  detail(g){g.beginPath();rr(g,-17,-14,34,42,3);C(g,"#f7f8fb");
   g.beginPath();g.moveTo(-17,-14);g.lineTo(-12,-28);g.lineTo(12,-28);g.lineTo(17,-14);g.closePath();C(g,"#e3e8f0");
   g.beginPath();rr(g,-12,-33,24,6,1);C(g,"#d2d8e3");
   g.beginPath();g.rect(-17,12,34,12);C(g,"#3d7bff");
   g.beginPath();g.moveTo(0,13);g.quadraticCurveTo(5,19,0,22);g.quadraticCurveTo(-5,19,0,13);C(g,"#fff");
   g.strokeStyle="#c9d0dc";g.lineWidth=1;g.beginPath();g.moveTo(0,-28);g.lineTo(0,-14);g.stroke();}},
 cereal:{eyes:[[-8,-15],[8,-15]],kind:"cartoon",es:5,mouth:[0,-6,7],top:-32,
  sil(g){rr(g,-19,-30,38,58,3);},
  detail(g){g.beginPath();rr(g,-19,-30,38,58,3);C(g,"#ff8a2a");
   g.beginPath();rr(g,-19,-30,38,9,3);C(g,"#ffcf33");
   g.beginPath();g.moveTo(-14,8);g.lineTo(14,8);g.quadraticCurveTo(13,22,0,23);g.quadraticCurveTo(-13,22,-14,8);g.closePath();C(g,"#fff");g.strokeStyle=INK;g.lineWidth=1.3;g.stroke();
   const cc=["#ff4f5e","#ffcf33","#5cc488","#3d7bff","#c76df0"];[[-9,6],[-3,4],[3,6],[9,5],[-6,1],[1,0],[7,1],[0,7]].forEach(([x,y],i)=>{g.beginPath();el(g,x,y,3,2.4);g.strokeStyle=cc[i%5];g.lineWidth=2;g.stroke();});}},
 waterFizz:bottle(true),
 waterFlat:bottle(false),
 wmelon:{eyes:[[-8,-6],[8,-6]],kind:"cartoon",es:5.5,mouth:[0,4,8],top:-17,
  sil(g){g.moveTo(-28,-14);g.lineTo(28,-14);g.arc(0,-14,28,0,Math.PI);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#3f9a3a");
   g.beginPath();g.moveTo(-25,-14);g.lineTo(25,-14);g.arc(0,-14,25,0,Math.PI);g.closePath();C(g,"#e6f5d0");
   g.beginPath();g.moveTo(-22,-14);g.lineTo(22,-14);g.arc(0,-14,22,0,Math.PI);g.closePath();C(g,"#ff4f5e");
   g.fillStyle=INK;for(const[x,y]of[[-14,-1],[12,0],[-4,7],[6,9],[-17,-9],[17,-8]]){g.beginPath();el(g,x,y,1.4,2.2,.2);g.fill();}}},
 melon:{eyes:[[-9,0],[9,0]],kind:"cartoon",es:6,mouth:[0,10,8],top:-24,
  sil(g){el(g,0,2,28,21);rr(g,24,-4,7,4,1.5);},
  detail(g){g.beginPath();el(g,0,2,28,21);C(g,"#8fbf4a");
   g.save();g.beginPath();el(g,0,2,28,21);g.clip();
   g.fillStyle="#5f8f34";for(let i=0;i<22;i++){const x=-26+hash(i*3.1)*52,y=-18+hash(i*7.7)*40;g.beginPath();el(g,x,y,2+hash(i)*2.5,1.4+hash(i*2)*1.6,hash(i*5)*3);g.fill();}
   g.beginPath();el(g,-8,-9,14,6,-.3);C(g,"rgba(255,255,255,.2)");g.restore();
   g.beginPath();rr(g,24,-4,7,4,1.5);C(g,"#7a5a2a");}},
 popSweet:popcorn(true),
 popSalt:popcorn(false),
 juicePulp:juice(true),
 juiceClear:juice(false),
 rollOver:roll(true),
 rollUnder:roll(false),
 blindUp:blind(true),
 blindDown:blind(false),
 sock:{eyes:[[-8,-14],[2,-14]],kind:"cartoon",es:4.8,mouth:[-3,-4,6],top:-32,
  sil(g){g.moveTo(-14,-30);g.lineTo(8,-30);g.lineTo(8,4);g.lineTo(18,8);g.quadraticCurveTo(30,12,27,22);g.quadraticCurveTo(23,30,8,28);g.lineTo(-4,26);g.quadraticCurveTo(-14,24,-14,12);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#ffffff");
   g.save();g.beginPath();this.sil(g);g.clip();
   g.fillStyle="#3d7bff";for(const y of[-20,-8,4,16])g.fillRect(-16,y,50,4);
   g.fillStyle="#ff4f5e";for(const y of[-14,-2,10,22])g.fillRect(-16,y,50,2);
   g.beginPath();el(g,-10,24,8,7);C(g,"#ffcf33");g.beginPath();el(g,26,18,7,8);C(g,"#ffcf33");
   g.fillStyle="#ffcf33";g.fillRect(-16,-31,26,6);g.restore();}}
});

/* ===== tanda 3: ocio, xente e «que é peor?» ===== */
const SPARK=(g,x,y,r)=>{g.strokeStyle="#fff";g.lineWidth=2;g.lineCap="round";g.beginPath();g.moveTo(x-r,y);g.lineTo(x+r,y);g.moveTo(x,y-r);g.lineTo(x,y+r);g.stroke();};
function steam(g,xs,y0,col){g.strokeStyle=col||"rgba(255,255,255,.95)";g.lineWidth=2.2;g.lineCap="round";for(const x of xs){g.beginPath();g.moveTo(x,y0);g.quadraticCurveTo(x+4,y0-4,x,y0-8);g.quadraticCurveTo(x-4,y0-12,x,y0-16);g.stroke();}}
Object.assign(OBJ,{
 tvSub:{eyes:[[-9,-7],[9,-7]],kind:"cartoon",es:5.5,mouth:[0,2,6],top:-26,
  sil(g){rr(g,-28,-22,56,42,9);rr(g,-21,18,9,7,2);rr(g,12,18,9,7,2);},
  detail(g){g.strokeStyle=INK;g.lineWidth=2.6;g.lineCap="round";g.beginPath();g.moveTo(-5,-22);g.lineTo(-13,-34);g.moveTo(5,-22);g.lineTo(13,-34);g.stroke();
   g.beginPath();el(g,-13,-35,2.6,2.6);el(g,13,-35,2.6,2.6);C(g,"#ffcf33");
   g.beginPath();rr(g,-28,-22,56,42,9);C(g,"#ff8a3d");g.beginPath();rr(g,-21,18,9,7,2);rr(g,12,18,9,7,2);C(g,"#b85a22");
   g.beginPath();rr(g,-23,-17,46,31,6);C(g,"#2b2f55");
   g.save();g.beginPath();rr(g,-23,-17,46,31,6);g.clip();g.beginPath();el(g,-12,-14,20,9,-.3);C(g,"rgba(255,255,255,.12)");g.restore();
   g.fillStyle="#ffe36a";g.beginPath();rr(g,-16,7,32,2.6,1.3);rr(g,-11,11,22,2.6,1.3);g.fill();}},
 mic:{eyes:[[-6,-14],[6,-14]],kind:"cartoon",es:5,mouth:[0,-4,6],top:-34,
  sil(g){el(g,0,-12,17,21);rr(g,-3.5,8,7,16,2);el(g,0,26,15,4.5);},
  detail(g){g.beginPath();rr(g,-3.5,8,7,16,2);C(g,"#6b7088");g.beginPath();el(g,0,26,15,4.5);C(g,"#3f4358");
   g.beginPath();el(g,0,-12,17,21);C(g,"#c9ced8");
   g.save();g.beginPath();el(g,0,-12,17,21);g.clip();g.strokeStyle="#a3a9b8";g.lineWidth=1;g.beginPath();for(let k=-30;k<20;k+=5){g.moveTo(-18,k);g.lineTo(18,k+10);g.moveTo(18,k);g.lineTo(-18,k+10);}g.stroke();
   g.fillStyle="#ff4f5e";g.fillRect(-18,2,36,6);g.beginPath();el(g,-7,-24,5,8,-.3);C(g,"rgba(255,255,255,.55)");g.restore();}},
 die:{eyes:[[-8,-4],[8,-4]],kind:"cartoon",es:5.5,mouth:[0,9,8],top:-26,
  sil(g){rr(g,-24,-24,48,48,10);},
  detail(g){g.beginPath();rr(g,-24,-24,48,48,10);C(g,"#ffffff");
   g.save();g.beginPath();rr(g,-24,-24,48,48,10);g.clip();g.beginPath();g.moveTo(24,-24);g.lineTo(24,24);g.lineTo(-24,24);g.lineTo(-18,18);g.lineTo(18,18);g.lineTo(18,-18);g.closePath();C(g,"#dde3ef");g.restore();
   for(const[x,y]of[[-14,-14],[14,-14],[-14,14],[14,14]]){g.beginPath();el(g,x,y,3.6,3.6);C(g,"#ff4f5e");}}},
 pad:{eyes:[[-5,-4],[5,-4]],kind:"cartoon",es:4.4,mouth:[0,6,5],top:-17,
  sil(g){el(g,-15,4,15,14);el(g,15,4,15,14);rr(g,-20,-13,40,22,9);},
  detail(g){g.beginPath();el(g,-15,4,15,14);el(g,15,4,15,14);rr(g,-20,-13,40,22,9);C(g,"#7c5cff");
   g.beginPath();el(g,-15,10,11,6);el(g,15,10,11,6);C(g,"#6142e0");
   g.fillStyle="#fff";g.fillRect(-21,-1,12,4);g.fillRect(-17,-5,4,12);
   [[16,-3,"#ffcf33"],[21,2,"#ff4f5e"],[11,2,"#3fbf7f"],[16,7,"#3d7bff"]].forEach(([x,y,c])=>{g.beginPath();el(g,x,y,2.6,2.6);C(g,c);});}},
 speech:{eyes:[[-9,-6],[9,-6]],kind:"cartoon",es:5.5,mouth:[0,6,9],top:-28,
  sil(g){el(g,0,-4,28,21);g.moveTo(-10,13);g.lineTo(-20,29);g.lineTo(3,15);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#ffffff");
   g.save();g.beginPath();el(g,0,-4,28,21);g.clip();g.beginPath();el(g,6,14,30,10);C(g,"#dfe9ff");g.restore();
   g.strokeStyle="#3d7bff";g.lineWidth=2.2;g.lineCap="round";g.beginPath();g.arc(30,-18,5,-0.9,0.3);g.moveTo(33,-27);g.arc(30,-18,10,-1.1,0.4);g.stroke();}},
 cactus:{eyes:[[-5,-10],[5,-10]],kind:"cartoon",es:4.4,mouth:[0,0,6],top:-36,
  sil(g){rr(g,-11,-30,22,52,11);rr(g,-27,-12,10,20,5);rr(g,-22,0,14,8,4);rr(g,17,-20,10,20,5);rr(g,8,-8,14,8,4);rr(g,-17,16,34,13,3);},
  detail(g){g.beginPath();rr(g,-11,-30,22,52,11);rr(g,-27,-12,10,20,5);rr(g,-22,0,14,8,4);rr(g,17,-20,10,20,5);rr(g,8,-8,14,8,4);C(g,"#4fae5a");
   g.strokeStyle="#3a8f46";g.lineWidth=1.5;g.beginPath();g.moveTo(-5,-26);g.lineTo(-5,16);g.moveTo(5,-26);g.lineTo(5,16);g.stroke();
   g.strokeStyle="#fff";g.lineWidth=1.3;g.lineCap="round";g.beginPath();for(const[x,y,dx]of[[-11,-20,-4],[11,-16,4],[-11,8,-4],[11,10,4],[-27,-6,-4],[27,-12,4],[0,-30,0]]){g.moveTo(x,y);g.lineTo(x+dx,y-(dx?2:4));}g.stroke();
   g.beginPath();el(g,0,-32,5,3);el(g,-4,-31,3,3);el(g,4,-31,3,3);C(g,"#ff7fb0");
   g.beginPath();rr(g,-17,16,34,13,3);C(g,"#e2834a");g.beginPath();rr(g,-19,15,38,5,2);C(g,"#c8662f");}},
 candy:{eyes:[[-6,-3],[6,-3]],kind:"cartoon",es:5,mouth:[0,7,7],top:-18,
  sil(g){el(g,0,0,19,15);g.moveTo(-15,0);g.lineTo(-33,-13);g.lineTo(-30,0);g.lineTo(-33,13);g.closePath();g.moveTo(15,0);g.lineTo(33,-13);g.lineTo(30,0);g.lineTo(33,13);g.closePath();},
  detail(g){g.beginPath();g.moveTo(-15,0);g.lineTo(-33,-13);g.lineTo(-30,0);g.lineTo(-33,13);g.closePath();g.moveTo(15,0);g.lineTo(33,-13);g.lineTo(30,0);g.lineTo(33,13);g.closePath();C(g,"#ffd447");
   g.strokeStyle="#e8a91c";g.lineWidth=1.2;g.beginPath();g.moveTo(-17,0);g.lineTo(-30,-8);g.moveTo(-17,0);g.lineTo(-30,8);g.moveTo(17,0);g.lineTo(30,-8);g.moveTo(17,0);g.lineTo(30,8);g.stroke();
   g.beginPath();el(g,0,0,19,15);C(g,"#ff8fb8");
   g.save();g.beginPath();el(g,0,0,19,15);g.clip();g.fillStyle="#fff";for(let x=-30;x<30;x+=10){g.beginPath();g.moveTo(x,-16);g.lineTo(x+4,-16);g.lineTo(x+14,16);g.lineTo(x+10,16);g.closePath();g.fill();}
   g.beginPath();el(g,-7,-8,6,3,-.3);C(g,"rgba(255,255,255,.7)");g.restore();}},
 duck:{eyes:[[-10,-15],[-2,-15]],kind:"dot",es:4,mouth:[-18,-6,4],top:-26,
  sil(g){el(g,3,10,24,15);el(g,-6,-12,13,12);el(g,-21,-9,9,4.5);},
  detail(g){g.beginPath();el(g,3,10,24,15);el(g,-6,-12,13,12);C(g,"#ffd447");
   g.beginPath();el(g,8,7,12,7,-.25);C(g,"#f2b632");g.beginPath();el(g,-21,-9,9,4.5);C(g,"#ff8a2a");
   g.beginPath();el(g,-10,-20,4,2.4,-.4);C(g,"rgba(255,255,255,.8)");g.beginPath();el(g,8,22,20,4);C(g,"#e8a91c");}},
 car:{eyes:[[-17,3],[17,3]],kind:"cartoon",es:5.5,mouth:[0,11,10],top:-28,
  sil(g){rr(g,-29,-8,58,25,9);rr(g,-19,-24,38,20,8);el(g,-18,19,7,7);el(g,18,19,7,7);},
  detail(g){g.beginPath();el(g,-18,19,7,7);el(g,18,19,7,7);C(g,"#2a2a35");g.beginPath();el(g,-18,19,3,3);el(g,18,19,3,3);C(g,"#9aa0b4");
   g.beginPath();rr(g,-29,-8,58,25,9);rr(g,-19,-24,38,20,8);C(g,"#ff4f5e");
   g.beginPath();rr(g,-15,-20,30,12,5);C(g,"#bfe6ff");g.beginPath();g.moveTo(-10,-20);g.lineTo(-4,-20);g.lineTo(-10,-8);g.lineTo(-14,-8);g.closePath();C(g,"rgba(255,255,255,.75)");
   g.beginPath();rr(g,-29,9,58,5,2);C(g,"#d6323f");g.beginPath();rr(g,-30,13,60,4,2);C(g,"#c9ced8");}},
 trophy:{eyes:[[-7,-15],[7,-15]],kind:"cartoon",es:5,mouth:[0,-5,7],top:-30,
  sil(g){g.moveTo(-19,-26);g.lineTo(19,-26);g.quadraticCurveTo(19,2,0,4);g.quadraticCurveTo(-19,2,-19,-26);g.closePath();el(g,-21,-16,7,9);el(g,21,-16,7,9);rr(g,-4,2,8,13,2);rr(g,-15,14,30,11,3);},
  detail(g){g.beginPath();el(g,-21,-16,7,9);el(g,21,-16,7,9);C(g,"#d99a1f");g.strokeStyle="#ffc531";g.lineWidth=2;g.beginPath();el(g,-21,-16,3.5,5.5);el(g,21,-16,3.5,5.5);g.stroke();
   g.beginPath();g.moveTo(-19,-26);g.lineTo(19,-26);g.quadraticCurveTo(19,2,0,4);g.quadraticCurveTo(-19,2,-19,-26);g.closePath();C(g,"#ffc531");
   g.save();g.clip();g.beginPath();el(g,12,-6,10,22);C(g,"#e8a91c");g.beginPath();el(g,-11,-16,4,9);C(g,"#fff2a8");g.restore();
   g.beginPath();rr(g,-4,2,8,13,2);C(g,"#e8a91c");g.beginPath();rr(g,-15,14,30,11,3);C(g,"#8a5a33");g.beginPath();rr(g,-9,17,18,5,1);C(g,"#ffc531");}},
 dove:{eyes:[[9,-13],[18,-13]],kind:"dot",es:4.2,mouth:[14,-3,5],top:-26,
  sil(g){el(g,-2,6,21,14);el(g,13,-9,13,12);g.moveTo(-18,2);g.lineTo(-34,-6);g.lineTo(-31,12);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#ffffff");
   g.beginPath();el(g,-5,0,15,9,-.35);C(g,"#e3ebf6");g.strokeStyle="#b9c6da";g.lineWidth=1.2;g.beginPath();g.moveTo(-14,4);g.lineTo(-2,-2);g.moveTo(-12,8);g.lineTo(2,2);g.stroke();
   g.beginPath();g.moveTo(25,-11);g.lineTo(33,-7);g.lineTo(25,-4);g.closePath();C(g,"#ff8a2a");g.beginPath();el(g,8,-6,3,2);el(g,20,-6,3,2);C(g,"rgba(255,140,160,.45)");
   g.strokeStyle="#3f9a3a";g.lineWidth=2;g.beginPath();g.moveTo(30,-7);g.quadraticCurveTo(35,-2,37,6);g.stroke();
   g.fillStyle="#5fae5a";for(const[x,y,r]of[[33,-3,.6],[36,1,-.5],[37,6,.6]]){g.beginPath();el(g,x,y,3.2,1.6,r);g.fill();}}},
 hicBubble:{eyes:[[-8,-3],[8,-3]],kind:"cartoon",es:6,mouth:[0,9,8],top:-28,
  sil(g){el(g,0,0,24,24);el(g,21,-25,6,6);el(g,29,-36,4,4);},
  detail(g){g.beginPath();this.sil(g);C(g,"#bfe9ff");
   g.save();g.beginPath();el(g,0,0,24,24);g.clip();g.beginPath();el(g,6,10,22,16);C(g,"#9fd6f7");g.beginPath();el(g,-14,14,6,4,-.5);C(g,"#ffd6f5");g.restore();
   g.strokeStyle="rgba(255,255,255,.95)";g.lineWidth=3;g.lineCap="round";g.beginPath();g.arc(0,0,18,Math.PI*1.1,Math.PI*1.45);g.stroke();
   g.beginPath();el(g,19,-27,2,2);C(g,"#fff");}},
 nose:{eyes:[[-7,-6],[7,-6]],kind:"cartoon",es:4.6,mouth:[0,13,5],top:-32,
  sil(g){g.moveTo(-9,-28);g.quadraticCurveTo(0,-34,9,-28);g.lineTo(16,0);g.lineTo(-16,0);g.closePath();el(g,-15,9,11,10);el(g,15,9,11,10);el(g,0,5,15,14);},
  detail(g){g.beginPath();this.sil(g);C(g,"#f2c2a0");
   g.beginPath();el(g,0,5,11,9);C(g,"#ff9f8a");g.beginPath();el(g,-5,-18,2.5,7,.15);C(g,"rgba(255,255,255,.5)");
   g.strokeStyle="#d9987a";g.lineWidth=1.6;g.beginPath();g.arc(-15,9,9,Math.PI*.9,Math.PI*1.55);g.moveTo(24,9);g.arc(15,9,9,0,-Math.PI*.55,true);g.stroke();
   g.beginPath();el(g,-11,14,4.5,3,.3);el(g,11,14,4.5,3,-.3);C(g,"#8a4a3a");
   g.strokeStyle="#ffd23f";g.lineWidth=2;g.lineCap="round";g.beginPath();g.moveTo(-26,-10);g.lineTo(-32,-14);g.moveTo(26,-10);g.lineTo(32,-14);g.moveTo(-27,-2);g.lineTo(-34,-2);g.moveTo(27,-2);g.lineTo(34,-2);g.stroke();}},
 croqueta:{eyes:[[-9,-2],[9,-2]],kind:"cartoon",es:5.5,mouth:[0,8,8],top:-20,
  sil(g){el(g,0,2,29,17);},
  detail(g){steam(g,[-10,0,10],-17);g.beginPath();el(g,0,2,29,17);C(g,"#d9933e");
   g.save();g.beginPath();el(g,0,2,29,17);g.clip();g.beginPath();el(g,4,14,30,8);C(g,"#b8722c");g.beginPath();el(g,-8,-8,16,5,-.15);C(g,"#f2c27a");
   for(let i=0;i<34;i++){g.fillStyle=i%2?"#a86426":"#f6d08c";g.fillRect(-27+hash(i*3.7)*54,-13+hash(i*8.1)*30,1.6,1.6);}g.restore();}},
 tooth:{eyes:[[-8,-12],[8,-12]],kind:"cartoon",es:5,mouth:[0,-2,8],top:-28,
  sil(g){g.moveTo(-22,-14);g.bezierCurveTo(-22,-30,-6,-30,0,-23);g.bezierCurveTo(6,-30,22,-30,22,-14);g.bezierCurveTo(22,0,18,8,14,26);g.bezierCurveTo(10,30,6,22,4,12);g.bezierCurveTo(2,8,-2,8,-4,12);g.bezierCurveTo(-6,22,-10,30,-14,26);g.bezierCurveTo(-18,8,-22,0,-22,-14);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#ffffff");
   g.save();g.beginPath();this.sil(g);g.clip();g.beginPath();el(g,16,4,10,30);C(g,"#e2e8f3");g.beginPath();el(g,-12,-20,4,6,-.4);C(g,"#ffffff");g.restore();
   g.fillStyle="#ff7f9a";for(const x of[-6,0,6]){g.beginPath();g.moveTo(x-2.5,16);g.lineTo(x+2.5,16);g.lineTo(x,21);g.closePath();g.fill();}}},
 paper:{eyes:[[-6,-8],[8,-8]],kind:"cartoon",es:5,mouth:[1,4,7],top:-30,
  sil(g){g.moveTo(-20,-28);g.lineTo(12,-28);g.lineTo(22,-18);g.lineTo(22,28);g.lineTo(-20,28);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#ffffff");
   g.strokeStyle="#9cc3f2";g.lineWidth=1;g.beginPath();for(let y=-16;y<26;y+=6){g.moveTo(-18,y);g.lineTo(20,y);}g.stroke();
   g.strokeStyle="#ff7f8a";g.beginPath();g.moveTo(-13,-28);g.lineTo(-13,28);g.stroke();
   g.beginPath();g.moveTo(12,-28);g.lineTo(12,-18);g.lineTo(22,-18);g.closePath();C(g,"#dfe5ee");g.strokeStyle=INK;g.lineWidth=1.4;g.stroke();
   star(g,26,6,4.5,"#fff7c2");}},
 table:{eyes:[[-8,0],[8,0]],kind:"cartoon",es:4.5,mouth:[0,7,6],top:-22,
  sil(g){rr(g,-31,-18,62,12,3);rr(g,-24,-6,48,16,2);rr(g,-26,-6,8,32,2);rr(g,18,-6,8,32,2);},
  detail(g){g.beginPath();rr(g,-26,-6,8,32,2);rr(g,18,-6,8,32,2);C(g,"#a8642c");
   g.beginPath();rr(g,-24,-6,48,16,2);C(g,"#c8823f");
   g.beginPath();rr(g,-31,-18,62,12,3);C(g,"#e0a35e");g.strokeStyle="#c8823f";g.lineWidth=1.2;g.beginPath();g.moveTo(-26,-14);g.quadraticCurveTo(0,-11,24,-14);g.moveTo(-20,-10);g.quadraticCurveTo(4,-8,28,-10);g.stroke();
   star(g,32,-20,5,"#fff7c2");}},
 pen:{eyes:[[-5,-12],[5,-12]],kind:"cartoon",es:4.2,mouth:[0,-3,5],top:-32,
  sil(g){rr(g,-11,-30,22,44,8);g.moveTo(-9,12);g.lineTo(9,12);g.lineTo(0,30);g.closePath();rr(g,5,-29,5,20,2.5);},
  detail(g){g.beginPath();g.moveTo(-9,12);g.lineTo(9,12);g.lineTo(0,30);g.closePath();C(g,"#c9ced8");g.beginPath();el(g,0,29,1.6,1.6);C(g,INK);
   g.beginPath();rr(g,-11,-30,22,44,8);C(g,"#3d7bff");g.beginPath();rr(g,-11,2,22,12,4);C(g,"#2a4fae");
   g.beginPath();rr(g,-4,4,8,8,2);C(g,"#e8eef9");
   g.beginPath();rr(g,5,-29,5,20,2.5);C(g,"#d7dbe5");g.beginPath();el(g,-6,-22,2,5);C(g,"rgba(255,255,255,.5)");
   g.strokeStyle="#9aa3b5";g.lineWidth=1.4;g.lineCap="round";g.beginPath();g.moveTo(4,34);g.quadraticCurveTo(10,30,14,36);g.stroke();}},
 pencil:{eyes:[[-5,-6],[5,-6]],kind:"cartoon",es:4.2,mouth:[0,4,5],top:-32,
  sil(g){rr(g,-11,-16,22,38,2);g.moveTo(-11,-15);g.lineTo(11,-15);g.lineTo(6,-28);g.lineTo(-6,-28);g.closePath();rr(g,-11,20,22,10,4);},
  detail(g){g.beginPath();rr(g,-11,20,22,10,4);C(g,"#ff9fb8");g.beginPath();g.rect(-11,18,22,5);C(g,"#c9ced8");
   g.beginPath();rr(g,-11,-16,22,38,2);C(g,"#ffcf33");g.fillStyle="#e8a91c";g.fillRect(-4,-16,2,36);g.fillRect(3,-16,2,36);
   g.beginPath();g.moveTo(-11,-15);g.lineTo(11,-15);g.lineTo(6,-28);g.lineTo(-6,-28);g.closePath();C(g,"#f2c27a");
   g.beginPath();rr(g,-3.5,-30,7,4,1);C(g,"#3a3a48");
   g.fillStyle="#3a3a48";for(const[x,y]of[[-9,-33],[8,-34],[12,-29]])g.fillRect(x,y,2,2);}},
 chips:{eyes:[[-8,-10],[8,-10]],kind:"cartoon",es:5,mouth:[0,0,7],top:-28,
  sil(g){g.moveTo(-22,-24);g.lineTo(22,-24);g.quadraticCurveTo(27,0,22,26);g.lineTo(-22,26);g.quadraticCurveTo(-27,0,-22,-24);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#ff4f5e");
   g.save();g.beginPath();this.sil(g);g.clip();g.fillStyle="#d6323f";g.fillRect(-30,-26,60,6);g.fillRect(-30,20,60,7);
   g.strokeStyle="rgba(255,255,255,.5)";g.lineWidth=1;g.beginPath();for(let x=-22;x<24;x+=4){g.moveTo(x,-25);g.lineTo(x,-20);g.moveTo(x,21);g.lineTo(x,26);}g.stroke();
   g.beginPath();el(g,-15,-6,3,14);C(g,"rgba(255,255,255,.25)");g.restore();
   g.beginPath();el(g,0,12,12,6.5);C(g,"#ffd447");g.fillStyle="#e8a91c";for(const[x,y]of[[-5,11],[3,13],[6,9]]){g.beginPath();el(g,x,y,3.5,2.2,.4);g.fill();}
   g.fillStyle="#ffd447";for(const[x,y,r]of[[-14,-31,.5],[2,-34,-.4],[15,-30,.9]]){g.beginPath();el(g,x,y,4,2.6,r);g.fill();g.strokeStyle=INK;g.lineWidth=1.2;g.stroke();}}},
 ramen:{eyes:[[-9,6],[9,6]],kind:"cartoon",es:5,mouth:[0,15,7],top:-14,
  sil(g){g.moveTo(-28,-3);g.lineTo(28,-3);g.quadraticCurveTo(26,25,0,27);g.quadraticCurveTo(-26,25,-28,-3);g.closePath();el(g,0,-4,27,7);},
  detail(g){g.strokeStyle="#8a5a33";g.lineWidth=3;g.lineCap="round";g.beginPath();g.moveTo(6,-4);g.lineTo(26,-36);g.moveTo(12,-3);g.lineTo(32,-33);g.stroke();
   g.strokeStyle="#ffd27a";g.lineWidth=2;g.beginPath();for(const dx of[0,3,6]){g.moveTo(16+dx,-20);g.quadraticCurveTo(12+dx,-12,16+dx,-5);}g.stroke();
   g.beginPath();el(g,0,-4,27,7);C(g,"#f2b06a");g.strokeStyle="#ffd27a";g.lineWidth=1.6;g.beginPath();for(const x of[-18,-10,-2]){g.moveTo(x,-6);g.quadraticCurveTo(x+3,-2,x+6,-5);}g.stroke();
   g.beginPath();el(g,-14,-5,5,3.5);C(g,"#fff");g.beginPath();el(g,-14,-5,2.4,2);C(g,"#ffb51e");
   g.beginPath();g.moveTo(-28,-3);g.lineTo(28,-3);g.quadraticCurveTo(26,25,0,27);g.quadraticCurveTo(-26,25,-28,-3);g.closePath();C(g,"#ff4f5e");
   g.save();g.clip();g.fillStyle="#fff";g.fillRect(-30,0,60,3);for(let x=-24;x<26;x+=8){g.beginPath();el(g,x,20,2,2);g.fill();}g.restore();}},
 chalk:{eyes:[[-9,-6],[9,-6]],kind:"cartoon",es:5,mouth:[0,5,8],top:-26,
  sil(g){rr(g,-29,-23,58,42,4);rr(g,-25,18,50,5,2);},
  detail(g){g.beginPath();rr(g,-29,-23,58,42,4);C(g,"#b5733a");g.beginPath();rr(g,-25,-19,50,34,2);C(g,"#2f5a47");
   g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=1.4;g.lineCap="round";g.beginPath();g.moveTo(-20,-14);g.lineTo(-12,-14);g.moveTo(-20,-10);g.lineTo(-14,-10);g.moveTo(12,8);g.lineTo(20,8);g.stroke();
   g.strokeStyle="rgba(255,255,255,.85)";g.lineWidth=1.6;g.beginPath();for(const x of[10,14,18]){g.moveTo(x,-16);g.quadraticCurveTo(x+2,-8,x-1,0);}g.stroke();
   g.beginPath();rr(g,-25,18,50,5,2);C(g,"#8a5a33");g.beginPath();rr(g,-16,15,9,3,1);C(g,"#fff");}},
 fork:{eyes:[[-6,-5],[6,-5]],kind:"cartoon",es:4,mouth:[0,2,5],top:-34,
  sil(g){rr(g,-5,2,10,30,5);rr(g,-15,-15,30,20,8);for(const x of[-13,-5.5,2,9.5])rr(g,x,-31,4,19,2);},
  detail(g){g.beginPath();this.sil(g);C(g,"#d7dbe5");
   g.save();g.beginPath();this.sil(g);g.clip();g.beginPath();g.rect(4,-32,12,66);C(g,"#aeb4c3");g.beginPath();el(g,-9,-10,2.4,6);C(g,"#ffffff");g.restore();
   g.strokeStyle="#ffd23f";g.lineWidth=2;g.lineCap="round";g.beginPath();g.moveTo(-21,-26);g.lineTo(-27,-31);g.moveTo(21,-26);g.lineTo(27,-31);g.moveTo(-22,-17);g.lineTo(-29,-17);g.moveTo(22,-17);g.lineTo(29,-17);g.stroke();}}
});
/* ===== tanda 4: roupa, pasta e cubertos ===== */
function shirt(o){const w=o.w||1,lg=o.sleeve==="long";
 const R=[[6,-22],[16*w,-20]].concat(lg?[[27*w,-12],[30*w,22],[21*w,22],[16*w,-2]]:[[29*w,-8],[23*w,-1],[16*w,-8]]).concat([[16*w,26]]);
 const path=g=>{g.moveTo(-6,-22);g.quadraticCurveTo(0,-15,6,-22);R.slice(1).forEach(([x,y])=>g.lineTo(x,y));R.slice(1).reverse().forEach(([x,y])=>g.lineTo(-x,y));g.closePath();};
 return{eyes:[[-6,-5],[6,-5]],kind:"cartoon",es:5,mouth:[0,5,7],top:o.hood?-36:-28,
  sil(g){if(o.hood)el(g,0,-25,13,10);path(g);},
  detail(g){if(o.hood){g.beginPath();el(g,0,-25,13,10);C(g,o.dark);g.beginPath();el(g,0,-23,8,6);C(g,"#2a2540");}
   g.beginPath();path(g);C(g,o.col);
   g.save();g.beginPath();path(g);g.clip();
   if(o.pat==="stripes"){g.fillStyle=o.pc;for(let y=-20;y<30;y+=7)g.fillRect(-40,y,80,3.5);}
   else if(o.pat==="plaid"){g.fillStyle=o.pc;for(let x=-36;x<40;x+=10)g.fillRect(x,-30,4,60);for(let y=-24;y<30;y+=10)g.fillRect(-40,y,80,4);g.fillStyle="rgba(255,255,255,.35)";for(let x=-33;x<40;x+=10)g.fillRect(x,-30,1,60);}
   else if(o.pat==="dots"){g.fillStyle=o.pc;for(let y=-20,r=0;y<30;y+=8,r++)for(let x=-36+(r%2)*5;x<40;x+=10){g.beginPath();el(g,x,y,2.4,2.4);g.fill();}}
   else if(o.pat==="flowers"){for(const[x,y]of[[-11,-14],[10,-16],[-2,16],[13,12],[-14,6],[24,-6],[-24,-6],[2,-2]]){g.fillStyle=o.pc;for(let k=0;k<5;k++){const a=k/5*Math.PI*2;g.beginPath();el(g,x+Math.cos(a)*3,y+Math.sin(a)*3,2.3,2.3);g.fill();}g.beginPath();el(g,x,y,1.6,1.6);C(g,"#ffcf33");}}
   g.fillStyle="rgba(27,23,48,.12)";g.fillRect(8*w,-24,30,52);
   g.fillStyle=o.dark;g.fillRect(-40,22,80,5);if(lg){g.fillRect(19*w,18,14,5);g.fillRect(-33*w,18,14,5);}
   g.restore();
   if(o.collar){g.beginPath();g.moveTo(-7,-22);g.lineTo(-1,-13);g.lineTo(-10,-15);g.closePath();g.moveTo(7,-22);g.lineTo(1,-13);g.lineTo(10,-15);g.closePath();C(g,"#fff");g.strokeStyle=INK;g.lineWidth=1.2;g.stroke();}
   else{g.strokeStyle=o.dark;g.lineWidth=2.5;g.beginPath();g.moveTo(-6,-21);g.quadraticCurveTo(0,-14,6,-21);g.stroke();}
   if(o.hood){g.strokeStyle="#fff";g.lineWidth=1.4;g.beginPath();g.moveTo(-3,-17);g.lineTo(-4,-9);g.moveTo(3,-17);g.lineTo(4,-9);g.stroke();g.beginPath();rr(g,-10,10,20,8,3);C(g,o.dark);}}};}
function pants(col,dark,side){return{eyes:[[-6,-12],[6,-12]],kind:"cartoon",es:4.6,mouth:[0,-4,6],top:-30,
 sil(g){rr(g,-16,-27,32,9,2);g.moveTo(-16,-20);g.lineTo(16,-20);g.lineTo(18,28);g.lineTo(3,28);g.lineTo(0,2);g.lineTo(-3,28);g.lineTo(-18,28);g.closePath();},
 detail(g){g.beginPath();g.moveTo(-16,-20);g.lineTo(16,-20);g.lineTo(18,28);g.lineTo(3,28);g.lineTo(0,2);g.lineTo(-3,28);g.lineTo(-18,28);g.closePath();C(g,col);
  g.save();g.clip();g.fillStyle="rgba(27,23,48,.15)";g.fillRect(8,-22,14,52);
  if(side){g.fillStyle="#fff";g.fillRect(-18,-20,3,50);g.fillRect(15,-20,3,50);}
  else{g.strokeStyle="#ff9f3c";g.lineWidth=1;g.setLineDash([2,2]);g.beginPath();g.moveTo(-15,-17);g.quadraticCurveTo(-14,-14,-11,-17);g.moveTo(15,-17);g.quadraticCurveTo(14,-14,11,-17);g.moveTo(0,-1);g.lineTo(0,2);g.moveTo(-14,10);g.lineTo(-14,24);g.moveTo(14,10);g.lineTo(14,24);g.stroke();g.setLineDash([]);}
  g.fillStyle=dark;g.fillRect(-20,24,40,4);g.restore();
  g.beginPath();rr(g,-16,-27,32,9,2);C(g,dark);
  if(side){g.strokeStyle="#fff";g.lineWidth=1.4;g.beginPath();g.moveTo(-2,-19);g.lineTo(-3,-17);g.moveTo(2,-19);g.lineTo(3,-17);g.stroke();}
  else{g.beginPath();rr(g,-2,-25,4,5,1);C(g,"#c9ced8");g.fillStyle="#1f3d6e";for(const x of[-11,7])g.fillRect(x,-27,3,9);}}};}
function shoe(velcro){const col=velcro?"#3fbf7f":"#ff4f5e",dk=velcro?"#2a8f5c":"#d6323f";
 const up=g=>{g.moveTo(-26,12);g.quadraticCurveTo(-27,-14,-8,-16);g.lineTo(2,-16);g.quadraticCurveTo(9,-3,25,1);g.quadraticCurveTo(31,4,29,12);g.closePath();};
 return{eyes:[[-15,-4],[-5,-4]],kind:"cartoon",es:4.4,mouth:[-10,4,6],top:-20,
 sil(g){up(g);rr(g,-29,9,60,9,4);},
 detail(g){g.beginPath();up(g);C(g,"#ffffff");
  g.save();g.beginPath();up(g);g.clip();g.beginPath();g.moveTo(-30,4);g.quadraticCurveTo(0,-2,32,6);g.lineTo(32,14);g.lineTo(-30,14);g.closePath();C(g,col);
  g.beginPath();el(g,-24,-6,6,14);C(g,dk);g.restore();
  if(velcro){for(const[x,y]of[[2,-11],[9,-5]]){g.save();g.translate(x,y);g.rotate(.45);g.beginPath();rr(g,-4,-7,8,14,2);C(g,dk);g.strokeStyle=INK;g.lineWidth=1.2;g.stroke();g.restore();}}
  else{g.strokeStyle=INK;g.lineWidth=1.5;g.lineCap="round";g.beginPath();for(const[x,y]of[[1,-13],[5,-8],[9,-4]]){g.moveTo(x-3,y-3);g.lineTo(x+3,y+3);g.moveTo(x+3,y-3);g.lineTo(x-3,y+3);}g.stroke();
   g.strokeStyle="#fff";g.lineWidth=1.8;g.beginPath();g.moveTo(0,-15);g.quadraticCurveTo(-6,-24,-1,-25);g.moveTo(0,-15);g.quadraticCurveTo(7,-23,3,-26);g.stroke();g.strokeStyle=INK;g.lineWidth=1;g.stroke();}
  g.beginPath();rr(g,-29,9,60,9,4);C(g,"#f4efe6");g.fillStyle="#d9d2c4";for(let x=-26;x<28;x+=5)g.fillRect(x,15,2.4,3);}};}
function umbrella(fold){
 if(fold)return{eyes:[[-5,-5],[5,-5]],kind:"cartoon",es:3.8,mouth:[0,3,4],top:-34,
  sil(g){g.moveTo(0,-32);g.quadraticCurveTo(13,-6,11,12);g.lineTo(-11,12);g.quadraticCurveTo(-13,-6,0,-32);g.closePath();rr(g,-3.5,10,7,16,3);},
  detail(g){g.beginPath();rr(g,-3.5,10,7,16,3);C(g,"#3a3a48");
   g.beginPath();g.moveTo(0,-32);g.quadraticCurveTo(13,-6,11,12);g.lineTo(-11,12);g.quadraticCurveTo(-13,-6,0,-32);g.closePath();C(g,"#8e5bd6");
   g.save();g.clip();g.fillStyle="#6f42b8";g.beginPath();g.moveTo(0,-32);g.quadraticCurveTo(4,-6,5,14);g.lineTo(14,14);g.lineTo(14,-32);g.closePath();g.fill();g.restore();
   g.beginPath();rr(g,-12,6,24,5,2);C(g,"#ffcf33");g.beginPath();el(g,8,8.5,2,2);C(g,"#fff");}};
 const can=g=>{g.moveTo(-31,4);g.arc(0,4,31,Math.PI,0);for(let k=0;k<4;k++){const x0=31-k*15.5;g.quadraticCurveTo(x0-7.75,-2,x0-15.5,4);}g.closePath();};
 return{eyes:[[-9,-11],[9,-11]],kind:"cartoon",es:5,mouth:[0,-3,7],top:-30,
  sil(g){can(g);},
  detail(g){g.strokeStyle=INK;g.lineWidth=4;g.lineCap="round";g.beginPath();g.moveTo(0,0);g.lineTo(0,26);g.arc(-6,26,6,0,Math.PI);g.stroke();
   g.beginPath();can(g);C(g,"#ff4f5e");
   g.save();g.beginPath();can(g);g.clip();g.fillStyle="#fff";for(const a of[-2.6,-1.57,-0.55]){g.beginPath();g.moveTo(0,4);g.arc(0,4,40,a-.26,a+.26);g.closePath();g.fill();}g.restore();
   g.beginPath();el(g,0,-27,3,3);C(g,"#ffcf33");}};}
function watch(digital){return{eyes:digital?[[-7,-1],[7,-1]]:[[-7,-6],[7,-6]],kind:"cartoon",es:4.2,mouth:digital?[0,7,6]:[0,10,6],top:-34,
 sil(g){rr(g,-9,-32,18,64,6);if(digital)rr(g,-20,-17,40,34,8);else el(g,0,0,20,20);rr(g,digital?19:18,-3,5,6,1);},
 detail(g){g.beginPath();rr(g,-9,-32,18,64,6);C(g,digital?"#2a2a35":"#9a5a2c");
  if(!digital){g.fillStyle="#7a4320";for(const y of[-26,-20,20,26]){g.beginPath();el(g,0,y,1.6,1.6);g.fill();}}
  g.beginPath();rr(g,digital?19:18,-3,5,6,1);C(g,"#c9ced8");
  if(digital){g.beginPath();rr(g,-20,-17,40,34,8);C(g,"#4a4f63");g.beginPath();rr(g,-16,-13,32,26,4);C(g,"#b9d98a");
   g.fillStyle="#3d5a2a";g.font="bold 7px monospace";g.textAlign="center";g.textBaseline="middle";g.fillText("12:00",0,-8.5);}
  else{g.beginPath();el(g,0,0,20,20);C(g,"#ffc531");g.beginPath();el(g,0,0,16,16);C(g,"#fffaf0");
   g.strokeStyle=INK;g.lineWidth=1.2;g.beginPath();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.moveTo(Math.cos(a)*13,Math.sin(a)*13);g.lineTo(Math.cos(a)*15,Math.sin(a)*15);}g.stroke();
   g.strokeStyle="#ff4f5e";g.lineWidth=1.6;g.lineCap="round";g.beginPath();g.moveTo(0,2);g.lineTo(-7,-3);g.moveTo(0,2);g.lineTo(9,-4);g.stroke();g.beginPath();el(g,0,2,1.6,1.6);C(g,INK);}}};}
function sockC(base,heel,band){return{eyes:[[-8,-14],[2,-14]],kind:"cartoon",es:4.8,mouth:[-3,-4,6],top:-32,
 sil:OBJ.sock.sil,
 detail(g){g.beginPath();this.sil(g);C(g,base);
  g.save();g.beginPath();this.sil(g);g.clip();g.beginPath();el(g,-10,24,8,7);el(g,26,18,7,8);C(g,heel);
  if(band){g.fillStyle=band[0];g.fillRect(-16,-30,26,3);g.fillStyle=band[1];g.fillRect(-16,-25,26,3);}
  g.fillStyle="rgba(27,23,48,.12)";g.fillRect(2,-32,8,36);g.restore();}};}
function pastaPlate(sp){return{eyes:[[-8,-3],[8,-3]],kind:"cartoon",es:5,mouth:[0,6,7],top:-20,
 sil(g){el(g,0,14,31,10);el(g,0,0,23,15);},
 detail(g){g.beginPath();el(g,0,14,31,10);C(g,"#ffffff");g.beginPath();el(g,0,15,22,6);C(g,"#e6ecf5");
  g.beginPath();el(g,0,0,23,15);C(g,"#f6c75a");
  g.save();g.beginPath();el(g,0,0,23,15);g.clip();
  if(sp){g.strokeStyle="#e8a91c";g.lineWidth=1.3;for(let k=0;k<9;k++){g.beginPath();const y=-14+k*3.6;g.moveTo(-24,y);g.bezierCurveTo(-10,y-5,0,y+5,24,y-2);g.stroke();}
   g.beginPath();el(g,-12,-9,5,5);el(g,12,-10,4.5,4.5);C(g,"#a0522d");}
  else{for(let i=0;i<22;i++){const x=-20+hash(i*3.3)*40,y=-12+hash(i*7.9)*24,r=hash(i*1.7)*3;g.save();g.translate(x,y);g.rotate(r);g.beginPath();rr(g,-4,-2.2,8,4.4,2.2);C(g,"#ffd86e");g.strokeStyle="#e0a43a";g.lineWidth=.8;g.stroke();g.beginPath();el(g,4,0,1,1.6);C(g,"#c8862a");g.restore();}}
  g.beginPath();el(g,0,-14,12,5);C(g,"rgba(214,50,50,.8)");g.restore();
  g.fillStyle="#3f9a3a";g.beginPath();el(g,4,-15,3,1.6,.5);el(g,8,-14,3,1.6,-.4);g.fill();}};}
Object.assign(OBJ,{
 hoodie:shirt({col:"#3fbf7f",dark:"#2a8f5c",sleeve:"long",hood:true}),
 sweat:shirt({col:"#ff8a3d",dark:"#c8662f",sleeve:"long"}),
 tShort:shirt({col:"#ffcf33",dark:"#e0a42a",sleeve:"short"}),
 tLong:shirt({col:"#3d7bff",dark:"#2a4fae",sleeve:"long"}),
 stripes:shirt({col:"#ffffff",dark:"#1f3d6e",sleeve:"short",pat:"stripes",pc:"#2a4fae"}),
 plaid:shirt({col:"#e8333f",dark:"#9e1c27",sleeve:"long",pat:"plaid",pc:"#1b1730",collar:true}),
 dots:shirt({col:"#e8333f",dark:"#9e1c27",sleeve:"short",pat:"dots",pc:"#ffffff"}),
 flowers:shirt({col:"#2fb3a0",dark:"#1f8a7a",sleeve:"short",pat:"flowers",pc:"#ff8fb8",collar:true}),
 baggy:shirt({col:"#8e5bd6",dark:"#6f42b8",sleeve:"long",w:1.32}),
 tight:shirt({col:"#ff7fb0",dark:"#d6588c",sleeve:"short",w:.78}),
 sockW:sockC("#ffffff","#d7dbe5",["#ff4f5e","#3d7bff"]),
 sockB:sockC("#2a2a35","#45465a",null),
 jeans:pants("#3f6fb5","#2c5290",false),
 joggers:pants("#3a3f5c","#2a2d42",true),
 shoeLace:shoe(false),
 shoeVelcro:shoe(true),
 umbBig:umbrella(false),
 umbFold:umbrella(true),
 watchA:watch(false),
 watchD:watch(true),
 macaroni:pastaPlate(false),
 spaghetti:pastaPlate(true),
 spoon:{eyes:[[-6,-15],[6,-15]],kind:"cartoon",es:4.5,mouth:[0,-6,6],top:-36,
  sil(g){rr(g,-5,2,10,30,5);el(g,0,-14,15,19);},
  detail(g){g.beginPath();this.sil(g);C(g,"#d7dbe5");
   g.save();g.beginPath();this.sil(g);g.clip();g.beginPath();g.rect(4,-34,14,68);C(g,"#aeb4c3");g.beginPath();el(g,-7,-22,3,7,-.2);C(g,"#ffffff");g.restore();}}
});
/* ===== tanda 5: gala, comida, bebida e descanso ===== */
function bunch(col,shade,cut){const G=[[-15,-12],[-5,-12],[5,-12],[15,-12],[-10,-1],[0,-1],[10,-1],[-5,10],[5,10],[0,20]];
 return{eyes:[[-5,-12],[5,-12]],kind:"cartoon",es:4.6,mouth:[0,-1,5],top:-30,
 sil(g){for(const[x,y]of G)el(g,x,y,7,7);rr(g,-2,-27,4,10,2);if(cut)el(g,25,14,7,7);},
 detail(g){g.strokeStyle="#6b4a2a";g.lineWidth=3;g.lineCap="round";g.beginPath();g.moveTo(0,-18);g.lineTo(1,-27);g.stroke();
  g.beginPath();g.moveTo(2,-24);g.quadraticCurveTo(14,-34,22,-24);g.quadraticCurveTo(12,-18,2,-24);C(g,"#5fae5a");
  for(const[x,y]of G){g.beginPath();el(g,x,y,7,7);C(g,col);g.beginPath();el(g,x+2,y+2,4.5,4.5);C(g,shade);g.beginPath();el(g,x-2.5,y-2.5,1.8,1.4);C(g,"rgba(255,255,255,.8)");}
  if(cut){g.beginPath();el(g,25,14,7,7);C(g,"#d9f0a8");g.fillStyle="#8a5a2a";g.beginPath();el(g,23,13,1.4,2.4,.4);el(g,27,15,1.4,2.4,-.4);g.fill();}}};}
function turronBar(soft){return{eyes:[[-9,-2],[9,-2]],kind:"cartoon",es:5,mouth:[0,7,7],top:-18,
 sil(g){rr(g,-29,-14,58,28,soft?8:3);},
 detail(g){if(soft){g.beginPath();rr(g,-29,-14,58,28,8);C(g,"#b8844e");g.save();g.clip();g.beginPath();el(g,-8,-10,24,6,-.08);C(g,"rgba(255,230,190,.45)");g.beginPath();el(g,6,14,30,6);C(g,"#9a6a38");g.restore();}
  else{g.beginPath();rr(g,-29,-14,58,28,3);C(g,"#fbf3e2");g.beginPath();rr(g,-27,-11,54,22,2);C(g,"#f0dcb0");
   g.fillStyle="#b5733a";for(const[x,y,r]of[[-20,-6,.3],[-12,6,-.4],[-2,-7,.5],[16,-5,-.3],[22,5,.4],[4,7,.1],[-22,5,-.2]]){g.save();g.translate(x,y);g.rotate(r);g.beginPath();el(g,0,0,3.6,2.2);g.fill();g.fillStyle="#d99a5a";g.beginPath();el(g,-.8,-.6,1.6,.9);g.fill();g.fillStyle="#b5733a";g.restore();}}}};}
function milkGlass(){const gl=g=>{g.moveTo(-15,-24);g.lineTo(15,-24);g.lineTo(12,26);g.lineTo(-12,26);g.closePath();};
 return{eyes:[[-6,2],[6,2]],kind:"cartoon",es:4.6,mouth:[0,11,6],top:-28,
 sil(g){gl(g);},
 detail(g){g.beginPath();gl(g);C(g,"#e3f3ff");g.save();g.beginPath();gl(g);g.clip();g.fillStyle="#ffffff";g.fillRect(-16,-12,32,40);
  for(const[x,y,r]of[[-7,-15,.3],[5,-17,-.2],[0,-9,.5]]){g.save();g.translate(x,y);g.rotate(r);g.beginPath();rr(g,-5,-5,10,10,2);C(g,"rgba(191,233,255,.95)");g.strokeStyle="#7fc8f5";g.lineWidth=1;g.stroke();g.restore();}
  g.fillStyle="rgba(127,200,245,.35)";g.fillRect(9,-24,6,52);g.restore();
  g.fillStyle="#9fd6f7";for(const[x,y]of[[-17,0],[16,8],[-15,14]]){g.beginPath();el(g,x,y,1.6,2.4);g.fill();}}};}
Object.assign(OBJ,{
 glasses:{eyes:[[-14,0],[14,0]],kind:"cartoon",es:6,mouth:[0,13,7],top:-15,
  sil(g){el(g,-14,0,13,12);el(g,14,0,13,12);rr(g,-3,-5,6,4,2);},
  detail(g){g.strokeStyle=INK;g.lineWidth=3;g.lineCap="round";g.beginPath();g.moveTo(-27,-2);g.lineTo(-34,-6);g.moveTo(27,-2);g.lineTo(34,-6);g.stroke();
   g.beginPath();el(g,-14,0,13,12);el(g,14,0,13,12);rr(g,-3,-5,6,4,2);C(g,"#1b1730");
   g.beginPath();el(g,-14,0,10,9);el(g,14,0,10,9);C(g,"#dff2ff");
   g.strokeStyle="rgba(255,255,255,.95)";g.lineWidth=2;g.beginPath();g.moveTo(-20,-4);g.lineTo(-16,-7);g.moveTo(8,-4);g.lineTo(12,-7);g.stroke();}},
 lens:{eyes:[[-8,0],[8,0]],kind:"cartoon",es:5.5,mouth:[0,9,7],top:-24,
  sil(g){g.moveTo(-25,8);g.bezierCurveTo(-25,-26,25,-26,25,8);g.bezierCurveTo(18,14,-18,14,-25,8);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#bfe9ff");
   g.save();g.beginPath();this.sil(g);g.clip();g.beginPath();el(g,8,4,22,12);C(g,"#9fd6f7");g.restore();
   g.strokeStyle="#7fc8f5";g.lineWidth=2.4;g.beginPath();g.moveTo(-24,8);g.bezierCurveTo(-18,13,18,13,24,8);g.stroke();
   g.strokeStyle="rgba(255,255,255,.95)";g.lineWidth=3;g.lineCap="round";g.beginPath();g.arc(0,6,18,Math.PI*1.15,Math.PI*1.4);g.stroke();
   g.beginPath();el(g,16,-8,2,2);C(g,"#fff");}},
 bowtie:{eyes:[[-16,-2],[16,-2]],kind:"cartoon",es:4.6,mouth:[0,3,5],top:-22,
  sil(g){g.moveTo(-4,-6);g.lineTo(-29,-17);g.quadraticCurveTo(-33,0,-29,17);g.lineTo(-4,6);g.closePath();g.moveTo(4,-6);g.lineTo(29,-17);g.quadraticCurveTo(33,0,29,17);g.lineTo(4,6);g.closePath();rr(g,-7,-9,14,18,5);},
  detail(g){g.beginPath();g.moveTo(-4,-6);g.lineTo(-29,-17);g.quadraticCurveTo(-33,0,-29,17);g.lineTo(-4,6);g.closePath();g.moveTo(4,-6);g.lineTo(29,-17);g.quadraticCurveTo(33,0,29,17);g.lineTo(4,6);g.closePath();C(g,"#e8333f");
   g.save();g.clip();g.fillStyle="rgba(255,255,255,.85)";for(const[x,y]of[[-24,-9],[-20,9],[-12,-2],[24,-9],[20,9],[12,-2],[-26,2],[26,2]]){g.beginPath();el(g,x,y,1.8,1.8);g.fill();}g.fillStyle="rgba(27,23,48,.18)";g.fillRect(-32,6,64,14);g.restore();
   g.beginPath();rr(g,-7,-9,14,18,5);C(g,"#b9202b");}},
 tie:{eyes:[[-4.5,-4],[4.5,-4]],kind:"cartoon",es:3.8,mouth:[0,5,5],top:-34,
  sil(g){g.moveTo(-8,-31);g.lineTo(8,-31);g.lineTo(5,-20);g.lineTo(-5,-20);g.closePath();g.moveTo(-5,-20);g.lineTo(5,-20);g.lineTo(13,17);g.lineTo(0,30);g.lineTo(-13,17);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#2f5fe0");
   g.save();g.beginPath();this.sil(g);g.clip();g.fillStyle="#ffcf33";for(let y=-30;y<40;y+=12){g.beginPath();g.moveTo(-20,y);g.lineTo(20,y-16);g.lineTo(20,y-12);g.lineTo(-20,y+4);g.closePath();g.fill();}
   g.fillStyle="rgba(27,23,48,.18)";g.fillRect(3,-32,14,64);g.restore();
   g.strokeStyle=INK;g.lineWidth=1.2;g.beginPath();g.moveTo(-5,-20);g.lineTo(5,-20);g.stroke();}},
 fries:{eyes:[[-7,8],[7,8]],kind:"cartoon",es:4.4,mouth:[0,17,6],top:-34,
  sil(g){g.moveTo(-19,-4);g.lineTo(19,-4);g.lineTo(14,28);g.lineTo(-14,28);g.closePath();for(const[x,h,r]of[[-14,24,-.25],[-7,30,-.1],[0,32,0],[7,28,.12],[14,22,.28]]){g.save();g.translate(x,-2);g.rotate(r);rr(g,-3.5,-h,7,h,1.5);g.restore();}},
  detail(g){for(const[x,h,r]of[[-14,24,-.25],[-7,30,-.1],[0,32,0],[7,28,.12],[14,22,.28]]){g.save();g.translate(x,-2);g.rotate(r);g.beginPath();rr(g,-3.5,-h,7,h,1.5);C(g,"#ffd447");g.fillStyle="#e8a91c";g.fillRect(1,-h,2.5,h);g.restore();}
   g.beginPath();g.moveTo(-19,-4);g.lineTo(19,-4);g.lineTo(14,28);g.lineTo(-14,28);g.closePath();C(g,"#ff4f5e");
   g.save();g.clip();g.beginPath();g.moveTo(-20,-4);g.quadraticCurveTo(0,6,20,-4);g.lineTo(20,-8);g.lineTo(-20,-8);g.closePath();C(g,"#d6323f");g.fillStyle="#ffcf33";g.beginPath();el(g,0,22,7,3);g.fill();g.restore();}},
 mash:{eyes:[[-8,-6],[8,-6]],kind:"cartoon",es:4.5,mouth:[0,1,6],top:-24,
  sil(g){g.moveTo(-27,4);g.lineTo(27,4);g.quadraticCurveTo(25,26,0,27);g.quadraticCurveTo(-25,26,-27,4);g.closePath();el(g,0,-4,22,13);},
  detail(g){g.beginPath();el(g,0,-4,22,13);C(g,"#fff1c4");
   g.strokeStyle="#ecd08a";g.lineWidth=1.4;g.beginPath();g.arc(0,-6,12,Math.PI*1.1,Math.PI*1.9);g.moveTo(-16,2);g.quadraticCurveTo(0,8,16,2);g.stroke();
   g.save();g.translate(3,-15);g.rotate(.2);g.beginPath();rr(g,-6,-4,12,8,2);C(g,"#ffd447");g.beginPath();el(g,4,5,3,2);C(g,"#ffe48a");g.restore();
   g.beginPath();g.moveTo(-27,4);g.lineTo(27,4);g.quadraticCurveTo(25,26,0,27);g.quadraticCurveTo(-25,26,-27,4);g.closePath();C(g,"#3d7bff");
   g.save();g.clip();g.fillStyle="#fff";g.fillRect(-30,8,60,3);g.fillStyle="rgba(27,23,48,.18)";g.fillRect(8,4,24,26);g.restore();}},
 pizza:{eyes:[[-7,-7],[7,-7]],kind:"cartoon",es:4.6,mouth:[0,3,6],top:-30,
  sil(g){g.moveTo(-25,-19);g.quadraticCurveTo(0,-31,25,-19);g.lineTo(0,29);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#ffcf55");
   g.save();g.beginPath();this.sil(g);g.clip();g.beginPath();g.moveTo(-26,-14);g.quadraticCurveTo(0,-26,26,-14);g.lineTo(26,-34);g.lineTo(-26,-34);g.closePath();C(g,"#c8823f");
   g.fillStyle="#e2463c";for(const[x,y]of[[-12,-12],[12,-12],[0,12],[-3,-15]]){g.beginPath();el(g,x,y,4.2,4.2);g.fill();}
   g.fillStyle="#5fae5a";g.beginPath();el(g,8,4,2.5,1.4,.6);el(g,-8,2,2.5,1.4,-.6);g.fill();g.restore();
   g.beginPath();el(g,-6,22,2,4);C(g,"#ffcf55");g.beginPath();el(g,4,21,1.8,3.4);C(g,"#ffcf55");}},
 lasagna:{eyes:[[-8,-3],[8,-3]],kind:"cartoon",es:4.8,mouth:[0,6,7],top:-20,
  sil(g){rr(g,-26,-18,52,34,4);el(g,0,19,31,6);},
  detail(g){g.beginPath();el(g,0,19,31,6);C(g,"#ffffff");
   g.beginPath();rr(g,-26,-18,52,34,4);C(g,"#ffd86e");
   g.save();g.beginPath();rr(g,-26,-18,52,34,4);g.clip();g.fillStyle="#d9433a";g.fillRect(-27,-9,54,4);g.fillRect(-27,3,54,4);g.fillRect(-27,13,54,4);
   g.fillStyle="#fff7e2";g.fillRect(-27,-19,54,6);g.fillStyle="#d08a3a";for(const[x,y]of[[-18,-16],[-4,-17],[10,-15],[20,-17]]){g.beginPath();el(g,x,y,3,1.6);g.fill();}g.restore();}},
 garlic:{eyes:[[-8,2],[8,2]],kind:"cartoon",es:5,mouth:[0,12,7],top:-30,
  sil(g){el(g,0,6,25,20);g.moveTo(-6,-12);g.quadraticCurveTo(0,-34,6,-12);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#f6f1e8");
   g.save();g.beginPath();el(g,0,6,25,20);g.clip();g.beginPath();el(g,10,14,18,12);C(g,"#e9dccc");g.beginPath();el(g,-14,12,8,10);C(g,"rgba(200,150,210,.35)");
   g.strokeStyle="#d8c8b4";g.lineWidth=1.4;for(const k of[-.7,-.3,.3,.7]){g.beginPath();g.moveTo(0,-14);g.quadraticCurveTo(28*k,4,16*k,26);g.stroke();}g.restore();
   g.strokeStyle="#bfae94";g.lineWidth=1.4;g.beginPath();for(const x of[-5,-1,3,6]){g.moveTo(x*.8,25);g.lineTo(x,30);}g.stroke();}},
 milkCold:milkGlass(),
 milkHot:{eyes:[[-7,4],[7,4]],kind:"cartoon",es:4.6,mouth:[0,13,6],top:-14,
  sil(g){g.moveTo(-20,-6);g.lineTo(20,-6);g.quadraticCurveTo(19,22,0,22);g.quadraticCurveTo(-19,22,-20,-6);g.closePath();el(g,22,6,8,9);el(g,0,24,27,5);},
  detail(g){steam(g,[-8,0,8],-10);
   g.beginPath();el(g,0,24,27,5);C(g,"#ffffff");g.beginPath();el(g,0,24,17,2.6);C(g,"#e6ecf5");
   g.strokeStyle="#ff8fb8";g.lineWidth=4.5;g.beginPath();el(g,22,6,6,7);g.stroke();
   g.beginPath();g.moveTo(-20,-6);g.lineTo(20,-6);g.quadraticCurveTo(19,22,0,22);g.quadraticCurveTo(-19,22,-20,-6);g.closePath();C(g,"#ff8fb8");
   g.save();g.clip();g.fillStyle="rgba(27,23,48,.15)";g.fillRect(8,-8,16,32);g.fillStyle="#fff";for(let x=-18;x<20;x+=9){g.beginPath();el(g,x,16,2,2);g.fill();}g.restore();
   g.beginPath();el(g,0,-6,20,3.5);C(g,"#fffaf0");}},
 lemonade:{eyes:[[-6,4],[6,4]],kind:"cartoon",es:4.6,mouth:[0,13,6],top:-34,
  sil(g){g.moveTo(-15,-22);g.lineTo(15,-22);g.lineTo(12,26);g.lineTo(-12,26);g.closePath();el(g,13,-22,9,9);},
  detail(g){g.strokeStyle="#ff4f5e";g.lineWidth=3.4;g.lineCap="round";g.beginPath();g.moveTo(-8,-36);g.lineTo(-3,8);g.stroke();g.strokeStyle="#fff";g.lineWidth=1.4;g.setLineDash([3,3]);g.beginPath();g.moveTo(-8,-36);g.lineTo(-6,-22);g.stroke();g.setLineDash([]);
   g.beginPath();g.moveTo(-15,-22);g.lineTo(15,-22);g.lineTo(12,26);g.lineTo(-12,26);g.closePath();C(g,"#eaf6ff");
   g.save();g.clip();g.fillStyle="#fff27a";g.fillRect(-16,-14,32,42);g.fillStyle="rgba(255,255,255,.8)";for(const[x,y]of[[-6,-6],[6,14],[2,-10],[-8,18]]){g.beginPath();el(g,x,y,1.4,1.4);g.fill();}g.fillStyle="rgba(127,200,245,.3)";g.fillRect(9,-22,6,50);g.restore();
   g.beginPath();el(g,13,-22,9,9);C(g,"#ffd447");g.beginPath();el(g,13,-22,7,7);C(g,"#fff6a8");
   g.strokeStyle="#ffd447";g.lineWidth=1;g.beginPath();for(let i=0;i<6;i++){const a=i/6*Math.PI*2;g.moveTo(13,-22);g.lineTo(13+Math.cos(a)*7,-22+Math.sin(a)*7);}g.stroke();}},
 turronHard:turronBar(false),
 turronSoft:turronBar(true),
 grapesSeed:bunch("#7a3fa0","#5a2a80",true),
 grapesNo:bunch("#9bd65e","#6db83f",false),
 stairs:{eyes:[[6,8],[18,8]],kind:"cartoon",es:4.8,mouth:[12,17,7],top:-34,
  sil(g){g.moveTo(-29,26);g.lineTo(-29,12);g.lineTo(-15,12);g.lineTo(-15,-2);g.lineTo(-1,-2);g.lineTo(-1,-16);g.lineTo(13,-16);g.lineTo(13,-30);g.lineTo(29,-30);g.lineTo(29,26);g.closePath();},
  detail(g){g.beginPath();this.sil(g);C(g,"#c8823f");
   g.save();g.beginPath();this.sil(g);g.clip();g.fillStyle="#e0a35e";for(const[x,y]of[[-29,12],[-15,-2],[-1,-16],[13,-30]])g.fillRect(x,y,30,4);
   g.fillStyle="rgba(27,23,48,.14)";g.fillRect(20,-32,12,60);g.restore();
   g.strokeStyle="#8a5a33";g.lineWidth=2.4;g.lineCap="round";g.beginPath();g.moveTo(-26,4);g.lineTo(18,-38);for(const[x,y]of[[-22,0],[-8,-14],[6,-27]]){g.moveTo(x,y);g.lineTo(x,y+12);}g.stroke();}},
 elevator:{eyes:[[-9,-4],[9,-4]],kind:"cartoon",es:4.5,mouth:[0,8,7],top:-38,
  sil(g){rr(g,-23,-28,46,56,4);rr(g,-10,-37,20,9,2);},
  detail(g){g.beginPath();rr(g,-10,-37,20,9,2);C(g,"#2a2a35");g.beginPath();g.moveTo(0,-35.5);g.lineTo(4,-31);g.lineTo(-4,-31);g.closePath();C(g,"#ff4f5e");
   g.beginPath();rr(g,-23,-28,46,56,4);C(g,"#9aa3b5");g.beginPath();rr(g,-19,-24,38,52,2);C(g,"#d7dbe5");
   g.fillStyle="rgba(255,255,255,.6)";g.fillRect(-16,-22,3,46);g.fillRect(3,-22,3,46);g.fillStyle="rgba(27,23,48,.12)";g.fillRect(12,-24,7,52);
   g.strokeStyle=INK;g.lineWidth=1.4;g.beginPath();g.moveTo(0,-24);g.lineTo(0,28);g.stroke();
   g.beginPath();el(g,27,0,3,3);C(g,"#ffcf33");g.strokeStyle=INK;g.lineWidth=1;g.stroke();}},
 hammock:{eyes:[[-8,5],[8,5]],kind:"cartoon",es:4.5,mouth:[0,12,6],top:-14,
  sil(g){g.moveTo(-30,-12);g.quadraticCurveTo(0,32,30,-12);g.quadraticCurveTo(0,12,-30,-12);g.closePath();},
  detail(g){g.strokeStyle="#8a5a33";g.lineWidth=2;g.beginPath();g.moveTo(-30,-12);g.lineTo(-36,-30);g.moveTo(30,-12);g.lineTo(36,-30);g.moveTo(-30,-12);g.lineTo(-28,-28);g.moveTo(30,-12);g.lineTo(28,-28);g.stroke();
   g.beginPath();this.sil(g);C(g,"#ff4f5e");
   g.save();g.beginPath();this.sil(g);g.clip();[["#ffcf33",-22],["#3d7bff",-12],["#3fbf7f",-2],["#ffcf33",8],["#3d7bff",18]].forEach(([c,x])=>{g.fillStyle=c;g.beginPath();g.moveTo(x,-20);g.lineTo(x+4,-20);g.lineTo(x+4,30);g.lineTo(x,30);g.closePath();g.fill();});g.restore();
   g.strokeStyle="#fff";g.lineWidth=1.4;g.beginPath();g.moveTo(-26,-9);g.quadraticCurveTo(0,10,26,-9);g.stroke();}},
 mattress:{eyes:[[-9,-2],[9,-2]],kind:"cartoon",es:4.8,mouth:[0,6,7],top:-18,
  sil(g){rr(g,-31,-15,62,30,10);},
  detail(g){g.beginPath();rr(g,-31,-15,62,30,10);C(g,"#ffffff");
   g.save();g.beginPath();rr(g,-31,-15,62,30,10);g.clip();g.fillStyle="#cfe0ff";for(let x=-30;x<32;x+=8)g.fillRect(x,-16,3,32);
   g.fillStyle="#b9c9ec";g.fillRect(-32,8,64,8);g.restore();
   g.fillStyle="#7f95c8";for(const[x,y]of[[-22,-8],[22,-8],[-22,4],[22,4],[0,-10]]){g.beginPath();el(g,x,y,1.8,1.8);g.fill();}
   g.beginPath();rr(g,-6,10,12,4,1);C(g,"#ffcf33");}},
 sunscreen:{eyes:[[-6,4],[6,4]],kind:"cartoon",es:4.6,mouth:[0,13,6],top:-34,
  sil(g){rr(g,-14,-20,28,46,7);rr(g,-8,-31,16,13,3);},
  detail(g){g.beginPath();rr(g,-8,-31,16,13,3);C(g,"#3d7bff");
   g.beginPath();rr(g,-14,-20,28,46,7);C(g,"#ff9f1c");
   g.save();g.beginPath();rr(g,-14,-20,28,46,7);g.clip();g.fillStyle="#ffffff";g.fillRect(-15,18,30,9);g.fillStyle="rgba(27,23,48,.14)";g.fillRect(6,-22,10,50);g.restore();
   g.beginPath();el(g,0,-9,5,5);C(g,"#ffe36a");g.strokeStyle="#ffe36a";g.lineWidth=1.6;g.lineCap="round";g.beginPath();for(let i=0;i<8;i++){const a=i/8*Math.PI*2;g.moveTo(Math.cos(a)*7,-9+Math.sin(a)*7);g.lineTo(Math.cos(a)*9.5,-9+Math.sin(a)*9.5);}g.stroke();
   g.fillStyle="#ff4f5e";g.font="bold 7px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText("50",0,22.5);}}
});
function eye(g,x,y,s,expr,look,kind,side,blink){
  g.lineCap="round";g.lineJoin="round";g.strokeStyle=INK;
  if(kind==="bug"){g.lineWidth=1.6;g.beginPath();el(g,x,y,s*.8,blink||expr!=="normal"?s*.55:s*.95);g.fillStyle="#d6453d";g.fill();g.stroke();}
  g.lineWidth=Math.max(1.4,s*.3);
  if(expr==="ko"){const k=s*.5;g.beginPath();g.moveTo(x-k,y-k);g.lineTo(x+k,y+k);g.moveTo(x+k,y-k);g.lineTo(x-k,y+k);g.stroke();return;}
  if(expr==="hurt"){g.beginPath();g.moveTo(x+side*s*.55,y-s*.5);g.lineTo(x-side*s*.4,y);g.lineTo(x+side*s*.55,y+s*.5);g.stroke();return;}
  if(expr==="win"){g.beginPath();g.arc(x,y+s*.35,s*.55,Math.PI*1.15,Math.PI*1.85);g.stroke();return;}
  if(blink){g.beginPath();g.moveTo(x-s*.55,y);g.lineTo(x+s*.55,y);g.stroke();return;}
  g.lineWidth=1.6;
  if(kind==="cartoon"){g.beginPath();el(g,x,y,s*.72,s);g.fillStyle="#fff";g.fill();g.stroke();
    g.beginPath();el(g,x+look*s*.28,y+s*.15,s*.36,s*.46);g.fillStyle=INK;g.fill();
    g.beginPath();el(g,x+look*s*.28-s*.12,y-s*.05,s*.12,s*.12);g.fillStyle="#fff";g.fill();}
  else if(kind==="dot"){g.beginPath();el(g,x,y,s*.5,s*.62);g.fillStyle=INK;g.fill();
    g.beginPath();el(g,x-s*.15+look*s*.08,y-s*.22,s*.17,s*.17);g.fillStyle="#fff";g.fill();}
  else if(kind==="cat"){g.beginPath();el(g,x,y,s*.78,s*.62);g.fillStyle="#a6e36a";g.fill();g.stroke();
    g.beginPath();el(g,x+look*s*.18,y,s*.15,s*.55);g.fillStyle=INK;g.fill();}
  else{g.beginPath();el(g,x-s*.25+look*s*.1,y-s*.4,s*.22,s*.18);g.fillStyle="rgba(255,255,255,.85)";g.fill();}
}
function mouth(g,x,y,w,expr){
  g.strokeStyle=INK;g.lineCap="round";g.lineWidth=Math.max(1.4,w*.22);g.beginPath();
  if(expr==="hurt"){el(g,x,y+1,w*.32,w*.42);g.fillStyle=INK;g.fill();return;}
  if(expr==="ko"){g.moveTo(x-w*.5,y);g.quadraticCurveTo(x-w*.25,y-w*.3,x,y);g.quadraticCurveTo(x+w*.25,y+w*.3,x+w*.5,y);g.stroke();return;}
  if(expr==="win"){g.moveTo(x-w*.6,y-w*.15);g.quadraticCurveTo(x,y+w*1.1,x+w*.6,y-w*.15);g.closePath();g.fillStyle=INK;g.fill();g.beginPath();el(g,x,y+w*.45,w*.25,w*.15);g.fillStyle="#ff6b7d";g.fill();return;}
  g.arc(x,y-w*.35,w*.5,Math.PI*.2,Math.PI*.8);g.stroke();
}
function mark(g,m,x,y){
  g.save();g.translate(x,y);g.rotate(m.r);
  if(m.k==="tirita"){g.beginPath();rr(g,-8,-3.2,16,6.4,3);g.fillStyle="#f2c48d";g.fill();g.strokeStyle=INK;g.lineWidth=1.4;g.stroke();g.beginPath();rr(g,-3,-3.2,6,6.4,1);g.fillStyle="#e1a564";g.fill();}
  else if(m.k==="morado"){g.beginPath();el(g,0,0,5.5,4.5);g.fillStyle="rgba(110,60,170,.55)";g.fill();}
  else if(m.k==="grieta"){g.beginPath();g.moveTo(-4,-4);g.lineTo(-1,-1);g.lineTo(-3,1);g.lineTo(1,4);g.strokeStyle=INK;g.lineWidth=1.5;g.lineCap="round";g.stroke();}
  else{g.beginPath();el(g,0,0,6.5,5);g.fillStyle="#ff8fae";g.fill();g.strokeStyle=INK;g.lineWidth=1.6;g.stroke();g.beginPath();el(g,-2,-1.5,1.6,1.1);g.fillStyle="#fff";g.fill();}
  g.restore();
}
function drawBody(g,O,expr,look,blink,marks,flash){
  g.lineJoin="round";
  g.beginPath();O.sil(g);g.strokeStyle=INK;g.lineWidth=11;g.stroke();g.strokeStyle="#fff";g.lineWidth=7;g.stroke();
  O.detail(g);
  if(marks)for(const m of marks)if(m.k!=="chichon")mark(g,m,m.u*14,3+m.v*13);
  if(expr){O.eyes.forEach(([x,y],i)=>eye(g,x,y,O.es,expr,look,O.kind,i?1:-1,blink));mouth(g,O.mouth[0],O.mouth[1],O.mouth[2],expr);}
  if(marks)for(const m of marks)if(m.k==="chichon")mark(g,m,m.u*8,O.top+3);
  if(flash>0){g.beginPath();O.sil(g);g.fillStyle=`rgba(255,255,255,${Math.min(1,flash*8)*.85})`;g.fill();}
}
function hose(g,x0,y0,x1,y1,sag){g.strokeStyle=INK;g.lineWidth=5;g.lineCap="round";g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+sag,x1,y1);g.stroke();}
function glove(g,x,y,big){const r=big?8.5:7;g.beginPath();el(g,x,y,r,r*.92);g.fillStyle="#fff";g.fill();g.strokeStyle=INK;g.lineWidth=2.2;g.stroke();g.beginPath();g.arc(x,y,r*.55,Math.PI*1.1,Math.PI*1.6);g.lineWidth=1.4;g.stroke();}
function crown(g,x,y,worse){
  g.save();if(worse){g.translate(x,y);g.rotate(.18);g.translate(-x,-y);}
  g.beginPath();g.moveTo(x-12,y+6);g.lineTo(x-13,y-6);g.lineTo(x-6,y);g.lineTo(x,y-9);g.lineTo(x+6,y);g.lineTo(x+13,y-6);g.lineTo(x+12,y+6);g.closePath();
  g.fillStyle=worse?"#b3ab9c":"#ffc531";g.fill();g.strokeStyle=INK;g.lineWidth=2.2;g.lineJoin="round";g.stroke();
  if(worse){g.strokeStyle="#7d7466";g.lineWidth=1.2;g.beginPath();g.moveTo(x-4,y-2);g.lineTo(x-2,y+3);g.moveTo(x+7,y-1);g.lineTo(x+5,y+4);g.stroke();}
  else for(const[cx,c]of[[-6,"#ff4f5e"],[0,"#3d7bff"],[6,"#3fbf7f"]]){g.beginPath();el(g,x+cx,y+2.5,1.8,1.8);g.fillStyle=c;g.fill();}
  g.restore();
}
function koStars(g,x,y){for(let k=0;k<3;k++){const a=clock*4+k*2.09;star(g,x+Math.cos(a)*13,y+Math.sin(a)*4,4.5,"#ffd23f");}}
function hand(f,front){
  const d=f.d,w=Math.sin(clock*6)*2;
  switch(f.pose){
    case"wind":return front?[-d*4,-2,6]:[-d*8,6,6];
    case"punch":return front?[d*40,-4,0]:[-d*8,8,6];
    case"hurt":return front?[d*2,-24,-4]:[-d*10,-20,-4];
    case"win":return front?[d*4,-30+w,-6]:[-d*4,-30-w,-6];
    case"ko":return front?[d*8,18,4]:[-d*8,18,4];
    default:return front?[d*16,-8+w,8]:[d*4,-4-w,8];
  }
}
const exprOf=f=>f.pose==="ko"?"ko":f.pose==="hurt"?"hurt":f.pose==="win"?"win":"normal";
const blinkOf=f=>((clock+(f.d>0?0:1.7))%3.6)<.12;

function drawToon(g,f){
  const O=OBJ[f.obj],d=f.d,tc=TEAM[f.side];
  const legLen=20,bcy=-(legLen+R0*.92);
  const moving=Math.abs(f.tx-f.x)>1&&f.pose!=="ko";
  const step=moving?Math.sin(clock*16)*5:0;
  const bob=(f.pose==="idle"&&!moving)?Math.sin(clock*5+(d>0?0:1.4))*1.5:0;
  g.save();g.translate(f.x+(Math.random()-.5)*f.shake*2,G+f.jump);
  if(f.koT>0){g.translate(0,-R0);g.rotate(-d*Math.PI/2*f.koT);g.translate(0,R0);}
  const hipY=bcy+R0*.72+bob;
  for(const s of[-1,1]){
    const hx=s*9,fx=s*12+(s<0?-step:step),fy=-5;
    g.strokeStyle=INK;g.lineWidth=5;g.lineCap="round";g.beginPath();g.moveTo(hx,hipY);g.quadraticCurveTo(hx+s*7,(hipY+fy)/2,fx,fy);g.stroke();
    g.beginPath();el(g,fx+d*4,fy+1,9,5.5);g.fillStyle=tc;g.fill();g.strokeStyle=INK;g.lineWidth=2;g.stroke();
    g.beginPath();el(g,fx+d*7,fy-.5,2.5,1.5);g.fillStyle="rgba(255,255,255,.7)";g.fill();
  }
  const shY=bcy+4+bob,S1=[d*R0*.82,shY],S2=[-d*R0*.82,shY],hb=hand(f,false),hf=hand(f,true);
  hose(g,S2[0],S2[1],S2[0]+hb[0],S2[1]+hb[1],hb[2]);glove(g,S2[0]+hb[0],S2[1]+hb[1],false);
  g.save();g.translate(0,bcy+bob);
  g.scale(1+.2*f.sq+(f.pose==="punch"?.06:0),1-.16*f.sq);
  drawBody(g,O,exprOf(f),d,blinkOf(f),f.marks,f.flash);
  if(f.crown)crown(g,0,O.top-6,D[cur].type==="worse");
  g.restore();
  hose(g,S1[0],S1[1],S1[0]+hf[0],S1[1]+hf[1],hf[2]);glove(g,S1[0]+hf[0],S1[1]+hf[1],f.pose==="punch");
  g.restore();
  if(f.koT>.5)koStars(g,f.x-d*44,G-40);
}

