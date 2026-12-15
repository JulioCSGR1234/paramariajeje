/* =========================================================
   Página de disculpa — animación de partículas
   ========================================================= */

const DPR = Math.min(window.devicePixelRatio || 1, 2);

const rand = (a, b) => a + Math.random() * (b - a);
let T = 0; // tiempo global en segundos

// Circuito urbano al anochecer. Los objetos comparten la proyección de la pista.
const bg = document.getElementById("bg"), bx = bg.getContext("2d");
const sky = document.createElement("canvas");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
let W,H,w,h,lineY,clockRace=0;
const grid26 = [
  // carrocería, contraste, detalles
  ["#f21b36","#fff3e3","#ffda54"], // Ferrari
  ["#ff841a","#141827","#ffdd95"], // McLaren
  ["#152986","#ff2836","#ffcf26"], // Red Bull
  ["#b1c2d2","#121722","#00f6cf"], // Mercedes
  ["#008474","#06373f","#cdff30"], // Aston Martin
  ["#1255de","#ff7fc2","#fff4ff"], // Alpine
  ["#e7edf6","#161725","#ef3243"], // Haas
  ["#1236bd","#061648","#50caff"], // Williams
  ["#bdc1cd","#ff411c","#181926"], // Audi
  ["#f7faff","#293ce3","#ffcb34"], // Racing Bulls
  ["#171925","#fafafa","#a7adb9"]  // Cadillac
];
const rect=(x,y,a,b,c)=>{bx.fillStyle=c;bx.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))};
function halo(x,y,r,color){
  const g=bx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+"00");
  rect(x-r,y-r,2*r,2*r,g);
}
function resizeBg(){
  W=innerWidth; H=innerHeight;
  const scale=Math.max(1.45,W/720,H/480);
  w=bg.width=sky.width=Math.round(W/scale);
  h=bg.height=sky.height=Math.round(H/scale);
  lineY=Math.floor(h*.66);
  const ctx=sky.getContext("2d"), y=lineY;
  let seed=125;
  const rng=()=> (seed=seed*16807%2147483647)/2147483647;
  function box(x,y,a,b,c){ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b))}
  const dusk=ctx.createLinearGradient(0,0,0,y);
  ["#030820","#10174b","#362672","#933f94","#ff9370"].forEach((v,i)=>dusk.addColorStop(i/4,v));
  box(0,0,w,y,dusk);
  for(let i=0;i<w*.55;i++)box(rng()*w,rng()*y*.78,1,1,rng()>.8?"#ffdfca":"#929ddd");
  const r=Math.round(Math.min(w,h)*.081),cx=w*.27,cy=y*.245;
  const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,r*2.7);
  glow.addColorStop(0,"#ff799dbb");glow.addColorStop(1,"#ff648000");
  box(0,0,w,y,glow);
  for(let j=-r;j<=r;j++){
    const d=Math.round(Math.sqrt(r*r-j*j));
    if(j<1||j%4)box(cx-d,cy+j,d*2,1,j<0?"#ffe7a8":"#ff9083");
  }
  for(let i=0;i<42;i++){
    const x=rng()*w,Y=(.29+rng()*.57)*y;
    box(x,Y,rng()*w*.17,1+rng()*2,"#ff94ba33");
    box(x+8,Y-2,rng()*w*.08,2,"#ff94ba22");
  }
  // Panorama de CDMX en capas. Coordenadas relativas al horizonte.
  const ridge=[[0,.68],[.16,.61],[.24,.63],[.31,.53],[.34,.49],[.37,.51],[.402,.44],[.425,.45],[.45,.50],[.48,.49],[.54,.61],[.58,.57],[.65,.445],[.685,.35],[.704,.355],[.73,.43],[.78,.54],[.865,.625],[1,.53]];
  for(let i=1;i<ridge.length;i++){
    const [l,lo]=ridge[i-1],[r,hi]=ridge[i];
    for(let x=Math.floor(l*w);x<r*w;x++){
      const level=lo+(hi-lo)*(x/w-l)/(r-l);
      const top=Math.floor(y*level+rng()*2);
      const ice=(x/w>.58?.446:.516)+.014*Math.sin(x*.48)+.013*Math.cos(x*.19);
      box(x,top,1,y-top,x/w<.58?"#935183":"#754579");
      if(level<ice){
        const snow=(ice-level)*y;
        box(x,top,1,snow,x/w<.698?"#ffbfab":"#c08fbc");
        box(x,top,1,snow*rng()*.7,"#ffe0c4");
      }
      const base=y*(.67+.034*Math.sin(x*.048)+.022*Math.sin(x*.12))+rng()*3;
      box(x,base,1,y-base,"#563673");
    }
  }
  // Fumarola del Popocatépetl
  for(let i=0;i<24;i++){
    box(w*(.69+i*i*.00019)+rng()*3,y*(.343-i*.004),3+i*.63,3,"#ffb6bd36");
  }
  for(let k=0;k<3;k++){
    for(let x=-5;x<w;){
      const a=5+Math.floor(rng()*10),top=y*(.78+k*.063-rng()*.113);
      box(x,top,a,y-top,["#753668","#392457","#111635"][k]);
      box(x,top,2,y-top,"#ec7fff28");
      if(rng()<.35)box(x+2,top-3,3,3,"#35204c");
      for(let j=top+2;j<y;j+=3)for(let i=1;i<a-1;i+=3)
        if(rng()<.45)box(x+i,j,2,1,["#ffaf73","#b172ba","#80b3f7"][Math.floor(rng()*3)]);
      x+=a+1;
    }
  }
  // Torre Latinoamericana: fachada de vidrio, miradores escalonados y antena.
  const tx=Math.round(w*.894),u=Math.min(y/141,w/165);
  const torre=(a,b,c,d,color)=>box(tx+a*u,y+b*y/141,c*u,d*y/141,color);
  function piso(base,alto,ancho){
    torre(-ancho,base,ancho*2,alto,"#101530");
    torre(-ancho,base,ancho*.58,alto,"#513459");
    for(let j=base+1;j<base+alto-1;j+=2){
      torre(-ancho,j,ancho*2, .62,"#58749e");
      for(let i=-ancho+1;i<ancho-1;i+=2)
        if(rng()<.52)torre(i,j,1,.68,i<0?"#ffc67e":"#95d8ff");
    }
    torre(-ancho,base,ancho*2,1,"#ffc78b");
  }
  piso(-55,55,13);piso(-77,23,10);piso(-82,5,7);
  piso(-86,4,6);piso(-90,4,4);
  torre(-1,-111,2,22,"#242346");
  torre(-.5,-121,1,27,"#ffe2be");
  for(let i=0;i<5;i++)torre(-1,-121+i*5,2,2,"#ff405c");
  torre(-5,-56,10,1,"#55eada");
  // Ángel de la Independencia, columna de cantera y Victoria Alada en oro.
  const ax=Math.round(w*.115),v=Math.min(y/113,w/175);
  const lift=Math.max(0,y*.73-104*v);
  const stone=(a,b,c,d,col)=>box(ax+a*v,y+b*v-(b<-30?lift:0),c*v,d*v,col);

  stone(-14,-19,28,19,"#181631");
  for(let j=0;j<5;j++)stone(-14+j*2,-20-j*2,28-4*j,2,j%2?"#52314b":"#ffc375");
  stone(-4,-69,8,40+lift/v,"#9b5660");
  stone(-4,-69,2,40+lift/v,"#ffcb83");stone(-2,-69,2,40+lift/v,"#fff0ad");
  stone(2,-69,2,40+lift/v,"#47284b");
  for(let j=0;j<8;j++)stone(-4,-33-j*4,8,.5,"#8d535a");
  for(let j=0;j<4;j++)stone(-5-j,-68-j*2,10+j*2,2,j%2?"#ffda83":"#bd6640");
  const gold=["#ffb227","#fff4ad","#c87523"];
  const angel=[
    "   **                  ",
    "  *  *             **  ",
    "   **            ***   ",
    "    *         *****  **",
    "    **   *** ***** *** ",
    "     *   ************  ",
    "      **  ** *******   ",
    "       ************    ",
    "        ****** ***     ",
    "         *****  **     ",
    "          *** ** *     ",
    "         ****  *       ",
    "         ***** **      ",
    "        ******  *      ",
    "       *** ****        ",
    "      ***  *****       ",
    "     **    *** **      ",
    "            **         ",
    "           **          ",
    "         ****          "];
  angel.forEach((row,j)=>[...row].forEach((c,i)=>{
    if(c==="*")stone((i-11)*1.48,-104+j*1.5,1.55,1.55,gold[row[i-1]!=="*"?1:i>12&&j%3===0?2:0]);
  }));
  stone(-4,-76,8,2,"#ffde70");
  bx.setTransform(w/W,0,0,h/H,0,0);
}
function monoplaza(x,y,size,id,t){
  const [paint,second,trim]=(grid26[id] || grid26[0]), ink="#050718";
  const u=size/46;
  const block=(a,b,c,d,color)=>rect(x+a*u,y+b*u,Math.max(1,c*u),Math.max(1,d*u),color);
  block(-24,-2,48,4,"#0303149a");
  block(-19,1,38,2,paint+"44");
  for(const s of [-1,1]){
    const X=s*18;
    block(X-4,-12,8,11,ink);
    block(X-5,-10,10,9,ink);
    block(X-3,-12,6,1,"#596280");
    block(X-4,-10,1,8,"#252840");
    block(X-3,-9+Math.floor(t*26)%7,6,1,"#232339");
    block(X-1,-11,1,9,"#16182c");
    block(s*12-3,-6,6,1,"#9099b1");
    block(s*10-3,-10,6,5,paint);
    block(s*10-3,-10,6,1,trim);
  }
  block(-13,-5,26,4,ink);
  block(-9,-13,18,9,paint);
  block(-5,-16,10,4,second);
  block(-3,-19,6,5,paint);
  block(-2,-18,4,2,ink);
  block(-2,-20,4,1,trim);
  block(-12,-4,24,2,"#28304a");
  for(let i=-10;i<=10;i+=4)block(i,-4,1,3,ink);
  block(-8,-9,16,4,ink);
  block(-5,-11,2,6,second);block(3,-11,2,6,second);
  block(-14,-16,28,5,ink);
  block(-14,-16,28,1,trim);
  block(-13,-15,26,3,paint);
  block(-9,-14,18,2,second);
  for(const s of [-1,1])block(s*14-1,-16,2,7,paint);
  block(-2,-8,4,6,ink);
  halo(x,y-5*u,7*u,"#ff182bcc");
  block(-1,-6,2,3,"#ffecab");
  block(-1,3,2,4,"#ff254467");
}
function drawBg(dt){
  const p=Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-H)));
  // La cámara y el GPS comparten la distancia recorrida en metros.
  const slow= Math.max(...braking.map(([at,loss])=>loss*Math.exp(-(((metres-at)/85)**2))));
  if(calm.matches) metres=p*lengthMX;
  else {
    metres=(metres+dt*(72-slow))%lengthMX;
    clockRace+=dt;
  }
  updateLap(metres/lengthMX);
  const t=clockRace, speed=metres/10;
  bx.save();bx.resetTransform();
  bx.drawImage(sky,0,0);
  const origin=sampleMX(metres), behind=sampleMX(metres-10), ahead=sampleMX(metres+10);
  const heading=Math.atan2(ahead.y-behind.y,ahead.x-behind.x);
  const sx=Math.sin(heading),cy=Math.cos(heading);
  function offset(dist){
    const pt=sampleMX(metres+dist);
    return Math.tanh(((pt.y-origin.y)*cy-(pt.x-origin.x)*sx)*16.38/dist*2.6);
  }
  const near=offset(32), mid=offset(73), far=offset(140);
  const center=z=>{
    const k=Math.max(0,1-z);
    return w*(.5+.35*k*k*(near*(1-k)*(1-k)+2*mid*k*(1-k)+far*k*k));
  };
  const width=z=>w*(.023+.64*z);
  const Y=z=>lineY+z*(h-lineY);
  // Cada fila representa una profundidad inversa. Los pianos se ensanchan al acercarse.
  for(let y=lineY;y<h;y++){
    const z=(y-lineY)/(h-lineY),x=center(z),a=width(z);
    const phase=2.5/(z+.015)+speed, stripe=Math.floor(phase)%2;
    rect(0,y,w,1,stripe?"#12526a":"#104762");
    rect(x-a*1.13,y,a*2.26,1,stripe?"#fa355b":"#eedcff");
    rect(x-a*1.025,y,a*2.05,1,"#baccec");
    rect(x-a,y,2*a,1,stripe?"#303452":"#2c304d");
    for(const s of [-1,1]){
      rect(x+s*a*.58-a*.085,y,a*.17,1,"#10112746");
      rect(x+s*a*.86-a*.05,y,a*.1,1,s<0?"#fd52831b":"#38d5ff1c");
      if(phase%6<.88)rect(x+s*a*.32,y,a*.014,1,"#9094b5");
    }
  }
  // Barreras luminosas y focos, del horizonte hacia la cámara.
  for(let i=21;i>=1;i--){
    const z=2.6/(i*3-speed%3+.8),a=width(z);
    for(const s of [-1,1]){
      const x=center(z)+s*a*1.24,y=Y(z),L=z*h*.78;
      if(x< -20||x>w+20)continue;
      const light=s<0?"#ff528d":"#39eaff";
      rect(x,y-L,Math.max(1,z*5),L,"#0b1030");
      rect(x,y-L,1,L,light);
      halo(x,y-L,L*.35,light+"99");
      rect(x-L*.075,y-L,L*.15+1,Math.max(1,L*.045),"#f8fdff");
      rect(x-L*.09,y-L*.16,L*.18,L*.16,"#10152b");
      rect(x-L*.09,y-L*.16,L*.18,2,light);
    }
  }
  // Puentes de señalización de la recta, las eses y el estadio.
  for(const [at,label] of bridges){
    const distance=(at-metres+lengthMX)%lengthMX;
    if(distance>245)continue;
    const z=28/(distance+12), x=center(z), y=Y(z), a=width(z)*1.2;
    const top=y-z*h*.54, bh=Math.max(6,Math.min(a*.29,z*h*.15));
    for(const side of [-1,1])rect(x+side*a-2,top,4,y-top,"#13172f");
    rect(x-a,top,a*2,bh,"#08142c");
    for(let i=0;i<3;i++)rect(x-a+i*2*a/3,top+bh,2*a/3+1,Math.max(1,bh*.12),["#00bf80","#fff7ed","#ff3256"][i]);
    bx.fillStyle="#fff5de";bx.textAlign="center";bx.textBaseline="middle";
    bx.font="bold "+Math.floor(bh*.68)+"px monospace";
    bx.fillText(label,x,top+bh*.54,a*1.82);
  }
  // Los coches ocupan dos trazadas y se alejan por turnos.
  const pack=[];
  for(let i=0;i<6;i++){
    const step=t/3.6+i, cycle=Math.floor(step/6);
    const z=1.5*Math.pow(1-(step%6)/6,3.3);
    if(z>.014)pack.push({z,id:(i+6*cycle)%grid26.length,lane:i%2?1:-1});
  }
  for(const {z,id,lane} of pack.sort((a,b)=>a.z-b.z)){
    const x=center(z)+width(z)*lane*(.39+.09*Math.sin(t*1.4+id));
    monoplaza(x,Y(z),Math.min(w*.36,h*.65)*z+4,id,t);
  }
  bx.restore();
}
// Mini mapa del circuito
const lapEl = document.getElementById("lap");
const lapPath = document.getElementById("lapPath");
const lapDot = document.getElementById("lapDot");
const lapTxt = document.getElementById("lapTxt");
const lapLen = lapPath.getTotalLength();
// Geometría de mx-1962, proyectada a escala local. Ver licencia en index.html.
const lengthMX=4304;
const bridges=[[125,"MÉXICO  GP"],[950,"CDMX"],[1840,"MÉXICO"],[2460,"LAS ESES"],[3540,"ESTADIO"],[4230,"HERMANOS RODRÍGUEZ"]];
const braking=[[1160,51],[1280,40],[1995,51],[2070,43],[2220,50],[2560,31],[2750,20],[2960,26],[3605,50],[3780,57],[3850,41],[3970,45],[4080,28]];
const gps=Array.from({length:lengthMX},(_,i)=>lapPath.getPointAtLength(i*lapLen/lengthMX));
function sampleMX(m){return gps[(Math.round(m)+lengthMX)%lengthMX]}
let metres=0;
const driven=document.getElementById("driven");
driven.setAttribute("d",lapPath.getAttribute("d"));
function updateLap(p) {
  driven.style.strokeDasharray=(lapLen*p)+" "+lapLen;
  const pt = lapPath.getPointAtLength(p * lapLen);
  lapDot.setAttribute("cx", pt.x); lapDot.setAttribute("cy", pt.y);
  lapTxt.textContent = `CDMX · ${Math.floor(p*100)}%`;
}

