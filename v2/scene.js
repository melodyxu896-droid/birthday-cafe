window.buildWorld3d = function () {
const T = window.THREE;
loadPicture('platform.jpg').then(image => {
 if (image) pictures.platform = image;
});
const scenes=[0,1,2].map(()=>new T.Scene()),camera=new T.PerspectiveCamera(44,1,.1,110),vh=16*Math.tan(22*pi/180);
const position=(o,x=0,y=0,z=0)=>{o.position.set(x,y,z);return o}
function group(p,...a){const g=new T.Group();p.add(g);return position(g,...a)}
const flat=(color,opt={})=>new T.MeshBasicMaterial({color,...opt}),lit=(color,opt={})=>new T.MeshStandardMaterial({color,roughness:.55,...opt});
function obj(p,geo,mat,...a){const m=new T.Mesh(geo,mat);p.add(m);return position(m,...a)}
const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry(),ballGeo=new T.SphereGeometry(1,18,13);
function box(p,m,x,y,z,w,h,d){let b=obj(p,cube,m,x,y,z);b.scale.set(w,h,d);return b}
function oval(p,m,x,y,z,w,h=w,d=w){let b=obj(p,ballGeo,m,x,y,z);b.scale.set(w,h,d);return b}
function ring(p,m,r,y,s=.018){let o=obj(p,new T.TorusGeometry(r,s,8,80),m,0,y,0);o.rotation.x=pi/2;return o}
function cyl(p,m,a,b,h,x,y,z,n=54){return obj(p,new T.CylinderGeometry(a,b,h,n),m,x,y,z)}
function lathe(p,m,points,...a){return obj(p,new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),80),m,...a)}
function sheet(p,m,x,y,z,w,h){let o=obj(p,plane,m,x,y,z);o.scale.set(w,h,1);return o}
function paint(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
function grad(c,w,h,colors){let g=c.createLinearGradient(0,0,0,h);colors.forEach(([u,col])=>g.addColorStop(u,col));c.fillStyle=g;c.fillRect(0,0,w,h)}
function haze(c,x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
const halo=paint(128,128,(c)=>{haze(c,64,64,64,'rgba(255,196,90,.18)');haze(c,64,64,30,'#ffbb4d60');haze(c,64,64,11,'#ffffcfef')});
function glow(p,x,y,z,size,opacity=1,map=halo){
 let s=new T.Sprite(new T.SpriteMaterial({map,blending:T.AdditiveBlending,transparent:true,opacity,depthWrite:false}));
 p.add(s);s.scale.set(size,size,1);return position(s,x,y,z)
}
const smoke=paint(256,256,(c)=>{for(let i=0;i<145;i++){let a=rng()*tau,d=rng()*83;haze(c,128+d*cos(a),128+d*sin(a),12+rng()*36,'#ece3d827')}})
let platformPhoto,trainPhoto,castle,wood,pines=[],envelope,table,cake,hallPhoto,fireLight,stationLight,deck,smokes=[],floating=[],flames=[];
const gold=lit(0xffc761,{metalness:.51,roughness:.28}),bronze=lit(0xac6027,{metalness:.65,roughness:.34}),cream=lit(0xffe0a0),wine=lit(0x7c0c21),dark=lit(0x290e0d);
function backdrop(p,id,z){
 const map = new T.Texture(pictures[id]);
 map.colorSpace = T.SRGBColorSpace;
 map.needsUpdate = true;
 return sheet(p,flat(0xffffff,{map}),0,0,z,1,1)
}
function platformBuild(){
 const p=scenes[0];p.background=new T.Color(0x031019);
 platformPhoto=backdrop(p,'platform',-7);
 stationLight=glow(p,0,0,-3,2.6);
 for(let i=0;i<42;i++)smokes.push(glow(p,0,0,0,1,.2,smoke))
}
function land(c,w,h){
 grad(c,w,h,[[0,'#010b21'],[.37,'#214971'],[.59,'#abbace'],[.625,'#748695'],[.63,'#42678b'],[.8,'#102e4b'],[1,'#031021']])
 for(let i=0;i<3600;i++){let x=rng()*w,y=rng()*h*.5;c.fillStyle='rgba(232,246,255,'+rng()+')';c.fillRect(x,y,1+rng()*2,1+rng()*2);if(i%45==0)haze(c,x,y,14,'#b2e6ff8a')}
 for(let i=0;i<1300;i++)haze(c,rng()*w,280+sin(i)*97+rng()*200,30+90*rng(),'#b2d1ff09');
 haze(c,1280,282,275,'#b7dcff8a');haze(c,1280,282,116,'#dbeaffae');c.fillStyle='#fffae3';c.beginPath();c.arc(1280,282,45,0,tau);c.fill()
 for(let j=0;j<5;j++){
  c.fillStyle=['#576981','#3d5872','#25405b','#132c42','#0c1f31'][j];c.beginPath();c.moveTo(0,779);
  for(let i=0;i<=w;i+=3)c.lineTo(i,535+j*47+45*sin(i/140+j*4)+27*sin(i/67+j)+12*sin(i/16+j)+rng()*11-Math.abs(i-1024)*.13);
  c.lineTo(w,779);c.fill()
 }
 c.save();c.beginPath();c.rect(0,779,w,h-779);c.clip();c.translate(0,1558);c.scale(1,-1);c.globalAlpha=.5;c.drawImage(c.canvas,0,0);c.restore();
 for(let i=0;i<7000;i++){
 let x=rng()*w,y=780+rng()*420;
 c.fillStyle=rng()>.5?'#badbff18':'#00162c30';c.fillRect(x,y,2+rng()*42,1+rng()*2)
 }
 for(let i=0;i<1150;i++){let x=rng()-.5,y=rng();c.fillStyle='rgba(255,202,113,'+rng()*.49*(1-y)+')';c.fillRect(990+Math.round(x*8)*65+rng()*y*96,781+y*225,2+rng()*20,1+rng()*2)}
}
function lights(p){
 p.add(new T.HemisphereLight(0xffeddd,0x976455,1.18))
 for(let [x,y,z,col,power] of [[-4,7,4,0xffddaa,2.1],[3,4,-5,0x9abfff,2.8],[5,1,2,0xffb353,1.2]]){
 const l=new T.DirectionalLight(col,power);p.add(position(l,x,y,z))}
}
function buildCastle(){
 let stoneTex=paint(256,512,(c,w,h)=>{
  c.fillStyle='#142038';c.fillRect(0,0,w,h)
  for(let i=0;i<48;i++)for(let j=-1;j<12;j++){
   c.fillStyle='rgba(150,185,203,'+(rng()*.17)+')'
   c.fillRect(j*24+(i%2)*12,i*11,23,10)
  }
 })
 let p=castle=group(scenes[1],-1,-2.24,-10),stone=lit(0x8193c0,{map:stoneTex,roughness:1}),roof=lit(0x08112a,{roughness:1}),win=[flat(0xfcd687),flat(0xea984a),flat(0x2b3548)];
 const cliff=flat(0x0d1825)
 for(let i=0;i<85;i++){
  const x=rng()*7.6-3.8
  let h=(.6+rng())*(1-Math.abs(x)*.12)
  let b=cyl(p,cliff,.13+rng()*.34,.25+rng()*.5,h,x,h/2-.48,1.24+rng()*.69,6)
  b.rotation.z=(rng()-.5)*.57
 }
 
 const windows=[];
 function tower(x,z,r,h){
   cyl(p,stone,r,r*1.08,h,x,h*.5,z,12);
   cyl(p,roof,.014,r*1.37,r*4.15,x,h+r*2.075,z,12);
   cyl(p,roof,.009,.02,.43,x,h+r*4.15+.18,z,5);for(let k=0;k<2;k++)cyl(p,roof,r*1.09,r*1.09,.085,x,h-k*.34,z,12);
   for(let j=.61;j<h-.16;j+=.31)for(let a=-1.25;a<1.36;a+=.14/r){
    let color=win[Math.floor(rng()*2.9)].color;
    windows.push([x+sin(a)*r*1.06,j,z+cos(a)*r*1.06,a,color])
   }
 }
 for(let i=0;i<16;i++)tower((rng()-.5)*7.25,-.5-rng()*2,.085+rng()*.19,1.4+rng()*2.7)
 for(let i=0;i<20;i++)tower((rng()-.5)*6.3,-rng()*1.5,.24+rng()*.45,1+rng()*2)
 tower(-.67,-.3,.69,4.13);tower(.92,0,.48,3.5);tower(-2,0,.4,2.77);
 for(let i=-4;i<5;i++)tower(i*.67,1,.34,1.25+rng()*.65)
 const batch=new T.InstancedMesh(cube,flat(0xffffff),windows.length),temp=new T.Object3D();
 windows.forEach(([x,y,z,a,color],i)=>{position(temp,x,y,z);temp.rotation.y=a;temp.scale.set(.039,.109,.023);temp.updateMatrix();batch.setMatrixAt(i,temp.matrix);batch.setColorAt(i,color)});p.add(batch)
 for(let x=-3;x<4;x++)glow(p,x,1.25,1.6,1.8,.48)
}
function rideBuild(){
 const p=scenes[1];lights(p);p.background=new T.Color(0x0b1a30);
 trainPhoto=sheet(p,flat(0xffffff,{map:paint(2048,1200,land)}),0,0,-32,55.3,32.4);
 buildCastle();
 let tree=paint(220,512,(c)=>{c.fillStyle='#030d17';c.fillRect(104,48,12,464);for(let i=0;i<140;i++){let y=i*3.1,s=(i%2?-1:1)*(rng()*.5+.5)*(.26*y+6);c.beginPath();c.moveTo(110,y);c.lineTo(110+s,y+45);c.lineTo(110,y+30);c.fill()}})
 let mat=flat(0xffffff,{transparent:true,map:tree,depthWrite:false})
 for(let i=0;i<38;i++){let h=.95+rng()*4;pines.push(sheet(p,mat,0,h/2-5,-4+rng()*3,h*.5,h))}
 wood=group(p);
 let texture=paint(512,256,(c,w,h)=>{grad(c,w,h,[[0,'#220f10'],[.4,'#6d301c'],[1,'#1d0905']]);for(let i=0;i<300;i++){c.strokeStyle=rng()>.5?'#ee90551a':'#00000039';let y=rng()*h;c.beginPath();for(let x=0;x<w;x+=3)c.lineTo(x,y+sin(x*.021+i)*2);c.stroke()}})
 let mahog=lit(0xffffff,{map:texture}),velvet=lit(0x65121b);
 for(let side of [-1,1]){
   box(wood,mahog,0,side*3.3,0,22,1.32,.3)
   box(wood,bronze,0,side*2.65,.15,22,.15,.26)
   box(wood,gold,0,side*2.57,.15,22,.028,.28)
   let g=group(wood,side*5.3);g.name='edge';
   box(g,mahog,0,0,.1,1,6,.5);box(g,gold,-side*.48,0,.26,.06,5.22,.27)
   for(let k=0;k<13;k++){let o=cyl(g,velvet,.34,.21,7,side*(k*.28+.03),0,.5+.09*sin(k*3.7),18);o.rotation.z=-side*.07}
   box(g,bronze,0,-.45,.88,1.05,.21,.06);box(g,gold,0,-.45,.92,1.12,.04,.02)
 }
 let g=envelope=group(p,0,-.46,2);
 const antique=paint(1024,640,(c,w,h)=>{
  grad(c,w,h,[[0,'#fbeac0'],[.58,'#ead0a2'],[1,'#d2ac72']])
  let g=c.createRadialGradient(512,320,110,512,320,623);g.addColorStop(0,'#fff4ce86');g.addColorStop(.74,'#aa70361a');g.addColorStop(1,'#7a380096');c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let i=0;i<50000;i++){c.fillStyle=rng()>.58?'#58200026':'#f8efd948';c.fillRect(rng()*w,rng()*h,rng()*5,2)}
  c.strokeStyle='#88502c99';c.lineWidth=3;c.strokeRect(28,26,w-56,h-52);c.strokeRect(35,33,w-70,h-66)
  for(let i of [0,1])for(let j of [0,1]){c.save();c.translate(i*w,j*h);c.scale(i?-1:1,j?-1:1);c.beginPath();c.moveTo(28,106);c.quadraticCurveTo(46,46,106,26);c.stroke();c.restore()}
 })
 let paper=lit(0xfff7e7,{roughness:.91,map:antique}),edge=lit(0xb18b56);
 box(g,paper,0,0,0,1.84,1.14,.065)
 function fold(ps,m,z){const shape=new T.Shape(ps.map(([x,y])=>new T.Vector2(x,y)));let geo=new T.ShapeGeometry(shape),v=geo.attributes.position;for(let i=0;i<v.count;i++)geo.attributes.uv.setXY(i,v.getX(i)/1.84+.5,v.getY(i)/1.14+.5);obj(g,geo,m,0,0,z)}
 fold([[-.92,-.57],[0,.15],[.92,-.57]],edge,.036)
 fold([[-.92,-.57],[0,.12],[.92,-.57]],paper,.038)
 fold([[-.92,.57],[0,-.2],[.92,.57]],bronze,.042)
 fold([[-.92,.57],[0,-.16],[.92,.57]],paper,.045)
 let seal=cyl(g,wine,.18,.174,.06,0,-.085,.077);seal.rotation.x=pi*.5
 for(let i=0;i<24;i++){let a=tau*i/24;oval(g,wine,.152*cos(a),-.085+.152*sin(a),.072,.028+rng()*.021,.042,.034)}
 obj(g,new T.TorusGeometry(.148,.018,8,38),lit(0x9b1323),0,-.085,.11)
 const Htex=paint(128,128,(c)=>{c.fillStyle='#ffcd72';c.font='bold 100px Georgia';c.textAlign='center';c.fillText('H',64,101)})
 sheet(g,flat(0xffffff,{map:Htex,transparent:true}),0,-.085,.119,.247,.247)
 glow(g,0,0,-.16,4.3,.86)
}
const wick=lit(0x29120d),wax=lit(0xffde9c),fireMat=flat(0xfff2b0);
function candle(p,x,y,z,h,r,onCake=false){
 const g=group(p,x,y,z);
 cyl(g,wax,r,r*1.05,h,0,h/2,0,16);
 cyl(g,wick,.008,.009,.055,0,h+.018,0,6)
 if(onCake){
   for(let j=0;j<4;j++)ring(g,gold,r,h*(j+.42)/4,.007)
   cyl(g,gold,r*1.5,r*1.9,.06,0,.02,0,16)
 }
 const f=group(g,0,h+.034,0);let o=oval(f,fireMat,0,r*1.45,0,r*.69,r*1.7,r*.69);
 const v=o.geometry= o.geometry.clone();let a=v.attributes.position;for(let i=0;i<a.count;i++){let k=1-.46*a.getY(i);a.setX(i,a.getX(i)*k);a.setZ(i,a.getZ(i)*k)}
 glow(f,0,r*1.55,r*.79,r*22,1.34);
 flames.push({f,onCake,phase:rng()*6});return g
}
function stars(p,m,n,r,y,sz){
 let sh=new T.Shape();for(let k=0;k<10;k++){let a=k*pi/5;let s=k%2?sz*.43:sz;sh[k?'lineTo':'moveTo'](sin(a)*s,cos(a)*s)}
 let geo=new T.ExtrudeGeometry(sh,{depth:.012,bevelThickness:.006,bevelSize:.007,bevelSegments:2})
 for(let i=0;i<n;i++){let a=i*tau/n;obj(p,geo,m,sin(a)*r,y,cos(a)*r).rotation.y=a}
}
function beads(p,m,data){
 let b=new T.InstancedMesh(data.length>160?new T.SphereGeometry(1,10,8):ballGeo,m,data.length),tmp=new T.Object3D();
 data.forEach(([x,y,z,u,v=u,w=u],i)=>{position(tmp,x,y,z);tmp.scale.set(u,v,w);tmp.updateMatrix();b.setMatrixAt(i,tmp.matrix)});p.add(b)
}
function buildCake(){
 let p=cake=group(table,0,.29,0),frost=lit(0xffebc7),navy=lit(0x122543,{roughness:.73}),red=lit(0xad0c20,{roughness:.26}),pearl=[],sugar=[],fruit=[];
 const creamDots=[],choc=lit(0x3b1311);
 lathe(p,bronze,[[0,0],[.83,0],[.88,.04],[.73,.09],[.38,.13],[.23,.24],[.23,.32],[.66,.39],[1.28,.41],[1.31,.47],[0,.47]])
 ring(p,gold,.83,.055,.043);ring(p,gold,1.29,.47,.041);
 for(const [r,y,h,material,n] of [[1.09,.48,.8,navy,12],[.76,1.3,.67,wine,9]]){
   lathe(p,material,[[0,y],[r-.05,y],[r,y+.055],[r,y+h-.05],[r-.03,y+h],[0,y+h]])
   for(let k=0;k<2;k++)ring(p,gold,r,y+.073+k*.06,k?.011:.026)
   lathe(p,frost,[[r-.01,y+h-.09],[r+.018,y+h-.095],[r+.035,y+h-.036],[r+.014,y+h+.014],[r-.02,y+h+.038],[0,y+h+.038]])
   stars(p,gold,n,r+.002,y+.32,.078);if(r>1)p.children.at(-n).visible=false
   for(let i=0;i<n*20;i++){
    let a=tau*i/(n*20),rad=r+.016,b=sin((i%20)*pi/20);
    pearl.push([sin(a)*rad,y+h-.145-.175*b,cos(a)*rad,.022]);
    if(i%20===0)pearl.push([sin(a)*rad,y+h-.18,cos(a)*rad,.052,.077,.052])
    if(i%3==0)sugar.push([sin(a)*r,y+h+.017,cos(a)*r,.062,.061,.062])
    if(i%4==0)creamDots.push([sin(a)*r,y+.05,cos(a)*r,.065,.065,.065])
   }
   for(let i=0;i<n;i++){
    const a=i*tau/n,R=r-.112;
    fruit.push([sin(a)*R,y+h+.119,cos(a)*R,.095,.104,.095])
    for(let k=0;k<7;k++){
     let ang=a+pi/n+k*.013;
     creamDots.push([sin(ang)*R,y+h+.052+.024*k,cos(ang)*R,.105-k*.013,.059,.105-k*.013])
    }
   }
 }
 beads(p,gold,pearl);beads(p,frost,sugar.concat(creamDots));beads(p,red,fruit)
 for(let i=-2;i<=2;i++)candle(p,i*.209,2.004,i%2?.155:-.115,.54-.082*Math.abs(i),.039,true)
 // Gold crescent and stars on the centre tier.
 let cres=new T.Shape();cres.absarc(0,0,.194,.26*pi,1.74*pi,false);cres.absarc(.117,0,.143,1.545*pi,.455*pi,true);cres.closePath();
 obj(p,new T.ExtrudeGeometry(cres,{depth:.02,bevelSize:.006,bevelThickness:.009,bevelSegments:2}),gold,0,.852,1.105)
 let badge=group(p,0,0,.11);stars(badge,gold,1,.995,.867,.062);badge.position.x=.08;
 fireLight=new T.PointLight(0xffa442,4,4);p.add(position(fireLight,0,2.72,.34))
}
function hallBuild(){
 const p=scenes[2];lights(p);hallPhoto=backdrop(p,'hall',-15);hallPhoto.material.color.setScalar(.65);
 for(let i=0;i<37;i++){
   let z=rng()*13-11,x=(.15+rng()*.76)*(8-z)*.79*(i%2?-1:1);
   let y=(.05+rng()*.32)*(8-z);
   let g=candle(p,x,y,z,.29+rng()*.46,.04+rng()*.025);floating.push([g,y,i]);
 }
 table=group(p,0,-1.9,0)
 cyl(table,lit(0x2e0e0b,{roughness:.93}),4.7,4.7,.21,0,-.115,0,90)
 const cloth=paint(512,512,(c,w,h)=>{c.fillStyle='#772337';c.fillRect(0,0,w,h);for(let i=0;i<8000;i++){c.fillStyle=rng()>.5?'#38141422':'#ffac5e22';c.fillRect(rng()*w,rng()*h,rng()*9,1)}for(let i of [9,16,496,503]){c.fillStyle='#dfa449';c.fillRect(i,0,3,h)}})
 box(table,lit(0xffffff,{map:cloth}),0,0,0,3.05,.018,8.7)
 cyl(table,bronze,1.56,1.46,.25,0,.15,0,96)
 cyl(table,wine,1.54,1.54,.173,0,.163,0,96)
 ring(table,gold,1.52,.064,.035);ring(table,gold,1.55,.275,.032)
 let shadow=paint(128,128,c=>haze(c,64,64,64,'#13030bf3'))
 let sh=sheet(table,flat(0xffffff,{map:shadow,transparent:true,depthWrite:false}),0,.29,0,3,3);sh.rotation.x=-pi/2
 buildCake()
 const groundShadow=(x,z,r,y=.015)=>{
 let d=sheet(table,flat(0xffffff,{map:shadow,transparent:true,depthWrite:false,opacity:.98}),x,y,z,r,r);d.rotation.x=-pi/2
 }
 groundShadow(0,0,4.6)
 for(let s of [-1,1]){
  for(let j=0;j<3;j++){
    let x=s*(2.2+.4*j),z=-.72-.27*(j%2),h=[1.03,1.6,.74][j];
    groundShadow(x,z,1.23);lathe(table,bronze,[[0,0],[.25,0],[.26,.06],[.15,.11],[.05,.19],[.05,h-.13],[.17,h-.03],[.15,h],[0,h]],x,0,z);
    oval(table,gold,x,h*.65,z,.1,.14,.1)
    candle(table,x,h,z,.63,.079)
  }
  groundShadow(s*1.92,.66,1.16);let g=group(table,s*1.92,0,.66)
  lathe(g,gold,[[0,.01],[.26,.01],[.24,.055],[.048,.125],[.044,.5],[.22,.58],[.3,.81],[.31,1.02],[.34,1.09],[.31,1.11],[.28,1.04],[.25,.78],[0,.6]])
  ring(g,bronze,.308,.89);ring(g,bronze,.32,1.04)
  cyl(g,wine,.29,.29,.02,0,1.04,0)
  for(let j=0;j<3;j++){
   let platter=group(table,s*(2.5+j*.53),0,1.94-j*1.32)
   groundShadow(platter.position.x,platter.position.z,1.94);cyl(platter,cream,.63,.48,.078,0,.06,0);ring(platter,gold,.63,.104)
   const berries=[],pastry=[],snow=[]
   for(let k=0;k<7;k++){const a=tau*k/7,x=.365*cos(a),z=.365*sin(a)
    if((j+s+4)%2){
     pastry.push([x,.145,z,.151,.063,.151],[x,.232,z,.151,.065,.151]);snow.push([x,.19,z,.145,.043,.145])
    }else{
     for(let q=0;q<6;q++)berries.push([x+.11*sin(q*1.7),.175+.098*(q%2),z+.11*cos(q*1.7),.088,.097,.088])
    }
   }
   if(berries.length)beads(platter,lit(0x8d1732,{roughness:.3}),berries)
   if(pastry.length){beads(platter,lit(0xba5726),pastry);beads(platter,cream,snow)}
   oval(platter,wine,0,.21,0,.18,.17,.18)
  }
 }
}
function resize(){
 renderer.setPixelRatio(D);renderer.setSize(W,H,false);camera.aspect=W/H;camera.updateProjectionMatrix()
 let a=W/H,h=vh*15/8,ph=Math.max(a/1.7778,a<=1.1?.645:1)*h*1.032;
 if(platformPhoto) platformPhoto.scale.set(ph*1.7778,ph,1);if(platformPhoto) platformPhoto.position.set(-Math.max(0,ph*1.7778-a*h)*(a<=1.1?.385:.03),a<=1.1?h*.5-ph*.49:0,-7)
 let hh=vh*23/8,hw=Math.max(hh*a*1.12,hh*1.06);
 if(hallPhoto) hallPhoto.scale.set(hw,hw*1.055,1);if(hallPhoto) hallPhoto.position.y=-(hw*1.055-hh)*.34
 if(wood) wood.children.filter(o=>o.name==='edge').forEach(g=>g.position.x=Math.sign(g.position.x)*(vh*a*.434+.49))
 if(table) table.scale.setScalar(Math.min(1.035,a*1.41));if(table) table.position.y=-1.62*table.scale.x-.15
 if(envelope) envelope.scale.setScalar(Math.min(1.05,a*1.56));if(castle) castle.scale.setScalar(Math.min(.79,a*1.04))
}
const portals = {};
const smooth = value => {
 const u = Math.max(0, Math.min(1, value));
 return u * u * (3 - 2 * u);
};
function portal(number) {
 const hall = number === 2;
 const p = scenes[number];
 const root = group(p,0,0,hall?17:13);
 const panels = [];
 const timber = lit(hall ? 0x3a1e16 : 0x6b1420);
 const height = hall ? 9 : 6;
 const width = hall ? 2.35 : 1.6;
 const trim = lit(0xd7a150,{metalness:.62,roughness:.35});
 const stone = lit(hall ? 0x282330 : 0x310d18);
 const lamp = flat(0xffdea0);
 for (const side of [-1,1]) {
  const frame = group(root,side*width,0,0);
  const pivot = group(frame);
  panels.push({pivot,side});
  const panel = group(pivot,-side*width*.5,0,0);
  box(panel,timber,0,0,0,width,height,.22);
  for (let i=0;i<6;i++) box(panel,dark,(i/6-.5)*width,0,.111,.012,height,.012);
  for (const dir of [-1,1]) {
   box(panel,trim,dir*(width*.5-.09),0,.12,.04,height,.04);
   for (const row of [-1,1]) {
    box(panel,bronze,dir*(width*.5-.25),row*height*.23,.13,.06,height*.38,.05);
    box(panel,bronze,0,row*height*.23+dir*height*.19,.13,width-.44,.075,.05);
   }
   box(panel,trim,0,dir*.22,.13,width,.05,.045);
  }
  const knob=group(panel,-side*(width/2-.29),-.48,.22);
  oval(knob,trim,0,0,0,.127,.127,.09);
  obj(knob,new T.TorusGeometry(.128,.026,8,28),gold,0,-.133,.117);
  for(let j=0;j<7;j++) {
   oval(panel,gold,(j-3)*(width-.4)/6,0,.135,.032);
  }
  if(hall){
   const diamond=box(panel,bronze,0,1.24,.16,.83,.83,.046);
   diamond.rotation.z=pi/4;
   const inlay=box(panel,timber,0,1.24,.19,.71,.71,.04);
   inlay.rotation.z=pi/4;
   const star=group(panel,0,1.24,.215);
   stars(star,gold,1,.01,0,.29);
  }else{
   box(panel,bronze,0,1.05,.14,width-.46,1.49,.06);
   box(panel,flat(0x243347),0,1.05,.18,width-.55,1.39,.04);
   for (let j=-1;j<=1;j++)box(panel,trim,j*.32,1.05,.21,.02,1.39,.03);
  }
  box(frame,stone,side*7,0,.4,14,height+6,.4);
  box(frame,bronze,side*.12,0,.7,.24,height,.24);
  box(frame,gold,side*.13,0,.84,.028,height,.02);
  for(let k=0;k<4;k++)box(frame,trim,side*5,-1.4+k*.9,.615,10,.026,.025);
  box(frame,bronze,side*.62,.16,.81,.44,.92,.35);
  box(frame,lamp,side*.62,.16,1,.32,.72,.1);
  glow(frame,side*.62,.16,1.1,2.1,1.2);
  const point = new T.PointLight(0xffad56,5.5,5);
  frame.add(position(point,side*.62,.16,1.25));
 }
 box(root,stone,0,height/2+.91,0,26,2.1,1.2);
 box(root,trim,0,height/2-.12,.65,2*width+.4,.12,.5);
 const plaque=paint(512,120,(c,w,h)=>{
  c.fillStyle='#56111b';c.fillRect(0,0,w,h);
  c.strokeStyle='#eab860';c.lineWidth=6;c.strokeRect(5,5,w-10,h-10);
  c.fillStyle='#ffe0a2';c.font='bold 46px Georgia';c.textAlign='center';
  c.fillText(hall?'THE GREAT HALL':'9 ¾   ·   5972',256,76);
 });
 sheet(root,flat(0xffffff,{map:plaque}),0,2.23,.89,2.34,.55);
 for(let i=0;i<3;i++){
  box(root,timber,0,-2.7-i*.22,1.22+i*.56,2*width+.3,.26,1.15);
  box(root,gold,0,-2.62-i*.22,1.8+i*.56,2*width+.3,.038,.035);
 }
 const aisle = group(p);
 const floor = hall ? -2.6 : -2.85;
 if (hall) {
  cyl(table,timber,4.67,4.69,2.96,0,-1.59,0,60);
  ring(table,bronze,4.68,-.35,.065);
  ring(table,gold,4.68,-.45,.016);
 } else {
  box(aisle,timber,0,3.36,6.6,25,.18,13.7);
  for(let j=0;j<8;j++)box(aisle,bronze,0,3.21,1.7*j,17,.06,.07);
  box(aisle,timber,0,-2.64,1.1,10,1.1,1.5);
  box(aisle,bronze,0,-2.1,1.8,10,.055,.13);
 }
 box(aisle,dark,0,floor-.1,10,28,.2,26);
 box(aisle,wine,0,floor+.01,10,3.8,.03,23);
 for(const side of [-1,1]){
  box(aisle,bronze,side*1.82,floor+.04,10,.055,.02,23);
  if(hall) {
   box(aisle,timber,side*3.65,-1.28,10,2.85,.24,13);
   box(aisle,bronze,side*2.23,-1.22,10,.045,.07,13);
   for(let j=0;j<7;j++){
    const z=4.4+j*1.8;
    box(aisle,dark,side*2.72,-2,z,.22,1.5,.22);
    cyl(aisle,cream,.43,.31,.06,side*2.96,-1.12,z,24);
    cyl(aisle,bronze,.12,.07,.6,side*2.48,-.85,z+.49,12);
    candle(aisle,side*2.48,-.55,z+.49,.42,.045);
    box(aisle,stone,side*5.55,1.5,z,.6,9,.72);
    box(aisle,bronze,side*5.55,.31,z,.75,.16,.84);
    glow(aisle,side*4.9,1,z,2.7);
   }
  }else{
   box(aisle,timber,side*3.5,-.62,6,2.2,4.3,11);
   for(let j=0;j<6;j++){
    box(aisle,wine,side*2.37,-.5,1.9+j*1.63,.26,3.1,1.55);
    box(aisle,trim,side*2.2,1.06,1.9+j*1.63,.09,.08,1.6);
   }
  }
 }
 portals[number]={root,aisle,panels,width};
}
function cameraWalk(number) {
 const {root,aisle,panels,width} = portals[number];
 const hall=number===2;
 const travel=journeyProgress();
 const open=smooth((travel-.105)/.38);
 const progress=smooth((travel-.085)/.915);
 root.visible=travel<.84;
 aisle.visible=travel<1;
 const travelDepth=(hall?16:12)+(W/H<.8?3.1:0);
 for(const {pivot,side} of panels){
  if(hall) pivot.rotation.y=-side*open*1.48;
  else pivot.position.x=side*open*width;
 }
 const walking=Math.sin(progress*pi);
 const distance=8+(1-progress)*travelDepth;
 const shift=sin(progress*10*pi)*walking;
 const sway=cos(progress*18*pi)*walking;
 const close=hall?wishZoom:0;
 const baseHeight=hall?1.48:0;
 const eyeHeight=baseHeight*progress+.07*sway+(hall?.25*walking:.56*walking);
 camera.position.set(.085*shift+mx*(hall?.68:.47),eyeHeight+my*.23,distance-close*(W/H>.8?1.18:.61));
 camera.lookAt(-mx*.28, -.12*progress+my*.08+.08*close, Math.max(0,distance-8));
 if(hall) {
  const h=vh*(distance+15)/8;
  const w=Math.max(h*camera.aspect*1.14,h*1.08);
  hallPhoto.scale.set(w,w*1.055,1);
  hallPhoto.position.y=-(w*1.055-h)*.34;
 } else {
  envelope.position.y=-.68+sin(t*1.5)*.04-.37*(1-progress);
  envelope.rotation.set(-.23+my*.22,.15*sin(t*.9)+mx*.4,-.058+sin(t)*.035);
 }
}
function cakeLights() {
 let index=0;
 const wicks=[];
 flames.forEach(({f,onCake,phase})=>{
  const i=onCake?index++:-1;
  f.visible=!onCake||i>=outCount;
  const bend=onCake?air:0;
  f.scale.y=(1+.145*sin(t*9+phase)+.08*sin(t*20+phase))*(1-bend*.38);
  f.rotation.z=.125*sin(t*7+phase)-bend*1.15;
  if(onCake){
   const point=f.getWorldPosition(new T.Vector3()).project(camera);
   wicks.push([(point.x+1)*W/2,(1-point.y)*H/2]);
  }
 });
 wickPoints=wicks;
 fireLight.intensity=(5-outCount)*(.82+.08*sin(t*7))*(1-air*.5);
}

// Build one mesh per rigid part so animated sleeves, feet and heads stay inexpensive.
const ceramic=lit(0xffffff,{vertexColors:true,roughness:.77});
function fuse(root){
 const positions=[],normals=[],colors=[];
 root.updateMatrixWorld(true);
 const inv=root.matrixWorld.clone().invert(),v=new T.Vector3(),n=new T.Vector3();
 const remove=[];
 root.traverse(m=>{
  if(!m.isMesh||m.material.map||m.material.vertexColors||m.material.transparent||!m.material.isMeshStandardMaterial)return;
  const matrix=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld);
  const normalMat=new T.Matrix3().getNormalMatrix(matrix);
  const {position,normal}=m.geometry.attributes,idx=m.geometry.index;
  if(!normal)return;
  for(let i=0;i<(idx?idx.count:position.count);i++){
   const j=idx?idx.getX(i):i;
   v.fromBufferAttribute(position,j).applyMatrix4(matrix);n.fromBufferAttribute(normal,j).applyNormalMatrix(normalMat);
   positions.push(v.x,v.y,v.z);normals.push(n.x,n.y,n.z);
   const c=m.material.color;colors.push(c.r,c.g,c.b)
  }
  remove.push(m)
 });
 if(!remove.length)return;
 for(const m of remove)m.parent.remove(m);
 const geom=new T.BufferGeometry();
 for(const [name,a] of Object.entries({position:positions,normal:normals,color:colors}))geom.setAttribute(name,new T.Float32BufferAttribute(a,3));
 obj(root,geom,ceramic)
}
const robe=lit(0x1f2033),boot=lit(0x16101b),ink=lit(0x231420),ivory=lit(0xffedca);
const wool=[0x99152a,0x144273,0x006454,0xe4972b].map(c=>lit(c));
const trims=[0xffac39,0xa4cee5,0xb6d1bb,0x28253c].map(c=>lit(c));
const skins=[0xf0ae75,0xb96e47,0xf7bd91,0x944b2f].map(c=>lit(c));
const locks=[0x622016,0x231a25,0x45202a,0x26191c].map(c=>lit(c));
const chars=new Map(),smallOrb=new T.SphereGeometry(1,10,7);
function bead(p,m,x,y,z,w,h=w,d=w){
 const b=obj(p,smallOrb,m,x,y,z);b.scale.set(w,h,d);return b
}
function makeDoll(id,walk){
 const body=new T.Group(),cap=group(body),head=group(body,0,1.53,0);
 const scarf=wool[id],stripe=trims[id],hair=locks[id],skin=skins[id],long=id%2===0;
 // Velvet robe with split lapels, school scarf and brass pin
 cyl(cap,robe,.213,.335,.8,0,.91,0,14).scale.z=.76;
 cyl(cap,boot,.288,.32,.05,0,.52,0,14).scale.z=.78;
 for(let d of [-1,1]){
  let lapel=box(cap,scarf,d*.094,1.175,.156,.102,.316,.046);lapel.rotation.z=-d*.34;
  box(cap,ivory,d*.045,1.253,.184,.094,.14,.02).rotation.z=-d*.38;
 }
 box(cap,scarf,0,1.18,.206,.043,.16,.02);
 for(let i=0;i<3;i++)bead(cap,bronze,0,.78+.109*i,.223-.009*i,.02);
 bead(cap,stripe,.153,1.092,.154,.053,.064,.024);
 bead(cap,scarf,.153,1.095,.17,.039,.048,.016);
 const tail=group(cap,-.139,1.27,.15);tail.rotation.set(-.14,0,-.12);
 box(tail,scarf,0,-.31,0,.129,.62,.069);
 for(let j of [1,2,5,6])box(tail,stripe,0,-.093*j,.002,.13,.035,.071);
 bead(cap,scarf,0,1.34,0,.271,.105,.224);
 bead(cap,stripe,0,1.365,0,.271,.03,.225);
 bead(cap,scarf,0,1.39,0,.257,.064,.207);
 fuse(cap);
 // Rounded figurine faces with bright eyes and a curved smile
 bead(head,skin,0,.075,0,.249,.253,.226);
 bead(head,hair,0,.136,-.078,.269,.274,.222);
 if(long)bead(head,hair,0,-.06,-.11,.278,.333,.157);
 for(let d of [-1,1]){
  bead(head,skin,.232*d,.056,0,.041,.061,.053);
  bead(head,hair,.218*d,.143,.068,.05,long?.223:.129,.082);
  bead(head,ink,.089*d,.063,.211,.022,.039,.012);
  bead(head,ivory,.089*d-.006,.077,.223,.0065);
  bead(head,lit(0xe17761),.151*d,.015,.17,.039,.014,.011);
  bead(head,hair,.094*d,.13,.212,.045,.012,.011).rotation.z=d*.09;
  if(id===1){
   const lens=obj(head,new T.TorusGeometry(.074,.007,6,20),bronze,d*.091,.065,.23);
   box(head,bronze,0,.07,.233,.04,.011,.01)
  }
  if(long)for(let i=0;i<3;i++)bead(head,hair,d*(.235+.037*sin(i)),.033-.111*i,.053,.072,.103,.085)
 }
 const smile=new T.QuadraticBezierCurve3(new T.Vector3(-.059,0,.214),new T.Vector3(0,-.074,.216),new T.Vector3(.059,0,.214));
 obj(head,new T.TubeGeometry(smile,8,.009,5,false),ink);
 for(let j=-2;j<3;j++){
  bead(head,hair,j*.083,.25+.028*cos(j*2),.152-.016*Math.abs(j),.106,.109,.074).rotation.z=.32
 }
 if(id!==2){
  const hat=group(head,0,.261,0);hat.rotation.z=(id-1)*.107;
  cyl(hat,robe,.373,.377,.041,0,0,0,22);
  cyl(hat,robe,.116,.286,.359,0,.18,0,14);
  cyl(hat,scarf,.24,.278,.091,0,.069,0,14);
  cyl(hat,stripe,.239,.244,.022,0,.118,0,14);
  const tip=cyl(hat,robe,.012,.123,.263,-.066,.45,0,14);tip.rotation.z=.67;
  bead(hat,stripe,-.148,.548,0,.024)
 }else{
  bead(head,hair,.19,.342,-.098,.149);
  bead(head,stripe,.247,.249,.088,.057,.05,.032)
 }
 fuse(head);
 for(const d of [-1,1]){
  const arm=group(body,d*.205,1.247,0),leg=group(body,d*.118,.68,0);
  cyl(arm,robe,.098,.132,.51,0,-.221,0,10);
  bead(arm,robe,0,.012,0,.1);
  cyl(arm,stripe,.132,.133,.023,0,-.434,0,10);
  bead(arm,skin,0,-.523,0,.079,.112,.076);
  if(!walk&&d===1){
   cyl(arm,bronze,.018,.011,.443,0,-.75,0,8);
   bead(arm,cream,0,-.976,0,.029)
  }
  if(walk&&d===1){
   const bag=group(arm,0,-.73,0);
   box(bag,bronze,0,.159,0,.064,.05,.2);box(bag,lit(0x652f20),0,-.03,0,.184,.335,.48);
   for(let i of [-1,1]){box(bag,boot,0,-.029,.151*i,.19,.346,.048);box(bag,bronze,.098,.025,.151*i,.018,.043,.054)}
  }
  cyl(leg,boot,.081,.064,.566,0,-.296,0,10);
  bead(leg,boot,0,-.592,.046,.096,.085,.155);
  fuse(arm);fuse(leg)
 }
 return body
}
function student(p,id,walk){
 const key=id+':'+walk;
 if(!chars.has(key))chars.set(key,makeDoll(id,walk));
 const b=chars.get(key).clone();p.add(b);
 const [,head,left,ll,right,rl]=b.children;
 const flare=walk?null:glow(right,0,-.976,0,.89,1.6);
 return {b,head,left,ll,right,rl,flare}
}
let friendsGroup,cheerers=[],feastLight;
function buildFriends(){
 const p=friendsGroup=group(scenes[2]);
 const runner=lit(0x731831,{roughness:.59}),brass=lit(0xe7b45d,{metalness:.47,roughness:.28});
 box(p,lit(0x37212c),0,-1.42,.9,20,1.84,.32);
 box(p,brass,0,-.5,.9,20,.049,.41);
 box(p,lit(0x30181a,{roughness:.92}),0,-1.09,5.34,17,.15,5.7);
 const weave=paint(256,1024,(c,w,h)=>{
  c.fillStyle='#63172a';c.fillRect(0,0,w,h);
  for(let i=0;i<17000;i++){c.fillStyle=i%2?'#f3a85f17':'#10081a3f';c.fillRect(rng()*w,rng()*h,1+rng()*4,1)}
  for(let side of [19,237]){
   c.strokeStyle='#ebb268';c.lineWidth=1;
   for(let y=0;y<1024;y+=32){
    c.beginPath();c.moveTo(side,y);c.lineTo(side+7,y+16);c.lineTo(side,y+32);c.lineTo(side-7,y+16);c.closePath();c.stroke();
    c.fillStyle='#ffc876';c.fillRect(side-1.75,y+14,3.5,4)
   }
  }
 });
 const carpet=sheet(p,lit(0xffffff,{map:weave}),0,-.985,5.34,1.52,5.7);carpet.rotation.x=-pi/2;
 const occlusion=paint(128,128,c=>haze(c,64,64,64,'#0c0513ef'));
 function shadeAt(x,z,r){
  const sh=sheet(p,flat(0xffffff,{map:occlusion,transparent:true,depthWrite:false}),x,-1.002,z,r,r*.88);
  sh.rotation.x=-pi/2
 }
 for(const side of [-1,1]){
  for(let j=0;j<2;j++)box(p,brass,side*(.69+j*.047),-.977,4.7,.012,.009,4.4);
  for(let i=0;i<7;i++){
   const x=side*(1.02+.65*i),z=3.35+.295*sin(6*i);
   shadeAt(x,z,.82);shadeAt(side*(1.29+.83*i),4.21,1.22);
   const pair=group(p,x,-1,z);
   cyl(pair,brass,.134,.15,.039,0,.022,0,16);
   cyl(pair,brass,.026,.064,.26,0,.144,0,12);
   if(i%2===0){
    cyl(pair,brass,.16,.074,.204,0,.31,0,22);
    candle(pair,0,.403,0,.15+.091*cos(i*3),.042)
   }else{
    cyl(pair,brass,.141,.061,.252,0,.37,0,18);
    cyl(pair,wine,.129,.135,.01,0,.492,0,18)
   }
   let plate=cyl(p,brass,.38,.34,.046,side*(1.29+.83*i),-.972,4.21,32);
   cyl(p,ivory,.338,.32,.033,plate.position.x,-.944,plate.position.z,28)
  }
 }
 for(let i=0;i<63;i++){
  box(p,brass,(rng()-.5)*3.19,-.967,3+rng()*2.7,.026,.008,.027+rng()*.048).rotation.y=i
 }
 feastLight=new T.PointLight(0xffbd69,4.8,6);p.add(position(feastLight,0,.23,3.87));
 for(let k=0;k<2;k++)for(let j=-5;j<=5;j++){
  const slot=j+(k?.5:0);
  const id=k?(j+8)%4:([0,2,1][j+1]??(j+9)%4);
  const figure=student(p,id,false);
  figure.b.scale.setScalar(k?.84:1);
  position(figure.b,slot*1.14,-1.69+(k?.55+.09*cos(j*16):.052*cos(j*3)),2.12-k*1.78-.145*Math.abs(j));
  figure.b.rotation.y=-.11*slot;
  cheerers.push({...figure,id,k,j,base:figure.b.position.y})
 }
}
function partyCamera(){
 if(partySwitch&&!friendsGroup)buildFriends();
 if(friendsGroup)friendsGroup.visible=partySwitch;
 table.visible=!partySwitch;
 if(!showOn||walkDuration)return;
 if(!partySwitch){
  camera.position.y+=lookY*.27;
  camera.rotation.x+=lookY*.96;
  return
 }
 const aim=lookX*.43;
 camera.position.set(lookX*.24,.196,8.51+confine((.87-W/H)*2.5)*.73);
 camera.rotation.set(lookY,-aim,0,'YXZ');
 camera.updateMatrixWorld();friendSpots.length=0;
 const s=Math.max(1,W/H*.89);
 hallPhoto.scale.set(32*s,34*s,1);hallPhoto.position.y=2;
 feastLight.intensity=3.6+sin(t*5)*.52;
 for(const f of cheerers){
  const {j,b,id,k,head,right,left,flare,base}=f;
  const talking=!k&&Math.abs(j)<2&&speaking===id;
  const beat=low?0:sin(t*(talking?7:4)+j*2+k);
  const near=confine(W/H*2.06,.81,1);
  b.position.x=(j+(k?.5:0))*near*(W/H>.94?1.41:.94);
  b.position.y=base+(talking?.115:0)+beat*(talking?.048:.024);
  head.rotation.x=-.1+beat*.069;head.rotation.z=.095*sin(t*1.8+j);
  head.rotation.y=.123*sin(t*1.33+j);
  right.rotation.z=(talking?2.68:1.8)+beat*.32;
  right.rotation.x=talking?-.39:-.94;
  left.rotation.z=-(k?2.53:1.05)+.36*cos(t*3.1+j*4);
  left.rotation.x=-1.17;
  if(!k){
   const pos=head.getWorldPosition(new T.Vector3()).project(camera);
   friendSpots.push([id===3?0:id,(pos.x+1)*W*.5,(1-pos.y)*H*.5])
  }
  flare.material.opacity=talking?2:.92+.44*beat
 }
}