/* =========================================================
   2) FIGURAS DE PARTÍCULAS
   Cada figura se dibuja en un lienzo oculto (300x300 unidades),
   se muestrea en una cuadrícula y cada punto se vuelve una partícula.
   ========================================================= */
// Las siluetas se definen sobre las coordenadas de las imágenes originales.
// El lienzo conserva la ilustración completa bajo el efecto de partículas.
const art = {
  artist: {src:"artista.webp"},
  piloto: {src:"piloto-lite.jpg", width:2492,height:1664,
    path:"M40 1320L90 1304L118 1145L153 1130L161 1300L194 1073L231 981L291 915H420V873H489L562 944L575 1046L762 1000L787 927L747 910L750 862H718V806H851L867 853H898L900 796L954 715L1269 684V657H1205V617L1249 589L1272 523L1254 514V480H1353V458H1381V477L1764 481L1786 384L1821 314L1889 273L1882 205L1857 192L1879 103L1920 44L2001 30L2056 65L2086 103L2096 193L2083 237H2127L2140 285L2185 321L2244 478L2231 521L2191 551L2139 534L2162 695H2323L2364 757L2399 880L2385 1118L2348 1213L2166 1234L2183 1490L2164 1527L2099 1524L2077 1479L2019 1470L2002 1286L1824 1378L1766 1477L1549 1494L710 1476L705 1580L775 1619V1655H534L536 1623L583 1587L597 1477L266 1510L226 1472H47Z M1650 654H1763L1815 779H1771L1690 720L1650 705Z"},
  copa: {src:"copa-lite.jpg",width:2048,height:2048,
    path:"M463 2048L451 1819L480 1491L376 1391L374 1326L458 1234L466 1026L557 953L528 835L554 803L547 718Q577 563 740 560L843 594L848 524L833 481L846 431L816 409Q824 323 936 235L1002 204L1079 215L1136 198L1276 222Q1432 258 1414 467L1397 583L1309 689L1308 776L1361 853L1450 873L1676 955Q1820 1041 1872 1331L1926 1650L1901 1660L1975 2048H1728L1663 1813L1655 2048H753L789 1749L724 1951L627 2034Z M914 839H1006V924L863 1034L771 1101L856 904Z"},
  trio: {src:"trio-lite.jpg",width:2688,height:1512, crop:[330,0,1700,1512],
    path:"M451 1512L483 1437L365 1355L388 1083Q424 823 698 724L736 722L729 650L689 550L712 437L763 402Q820 277 958 343L1018 282L1062 157L1117 81L1151 0H1450Q1561 13 1577 91L1649 185L1653 313L1706 365L1911 646Q1923 722 1729 777L1765 901L1746 1002L1775 1078L1866 1006L1916 987L1909 1035L1957 1013L1952 1073L1994 1072L1823 1195L1817 1512H1231L1250 1419L1198 1475L1221 1512Z M1028 384L1121 327L1231 312Q1161 397 1173 598L1018 584L1094 465Z M1436 334L1544 351L1634 401L1754 624L1506 610Z M967 742L1065 739L1083 808Z"}
};

class Figure {
  constructor(cv) {
    this.cv=cv;
    this.c=cv.getContext("2d");
    this.kind=cv.dataset.fig;
    this.spec=art[this.kind];
    this.img=new Image();
    this.img.onload=()=>this.resize();
    this.img.src="img/"+this.spec.src;
    cv.onpointermove=e=>{
      const b=cv.getBoundingClientRect();
      this.pointer=[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height];
    };
    cv.onpointerleave=cv.onpointercancel=cv.onpointerup=()=>this.pointer=null;
  }
  resize(){
    if(!this.img.naturalWidth)return;
    const n=this.cv.width=this.cv.height=Math.min(560,Math.round((this.cv.clientWidth||360)*Math.min(DPR,1.5)));
    const layer=this.layer=document.createElement("canvas");
    layer.width=layer.height=n;
    const c=layer.getContext("2d");
    const {path,width=this.img.naturalWidth,height=this.img.naturalHeight,crop=[0,0,width,height]}=this.spec;
    const [x,y,a,b]=crop,scale=.94*n/Math.max(a,b);
    c.setTransform(scale,0,0,scale,(n-a*scale)/2-x*scale,(n-b*scale)/2-y*scale);
    if(path)c.clip(new Path2D(path),"evenodd");
    else {c.beginPath();c.roundRect(0,0,width,height,width*.06);c.clip()}
    c.drawImage(this.img,0,0,width,height);
    c.resetTransform();
    const data=c.getImageData(0,0,n,n).data;
    const step=this.step=Math.max(3,Math.ceil(n/(innerWidth<800?105:145)));
    this.dots=[];
    this.pixelLayer=document.createElement("canvas");
    this.pixelLayer.width=this.pixelLayer.height=n;
    const px=this.pixelLayer.getContext("2d");
    for(let j=0;j<n;j+=step)for(let i=0;i<n;i+=step){
      const k=4*(Math.min(n-1,j+(step>>1))*n+Math.min(n-1,i+(step>>1)));
      if(data[k+3]>110){
        const color="rgb("+data[k]+","+data[k+1]+","+data[k+2]+")";
        this.dots.push({x:i,y:j,dx:rand(-.52,.52)*n,dy:rand(.25,.95)*n,delay:rand(0,1.8),ox:0,oy:0,color});
        px.fillStyle=color;px.fillRect(i,j,step,step);
      }
    }
    this.t0=T;
  }
  frame(){
    if(!this.visible||!this.started||!this.layer)return;
    const c=this.c,n=this.cv.width,t=calm.matches?0:T,age=calm.matches?8:T-this.t0;
    c.clearRect(0,0,n,n);
    c.save();
    c.translate(0,Math.sin(t*1.65)*n*.014);
    const fade=Math.min(1,Math.max(0,(age-3.5)/3));
    const pointer=calm.matches?null:this.pointer;
    const dt=Math.min(.05,Math.max(.001,T-(this.lastFrame??T-.016)));
    this.lastFrame=T;
    const ease=1-Math.exp(-dt*11);
    if(age>6.7&&!pointer){
      c.globalAlpha=1;
      c.drawImage(this.pixelLayer,0,0);
    }else for(const d of this.dots){
      const f=Math.max(0,1-Math.max(0,age-d.delay)/4.8)**3;
      const dx=pointer?d.x/n-pointer[0]:1,dy=pointer?d.y/n-pointer[1]:1;
      const distance=Math.hypot(dx,dy),force=Math.max(0,1-distance/.14);
      const push=force*force*n*.13,denom=Math.max(.002,distance);
      d.ox+=((dx/denom)*push-d.ox)*ease;
      d.oy+=((dy/denom)*push-d.oy)*ease;
      c.globalAlpha=.95;
      c.fillStyle=d.color;
      c.fillRect(d.x+d.dx*f+d.ox,d.y+d.dy*f+d.oy,this.step*.95,this.step*.95);
    }
    c.globalAlpha=fade;
    if(!calm.matches)for(let i=0;i<11;i++){
      const phase=(t*.15+i*.37)%1;
      const x=n*(.5+Math.sin(i*27)*.46),y=n*(1-phase);
      c.globalAlpha=fade*Math.sin(phase*Math.PI)*.85;
      c.fillStyle=["#ffd46e","#75fff0","#ff90b0"][i%3];
      if(this.kind==="artist"){c.font=n*.05+"px monospace";c.fillText("♪",x,y)}
      else {c.fillRect(x-n*.01,y,n*.024,n*.006);c.fillRect(x,y-n*.01,n*.006,n*.024)}
    }
    c.restore();
  }
}
const figures=Array.from(document.querySelectorAll(".pix"),cv=>new Figure(cv));
const figObs=new IntersectionObserver(entries=>{
  for(const e of entries){
    const f=figures.find(item=>item.cv===e.target);
    f.visible=e.isIntersecting;
    if(f.visible&&e.intersectionRatio>=.22&&!f.started){f.t0=T;f.started=true}
  }
},{rootMargin:"0px 0px -8%",threshold:[0,.22]});
figures.forEach(f=>figObs.observe(f.cv));