let trainScene,doors=[],walkers=[],vapour=[],doorLamp,beacon,windowLight;
function coachWindow(){
 return paint(256,320,(c,w,h)=>{
  grad(c,w,h,[[0,'#512017'],[.1,'#bc6334'],[.54,'#eeae64'],[.86,'#c6753a'],[1,'#2a1520']]);
  for(let x=0;x<=w;x+=128){c.fillStyle='#321c21';c.fillRect(x,0,7,h)}
  c.fillRect(0,h*.27,w,7);
  haze(c,125,126,120,'#fff6b5');
  for(let d of [-1,1]){
   c.save();if(d===1){c.translate(w,0);c.scale(-1,1)}
   for(let j=0;j<8;j++){
    c.fillStyle=j%2?'#561922':'#73242a';
    const width=82-j*8;
    c.beginPath();c.moveTo(0,0);c.lineTo(width,0);c.quadraticCurveTo(.7*width,145,.29*width,186);c.lineTo(width*.74,h);c.lineTo(0,h);c.fill()
   }
   c.restore()
  }
  for(let j=0;j<2;j++){
   c.fillStyle='#291623b5';c.beginPath();c.arc(65+j*120,238+j*18,28,0,tau);c.fill();
   c.beginPath();c.arc(65+j*120,325,68,0,tau);c.fill()
  }
  for(let i=0;i<2500;i++){c.fillStyle=rng()>.5?'#ffdfaa30':'#151a3120';c.fillRect(rng()*w,rng()*h,1,3*rng())}
 })
}
function stationBuild(){
 const p=trainScene=new T.Scene();
 p.background=new T.Color(0x0c1829);p.fog=new T.FogExp2(0x18263b,.038);
 p.add(new T.HemisphereLight(0xe3eeff,0x996353,.75));
 for(const [x,y,z,color,power] of [[-5,9,5,0xffd8a0,1.52],[2,6,-6,0xa0cfff,2.3]]){
  const d=new T.DirectionalLight(color,power);p.add(position(d,x,y,z))
 }
 const lacquer=lit(0x88152a,{metalness:.35,roughness:.35}),iron=lit(0x191925),edge=lit(0xc68b4a,{metalness:.35}),stripe=lit(0xfbc567);
 const car=group(p,0,0,.3);
 car.rotation.y=.186;
 const roof=paint(1400,320,(c,w,h)=>{
  grad(c,w,h,[[0,'#111426'],[1,'#517084']]);
  for(let x=0;x<w;x+=60){
   c.fillStyle='#15202a';c.fillRect(x,0,5,h);
   if(x%180===0){c.fillRect(x-4,0,13,h);c.fillStyle='#9c7958';c.fillRect(x,0,2,h)}
  }
  for(let y=0;y<h;y+=80){c.fillStyle='#0f1828';c.fillRect(0,y,w,12)}
  for(let i=0;i<1600;i++){c.fillStyle='#ffcb7744';c.fillRect(rng()*w,rng()*h,1,3)}
 });
 sheet(car,flat(0xffffff,{map:roof}),0,4.43,-1.9,35,5.8);
 const glass=flat(0xffffff,{map:coachWindow()});
 for(let j=-7;j<=7;j++){
  const panel=group(car,j*1.98,0,0);
  box(panel,iron,0,1.731,-.24,1.99,.334,.85);
  box(panel,edge,0,1.536,.06,1.99,.053,.11);
  box(panel,iron,0,-1.471,-.065,1.991,.222,.166);
  if(!j)continue;
  box(panel,lacquer,0,.071,-.13,1.982,2.96,.27);
  box(panel,dark,0,.572,.05,1.58,1.54,.13);
  box(panel,edge,0,.572,.106,1.52,1.48,.066);
  sheet(panel,glass,0,.573,.144,1.432,1.377);
  for(let a of [1.41,-.309,-.377,-1.246])box(panel,edge,0,a,.044,1.98,.025,.059);
  for(let side of [-1,1])box(panel,dark,.97*side,.04,.034,.038,2.82,.047);
  for(let a=0;a<10;a++)bead(panel,bronze,.929,.9-a*.22,.05,.018);
  const emblem=group(panel,0,-.802,.089);
  emblem.rotation.z=.02;bead(emblem,edge,0,0,0,.165,.165,.024);
  bead(emblem,wine,0,0,.021,.145,.145,.021);
  for(let s of [-1,1])for(let n=0;n<3;n++){
   const wing=box(emblem,edge,.27*s,.059*n-.053,0,.21+n*.074,.02,.02);wing.rotation.z=s*.22
  }
  const a=group(panel,0,-1.586,-.23);a.rotation.x=pi/2;
  cyl(a,iron,.556,.556,.22,0,0,0,22);ring(a,bronze,.456,-.12,.028)
 }
 const inside=flat(0xffffff,{map:paint(320,512,(c,w,h)=>{
  grad(c,w,h,[[0,'#4f1c09'],[.16,'#ffd28a'],[.54,'#fff1c0'],[.78,'#fcab60'],[1,'#632819']]);
  for(let j=0;j<5;j++){
   const k=j*22;c.lineWidth=7-j;c.strokeStyle='rgba(88,33,16,'+(.6-j*.13)+')';c.strokeRect(k,k*1.35,w-2*k,h-2.8*k)
  }
  haze(c,160,210,174,'#fffbd4')
 })});
 sheet(car,inside,0,.037,-.207,2.1,3.17);
 for(let side of [-1,1]){
  const frame=group(car,side*.893,.043,.146);
  box(frame,iron,0,0,0,.187,3,.238);
  box(frame,stripe,-side*.086,0,.089,.054,2.96,.134);
  cyl(frame,edge,.037,.037,1.56,0,-.313,.26,12);
  for(let j of [-1,1])box(frame,bronze,0,-.313+j*.762,.15,.087,.088,.27);
  const door=group(car,side*.568,.014,.029);doors.push({side,door});
  box(door,lacquer,0,0,0,.843,2.854,.098);
  box(door,edge,0,.543,.059,.648,1.29,.028);
  sheet(door,glass,0,.543,.078,.594,1.23);
  for(let y of [-.28,-1.22])box(door,edge,0,y,.075,.64,.023,.036);
  for(let x of [-.31,.31])box(door,edge,x,-.746,.075,.023,.947,.036);
  bead(door,edge,-side*.295,-.21,.123,.066);
 }
 const sign=paint(768,144,(c,w,h)=>{
  grad(c,w,h,[[0,'#6b141a'],[1,'#2e0b13']]);c.lineWidth=4;c.strokeStyle='#daa965';c.strokeRect(6,6,w-12,h-12);
  c.fillStyle='#ffe3a3';c.font='bold 56px Georgia';c.textAlign='center';c.fillText('HOGWARTS  EXPRESS',384,92)
 });
 sheet(car,flat(0xffffff,{map:sign}),0,1.756,.255,2.72,.51);
 for(let i=0;i<3;i++){
  box(car,iron,0,-1.477-i*.186,.298+i*.231,1.705,.114,.405);
  box(car,edge,0,-1.44-i*.186,.49+i*.231,1.705,.025,.02)
 }
 const floorMat=paint(1024,512,(c,w,h)=>{
  grad(c,w,h,[[0,'#181d28'],[.5,'#393439'],[1,'#171826']]);
  for(let x=0;x<1024;x+=128)haze(c,x,130,130,'#f0b1693d');
  haze(c,512,105,258,'#ffc88a8a');
  for(let i=0;i<43000;i++){
   c.fillStyle=rng()>.5?'#ffd69e17':'#0109142d';c.fillRect(w*rng(),h*rng(),1+rng()*14,1.54)
  }
  c.strokeStyle='#080b13a1';c.lineWidth=2;
  for(let i=0;i<16;i++)for(let j=-1;j<18;j++)c.strokeRect(j*64+(i%2)*32,i*32,64,32);
  c.fillStyle='#d3a7778c';c.fillRect(0,133,w,5)
 });
 const floor=sheet(car,flat(0xffffff,{map:floorMat}),0,-1.97,4.1,34,12);
 floor.rotation.x=-pi/2;
 doorLamp=glow(car,0,.78,.263,3.3,1.2);
 beacon=glow(car,0,1.32,.325,.66,1.3);
 windowLight=new T.PointLight(0xffb54d,8,5.8);car.add(position(windowLight,0,1.06,1.4));
 const dim=paint(128,128,c=>haze(c,64,64,64,'#030307fa'));
 for(let i=0;i<5;i++){
  const figure=student(car,i%4,true);
  const shadow=sheet(car,flat(0xffffff,{map:dim,transparent:true,depthWrite:false}),0,-1.965,0,1.53,.85);shadow.rotation.x=-pi/2;
  const size=.91+(i%3)*.068;figure.b.scale.setScalar(size);
  walkers.push({...figure,i,shadow})
 }
 for(let i=0;i<19;i++)vapour.push(glow(car,0,0,1,1,.19,smoke));
}
function stationCamera(){
 if(!atTrain){
  const angle=lookX*(W/H>1?.093:.152);
  const s=1+Math.abs(angle)*1.74+Math.abs(lookY)*.52;
  camera.position.set(.75*lookX,.25*lookY,8-15*(1-1/s));
  camera.rotation.set(lookY*.14,-angle,0,'YXZ');
  return
 }
 if(!trainScene)stationBuild();
 const u=leaving?curve((clock-stepTime)/1.53):0,elapsed=clock-trainTime;
 const turn=lookX*(W/H>1?.49:.53);
 camera.position.set(lookX*.46+.054*sin(12*u),.016+.16*u+.039*cos(21*u)*sin(pi*u),8.44-6.65*u);
 camera.rotation.set(-.052+lookY*.59,-turn,0,'YXZ');
 camera.updateMatrixWorld();
 const pt=new T.Vector3(0,0,.48).project(camera);
 doorHit=[W*.5*(1+pt.x),H*.5*(1-pt.y),H*.316*(1+u),H*.55*(1+u)];
 for(const {door,side} of doors)door.position.x=side*(.644+.64*curve(u*1.8)+.024*sin(t*1.44));
 doorLamp.material.opacity=1.1+.21*cos(t*3);beacon.material.opacity=1.42+.48*cos(t*3.41);
 windowLight.intensity=7.7+.45*sin(t*3.2);
 for(const f of walkers){
  const {i,b,left,right,ll,rl,head,shadow}=f;
  const dir=i%2?1:-1;
  const dist=low?[-1.36,1.58,4,-4,6][i]:dir*(((elapsed*(1.241+.118*i)+[6.32,9.48,2.25,15.3,20.6][i]+24)%24)-12);
  const z=1.76+(i%3)*.941;
  b.visible=shadow.visible=Math.abs(dist)<9 && (!leaving||Math.abs(dist)>1.1+u*8);
  if(!b.visible)continue;
  const gait=low?0:dist*5.4+i;
  position(b,dist,-1.97+Math.abs(sin(gait))*.05,z);b.rotation.y=dir*1.57;
  ll.rotation.x=.54*sin(gait);rl.rotation.x=-ll.rotation.x;
  left.rotation.x=-.346*sin(gait);right.rotation.x=.131*sin(gait);head.rotation.y=.16*sin(gait*.29);
  left.rotation.z=-.12;right.rotation.z=.15;
  position(shadow,dist,-1.961,z)
 }
 vapour.forEach((s,i)=>{
  const age=(i*.618+t*.183)%1;
  position(s,(i%2?1:-1)*(.63+age*4+.23*sin(i*2)),-1.74+age*.52+.17*sin(t+i),1.1+.29*sin(i*3));
  s.scale.set(1.8+1.9*age,.512+age,1);s.material.opacity=.35*sin(pi*age)
 })
}