for(const book of document.querySelectorAll(".volume")){
  for(const side of ["cover","bottom","spine","fore","head","tail"]){
    const face=document.createElement("i");
    face.className=side;
    book.append(face);
  }
}

// Descifrado progresivo. Los lectores de pantalla reciben el texto completo.
function decode(el){
  if(calm.matches)return;
  const original=el.textContent,chars="01{}[]<>/*+=#$%";
  const start=performance.now(),duration=Math.min(8500,2200+original.length*18);
  const fixed=document.createElement("span");fixed.className="reserve";fixed.textContent=original;
  const span=document.createElement("span");
  span.setAttribute("aria-hidden","true");
  span.className="decoding";el.classList.add("hacking");el.replaceChildren(fixed,span);
  function tick(){
    const k=Math.floor((performance.now()-start)/duration*original.length);
    if(k>=original.length){el.textContent=original;el.classList.remove("hacking");return}
    span.textContent=original.slice(0,k)+original.slice(k,k+13).replace(/\S/g,()=>chars[Math.floor(rand(0,chars.length))]);

    setTimeout(tick,65);
  }
  tick();
}
function revealStory(){
  const obs=new IntersectionObserver(entries=>{
    for(const {isIntersecting,target} of entries){
      if(!isIntersecting)continue;
      obs.unobserve(target);
      target.classList.add("in");
      if(target.matches(".textcol > *, .apology, .final h2"))decode(target);
    }
  },{rootMargin:"0px 0px -6%"});
  document.querySelectorAll(".reveal,.textcol > *,.apology,.final h2,.library").forEach(el=>{
    el.classList.add("reveal");
    obs.observe(el);
  });
}
/* =========================================================
   4) MÚSICA Y CONSOLA CON LA LETRA
   ========================================================= */
const audio = document.getElementById("song");
const consoleEl = document.getElementById("console");
const clines = document.getElementById("clines");
const ctime = document.getElementById("ctime");
const cprog = document.getElementById("cprog");

// Conserva libres las esquinas cuando coinciden con un párrafo.
const readingZones=[...document.querySelectorAll(".textcol,.final h2,.apology,.answer,.notice")];
function alignHUD(){
  const areas=readingZones.map(el=>el.getBoundingClientRect());
  const overlap=(x1,y1,x2,y2)=>areas.some(r=>r.left<x2&&r.right>x1&&r.top<y2&&r.bottom>y1);
  lapEl.classList.toggle("aside",overlap(0,innerHeight-lapEl.offsetHeight-20,lapEl.offsetWidth+20,innerHeight));
  consoleEl.classList.toggle("aside",overlap(innerWidth-consoleEl.offsetWidth-20,0,innerWidth,consoleEl.offsetHeight+20));
}
addEventListener("scroll",alignHUD,{passive:true});
addEventListener("resize",alignHUD);
function parseLRC(txt) {
  const out = [];
  for (const line of (txt || "").split(/\r?\n/)) {
    const stamps = [...line.matchAll(/\[(\d+):(\d+(?:[.:]\d+)?)\]/g)];
    if (!stamps.length) continue;
    const text = line.replace(/\[[^\]]*\]/g, "").trim();
    for (const s of stamps) out.push({ t: +s[1] * 60 + parseFloat(s[2].replace(":", ".")), text });
  }
  return out.sort((a, b) => a.t - b.t);
}
const LYRICS = parseLRC(window.LETRA_LRC);
const OFFSET = +window.DESFASE || 0;
let curLine = -1, lyricView = null, lyricFrame = -1;