const built = new Set();
let hallRequested = false;
function warm(index){
 if(index==='car'){
  if(!trainScene)stationBuild();
  return true
 }
 if(built.has(index))return true;
 if(index===0&&!pictures.platform)return false;
 if(index===2&&!pictures.hall){
  if(!hallRequested){
   hallRequested=true;
   loadPicture('hall.jpg').then(image=>{if(image)pictures.hall=image;else setTimeout(()=>hallRequested=false,12000)})
  }
  return false
 }
 [platformBuild,rideBuild,hallBuild][index]();
 if(index>0)portal(index);
 built.add(index);
 resize();return true
}
function draw(){
 if(!warm(page))return false;
 let z=low?0:Math.pow(Math.max(0,1-(clock-start)/2.8),3)
 position(camera,mx*.145,my*.095,8+z*1.03)
 camera.lookAt(0,0,0)
 if(page===0){
  camera.position.z=8-.1*z;camera.lookAt(0,0,-6)
  const g=platformPhoto,sw=g.scale.x,sh=g.scale.y;
  function put(o,x,y,d){
   position(o,(g.position.x+(x-.5)*sw)*d/15,(g.position.y+(.5-y)*sh)*d/15,8-d)
  }
  put(stationLight,.713,.574,11);stationLight.material.opacity=.74+sin(4*t)*.09
  smokes.forEach((s,i)=>{
   let u=(t*(i<22?.126:.085)+i*.618)%1,top=i<22;
   let x=top?.742+u*.11+.042*sin(i*32+u*3):.99-u*.32+.08*cos(i*17)
   let y=top?.136-u*.24:.78-u*.115+.055*sin(i*7+u*3)
   let d=11-u*3;put(s,x,y,d);let sz=sh*d/15*(.13+.24*u)
   s.scale.set(sz*(top?1:1.53),sz*(top?1:.59),1);s.material.rotation=i+u*.68
   s.material.opacity=sin(pi*u)*(top?.26:.17)*(1+Math.max(0,2-(clock-burstAt))*1.7)
  })
 }else if(page===1){
  camera.position.y+=sin(t*6)*.011
  const ratio=W/H;
  castle.position.x=ratio>1.1?-3.78*ratio+.86*sin(.17*t):-.52+.26*sin(.17*t);castle.position.y=ratio>1.1?-1.94:-1.28;
  trainPhoto.position.x=sin(.14*t)*.54+(ratio>1.1?1.9:-3.8)
  pines.forEach((pine,i)=>pine.position.x=((i*3.713+t*(i%2?4:6.6))%28)-14)
  envelope.position.y=-.41+sin(t*1.5)*.063;envelope.rotation.set(-.12+my*.23,.2*sin(t*.9)+mx*.42,-.072+sin(t)*.042)
 }else{
  camera.position.y=1.48+my*.52;camera.position.x=mx*.65;camera.lookAt(0,-.08,0);
  floating.forEach(([g,y,i])=>g.position.y=y+.124*sin(t*.92+i))
  rot+=(spin-rot)*.17;
  const cue = rotated || wishing || low ? 0 : .31*sin(Math.max(0,clock-start-4)*1.35);
  cake.rotation.y=rot+cue;
  table.position.z=0;
 }
 if(page>0)cameraWalk(page);
 if(page===0)stationCamera();
 if(page===2)partyCamera();
 if(page===2){
  camera.updateMatrixWorld();
  cakeLights();
 }
 renderer.render(page===0&&atTrain?trainScene:scenes[page],camera);
 return !renderer.getContext().isContextLost();
}

renderer = new T.WebGLRenderer({
 antialias: !phone,
 alpha: false,
 powerPreference: phone ? 'low-power' : 'default',
 preserveDrawingBuffer: true
});
renderer.domElement.hidden = true;
stage.appendChild(renderer.domElement);
renderer.domElement.addEventListener('webglcontextlost', () => {
 useLite();
 toast('已切换到流畅模式');
}, {once: true});
return {resize, draw, warm};
};