function showLine(text) {
  if(lyricView){
    lyricView.div.textContent=lyricView.text?"> "+lyricView.text:"> ♪";
    lyricView.div.classList.remove("cur");
  }
  const div=document.createElement("div");
  div.className="cur";
  clines.append(div);
  while(clines.children.length>3)clines.firstChild.remove();
  const done=document.createElement("span"),code=document.createElement("span");
  code.className="lyric-code";code.setAttribute("aria-hidden","true");
  div.setAttribute("aria-label",text||"Música");
  div.append("> ",done,code);
  lyricView={div,done,code,text};
  lyricFrame=-1;
}
function animateLyric(now){
  if(!lyricView||curLine<0)return;
  const {text,done,code}=lyricView;
  if(!text){done.textContent="♪";code.textContent="";return}
  if(calm.matches){done.textContent=text;code.textContent="";return}
  // El reloj del audio gobierna también el efecto al pausar o reiniciar.
  const frame=Math.floor(now*16);
  if(frame===lyricFrame)return;
  lyricFrame=frame;
  const start=LYRICS[curLine].t;
  const end=LYRICS[curLine+1]?.t || audio.duration || start+5;
  const span=Math.max(.2,end-start);
  const duration=Math.max(.2,span-Math.min(.7,span*.14));
  const progress=Math.min(1,Math.max(0,(now-start)/duration));
  const count=Math.floor(progress*text.length);
  done.textContent=text.slice(0,count);
  const symbols="01{}[]<>/#$%";
  code.textContent=progress===1?"":text.slice(count,count+3).replace(/\S/g,()=>symbols[Math.floor(Math.random()*symbols.length)]);
}
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function updateConsole() {
  const now = audio.currentTime - OFFSET;
  ctime.textContent = fmt(audio.currentTime || 0);
  if (audio.duration) cprog.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  let idx = -1;
  for (let i = 0; i < LYRICS.length; i++) { if (LYRICS[i].t <= now) idx = i; else break; }
  if (idx !== curLine) {
    if (idx < curLine) clines.innerHTML = ""; // la canción volvió a empezar
    curLine = idx;
    if (idx >= 0) showLine(LYRICS[idx].text); else lyricView=null;
  }
  animateLyric(now);
}

document.getElementById("cmin").onclick = () => consoleEl.classList.toggle("min");
const muteBtn = document.getElementById("cmute");
muteBtn.onclick = () => { audio.muted = !audio.muted; muteBtn.textContent = audio.muted ? "×" : "♪"; };

// Inicio
history.scrollRestoration = "manual"; document.body.classList.add("locked"); window.scrollTo(0,0);
// Semáforo de salida: se prenden las 5 luces y al apagarse arranca todo
const startBtn = document.getElementById("startBtn");
startBtn.onclick = () => {
  startBtn.disabled = true;
  // play() debe ir dentro del toque para que el celular lo permita (empieza en silencio)
  audio.volume = 0;
  audio.play().catch(() => {});
  const cols = document.querySelectorAll(".gantry span");
  cols.forEach((col, i) => setTimeout(() => col.classList.add("on"), 300 + i * 650));
  const out = 300 + cols.length * 650 + rand(300, 900);
  setTimeout(() => {
    cols.forEach(col => col.classList.remove("on")); // lights out
    let v = 0;
    const fade = setInterval(() => { v = Math.min(.85, v + .05); audio.volume = v; if (v >= .85) clearInterval(fade); }, 120);
    setTimeout(() => {
      document.getElementById("start").classList.add("gone"); window.scrollTo(0,0);
      document.body.classList.remove("locked");
      consoleEl.classList.add("on");
      lapEl.classList.add("on"); revealStory(); alignHUD();
    }, 350);
  }, out);
};

/* =========================================================
   5) FINAL
   ========================================================= */
const answer = document.getElementById("answer");
const choices = [...document.querySelectorAll("[data-choice]")];
const notice=document.querySelector(".notice");
const RESPONSE_API="https://paramaria-respuestas-api.flourishingolm17.chatgpt.site";
const requestId=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join("");
for(const button of choices)button.onclick=async()=>{
  const respuesta=button.dataset.choice;
  for(const b of choices)b.disabled=true;
  answer.textContent="Guardando…";
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),10000);
  try{
    const result=await fetch(`${RESPONSE_API}/api/respuesta`,{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({id:requestId,respuesta}),signal:controller.signal
    });
    if(!result.ok || !(await result.json()).ok)throw new Error();
    button.classList.add("selected");
    notice.textContent="Respuesta guardada.";
    answer.textContent=respuesta==="si"?"graciasssss de vddd, chinita linda 🫶🏻🫶🏻":"Gracias por leerme. Respeto tu decisión.";
    if(respuesta==="si"&&!calm.matches)burst();
  } catch {
    answer.textContent="No pude confirmar el envío. Inténtalo de nuevo.";
    for(const b of choices)b.disabled=false;
  } finally {
    clearTimeout(timeout);
    answer.scrollIntoView({behavior:calm.matches?"instant":"smooth",block:"nearest"});
  }
};
// Lluvia de corazones y confeti de cuadros (bandera a cuadros) al decir que sí
let hearts = [];
function burst() {
  for (let i = 0; i < 60; i++) hearts.push({ x: rand(0, W), y: rand(-H, 0), s: rand(10, 22), v: rand(1, 2.2), ph: rand(0, 6), flag: Math.random() < .35 });
}
function drawHearts(dt) {
  for (const h of hearts) {
    h.y += h.v * dt * 60; h.x += Math.sin(T * 2 + h.ph) * .6;
    if (h.flag) {
      const q = h.s / 4;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { bx.fillStyle = (i + j) % 2 ? "#111" : "#fff"; bx.fillRect(h.x + i * q, h.y + j * q, q, q); }
    } else {
      bx.fillStyle = "#ff2d55"; bx.font = `${h.s}px serif`; bx.fillText("♥", h.x, h.y);
    }
  }
  hearts = hearts.filter(h => h.y < H + 40);
}

/* =========================================================
   Bucle principal
   ========================================================= */
let last = performance.now();
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
  drawBg(dt);
  drawHearts(dt);
  for (const f of figures) f.frame(dt);
  updateConsole();
  requestAnimationFrame(loop);
}

let rzT;
addEventListener("resize", () => {
  clearTimeout(rzT);
  rzT = setTimeout(() => { const w = W; resizeBg(); if (Math.abs(innerWidth - w) > 40) figures.forEach(f => f.resize()); }, 200);
});
resizeBg();
requestAnimationFrame(loop);

