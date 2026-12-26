
const T=THREE,$=id=>document.getElementById(id),PI=Math.PI;let R=Math.random;const NET={on:false,guest:false};
const ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
ren.setPixelRatio(Math.min(devicePixelRatio,1.5));ren.setSize(innerWidth,innerHeight);
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;document.body.prepend(ren.domElement);
const scene=new T.Scene();scene.background=new T.Color(0x050302);scene.fog=new T.FogExp2(0x1a100a,.028);
const cam=new T.PerspectiveCamera(70,innerWidth/innerHeight,.1,90);cam.position.set(0,1.65,-2);cam.rotation.order='YXZ';scene.add(cam);

function tex(w,h,draw,rx=1,ry=1,color=true,k=2){const c=document.createElement('canvas');c.width=w*k;c.height=h*k;const x=c.getContext('2d');x.scale(k,k);draw(x,w,h);
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(color)t.encoding=T.sRGBEncoding;return t}
function noise(g,w,h,n,a){for(let i=0;i<n;i++){g.fillStyle=R()<.5?`rgba(0,0,0,${R()*a})`:`rgba(255,240,220,${R()*a*.6})`;const s=R()*R()*7+1;g.fillRect(R()*w,R()*h,s,s)}}
function normalFrom(src,k){const c=src.image,w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data;
return tex(w,h,g=>{const o=g.createImageData(w,h),v=(x,y)=>d[(((y+h)%h)*w+(x+w)%w)*4]/255;
for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=new T.Vector3((v(x-1,y)-v(x+1,y))*k,(v(x,y+1)-v(x,y-1))*k,1).normalize(),i=(y*w+x)*4;
o.data.set([n.x*127+128,n.y*127+128,n.z*127+128,255],i)}g.putImageData(o,0,0)},src.repeat.x,src.repeat.y,false,1)}
const std=o=>new T.MeshStandardMaterial(Object.assign({roughness:.8,envMapIntensity:.35},o));

const floorT=tex(512,512,(g,w)=>{g.fillStyle='#2a241f';g.fillRect(0,0,w,w);for(let r=0;r<4;r++)for(let x=-(r%2)*64;x<w;x+=128){const v=95+R()*45|0;g.fillStyle=`rgb(${v+10},${v},${v-14})`;g.fillRect(x+3,r*128+3,122,122)}noise(g,w,w,9000,.22)},3,30);
const floor=new T.Mesh(new T.PlaneGeometry(6.2,60),std({map:floorT,normalMap:normalFrom(floorT,3),roughness:.62,roughnessMap:tex(256,256,(g,w)=>{g.fillStyle='#999';g.fillRect(0,0,w,w);for(let i=0;i<90;i++){const x=R()*w,y=R()*w,r=8+R()*30,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,R()<.6?'rgba(30,30,30,.7)':'rgba(255,255,255,.6)');q.addColorStop(1,'rgba(128,128,128,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}},1,12,false),metalness:.08,envMapIntensity:.9}));
floor.rotation.x=-PI/2;floor.position.z=-30;floor.receiveShadow=true;scene.add(floor);

const vaultT=tex(1024,640,(g,w,h)=>{g.fillStyle='#a58f69';g.fillRect(0,0,w,h);
const band=(x,c,s)=>{g.fillStyle=c;g.fillRect(x,0,s,h)};
for(const x of[0,w-70]){band(x,'#7c2a1e',70);band(x+(x?0:70),'#23486a',14)}
const motif=(x,y,r)=>{for(const[s,c,n]of[[1,'#8a2f22',16],[.74,'#e5d3a8',16],[.62,'#1f4e6e',8],[.36,'#c08a35',8],[.16,'#7c2a1e',8]]){g.fillStyle=c;g.beginPath();for(let i=0;i<=n*2;i++){const a=i*PI/n,q=r*s*(i%2?.72:1);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()}};
motif(w/2,h/2,150);for(const x of[230,w-230])for(const y of[100,h-100])motif(x,y,62);
g.strokeStyle='#8a2f22';g.lineWidth=6;g.strokeRect(120,28,w-240,h-56);
for(let y=20;y<h;y+=48){motif(95,y,20);motif(w-95,y,20)}noise(g,w,h,14000,.2);
for(let i=0;i<60;i++){const x=R()*w,y=R()*h,gr=g.createRadialGradient(x,y,0,x,y,80);gr.addColorStop(0,'rgba(60,40,20,.2)');gr.addColorStop(1,'rgba(60,40,20,0)');g.fillStyle=gr;g.fillRect(x-80,y-80,160,160)}},1,10);
const vault=new T.Mesh(new T.CylinderGeometry(3,3,60,48,1,true,PI/2,PI),std({map:vaultT,side:T.BackSide,roughness:.95}));
vault.rotation.x=PI/2;vault.position.set(0,3.4,-30);vault.receiveShadow=true;scene.add(vault);

const stoneT=tex(256,512,(g,w,h)=>{g.fillStyle='#4a3b2e';g.fillRect(0,0,w,h);for(let r=0;r<12;r++)for(let x=-(r%2)*50;x<w;x+=100){const v=R()*30|0;g.fillStyle=`rgb(${140+v},${112+v},${82+v})`;g.fillRect(x+2,r*43+2,96,39)}noise(g,w,h,5000,.25)});
const stone=std({roughnessMap:stoneT,roughness:1,map:stoneT,normalMap:normalFrom(stoneT,2.5)});
const woodT=tex(256,256,(g,w)=>{g.fillStyle='#4a2a16';g.fillRect(0,0,w,w);for(let i=0;i<500;i++){g.fillStyle=`rgba(${R()<.5?'15,6,2':'140,85,40'},.3)`;g.fillRect(R()*w,R()*w,1+R()*2,30+R()*90)}});
const wood=std({map:woodT,roughness:.5});
wood.normalMap=normalFrom(woodT,1.6);wood.roughnessMap=woodT;wood.roughness=.9;
const brass=std({color:0xd0a04c,metalness:.95,roughness:.4,envMapIntensity:.85});
const dark=std({color:0x1a120c,roughness:.9});

function box(w,h,d,m,x,y,z,p=scene){const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b}

const rugs=[['#7d1f1c','#1d3557','#e0c9a0'],['#1f3d5c','#8b2b20','#d9b26a'],['#5a1630','#c07b30','#eadbb6'],['#214a3b','#7a1f1a','#dcc797']];
const rugTex=c=>tex(256,384,(g,w,h)=>{[0,14,30,40].forEach((i,k)=>{g.fillStyle=c[k%3];g.fillRect(i,i,w-i*2,h-i*2)});
for(let y=60;y<h-50;y+=22)for(let x=56;x<w-50;x+=22){g.fillStyle=c[(x+y)/22&1?1:2];g.fillRect(x,y,7,7)}
for(const[s,k]of[[90,1],[66,2],[46,0],[22,2]]){g.fillStyle=c[k];g.beginPath();g.moveTo(w/2,h/2-s*1.5);g.lineTo(w/2+s,h/2);g.lineTo(w/2,h/2+s*1.5);g.lineTo(w/2-s,h/2);g.fill()}
for(let x=20;x<w;x+=18){g.fillStyle=c[2];g.fillRect(x,18,8,8);g.fillRect(x,h-26,8,8)}noise(g,w,h,7000,.3)});
const rugM=rugs.map(c=>{const m=rugTex(c);return std({map:m,bumpMap:m,bumpScale:.012,roughness:1,side:T.DoubleSide})});
function signTex(s){return tex(512,80,(g,w,h)=>{g.fillStyle='#14281f';g.fillRect(0,0,w,h);g.strokeStyle='#c99a4a';g.lineWidth=5;g.strokeRect(7,7,w-14,h-14);g.fillStyle='#ecd59a';g.font='36px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,h/2+2,w-40)})}

const lampSpots=[];
const glass=[0xffb24a,0xff7a2a,0x37a0b8,0xc8442e,0xffd28a].map(c=>new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear().multiplyScalar(1.25)}));
const orb=new T.SphereGeometry(.13,16,12),cap=new T.ConeGeometry(.11,.12,8);
const sway=[],uT={value:0};
function lantern(x,y,z,m,s=1,p=scene){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);
const o=new T.Mesh(orb,m);o.scale.y=1.25;g.add(o);
for(const[dy,fl]of[[.19,1],[-.19,-1]]){const c=new T.Mesh(cap,brass);c.position.y=dy;c.scale.y=fl;g.add(c)}
box(.008,.6,.008,brass,0,.55,0,g).castShadow=false;p.add(g);sway.push(g);return g}

const names=['Kuyumcu Yıldız','Halıcı Mehmet','Antik Sandık','Işık Avize','Bakırcı Usta','Baharat Evi','Çini Atölyesi','Sahaf Nur'];
const shops=[];
const gem=new T.OctahedronGeometry(.045),ring=new T.TorusGeometry(.09,.014,8,24),pot=new T.LatheGeometry([[0,0],[.09,0],[.15,.11],[.12,.24],[.05,.31],[.08,.38]].map(a=>new T.Vector2(...a)),20);
const tile=[0x1f5f8b,0x2a8c82,0xa63a2b,0xe6dcc0].map(c=>std({color:new T.Color(c).convertSRGBToLinear(),roughness:.18}));
function shop(i,side){const z=-3-i*6,g=new T.Group(),k=(i*2+(side>0?1:0)*3)%4;g.position.z=z;scene.add(g);
box(.15,3.4,5.4,dark,side*5.5,1.7,0,g);box(2.5,.1,5.4,wood,side*4.3,3.05,0,g);box(2.5,.04,5.4,wood,side*4.3,.02,0,g);
box(.3,.45,5.3,wood,side*3.12,3.2,0,g);
const sign=new T.Mesh(new T.PlaneGeometry(3.6,.56),std({map:signTex(names[(i*2+(side>0))%8]),roughness:.4}));
sign.position.set(side*2.9,3.17,0);sign.rotation.y=-side*PI/2;g.add(sign);
lantern(side*4.3,2.5,-1.3,glass[k==3?4:0],1,g);lantern(side*3.5,2.45,1.7,glass[(i+k)%5],.8,g);
lampSpots.push(new T.Vector3(side*3.7,2.4,z));
const rugList=[];
if(k==0){for(let j=0;j<4;j++){const r=new T.Mesh(new T.PlaneGeometry(1.15,2.3),rugM[(i+j)%4]);r.position.set(side*(5.35-j%2*.12),1.7,-1.95+j*1.3);r.rotation.y=-side*PI/2;g.add(r);rugList.push(r)}
for(let j=0;j<6;j++){const c=new T.Mesh(new T.CylinderGeometry(.14,.14,1.3,14),rugM[j%4]);c.position.set(side*(3.7+R()*.3),.16+(j>3?.26:0),(j%4)*.3-1.9);c.rotation.z=PI/2;g.add(c)}}
else{for(const y of[.9,1.6,2.3]){box(.45,.05,5,wood,side*5.2,y,0,g);
for(let j=0;j<13;j++){const m=new T.Mesh(pot,k==1?brass:tile[(R()*4)|0]);m.position.set(side*5.18,y+.02,-2.3+j*.38);m.scale.setScalar(.6+R()*.8);g.add(m)}}
box(.7,.9,3.2,wood,side*3.75,.45,0,g);box(.72,.04,3.22,brass,side*3.75,.92,0,g);
if(k==1){const im=new T.InstancedMesh(gem,brass,140),o=new T.Object3D();for(let j=0;j<140;j++){o.position.set(side*(3.5+R()*.5),.98,R()*3-1.5);o.rotation.set(R()*3,R()*3,0);o.updateMatrix();im.setMatrixAt(j,o.matrix)}g.add(im);
for(let j=0;j<22;j++){const r=new T.Mesh(ring,brass);r.position.set(side*5.38,2.75-(j%2)*.14,-2.3+j*.22);r.rotation.y=PI/2;g.add(r)}}
if(k==2)for(let j=0;j<7;j++)lantern(side*(3.8+R()),2.1+R()*.6,R()*4-2,glass[(R()*5)|0],.65,g)}
shops.push({g,sign,side,z,rugList})}
for(let i=0;i<10;i++){shop(i,-1);shop(i,1)}

const aoT=tex(4,64,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'rgba(0,0,0,.85)');l.addColorStop(.35,'rgba(0,0,0,.35)');l.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=l;g.fillRect(0,0,w,h)});aoT.wrapS=aoT.wrapT=T.ClampToEdgeWrapping;
const aoM=new T.MeshBasicMaterial({map:aoT,transparent:true,depthWrite:false});
function ao(w,h,x,y,z,rx,ry,rz){const m=new T.Mesh(new T.PlaneGeometry(w,h),aoM);m.position.set(x,y,z);m.rotation.order='YXZ';m.rotation.set(rx,ry,rz);m.raycast=()=>{};scene.add(m)}
const glassM=new T.MeshPhysicalMaterial({color:0xaaccdd,transparent:true,opacity:.14,roughness:.03,metalness:.2,clearcoat:1,envMapIntensity:1.3,depthWrite:false});
for(const s of[-1,1]){ao(60,.7,s*2.65,.012,-30,-PI/2,-s*PI/2,0);
for(let i=0;i<10;i++){const z=-3-i*6;ao(5.4,.8,s*5.41,.4,z,0,-s*PI/2,PI);ao(5.4,.9,s*5.41,2.6,z,0,-s*PI/2,0);ao(3.6,.6,s*3.39,.014,z,-PI/2,-s*PI/2,0);
for(const d of[-2.62,2.62]){box(.14,3,.12,wood,s*3.08,1.5,z+d);box(.2,.14,.2,brass,s*3.08,2.9,z+d)}
for(let j=0;j<12;j++)box(.04,.13,.3,j%2?wood:brass,s*2.96,2.86,z-2.3+j*.42)}}
shops.forEach(h=>{if(!h.rugList.length){const c=box(.66,.3,3.16,glassM,h.side*3.75,1.09,0,h.g);c.castShadow=false;c.raycast=()=>{};for(const d of[-1.58,0,1.58])box(.7,.33,.03,brass,h.side*3.75,1.09,d,h.g)}});
const cloth=std({color:0x3d0f12,roughness:1,side:T.DoubleSide,map:woodT});
cloth.onBeforeCompile=sh=>{sh.uniforms.uT=uT;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.z+=sin(position.x*17.+position.y*.8)*.045+sin(uT*1.1+position.y*1.7+position.x*3.)*.04*(.5-position.y/2.7);')};
for(const i of[1,4,9,12,15,18]){const h=shops[i],c=new T.Mesh(new T.PlaneGeometry(.75,2.7,24,16),cloth);c.position.set(h.side*2.93,1.55,h.z+2.15);c.rotation.y=-h.side*PI/2;c.raycast=()=>{};c.receiveShadow=true;scene.add(c)}
const vGeo=new T.BoxGeometry(.5,.34,.75),arches=new T.InstancedMesh(vGeo,std({map:stoneT,roughness:.85}),11*21),o=new T.Object3D();let n=0;
for(let i=0;i<=10;i++){const z=-i*6;for(let j=0;j<21;j++){const a=j/20*PI;o.position.set(Math.cos(a)*2.85,3.4+Math.sin(a)*2.85,z);o.rotation.z=a;o.updateMatrix();arches.setMatrixAt(n,o.matrix);arches.setColorAt(n++,new T.Color(j%2?0x8c2f22:0xac9a7e).convertSRGBToLinear())}
for(const s of[-1,1]){box(.6,3.4,.8,stone,s*3.1,1.7,z);box(.82,.22,1,stone,s*3.05,3.38,z);box(.76,.3,.96,stone,s*3.06,.15,z);box(2.4,3.4,.2,stone,s*4.4,1.7,z)}
if(i%2)box(5.7,.07,.07,dark,0,4.3,z)}
arches.receiveShadow=true;scene.add(arches);
for(let i=0;i<10;i++){const z=-3-i*6;lantern(0,4.35,z,glass[0],1.7);box(.02,1.4,.02,brass,0,5.7,z);lampSpots.push(new T.Vector3(0,3.9,z))}
for(const z of[0,-60]){const s=z?1:-1;box(6.6,6.8,.3,stone,0,3.4,z-s*.2);box(3.2,3.6,.1,wood,0,1.8,z);
for(let x=-1.4;x<=1.4;x+=.4)for(let y=.4;y<3.5;y+=.5){const m=new T.Mesh(gem,brass);m.position.set(x,y,z+s*.08);scene.add(m)}}

const clockC=document.createElement('canvas');clockC.width=clockC.height=256;const clockT=new T.CanvasTexture(clockC);clockT.encoding=T.sRGBEncoding;
function clockDraw(h,m){const g=clockC.getContext('2d');g.fillStyle='#eadfc2';g.fillRect(0,0,256,256);g.fillStyle=g.strokeStyle='#1c140c';g.font='26px Georgia';g.textAlign='center';g.textBaseline='middle';
for(let i=1;i<=12;i++){const a=i*PI/6;g.fillText(i,128+Math.sin(a)*100,128-Math.cos(a)*100)}
for(const[a,l,w]of[[(h+m/60)*PI/6,55,9],[m*PI/30,85,5]]){g.lineWidth=w;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(a)*l,128-Math.cos(a)*l);g.stroke()}clockT.needsUpdate=true}
clockDraw(10,10);
const clock=new T.Group();clock.position.set(0,3.55,-18);scene.add(clock);
for(const[r,d,m]of[[.52,.14,brass],[.45,.16,new T.MeshBasicMaterial({color:0x222222})]]){const c=new T.Mesh(new T.CylinderGeometry(r,r,d,40),m);c.rotation.x=PI/2;clock.add(c)}
const face=new T.Mesh(new T.CircleGeometry(.45,40),new T.MeshBasicMaterial({map:clockT,color:0x999999}));face.position.z=.09;clock.add(face);box(.03,2.6,.03,brass,0,1.8,0,clock);

const fig=new T.Group();{const m=std({color:0x07060a,roughness:.95,side:T.DoubleSide}),skin=std({color:0x8d8074,roughness:.6});
const add=(g,mt,x,y,z)=>{const q=new T.Mesh(g,mt);q.position.set(x,y,z);q.castShadow=true;fig.add(q);return q};
const cg=new T.LatheGeometry([[.36,0],[.3,.35],[.2,.95],[.25,1.3],[.27,1.42],[.1,1.54]].map(a=>new T.Vector2(...a)),48),v=cg.attributes.position;
for(let i=0;i<v.count;i++){const x=v.getX(i),z=v.getZ(i),f=1+Math.sin(Math.atan2(z,x)*11)*.07*(1.5-v.getY(i));v.setX(i,x*f);v.setZ(i,z*f*.7)}cg.computeVertexNormals();add(cg,m,0,0,0);
add(new T.SphereGeometry(.11,32,24),skin,0,1.66,0).scale.y=1.3;
add(new T.SphereGeometry(.16,32,24,PI*.8,PI*1.4),m,0,1.69,0).scale.y=1.25;
for(const x of[-.27,.27]){add(new T.CylinderGeometry(.065,.05,.65,16),m,x,1.08,0).rotation.z=x*.3;add(new T.SphereGeometry(.04,16,12),skin,x*1.35,.72,0).scale.y=1.8}}
fig.position.set(.9,0,-52);fig.visible=false;scene.add(fig);
const shut=new T.Mesh(new T.PlaneGeometry(5.2,3),std({map:tex(64,512,(g,w,h)=>{for(let y=0;y<h;y+=32){const l=g.createLinearGradient(0,y,0,y+32);l.addColorStop(0,'#777c80');l.addColorStop(1,'#25282b');g.fillStyle=l;g.fillRect(0,y,w,32)}}),metalness:.7,roughness:.45}));
shut.visible=false;scene.add(shut);

const dg=new T.BufferGeometry(),dp=[];for(let i=0;i<2500;i++)dp.push(R()*6-3,R()*5,-R()*60);dg.setAttribute('position',new T.Float32BufferAttribute(dp,3));
const dust=new T.Points(dg,new T.PointsMaterial({color:0xffd9a0,size:.014,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending}));scene.add(dust);
const beamM=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
vertexShader:'varying vec2 u;varying vec3 n,v;void main(){u=uv;n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}',
fragmentShader:'varying vec2 u;varying vec3 n,v;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),2.);gl_FragColor=vec4(1.,.72,.42,e*u.y*u.y*.065*smoothstep(1.,4.,length(v)));}'});
for(let i=0;i<10;i++){const c=new T.Mesh(new T.CylinderGeometry(.15,1.7,4.3,32,1,true),beamM);c.position.set(0,2.15,-3-i*6);scene.add(c)}

scene.add(new T.HemisphereLight(0x8a7a6a,0x141018,.22));
const pool=[...Array(8)].map(()=>{const l=new T.PointLight(0xffa24c,1,9.5,2);scene.add(l);return l});
[0,1].forEach(i=>{pool[i].castShadow=true;pool[i].shadow.mapSize.set(512,512);pool[i].shadow.bias=-.004});
const torch=new T.SpotLight(0xfff1d8,1.6,26,.42,.6,1.4);torch.position.set(.25,-.2,0);torch.target.position.set(0,0,-6);torch.castShadow=true;torch.shadow.mapSize.set(1024,1024);torch.shadow.bias=-.001;cam.add(torch,torch.target);
{const e=new T.Scene();e.background=new T.Color(0x140c07);for(let i=0;i<14;i++){const m=new T.Mesh(orb,glass[i%2*4]);m.scale.setScalar(5);m.position.set(R()*16-8,R()*6,R()*16-8);e.add(m)}scene.environment=new T.PMREMGenerator(ren).fromScene(e,.05).texture}

const comp=new T.EffectComposer(ren,new T.WebGLMultisampleRenderTarget(innerWidth,innerHeight,{type:T.HalfFloatType}));
comp.addPass(new T.RenderPass(scene,cam));const bloom=new T.UnrealBloomPass(new T.Vector2(innerWidth,innerHeight),.3,.5,1.05);comp.addPass(bloom);
const film=new T.ShaderPass({uniforms:{tDiffuse:{value:null},t:{value:0},d:{value:0},px:{value:new T.Vector2()},ex:{value:.85},ev:{value:0},fx:{value:1},fade:{value:1},gr:{value:1},wa:{value:0},wp:{value:new T.Vector2()},asp:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`uniform sampler2D tDiffuse;uniform float t,d;uniform vec2 px;uniform float ex,ev,fx,fade,gr,wa,asp;uniform vec2 wp;varying vec2 u;void main(){vec2 q=u-wp;q.x*=asp;float m=length(q);vec2 uu=u+q/(m+.001)*sin(m*60.-t*28.)*.012*wa*(1.-smoothstep(0.,.35,m));vec2 c=u-.5;float r=dot(c,c);vec2 o=c*r*ev*fx*.035;
vec3 x=vec3(texture2D(tDiffuse,uu+o).r,texture2D(tDiffuse,uu).g,texture2D(tDiffuse,uu-o).b);vec3 nb=(texture2D(tDiffuse,u+vec2(px.x,0.)).rgb+texture2D(tDiffuse,u-vec2(px.x,0.)).rgb+texture2D(tDiffuse,u+vec2(0.,px.y)).rgb+texture2D(tDiffuse,u-vec2(0.,px.y)).rgb)*.25;x=max(x+clamp(x-nb,-.15,.15)*.3,0.)*ex;
x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);x=pow(x,vec3(1./2.2));
float l=dot(x,vec3(.3,.59,.11));x=mix(vec3(l),x,1.-d*.4);x*=mix(vec3(.93,1.,1.06),vec3(1.06,1.,.92),l);
x*=1.-r*(.9+d*.5);x+=(fract(sin(dot(u*(t+1.),vec2(12.99,78.23)))*43758.5)-.5)*.018*gr;gl_FragColor=vec4(x*fade,1.);}`});comp.addPass(film);

let cur=null,found=0,wait=25,play=false,bat=100,on=true,msgT=0,ac,walk=0,stepT=0;
const say=s=>{$('msg').textContent=s;msgT=4};
const rs=shops.filter(s=>s.rugList.length)[1],sg=shops[8],sh=shops[13];
let oldSign,oldRug;
const list=[
{p:clock.position,o:[clock],on(){clockDraw(3,33)},off(){clockNow()}},
{p:fig.position,o:[fig],on(){fig.visible=true},off(){fig.visible=false}},
{p:new T.Vector3(rs.side*5,1.6,rs.z),o:rs.rugList,on(){oldRug=rs.rugList.map(r=>r.material);const m=std({map:rugTex(['#0c0c0c','#5c0909','#777064']),side:T.DoubleSide});rs.rugList.forEach(r=>r.material=m)},off(){rs.rugList.forEach((r,i)=>r.material=oldRug[i])}},
{p:new T.Vector3(sg.side*3,3.1,sg.z),o:[sg.sign],on(){oldSign=sg.sign.material.map;sg.sign.material.map=signTex('SENİ GÖRÜYORUZ')},off(){sg.sign.material.map=oldSign}},
{p:new T.Vector3(sh.side*3,1.6,sh.z),o:[shut],on(){shut.position.set(sh.side*2.95,1.5,sh.z);shut.rotation.y=-sh.side*PI/2;shut.visible=true},off(){shut.visible=false}}];
const at=(x,y,z)=>new T.Vector3(x,y,z);
function extra(obj,p){obj.visible=false;return{p,o:[obj],on(){obj.visible=true},off(){obj.visible=false}}}
const k5=shops[5],keeper=fig.clone();keeper.visible=true;keeper.position.set(k5.side*4.5,0,k5.z);keeper.rotation.y=-k5.side*PI/2;scene.add(keeper);
list.push(extra(keeper,at(k5.side*4.5,1.5,k5.z)));
const low=lantern(.8,1.5,-33,glass[3],2);list.push(extra(low,low.position));
const fly=new T.Mesh(new T.PlaneGeometry(1.4,2),rugM[1]);fly.position.set(-.9,1.3,-42);scene.add(fly);list.push(extra(fly,fly.position));
const s10=shops[10],door=new T.Group();box(.15,3,5,wood,0,1.5,0,door);for(let j=-2;j<=2;j++)box(.2,3,.06,brass,0,1.5,j*.9,door);door.position.set(s10.side*2.98,0,s10.z);scene.add(door);list.push(extra(door,at(s10.side*3,1.5,s10.z)));
const lamps=scene.children.filter(c=>c.isGroup&&c.position.x==0&&c.position.y==4.35&&c.position.z<-20&&c.position.z>-40),dim=new T.MeshBasicMaterial({color:0x120804});
list.push({p:at(0,4.2,-30),o:lamps,on(){lamps.forEach(l=>l.children[0].material=dim)},off(){lamps.forEach(l=>l.children[0].material=glass[0])}});
const s6=shops[6];list.push({p:at(s6.side*3,3.1,s6.z),o:[s6.sign],on(){s6.sign.rotation.z=PI},off(){s6.sign.rotation.z=0}});
// four more anomalies: 11 clock, 12 lamp, 13 photograph, 14 shadow
list.push({p:clock.position,o:[clock],on(){},off(){clockNow()}});
const piv=new T.Group();piv.position.set(1.9,3.4,-24);scene.add(piv);lantern(0,-1.2,0,glass[3],1.1,piv);box(.01,1.2,.01,brass,0,-.6,0,piv);
list.push({p:at(1.9,2.2,-24),o:[piv],on(){},off(){piv.rotation.z=0}});
const phC=document.createElement('canvas');phC.width=256;phC.height=192;const phT=new T.CanvasTexture(phC);phT.encoding=T.sRGBEncoding;
function photo(x){const g=phC.getContext('2d');g.fillStyle='#4a3520';g.fillRect(0,0,256,192);g.fillStyle='#b59c72';g.fillRect(14,14,228,164);
const man=(a,h,c)=>{g.fillStyle=c;g.beginPath();g.arc(a,178-h,13,0,7);g.fill();g.fillRect(a-17,190-h,34,h-12)};man(75,95,'#453422');man(125,80,'#453422');if(x)man(196,148,'#0b0806');phT.needsUpdate=true}
photo(false);const ph=new T.Mesh(new T.PlaneGeometry(.55,.42),std({map:phT}));ph.position.set(-2.78,1.65,-12);ph.rotation.y=PI/2;scene.add(ph);
list.push({p:ph.position,o:[ph],on(){photo(true)},off(){photo(false)}});
const shT=tex(128,384,g=>{g.filter='blur(5px)';g.fillStyle='rgba(0,0,0,.88)';g.beginPath();g.arc(64,50,26,0,7);g.fill();g.beginPath();g.moveTo(40,85);g.lineTo(88,85);g.lineTo(108,370);g.lineTo(20,370);g.fill()});shT.wrapS=shT.wrapT=T.ClampToEdgeWrapping;
const shad=new T.Mesh(new T.PlaneGeometry(.9,2.8),new T.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false}));shad.rotation.x=-PI/2;shad.position.set(-1,.025,-22);scene.add(shad);list.push(extra(shad,shad.position));
// positional cues: metal, whisper, knocks, reversed bell, breath
function cue(k,pos,vol=1,rate=1){if(!ac||!verb)return;const len=[.9,1.6,1.1,2,1.8][k],sr=ac.sampleRate,b=ac.createBuffer(1,sr*len,sr),d=b.getChannelData(0);let low=0;
for(let i=0;i<d.length;i++){const q=i/sr,u=q/len,n=R()*2-1,w=q*2*PI;low+=(n-low)*.04;
d[i]=k==0?(Math.sin(w*523)+Math.sin(w*1187)+Math.sin(w*1871))*.2*Math.exp(-q*6):k==1?n*.3*Math.sin(u*PI)*Math.abs(Math.sin(q*13)*Math.sin(q*4.3)):k==2?Math.sin(w*85)*Math.exp(-(q%.36)*28):k==3?Math.sin(w*392+Math.sin(w*3)*4)*.4*u*u*u:low*3*Math.pow(Math.sin(u*PI),2)}
const src=ac.createBufferSource(),pn=ac.createPanner(),g=ac.createGain();src.buffer=b;src.playbackRate.value=rate;g.gain.value=vol*+$('sfx').value;pn.panningModel='HRTF';pn.refDistance=4;pn.setPosition(pos.x,pos.y,pos.z);src.connect(g).connect(pn);pn.connect(master);pn.connect(verb);src.start()}
// the director and the sequences
const sk=fig.clone(),cust=fig.clone();scene.add(sk,cust);cust.visible=false;
let quiet=0,nextEv=30,lastEv=-1,dipT=0,glow=1,stage=0,seen=false,cT=25,sight=0,stare=0,loops=0,sec=0;
const SK=[[3,4.5,1],[3,4.5,-1],[3,2.25,1],[11,4.5,1]];
function place(){const q=SK[Math.min(stage,3)],h=shops[q[0]];sk.visible=stage<4;sk.position.set(h.side*q[1],0,h.z);sk.rotation.y=-h.side*PI/2*q[2]}place();
function reset(n){litter.count=[0,35,90,160,260][n];dust.material.color.set([0xffd9a0,0xead7b0,0xb8c4d8,0xc99a80,0x8a8580][n]);dust.material.size=.012+n*.003;quiet=0;loops=0;cust.visible=false;cT=20;if(n==0){stage=0;sight=0;seen=false;place()}}
function director(dt){const P=cam.position,f=cam.getWorldDirection(at(0,0,0)),view=o=>{const v=o.clone().sub(P),d=v.length();return[d,v.normalize().dot(f)]};
const behind=()=>P.clone().addScaledVector(f,-3);
let[d,dot]=view(sk.position);if(d<6)seen=true;

quiet+=dt;if(quiet>nextEv){let k=R()*4|0;if(k==lastEv)k=(k+1)%4;lastEv=k;quiet=0;nextEv=38-ch*6+R()*22;
if(k==0){const g=master&&master.gain;if(g){const n=ac.currentTime,v=+$('vol').value;g.setTargetAtTime(0,n,.3);g.setTargetAtTime(v,n+5,.05)}setTimeout(()=>play&&cue(4,behind(),.9),5100)}
else if(k==1)cue(2,behind(),.8,1.2);else if(k==2){cue(0,at(0,4,P.z-9),.4,.45)}else cue(1,at(P.x>0?-4:4,1.6,P.z-4),.9,.7+R()*.3)}}
function animate(t){if(list[11].live&&(t|0)!=sec){sec=t|0;clockDraw(N.shown/60|0,((N.shown|0)-sec%60+60)%60)}if(list[12].live)piv.rotation.z=Math.sin(t*2.6)*.7;if(list[14].live)shad.position.z=-22+Math.sin(t*.25)*5}
// street dressing: marble thresholds, cornices, spice sacks, stools
const marbleT=tex(512,512,(g,w)=>{g.fillStyle='#8d857a';g.fillRect(0,0,w,w);for(let i=0;i<45;i++){g.strokeStyle=`rgba(${R()<.5?'45,38,34':'215,208,196'},${.15+R()*.3})`;g.lineWidth=.5+R()*2.5;let x=R()*w,y=R()*w;g.beginPath();g.moveTo(x,y);for(let j=0;j<6;j++)g.lineTo(x+=R()*80-30,y+=R()*80-30);g.stroke()}noise(g,w,w,3000,.12)},1,6);
const marble=std({map:marbleT,roughness:.22,envMapIntensity:.8});
const spice=[0x8a2408,0xb8860b,0x5a3a12,0x4d5a1e].map(c=>std({color:new T.Color(c).convertSRGBToLinear(),roughness:1,bumpMap:stoneT,bumpScale:.03}));
const burlap=std({color:0x6e5a3c,map:woodT,roughness:1});
const prop=(g,m,x,y,z)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;scene.add(q);return q};
const sackG=new T.LatheGeometry([[0,0],[.15,.01],[.2,.14],[.17,.32],[.19,.36]].map(a=>new T.Vector2(...a)),24),heapG=new T.ConeGeometry(.175,.19,24),seatG=new T.CylinderGeometry(.17,.14,.06,20),legG=new T.CylinderGeometry(.018,.022,.4,8);
for(const s of[-1,1]){box(.16,.12,60,stone,s*2.86,3.52,-30);box(.1,.05,60,brass,s*2.8,3.44,-30)}
shops.forEach((h,i)=>{box(.42,.03,5.2,marble,h.side*2.88,.016,0,h.g);
if(i%3==1)for(let j=0;j<3;j++){const x=h.side*2.68,z=h.z-1.7+j*.4;prop(sackG,burlap,x,0,z).material.side=T.DoubleSide;prop(heapG,spice[(i+j)%4],x,.4,z)}
if(i%4==2){const x=h.side*2.65,z=h.z+1.4;prop(seatG,wood,x,.42,z);for(const d of[-.09,.09])for(const e of[-.09,.09])prop(legG,wood,x+d,.2,z+e)}});
// litter that gathers as reality decays
const litter=new T.InstancedMesh(new T.PlaneGeometry(.16,.22),std({color:0x8c7e62,side:T.DoubleSide,roughness:1}),260);
{const o=new T.Object3D();for(let i=0;i<260;i++){const e=R()<.7?(R()<.5?-1:1)*(1.6+R()*.9):R()*4-2;o.position.set(e,.02+R()*.012,-R()*58);o.rotation.set(-PI/2+R()*.15,0,R()*6);o.updateMatrix();litter.setMatrixAt(i,o.matrix)}}litter.receiveShadow=true;litter.raycast=()=>{};scene.add(litter);
// motes released when an anomaly lets go
const bN=220,bp=new Float32Array(bN*3),bv=new Float32Array(bN*3),bG=new T.BufferGeometry();bG.setAttribute('position',new T.BufferAttribute(bp,3));
const motes=new T.Points(bG,new T.PointsMaterial({color:0x9fc4d8,size:.035,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}));motes.frustumCulled=false;motes.raycast=()=>{};scene.add(motes);
let wave=0,mus=null,beat=0;
function burst(c){for(let i=0;i<bN*3;i+=3){bp[i]=c.x+R()*.8-.4;bp[i+1]=c.y+R()*.8-.4;bp[i+2]=c.z+R()*.8-.4;bv[i]=R()*.8-.4;bv[i+1]=R()*.7;bv[i+2]=R()*.8-.4}motes.material.opacity=.9;wave=1;const q=c.clone().project(cam);film.uniforms.wp.value.set(q.x*.5+.5,q.y*.5+.5);cue(3,c,.5,1.6)}
function effects(dt){if(motes.material.opacity>0){for(let i=0;i<bN*3;i++){bp[i]+=bv[i]*dt;bv[i]*=1-dt*.9}bG.attributes.position.needsUpdate=true;motes.material.opacity=Math.max(0,motes.material.opacity-dt*.45)}
wave*=Math.exp(-dt*2.2);const U=film.uniforms;U.wa.value=wave*fx;U.asp.value=cam.aspect;U.gr.value=+$('gr').value;bloom.strength=.3*+$('bl').value;
if(!ac||!master)return;if(!mus)mus=[[55,'sawtooth'],[58.3,'sawtooth'],[329,'sine']].map(([f,type])=>{const o=ac.createOscillator(),l=ac.createBiquadFilter(),g=ac.createGain();o.type=type;o.frequency.value=f;l.type='lowpass';l.frequency.value=420;g.gain.value=0;o.connect(l).connect(g).connect(master);o.start();return g});
const n=ac.currentTime,lv=play?ch:0;[lv*.005,Math.max(0,lv-1)*.006,lv>2?.0025:0].forEach((v,i)=>mus[i].gain.setTargetAtTime(v,n,2));
const near=ch==4?cam.position.distanceTo(fig.position):cust.visible?cam.position.distanceTo(cust.position):99;beat-=dt;
if(play&&near<12&&beat<0){beat=.45+near*.07;for(const d of[0,.17]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=48;g.gain.setValueAtTime(.16*(1-near/14),n+d);g.gain.exponentialRampToValueAtTime(.001,n+d+.14);o.connect(g).connect(master);o.start(n+d);o.stop(n+d+.15)}}}
scene.traverse(q=>{if(q.isMesh){q.geometry.computeBoundingSphere();if(q.geometry.boundingSphere.radius*Math.max(q.scale.x,q.scale.y)<.17)q.castShadow=false}});
// 15: the shopkeeper leaves his shop
const sk2=fig.clone();sk2.position.set(0,0,-24);sk2.rotation.y=0;scene.add(sk2);list.push(extra(sk2,at(0,1.5,-24)));
let used=[],first=false,zoom=false;
function round(){N.guess=false;list.forEach(a=>{if(a.live){a.off();a.live=false}});cur=null;more=null;spawn();
if(!first&&R()<.65){const left=CH[ch][2].filter(i=>!used.includes(i)),from=left.length?left:CH[ch][2],i=from[R()*from.length|0];used.push(i);cur=list[i];cur.on();cur.live=true}
if(cur&&ch>=2&&R()<.45){const c=CH[ch][2].map(i=>list[i]).filter(b=>b!==cur&&(!b.k||b.k!==cur.k)&&b.o[0]!==cur.o[0]);if(c.length){more=c[R()*c.length|0];more.on();more.live=true}}
first=false;pend=0;cam.position.set(0,1.65,-2);cam.rotation.set(0,0,0);sync();vx=vz=0;fade=0}
function decide(ok){if(ok)found++;else{N.mistake();found=0;ev=1;dipT=1.2;cue(2,cam.position,.8,.6)}
if(found>=CH[ch][3])chapter(ch+1);else{round();say(ok?'Correct. The walk begins again.':'Wrong. This section starts over.')}save()}
addEventListener('mousedown',e=>{if(e.button==2)zoom=true});addEventListener('mouseup',e=>{if(e.button==2)zoom=false});addEventListener('contextmenu',e=>e.preventDefault());
const CH=[
['I. THE LAST CUSTOMER','Learn the bazaar. Your first walk is normal.\nEach walk after that may be altered.\nIf something is different, look at it and press E.\nIf nothing is, walk through to the far end.\nA wrong answer starts the section over.\nWASD to move, hold right mouse or Z to look closer.',[2,3,10,13],2,0x1a100a,.026],
['II. SOMETHING IS WRONG','The same shops. Not quite the same things.',[0,4,10,5,11],3,0x17120a,.03],
['III. THE EMPTY BAZAAR','Someone is standing where no one should be.',[9,5,4,12,13,1,15],3,0x0a0d14,.038],
['IV. THE PLACE REMEMBERS','The bazaar stops pretending.',[6,7,8,12,14,1,15],4,0x1c0806,.042],
['V. NEVER LEAVE','Take the key at the far end and carry it back to the entrance.\nHe only moves when you are not looking.',[],0,0x080304,.05]];
const NOTES=['Ledger of Nur, bookseller: “Count the shops at closing. If something differs, write it down.”',
'“The bazaar keeps what nobody notices. Name a change and it lets go.”',
'“My father Halil stayed to lock up. At dawn a new shopkeeper sat there, and he did not know me.”',
'“The one in the corridor wears those who stopped looking.”',
'“At the gate, remember him. His name was Halil.”'];
const fogC=new T.Color(0x1a100a);let fogD=.028,fade=1,ev=0,vx=0,vz=0,yaw=0,pit=0,br=1,fx=1;
const sync=()=>{yaw=cam.rotation.y;pit=cam.rotation.x},txt=(id,v)=>{const e=$(id);if(e.textContent!==v)e.textContent=v};
let ch=0,queue=[],notes=[],key1=false,cardT=0;
const note=new T.Mesh(new T.BoxGeometry(.3,.02,.4),new T.MeshBasicMaterial({color:0xcbb98c}));scene.add(note);
const keyM=new T.Group();{const a=new T.Mesh(new T.TorusGeometry(.1,.025,12,32),brass),b=new T.Mesh(new T.BoxGeometry(.04,.26,.04),brass);b.position.y=-.22;keyM.add(a,b,new T.PointLight(0xffc060,1,4))}keyM.position.set(0,1.2,-57);scene.add(keyM);
function card(title,text,sec=9){const c=$('card');c.textContent='';const b=document.createElement('b');b.textContent=title;c.append(b,'\n'+text);c.className='';cardT=sec}
const shut1=()=>{cardT=0;$('card').className='off'};
function chapter(n,keep){list.forEach(a=>{if(a.live){a.off();a.live=false}});cur=null;ch=n;const c=CH[n];
if(!keep){queue=c[2].slice().sort(()=>R()-.5).slice(0,c[3]).map(i=>list[i]);found=0}
wait=14;key1=false;fig.visible=false;fig.position.set(.9,0,-52);keyM.visible=n==4;
note.position.set(n%2?2.3:-2.3,.7,-9-n*10);note.visible=false;
fogC.set(c[4]);fogD=c[5];fade=0;vx=vz=0;if(n==4){cam.position.set(0,1.65,-4);cam.rotation.set(0,0,0);fig.visible=true}sync();reset(n);if(n==4)for(const i of[2,3,4,8,14]){list[i].on();list[i].live=true}card(c[0],c[1]);if(n<4){used=[];first=n==0&&!keep;round()}}

function near(m,r){if(!m.visible)return false;const v=m.position.clone().sub(cam.position),f=cam.getWorldDirection(at(0,0,0));return v.length()<r&&v.normalize().dot(f)>.8}
function report(){if(!play||N.min>=180)return;if(cardT>0){shut1();return}
if(near(note,3)){note.visible=false;notes.push(ch);save();card('A page',NOTES[ch],30);return}
if(mon.visible&&near({visible:true,position:mon.position.clone().setY(1.6)},30)){say('That is not a change. Do not speak to it.');return}
if(ch==4){if(!key1&&near(keyM,3)){key1=true;keyM.visible=false;fig.position.set(0,0,Math.max(-59,cam.position.z-12));say('You have the key. Go back to the entrance.')}return}
if(performance.now()>pend){pend=performance.now()+4000;const r=new T.Raycaster();r.setFromCamera({x:0,y:0},cam);r.far=14;
say((r.intersectObjects(folk.filter(a=>a.g.visible).map(a=>a.g),true).length?'A passer-by. Watch the eyes, feet, head and gait.':'You study it closely.')+' Press E again to report.');return}pend=0;
if(!cur){decide(false);return}
const ray=new T.Raycaster();ray.setFromCamera({x:0,y:0},cam);ray.far=30;const h=ray.intersectObjects(scene.children.filter(c=>c!==dust),true).find(h=>{let q=h.object;while(q){if(!q.visible)return false;q=q.parent}return h.object.material!==beamM});
const hit=[cur,more].find(a=>{let q=a&&h&&h.object;while(q&&!a.o.includes(q))q=q.parent;return q});
if(!hit){if(!N.guess){N.guess=true;N.mistake()}say('Not recorded. The bazaar heard you guess.');dipT=4;cT-=15;sight++;cue(2,cam.position.clone().setZ(cam.position.z+4),.8,.6);return}
burst(hit.p);if(more){hit.off();hit.live=false;if(hit===cur)cur=more;more=null;say('Recorded. Something else is still wrong.');return}decide(true)}

const key={},look=(dx,dy)=>{torch.target.position.x=Math.max(-1,Math.min(1,torch.target.position.x+dx*.003));const z=cam.fov/70;yaw-=dx*.0021*sens*z;pit=Math.max(-1.3,Math.min(1.3,pit-dy*.0021*sens*z))};
let master;
function audio(){if(!ac){try{ac=new AudioContext();master=ac.createGain();master.gain.value=+$('vol').value;master.connect(ac.destination);for(const[f,v]of[[48,.05],[48.7,.05],[121,.008]]){const s=ac.createOscillator(),g=ac.createGain();s.frequency.value=f;g.gain.value=v;s.connect(g).connect(master);s.start()}
const n=ac.sampleRate*2.2,ir=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<n;i++)d[i]=(R()*2-1)*Math.pow(1-i/n,3)}
verb=ac.createConvolver();verb.buffer=ir;const w=ac.createGain();w.gain.value=.35;verb.connect(w).connect(master)}catch(e){}}}
let verb,next=6;
function ambient(){if(!ac||!verb)return;const h=shops[R()*20|0],kind=R()*3|0,len=[.5,1.4,1][kind],b=ac.createBuffer(1,ac.sampleRate*len,ac.sampleRate),d=b.getChannelData(0);
for(let i=0;i<d.length;i++){const u=i/d.length,q=i/ac.sampleRate;d[i]=kind==0?(R()*2-1)*Math.pow(1-u,3)*(Math.sin(q*190)>0?1:.1):kind==1?Math.sin(q*(500+Math.sin(q*9)*90))*Math.sin(u*PI)*(R()<.3?.6:.1):(R()*2-1)*Math.sin(u*PI)*Math.abs(Math.sin(q*17))*.35}
const s=ac.createBufferSource(),p=ac.createPanner();s.buffer=b;p.panningModel='HRTF';p.refDistance=4;if(p.positionX){p.positionX.value=h.side*4;p.positionY.value=1.5;p.positionZ.value=h.z}else p.setPosition(h.side*4,1.5,h.z);
s.connect(p);p.connect(master);p.connect(verb);s.start()}
function listen(){if(!ac)return;const L=ac.listener,P=cam.position,y=cam.rotation.y;if(L.positionX){L.positionX.value=P.x;L.positionY.value=P.y;L.positionZ.value=P.z;L.forwardX.value=-Math.sin(y);L.forwardZ.value=-Math.cos(y)}else{L.setPosition(P.x,P.y,P.z);L.setOrientation(-Math.sin(y),0,-Math.cos(y),0,1,0)}}
let title=true,sens=1,bob=1,back='main';
const SAVE='lastwalk.save',read=()=>{try{return JSON.parse(localStorage.getItem(SAVE))}catch(e){return null}};
let mem=read();if(mem&&mem.v!==2)mem=null;
function save(){if(N.d)return;mem={v:2,min:N.min,err:N.err,ch,notes,found,order:queue.map(a=>list.indexOf(a)),x:cam.position.x,z:cam.position.z,yaw:cam.rotation.y,bat};try{localStorage.setItem(SAVE,JSON.stringify(mem))}catch(e){}}
function show(id){for(const n of['main','pause','set','multi','cred','quit'])$(n).hidden=n!==id;$('cont').disabled=!mem;const b=$(id).querySelector('button:not(:disabled),select');b&&b.focus({preventScroll:true})}
function start(){play=true;title=false;document.body.classList.add('in');$('menu').hidden=true;audio();ac&&ac.resume();
try{const p=ren.domElement.requestPointerLock&&ren.domElement.requestPointerLock();p&&p.catch(()=>{})}catch(e){}}
function stop(){if(N.d)return;zoom=false;shut1();play=false;save();back='pause';$('menu').hidden=false;$('menu').className='paused';show('pause');for(const k in key)key[k]=0}
function toTitle(){play=false;shut1();title=true;back='main';list.forEach(a=>{if(a.live){a.off();a.live=false}});cur=more=null;document.body.classList.remove('in');$('menu').hidden=false;$('menu').className='';show('main')}
function load(d){bat=d?d.bat:100;on=true;msgT=0;$('msg').textContent='';notes=d?d.notes.slice():[];
cam.position.set(d?d.x:0,1.65,d?d.z:-2);cam.rotation.set(0,d?d.yaw:0,0);sync();
if(d){found=d.found;queue=d.order.map(i=>list[i])}N.reset(d);chapter(d?d.ch:0,!!d);start()}
const act={new:()=>{load(null);save()},cont:()=>mem&&load(mem),res:start,title:toTitle,set:()=>show('set'),multi:()=>show('multi'),cred:()=>show('cred'),quit:()=>show('quit'),back:()=>show(back)};
function blip(){if(!ac||!master)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.frequency.value=620;g.gain.setValueAtTime(.03,n);g.gain.exponentialRampToValueAtTime(.001,n+.12);o.connect(g).connect(master);o.start();o.stop(n+.13)}
document.querySelectorAll('.it').forEach(b=>{b.onclick=()=>{audio();blip();act[b.dataset.a]()};b.onpointerenter=()=>b.disabled||blip()});
addEventListener('pointerdown',()=>audio(),{once:true});
function prefs(){sens=+$('sen').value;bob=$('bob').checked?1:0;br=+$('br').value;fx=$('fx').checked?1:0;if(master)master.gain.value=+$('vol').value;try{localStorage.setItem('lastwalk.prefs',JSON.stringify([$('vol').value,sens,bob,br,fx,$('bl').value,$('gr').value]))}catch(e){}}
try{const v=JSON.parse(localStorage.getItem('lastwalk.prefs'));if(v){$('vol').value=v[0];$('sen').value=v[1];$('bob').checked=!!v[2];sens=v[1];bob=v[2];if(v.length>3){br=$('br').value=v[3];fx=v[4];$('fx').checked=!!fx}if(v.length>5){$('bl').value=v[5];$('gr').value=v[6]}}}catch(e){}
for(const n of['vol','sen','bob','br','fx','bl','gr'])$(n).oninput=prefs;
setInterval(()=>play&&save(),5000);
function step(){if(!ac)return;const b=ac.createBuffer(1,ac.sampleRate*.12,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(R()*2-1)*Math.pow(1-i/d.length,6);
const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=600;g.gain.value=.25*+$('sfx').value;s.connect(f).connect(g).connect(master);verb&&g.connect(verb);s.start()}
$('rp').onclick=report;
onkeydown=e=>{if(rebinding){e.preventDefault();if(e.code!='Escape')bind[rebinding]=e.code;rebinding=null;storeMore();return}
if(play){const c=K(e.code);key[c]=1;if(c=='KeyE'&&!e.repeat)report();if(c=='KeyF')on=!on;if(c=='KeyT'&&!e.repeat)talk();if(e.code=='Escape')stop();return}
if(cardT>0)shut1();if(e.code=='Escape')show(back);if(e.code=='ArrowDown'||e.code=='ArrowUp'){const b=[...document.querySelectorAll('nav:not([hidden]) .it:not(:disabled)')];if(b.length){e.preventDefault();b[(b.indexOf(document.activeElement)+(e.code=='ArrowUp'?-1:1)+b.length)%b.length].focus();blip()}}};onkeyup=e=>key[K(e.code)]=0;
document.onpointerlockchange=()=>{if(!document.pointerLockElement&&play)stop()};
const ptr=new Map();ren.domElement.onpointerdown=e=>ptr.set(e.pointerId,{x:e.clientX,y:e.clientY,w:e.pointerType=='touch'&&e.clientX<innerWidth*.4&&e.clientY>innerHeight*.55});
onpointerup=onpointercancel=e=>ptr.delete(e.pointerId);
onpointermove=e=>{if(!play)return;if(document.pointerLockElement)return look(e.movementX,e.movementY);const p=ptr.get(e.pointerId);if(p&&!p.w){look((e.clientX-p.x)*1.6,(e.clientY-p.y)*1.6);p.x=e.clientX;p.y=e.clientY}};
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight);quality(+$('q').value)};

function quality(q){const pr=[.6,.85,Math.min(devicePixelRatio,1.25),Math.min(devicePixelRatio,1.75),Math.min(devicePixelRatio*1.3,2.5)][q];
ren.setPixelRatio(pr);for(const r of[comp.renderTarget1,comp.renderTarget2]){r.samples=[0,2,4,4,8][q];r.dispose()}
comp.setPixelRatio(pr);comp.setSize(innerWidth,innerHeight);film.uniforms.px.value.set(1/(innerWidth*pr),1/(innerHeight*pr));
const sm=(l,n)=>{l.shadow.mapSize.set(n,n);if(l.shadow.map){l.shadow.map.dispose();l.shadow.map=null}};
pool.forEach((l,i)=>{l.castShadow=i<[0,0,2,3,4][q];l.shadow.radius=3;sm(l,[256,256,512,1024,1024][q])});
torch.castShadow=q>0;sm(torch,[512,1024,1024,2048,4096][q]);bloom.enabled=q>0;dg.setDrawRange(0,[300,800,1500,2500,2500][q])}
$('q').onchange=e=>{quality(+e.target.value);try{localStorage.q=e.target.value}catch(x){}};
try{if(localStorage.q)$('q').value=localStorage.q}catch(x){}quality(+$('q').value);
show('main');
const nearL=lampSpots.slice();
const clk=new T.Clock(),fwd=new T.Vector3();let t=0;
addEventListener('pointerdown',()=>{if(!play&&cardT>0)shut1()});
// ===== NIGHT PROGRESSION, STALKER AI, DEATH =====
function clockNow(){clockDraw(N.shown/60|0,N.shown%60|0)}
const mon=new T.Group(),limbs=[];let jaw;
{const skin=std({color:0x4a433d,roughness:.55,bumpMap:stoneT,bumpScale:.025}),blk=std({color:0x030202,roughness:1}),bone=std({color:0x9b9078,roughness:.4});
const add=(g,m,x,y,z,p=mon)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=true;p.add(q);return q};
const cyl=(a,b,h,p,m=skin)=>add(new T.CylinderGeometry(a,b,h,9),m,0,-h/2,0,p);
const joint=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
add(new T.LatheGeometry([[.09,0],[.15,.2],[.09,.42],[.23,.72],[.2,.88],[.05,.98]].map(a=>new T.Vector2(...a)),18),skin,0,1,0).scale.z=.65;
for(let i=0;i<5;i++)add(new T.TorusGeometry(.19-i*.012,.012,6,18,PI),bone,0,1.75-i*.08,.04).rotation.x=PI/2;
for(const s of[-1,1]){const a=joint(mon,s*.24,1.82,0);cyl(.055,.035,.7,a);const e=joint(a,0,-.7,0);cyl(.038,.022,.75,e);
for(let f=-2;f<=2;f++){const c=add(new T.ConeGeometry(.012,.26,6),bone,f*.025,-.86,.02,e);c.rotation.set(-.2,0,PI+f*.13)}
const l=joint(mon,s*.11,1.06,0);cyl(.075,.035,1.06,l);limbs.push({a,e,l,s})}
const hg=new T.SphereGeometry(.17,40,30),v=hg.attributes.position,u=new T.Vector3();
for(let i=0;i<v.count;i++){u.fromBufferAttribute(v,i);let k=1;for(const x of[-.065,.065]){const d=Math.hypot(u.x-x,u.y-.035);if(u.z>0&&d<.065)k-=(.065-d)*4.5}u.multiplyScalar(k);v.setXYZ(i,u.x,u.y*1.35,u.z)}
hg.computeVertexNormals();add(hg,skin,0,2.14,.02);
for(const x of[-.062,.062]){add(new T.SphereGeometry(.033,12,10),blk,x,2.185,.11);add(new T.SphereGeometry(.006,8,6),new T.MeshBasicMaterial({color:0xfff2d0}),x,2.185,.145)}
jaw=joint(mon,0,2.06,.15);add(new T.SphereGeometry(.06,16,12),blk,0,0,0,jaw).scale.set(1,.6,.45);
for(let i=-3;i<=3;i++)for(const d of[1,-1]){const c=add(new T.ConeGeometry(.007,.035,5),bone,i*.015,d*.022,.028,jaw);if(d>0)c.rotation.z=PI}}
const faceL=new T.PointLight(0xc8d4ff,0,2.6,2);faceL.position.set(.15,1.8,.55);mon.add(faceL);
mon.traverse(q=>{q.raycast=()=>{}});mon.visible=false;scene.add(mon);
function pose(t,walkA,reach){for(const{a,e,l,s}of limbs){const w=Math.sin(t*9+(s>0?PI:0))*walkA;l.rotation.x=w;a.rotation.set(-w*.6-reach*1.25,0,s*(.1+reach*.25));e.rotation.x=-.25-reach*.5}mon.rotation.z=Math.sin(t*13)*.015*(1+reach*3)}
let out,drone;
function snd(kind,vol=1,pos){if(!ac)return;if(!out){out=ac.createGain();out.connect(ac.destination)}out.gain.value=+$('vol').value;
const len={tick:.08,step:.35,moan:2.4,scream:1.7}[kind],sr=ac.sampleRate,b=ac.createBuffer(1,sr*len,sr),d=b.getChannelData(0);let low=0;
for(let i=0;i<d.length;i++){const q=i/sr,u=q/len,n=R()*2-1,w=q*2*PI;low+=(n-low)*.03;
d[i]=kind=='tick'?n*Math.exp(-q*90):kind=='step'?(Math.sin(w*52)+low*4)*Math.exp(-q*13):kind=='moan'?Math.tanh(3*Math.sin(w*(92-25*u)+Math.sin(w*5)*5)+low*6)*Math.sin(u*PI)*.4:
Math.tanh(4*(Math.sin(w*(640+Math.sin(w*31)*190-260*u))+Math.sin(w*913+Math.sin(w*47)*6)+n*.9+Math.sin(w*(70-30*u))*2))*Math.min(1,q*80)*Math.pow(1-u,.7)*.8}
const src=ac.createBufferSource(),g=ac.createGain();src.buffer=b;g.gain.value=vol*+$('sfx').value;src.connect(g);
if(pos){const p=ac.createPanner();p.panningModel='HRTF';p.refDistance=4;p.setPosition(pos.x,1.6,pos.z);g.connect(p).connect(out)}else g.connect(out);src.start()}
const sacks=scene.children.filter(c=>c.geometry===sackG||c.geometry===heapG).map(o=>({o,x:o.position.x}));
const hemi=scene.children.find(c=>c.isHemisphereLight);
const clampZ=z=>Math.max(-58,Math.min(-1.2,z));
const N={min:0,shown:0,err:0,guess:false,d:null,p:0,L:1,TL:1,ev:0,col:new T.Color(),next:12,seen:0,life:0,tick:0,fl:0,
reset(d){this.min=this.shown=d&&d.min||0;this.err=d&&d.err||0;this.d=null;this.p=this.min/180;this.next=14;this.ev=0;this.L=this.TL=1;mon.visible=false;faceL.intensity=0;
sacks.forEach(a=>a.o.position.x=a.x);$('go').hidden=true;$('fl').style.opacity=0;if(out)out.gain.value=0;
if(master){master.gain.cancelScheduledValues(0);master.gain.value=+$('vol').value}clockNow()},
mistake(){if(this.min>=180)return;this.err++;react=2.5;dipT=1.4;this.min=Math.min(180,this.min+36+(R()*10|0));cue(2,cam.position,.7,.4);this.next=Math.min(this.next,5)},
glimpse(phase,P,f){const dir=f.z<0?-1:1,k=R(),side=R()<.5?-1:1;
if(phase>1&&k<.45)mon.position.set(Math.max(-2.3,Math.min(2.3,P.x-f.x*6)),0,clampZ(P.z-f.z*6));
else if(k<.6)mon.position.set(side*2.62,0,clampZ(-6*Math.round((-P.z-dir*12)/6)));
else if(k<.75)mon.position.set(side*.5,0,clampZ(P.z+dir*(18+R()*10)));
else mon.position.set(side*2.6,0,clampZ(P.z+dir*(9+R()*6)));
if(mon.position.distanceTo(P.clone().setY(0))<4)return;mon.visible=true;this.seen=0;this.life=9;dipT=.25},
stalk(dt,t,phase){const P=cam.position,f=cam.getWorldDirection(new T.Vector3()),v=mon.position.clone().setY(1.6).sub(P),d=v.length(),inView=v.normalize().dot(f)>.62;
if(!mon.visible){this.next-=dt*(key.ShiftLeft||key.ShiftRight?3:1);if(this.next<0){this.next=(phase>1?9:22)+R()*12;this.glimpse(phase,P,f)}return}
this.life-=dt;mon.rotation.y=Math.atan2(P.x-mon.position.x,P.z-mon.position.z);let moving=0;
if(inView){this.seen+=dt;if(this.seen>.5+R()*1.5||d<6){mon.visible=false;dipT=.35;if(phase>1&&R()<.4)this.next=1.5}}
else{if(this.seen>0){this.seen=0;if(R()<.5)this.glimpse(phase,P,f);else mon.visible=false}
else if(phase>1&&d>3.5){moving=.4;mon.position.x+=(P.x-mon.position.x)*dt*.3;mon.position.z+=Math.sign(P.z-mon.position.z)*dt*1.1;this.tick-=dt;if(this.tick<0){this.tick=.65;snd('step',.35,mon.position)}}}
if(this.life<0&&!inView)mon.visible=false;pose(t,moving,0)},
die(){const P=cam.position,dir=P.z>-30?-1:1;this.d={s:'wait',t:0,dir,beat:0};shut1();zoom=false;$('msg').textContent='';mon.visible=false;
if(!NET.on){try{localStorage.removeItem(SAVE)}catch(e){}mem=null}if(master){master.gain.cancelScheduledValues(0);master.gain.value=0}},
death(dt,t){const D=this.d,P=cam.position,calm=!fx||matchMedia('(prefers-reduced-motion:reduce)').matches;D.t+=dt;
const flick=()=>calm?.45:(Math.sin(t*31)+Math.sin(t*17.3)>.5?1:.06);
if(D.s=='wait'){if(D.t>1.6)this.L=this.TL=flick();D.beat-=dt;
if(D.t>2.5&&D.beat<0){D.beat=Math.max(.35,.9-(D.t-2.5)*.14);snd('step',.3+D.t*.1,{x:0,z:P.z+D.dir*Math.max(9,30-D.t*4)})}
if(D.t>3&&!D.moan){D.moan=1;snd('moan',.8,{x:-2,z:P.z+D.dir*16})}
if(D.t>6){D.s='run';D.t=0;mon.visible=true;mon.position.set(0,0,clampZ(P.z+D.dir*14));snd('moan',1,mon.position);say('RUN.')}}
else if(D.s=='run'){this.L=flick();this.TL=.5+this.L*.5;const v=P.clone().sub(mon.position).setY(0),d=v.length();
mon.position.addScaledVector(v.normalize(),Math.min(d,dt*(2.4+D.t*1.4)));mon.rotation.y=Math.atan2(v.x,v.z);pose(t,.8,.35);faceL.intensity=.5;
D.beat-=dt;if(D.beat<0){D.beat=.28;snd('step',.9,mon.position)}this.ev=Math.max(0,1-d/10);
if(d<1.5||D.t>7){D.s='catch';D.t=0;D.p=P.clone().setY(1.65);D.u=v.negate();if(D.u.lengthSq()<.1)D.u.set(0,0,D.dir);D.u.normalize();D.yaw=Math.atan2(-D.u.x,-D.u.z);D.y0=cam.rotation.y;snd('scream',1);this.TL=1}}
else if(D.s=='catch'){const k=Math.min(1,D.t/.22),j=calm?0:1,fall=Math.max(0,D.t-1.05);
P.copy(D.p);P.y-=fall*fall*2.6;const turn=Math.atan2(Math.sin(D.yaw-D.y0),Math.cos(D.yaw-D.y0));
cam.rotation.set((R()-.5)*.07*j+fall*.7,D.y0+turn*k+(R()-.5)*.07*j,(R()-.5)*.12*j+fall*.9);
const dist=1.7-1.12*k*k-Math.max(0,D.t-.6)*.12;mon.position.copy(D.p).addScaledVector(D.u,dist).setY(-.52+(R()-.5)*.035*j);
mon.rotation.set(.04,Math.atan2(-D.u.x,-D.u.z),0);pose(t,0,k);jaw.scale.y=1+k*2.8;faceL.intensity=calm?1.2:1.3+R()*1.2;this.L=flick();
cam.fov=70-16*k*j;cam.updateProjectionMatrix();this.ev=calm?.3:2.6;$('fl').style.opacity=Math.max(0,(D.t-1.3)/.3);
if(D.t>1.7){D.s='over';play=false;document.exitPointerLock&&document.exitPointerLock();if(out)out.gain.value=0;mon.visible=false;jaw.scale.y=1;cam.fov=70;cam.updateProjectionMatrix();
for(const k in key)key[k]=0;$('gs').textContent='03:00. '+this.err+' mistakes. The bazaar keeps you.';$('go').hidden=false;$('ga').focus()}}},
update(dt,t){const live=play&&!title,el=$('nc');
if(live&&!this.d&&this.shown<this.min){const b=this.shown|0;this.shown=Math.min(this.min,this.shown+dt*13);if((this.shown|0)!=b&&(this.shown|0)%3==0)snd('tick',.25);
if(!list[0].live&&!list[11].live)clockNow()}
const m=this.shown|0;el.textContent='0'+(m/60|0)+':'+String(m%60).padStart(2,'0');el.className='h'+(live&&this.shown<this.min?' hit':'');
this.p+=((title?0:this.shown/180)-this.p)*(1-Math.exp(-dt*.8));hemi.intensity=.22*(1-.75*this.p);
if(ac&&master&&!drone){const o=ac.createOscillator();drone=ac.createGain();o.type='triangle';o.frequency.value=37;drone.gain.value=0;o.connect(drone).connect(master);o.start()}
if(drone)drone.gain.setTargetAtTime(live?(.015+this.p*.07)*+$('amb').value:0,ac.currentTime,1);
if(this.d){if(this.d.s!='over'&&play)this.death(dt,t);return}
if(!live){mon.visible=false;return}
if(this.shown>=180){this.die();return}
const phase=Math.min(2,this.shown/60|0);
this.fl-=dt;if(phase&&R()<dt*.09*phase)this.fl=.2+R()*.3*phase;
this.L=(1-.4*this.p)*(this.fl>0&&fx&&Math.sin(t*38)>0?.25:1);this.TL=phase>1&&this.fl>0?.6:1;this.ev=phase>1?Math.max(0,Math.sin(t*.45)-.75)*1.4:0;
if(litter.count<this.p*240)litter.count=this.p*240|0;
if(cardT>0)return;
if(phase){if(R()<dt*.05*phase){const P=cam.position,f=cam.getWorldDirection(new T.Vector3());
if(phase>1&&R()<.5){const q=P.clone().addScaledVector(f,-2.5);snd(R()<.5?'step':'moan',.3,q);cue(4,q,.7)}else cue(R()*3|0,at(R()<.5?-4:4,1.6,clampZ(P.z+R()*30-15)),.35+phase*.2,.5+R()*.4)}
if(R()<dt*.06){const a=sacks[R()*sacks.length|0];if(a&&Math.abs(a.o.position.z-cam.position.z)>12){const z=a.o.position.z;for(const b of sacks)if(b.o.position.z==z&&b.x==a.x)b.o.position.x=b.x*.93}}
this.stalk(dt,t,phase)}}};
$('ga').onclick=()=>{load(null);save()};$('gm').onclick=()=>{N.reset(null);toTitle()};

// ===== PEOPLE AND RANDOMIZED ANOMALIES =====
let more=null,pend=0;
const skins=[0xb98a6a,0x8f654b,0xd0a98a].map(c=>std({color:new T.Color(c).convertSRGBToLinear(),roughness:.65})),ink=std({color:0x0a0706,roughness:.4}),lip=std({color:0x4a1512});
const cloths=[0x40506a,0x6b2d2a,0x3f5240,0x77695a,0x2b2b30,0x8a6a35].map(c=>std({color:new T.Color(c).convertSRGBToLinear(),roughness:.95,bumpMap:stoneT,bumpScale:.006}));
const blob=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(64,64,(g,w)=>{const r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(0,0,0,.7)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,w,w)})});
const white=std({color:0x9d948a,roughness:.25}),iris=[0x2a1608,0x14262a,0x1d1a0c].map(c=>std({color:c,roughness:.15}));
function person(i){const g=new T.Group(),top=cloths[i%6],leg=cloths[(i+4)%6];
const skin=std({roughness:.55,map:tex(128,128,(x,w)=>{x.fillStyle=['#b98468','#8d6048','#c99a7e','#a9755a','#bd8e74'][i];x.fillRect(0,0,w,w);noise(x,w,w,900,.14);if(i==2||i==4){x.fillStyle='rgba(30,18,12,.35)';for(let k=0;k<500;k++)x.fillRect(R()*w,w*.62+R()*w*.3,1,1)}})});
const hair=std({color:[0x0c0806,0x2a160a,0x4a4642,0x3a1c22,0x17110c][i],roughness:.75,bumpMap:woodT,bumpScale:.01,side:T.DoubleSide});
const add=(geo,m,x,y,z,p=g)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);q.castShadow=true;p.add(q);return q};
const ball=(r,m,x,y,z,p,sx=1,sy=1,sz=1)=>{const q=add(new T.SphereGeometry(r,14,10),m,x,y,z,p);q.scale.set(sx,sy,sz);return q};
const tube=(a,b,h,m,p)=>add(new T.CylinderGeometry(a,b,h,12),m,0,-h/2,0,p);
const joint=(p,x,y,z=0)=>{const j=new T.Group();j.position.set(x,y,z);p.add(j);return j};
const torso=add(new T.LatheGeometry([[.13,0],[.14,.18],[.19,.42],[.2,.5],[.15,.57],[.055,.62]].map(a=>new T.Vector2(...a)),24),top,0,.9,0);torso.scale.z=.64;
ball(.15,leg,0,.92,0,g,1,.6,.7);add(new T.BoxGeometry(.012,.42,.01),ink,0,1.19,.12);
for(const x of[-.045,.045])add(new T.BoxGeometry(.045,.13,.012),top,x,1.4,.105).rotation.z=x*9;
const knees=[],elbows=[];
const legs=[-1,1].map(x=>{const j=joint(g,x*.085,.9);tube(.075,.055,.43,leg,j);const k=joint(j,0,-.43);tube(.055,.04,.42,leg,k);ball(.055,ink,0,-.43,.05,k,1,.7,2);knees.push(k);return j});
const arms=[-1,1].map(x=>{const j=joint(g,x*.215,1.4);j.rotation.z=x*.09;ball(.062,top,0,0,0,j);tube(.052,.042,.3,top,j);const e=joint(j,0,-.3);tube(.042,.03,.27,top,e);
ball(.033,skin,0,-.31,0,e,.7,1.3,1);for(let n=0;n<4;n++)add(new T.CylinderGeometry(.007,.006,.065,5),skin,0,-.375,-.021+n*.014,e);ball(.012,skin,-x*.018,-.32,.028,e,1,2.4,1);elbows.push(e);return j});
add(new T.CylinderGeometry(.042,.05,.1,12),skin,0,1.52,0);
const head=joint(g,0,1.64),hg=new T.SphereGeometry(.11,30,24),v=hg.attributes.position;
for(let n=0;n<v.count;n++){const y=v.getY(n),j=y<0?1+y*(1.4+i*.35):1;v.setXYZ(n,v.getX(n)*j,y*1.24,v.getZ(n)*(y<-.05?.94:1))}hg.computeVertexNormals();add(hg,skin,0,0,0,head);
const eyes=[-.038,.038].map(x=>{const e=joint(head,x,.014,.094);ball(.016,white,0,0,0,e,1.15,.75,.7);ball(.0075,iris[i%3],0,0,.01,e);ball(.0035,ink,0,0,.0165,e);
add(new T.BoxGeometry(.04,.008,.012),hair,x,.041,.103,head).rotation.z=-x*(i-2)*2;ball(.026,skin,x*2.75,-.004,0,head,.4,1.25,.8);return e});
add(new T.ConeGeometry(.016+i*.001,.052,10),skin,0,-.012,.113,head).rotation.x=-.25;ball(.014+i*.001,skin,0,-.034,.114,head);
const mouth=joint(head,0,-.064,.099);for(const y of[.005,-.006])ball(.008,lip,0,y,0,mouth,3,.65,.8);
if(i!=2)add(new T.SphereGeometry(.119,28,16,0,PI*2,0,PI*.36),hair,0,.016,-.006,head).scale.y=1.25;
if(i==1||i==3)add(new T.CylinderGeometry(.117,i==3?.19:.13,.24,24,4,true,PI*.45,PI*1.1),i==3?top:hair,0,-.05,-.008,head);
if(i==2){ball(.02,hair,0,-.047,.108,head,2.4,.55,.7);add(new T.TorusGeometry(.103,.016,8,24,PI*1.2),hair,0,0,-.008,head).rotation.set(PI/2,0,PI*.9)}
if(i==4){ball(.12,leg,0,.095,0,head,1,.42,1.05);add(new T.BoxGeometry(.11,.012,.07),leg,0,.09,.12,head)}
add(new T.PlaneGeometry(.8,.8),blob,0,.02,0).rotation.x=-PI/2;
g.traverse(q=>{if(q.isMesh&&q.geometry.parameters&&q.geometry.parameters.radius<.03)q.castShadow=false});
const sc=[[1.02,1.04],[.94,.97],[1.1,1],[.97,.94],[1,1.07]][i];g.scale.set(sc[0],sc[1],sc[0]);scene.add(g);g.visible=false;return{g,legs,arms,knees,elbows,torso,head,eyes,mouth,mode:'walk'}}
const folk=[0,1,2,3,4].map(person);let twin=null;
function spawn(){asked=false;const lanes=[-1.7,1.6,-.9,2,2];folk.forEach((a,i)=>{a.mode=['walk','walk','look','talk','talk'][i];a.dir=R()<.5?-1:1;a.v=.55+R()*.4;a.ph=R()*9;
a.g.position.set(lanes[i],0,i<3?-10-i*11-R()*8:-44-(i-3)*.9);a.g.rotation.set(0,i>2?(i-3)*PI:a.mode=='look'?PI/2*Math.sign(lanes[i]):a.dir>0?0:PI,0);a.head.rotation.set(0,0,0);
a.eyes.forEach(e=>e.scale.set(1,1,1));a.mouth.scale.set(1,1,1)})}
function crowd(dt,t){const show=!title&&ch<4&&!N.d,P=cam.position,f=cam.getWorldDirection(new T.Vector3());
if(twin)twin.visible=show;folk.forEach((a,i)=>{const g=a.g,m=a.mode;g.visible=show&&(i<3||N.shown<120||m!='talk');if(!g.visible||!play)return;
let move=0;const dx=P.x-g.position.x,dz=P.z-g.position.z,d=Math.hypot(dx,dz);
if(m=='walk'||m=='back'){move=1;g.position.z+=a.dir*a.v*dt;if(g.position.z>-7)a.dir=-1;if(g.position.z<-54)a.dir=1;const want=(a.dir>0)!=(m=='back')?0:PI;g.rotation.y+=Math.atan2(Math.sin(want-g.rotation.y),Math.cos(want-g.rotation.y))*Math.min(1,dt*3.5)}
if(m=='loop'){move=1;const u=(t*.55)%1;g.position.z=a.z0+u*1.1}
if(m=='follow'){const seen=(-dx*f.x-dz*f.z)/(d||1)>.5;g.rotation.y=Math.atan2(dx,dz);if(!seen&&d>2.2){move=1;g.position.x+=dx/d*dt*1.3;g.position.z+=dz/d*dt*1.3}}
const sw=Math.sin((m=='loop'?((t*.55)%1)*PI*2:t*a.v*6+a.ph))*.5*move;
a.legs.forEach((l,j)=>l.rotation.x=j?sw:-sw);a.arms.forEach((l,j)=>l.rotation.x=(j?-sw:sw)*.7);
a.knees.forEach((k,j)=>k.rotation.x=Math.max(0,(j?-1:1)*Math.cos(t*a.v*6+a.ph))*.7*move);a.elbows.forEach(e=>e.rotation.x=-.18-Math.abs(sw)*.5);
const still=m=='wall'||m=='follow';a.torso.scale.z=.64*(1+(still?0:Math.sin(t*1.7+a.ph)*.035));g.rotation.z=move||still?0:Math.sin(t*.45+a.ph)*.018;
if(move&&d<11){const n=Math.floor((t*a.v*6+a.ph)/PI);if(n!=a.n){a.n=n;snd('step',m=='float'?0:.09,g.position)}}
g.position.y=m=='float'?.13+Math.sin(t*1.4)*.015:Math.abs(sw)*.03;
let h=0;const rel=Math.atan2(Math.sin(Math.atan2(dx,dz)-g.rotation.y),Math.cos(Math.atan2(dx,dz)-g.rotation.y));
if(m=='head')h=d<14?rel:0;else if(m=='grin'||m=='follow')h=Math.max(-1,Math.min(1,rel));else if(m!='wall'&&d<5&&Math.sin(t*.4+a.ph)>.6)h=Math.max(-1,Math.min(1,rel));
else if(m=='talk')h=Math.sin(t*1.3+i*3)*.25;a.head.rotation.y+=(h-a.head.rotation.y)*Math.min(1,dt*3);
if(react>0){h=Math.max(-1.3,Math.min(1.3,rel));a.head.rotation.y+=(h-a.head.rotation.y)*Math.min(1,dt*5)}
const blink=m!='noblink'&&m!='grin'&&(t+a.ph)%(3+i*.4)<.14;a.eyes.forEach(e=>e.scale.y=m=='grin'?1.6:blink?.1:1)})}
// NPC anomalies share the existing list, so reporting, saving and time penalties apply
function npc(mode){const e={npc:true,o:[folk[0].g],p:folk[0].g.position,on(){const i=R()*3|0,a=folk[i];this.a=a;this.o=[a.g];this.p=a.g.position;a.mode=mode;a.g.position.z=-14-R()*22;a.z0=a.g.position.z;
if(mode=='wall'){const s=R()<.5?-1:1;a.g.position.x=s*2.4;a.g.rotation.y=s*PI/2}
if(mode=='grin')a.mouth.scale.set(2.3,2,1);
if(mode=='twin'){a.mode='stand';a.g.rotation.y=0;twin=a.g.clone();twin.position.z-=5;scene.add(twin);this.o=[a.g,twin]}},
off(){if(twin){scene.remove(twin);twin=null}if(this.a){this.a.mode='walk';this.a.mouth.scale.set(1,1,1)}}};return list.push(e)-1}
// shop anomalies: a different shop every time
function inShop(apply){const e={o:[shops[2].g],p:at(0,0,0),on(){for(let n=0;n<30;n++){const i=2+(R()*16|0),h=shops[i],undo=apply(h,i);if(undo){this.undo=undo;this.o=[h.g];this.p=at(h.side*3,2,h.z);return}}},off(){if(this.undo)this.undo();this.undo=null}};return list.push(e)-1}
const dupSign=inShop((h,i)=>{const old=h.sign.material.map;h.sign.material.map=shops[i+2].sign.material.map;return()=>h.sign.material.map=old});
const darkShop=inShop(h=>{const l=h.g.children.filter(c=>c.isGroup).map(c=>c.children[0]),old=l.map(q=>q.material);l.forEach(q=>q.material=dim);return l.length&&(()=>l.forEach((q,j)=>q.material=old[j]))});
const emptyShelf=inShop(h=>{const w=h.g.children.filter(c=>c.isInstancedMesh||c.geometry===pot||c.geometry===ring);w.forEach(c=>c.visible=false);return w.length&&(()=>w.forEach(c=>c.visible=true))});
const shutter=inShop(h=>{const m=shut.clone();m.visible=true;m.position.set(h.side*2.95,1.5,h.z);m.rotation.y=-h.side*PI/2;m.onBeforeRender=()=>{m.position.y=1.5+Math.max(0,Math.sin(performance.now()/1900))*1.1};scene.add(m);return()=>scene.remove(m)});
const E=['back','wall','twin'].map(npc),M=['loop','float','follow','grin'].map(npc),H=['noblink','head'].map(npc);
CH[0][2].push(E[0],E[1],darkShop);CH[1][2].push(...E,M[0],M[3],dupSign,shutter);CH[2][2].push(...M,H[0],emptyShelf,dupSign,shutter,darkShop);CH[3][2].push(...M,...H,emptyShelf,dupSign);
CH[0][1]=CH[0][1].replace('A wrong answer','People can be wrong too. E inspects, E again reports.\nA wrong answer');

// ===== ATMOSPHERE: TUBES, EMERGENCY LIGHTS, LEFT-BEHIND OBJECTS, SOUND =====
const tubes=[];for(let i=0;i<10;i++){const m=new T.MeshBasicMaterial(),x=(i%2?1:-1)*2.72,z=-1.4-i*6;box(.09,.07,1.5,dark,x,3.42,z);box(.05,.035,1.4,m,x*.985,3.38,z).castShadow=false;tubes.push({m,p:new T.Vector3(x*.9,3.2,z),ph:R()*9})}
const cool=[0,1].map(()=>{const l=new T.PointLight(0xbfdcd0,0,6.5,2);scene.add(l);return l});
const red=new T.PointLight(0xff1a0a,0,9,2),redM=new T.MeshBasicMaterial({color:0x200000});scene.add(red);for(const z of[-6,-30,-54])box(.16,.1,.1,redM,-2.7,2.75,z+.45);
const tvC=document.createElement('canvas');tvC.width=64;tvC.height=48;const tvT=new T.CanvasTexture(tvC),tvM=new T.MeshBasicMaterial({map:tvT,color:0x778888});
const stain=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(128,128,(g,w)=>{for(let i=0;i<60;i++){g.fillStyle=`rgba(25,8,4,${R()*.22})`;g.beginPath();g.arc(64+(R()-.5)*70,64+(R()-.5)*70,3+R()*R()*22,0,7);g.fill()}})});
const paper=std({color:0x8d8266,map:tex(64,96,(g,w,h)=>{g.fillStyle='#d8cca8';g.fillRect(0,0,w,h);g.fillStyle='#33251a';for(let y=14;y<80;y+=9)g.fillRect(8,y,20+R()*28,1.5)})});
const still=m=>{m.raycast=()=>{};return m};
for(let i=0;i<9;i++){const s=i%2?1:-1,z=-5.2-i*6;const q=still(new T.Mesh(new T.PlaneGeometry(.6+R()*.9,.6+R()*.9),stain));q.rotation.set(-PI/2,0,R()*6);q.position.set(R()*3-1.5,.008+i*.0003,z+R()*3);scene.add(q);
const n=still(new T.Mesh(new T.PlaneGeometry(.2,.3),paper));n.position.set(s*2.69,1.5+R()*.4,z-.8+R()*.2);n.rotation.set(0,-s*PI/2,R()*.2-.1);scene.add(n);
if(i%3==0){still(box(.3,.42,.62,cloth,s*2.62,.21,z+1));still(box(.04,.05,.22,brass,s*2.62,.45,z+1))}
if(i%3==2){still(box(.34,.4,.5,wood,s*2.62,.2,z+.6));const c=still(new T.Mesh(new T.PlaneGeometry(.34,.26),tvM));c.position.set(s*2.44,.23,z+.6);c.rotation.y=-s*PI/2;scene.add(c)}}
let room,buzz,buzzP,tense,tv=0,breath=8,clang=20;
function bed(){const b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l+=(R()*2-1-l)*.02;d[i]=l*3}
const n=ac.createBufferSource(),gn=()=>{const g=ac.createGain();g.gain.value=0;return g},osc=(f,type,to)=>{const o=ac.createOscillator();o.frequency.value=f;o.type=type;o.connect(to);o.start()};
n.buffer=b;n.loop=true;room=gn();n.connect(room).connect(master);n.start();
buzz=gn();buzzP=ac.createPanner();buzzP.panningModel='HRTF';buzzP.refDistance=1.5;buzzP.rolloffFactor=2;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1400;bp.connect(buzz).connect(buzzP).connect(master);osc(100,'sawtooth',bp);
tense=gn();tense.connect(master);osc(43,'sine',tense);osc(45.5,'sine',tense)}
function atmos(dt,t){const P=cam.position,p=N.p,dead=!!N.d;
const near=tubes.slice().sort((a,b)=>a.p.distanceToSquared(P)-b.p.distanceToSquared(P));
for(const q of tubes){const bad=Math.sin(t*.7+q.ph*3)>.93-p*.9;q.v=(bad&&fx&&Math.sin(t*47+q.ph)+Math.sin(t*23)<.4?.08:1)*(dead?N.L:1-p*.45);q.m.color.setRGB(.7*q.v,.85*q.v,.78*q.v)}
cool.forEach((l,i)=>{l.position.copy(near[i].p);l.intensity=.55*near[i].v});
const alarm=p>.62?.4+.6*Math.max(0,Math.sin(t*3)):0;red.position.set(-2.4,2.7,Math.max(-54,Math.min(-6,Math.round((P.z+6)/24)*24-6)));red.intensity=alarm*.9;redM.color.setRGB(.12+alarm,0,0);
tv-=dt;if(tv<0){tv=.09;const g=tvC.getContext('2d');for(let y=0;y<48;y+=2)for(let x=0;x<64;x+=2){const v=R()*190|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,2,2)}tvT.needsUpdate=true}
if(!ac||!master)return;if(!room)bed();const live=play&&!title&&!dead,n=ac.currentTime,set=(g,v)=>g.gain.setTargetAtTime(v*+$('amb').value,n,.4);
set(room,live?.07+p*.08:0);set(buzz,live?.05*near[0].v:0);buzzP.setPosition(near[0].p.x,3.4,near[0].p.z);
const odd=live&&cur&&cur.npc?P.distanceTo(cur.p):99;set(tense,live?Math.max(0,1-odd/9)*.05+(mon.visible?.07:0):0);
if(!live)return;breath-=dt;if(breath<0){breath=6+R()*9;if(mon.visible||folk.some(a=>a.mode=='follow'&&a.g.visible)){const f=cam.getWorldDirection(new T.Vector3());cue(4,P.clone().addScaledVector(f,-2),.5,.8)}}
clang-=dt;if(clang<0){clang=18+R()*25-p*10;cue(R()<.5?0:2,at(R()<.5?-5:5,1.5,P.z+R()*30-15),.3,.22+R()*.2)}}

// ===== CONVERSATIONS, STORY, EXTRA SETTINGS =====
let asked=false,rebinding=null;
const LINES=[['Locking up tonight? The last watchman never came out.','I only stayed to close my shop. What time is it?','My father sold lamps here. Count them for me.'],
['That sign by the arch… it said something else this morning.','Halil asked me the same question. Years ago.','Do not trust the clock. Trust what you remember.'],
['I have been walking to the gate since midnight.','You are the only one here who still has a face I know.','If someone does not blink, do not stay.'],
['It wears the ones who stop looking.','Watch the people, not the goods.','Say his name at the gate. Not before.']];
const ODD=['Locking up tonight? Locking up tonight?','What time is it? You already told me. Tomorrow.','I remember you leaving. You did not.','…the shop is me. Come in.'];
function talk(){if(!play||cardT>0||ch>3||N.d)return;const f=cam.getWorldDirection(new T.Vector3());
const a=folk.filter(a=>a.g.visible).map(a=>{const v=a.g.position.clone().setY(1.65).sub(cam.position);return{a,d:v.length(),dot:v.normalize().dot(f)}}).filter(q=>q.d<3.5&&q.dot>.75).sort((a,b)=>a.d-b.d)[0];
if(!a){say('No one close enough to hear you.');return}if(asked){say('No one will answer a second question on this walk.');return}asked=true;
const strange=!['walk','look','talk'].includes(a.a.mode)&&R()<.6;say('“'+(strange?ODD[R()*4|0]:LINES[ch][R()*3|0])+'”');msgT=7;snd('moan',strange?.12:.04,a.a.g.position)}
$('tk').onclick=talk;
CH[0][1]='Midnight. You are the new night watchman, and the last one never came out.\n'+CH[0][1]+'\nT asks a nearby person one question per walk.';
const DEF={KeyW:'Forward',KeyS:'Back',KeyA:'Left',KeyD:'Right',KeyE:'Inspect',KeyT:'Talk',KeyF:'Flashlight',KeyZ:'Look closer'},bind={};
const K=code=>Object.keys(DEF).find(a=>(bind[a]||a)===code)||(DEF[code]?'':code);
const EX=['amb','sfx','fov','shd'];
function shadows(){const v=$('shd').checked;quality(+$('q').value);if(!v){torch.castShadow=false;pool.forEach(l=>l.castShadow=false)}}
function drawKeys(){const box_=$('keys');box_.textContent='';for(const a in DEF){const l=document.createElement('label'),b=document.createElement('button');b.className='kb';b.textContent=rebinding===a?'Press a key':(bind[a]||a).replace('Key','');
b.onclick=()=>{rebinding=a;drawKeys()};l.append(DEF[a],b);box_.append(l)}}
function storeMore(){drawKeys();try{localStorage.setItem('lastwalk.more',JSON.stringify({v:EX.map(i=>i=='shd'?$(i).checked:$(i).value),bind}))}catch(e){}}
try{const m=JSON.parse(localStorage.getItem('lastwalk.more'));if(m){EX.forEach((i,n)=>{if(i=='shd')$(i).checked=m.v[n];else $(i).value=m.v[n]});Object.assign(bind,m.bind)}}catch(e){}
for(const i of EX)$(i).oninput=()=>{if(i=='shd')shadows();storeMore()};
const oldQ=$('q').onchange;$('q').onchange=e=>{oldQ(e);shadows()};
$('full').onclick=()=>{const d=document.documentElement;document.fullscreenElement?document.exitFullscreen():d&&d.requestFullscreen&&d.requestFullscreen().catch(()=>{})};
drawKeys();shadows();

// ===== EXTENDED ANOMALY SET =====
let react=0;
for(const[i,k]of[[0,'clock'],[11,'clock'],[3,'sign'],[10,'sign'],[dupSign,'sign'],[9,'lamp'],[darkShop,'lamp'],[emptyShelf,'shelf']])list[i].k=k;
for(const a of list)if(a.npc)a.k='npc';
const unseen=p=>p.clone().sub(cam.position).normalize().dot(cam.getWorldDirection(new T.Vector3()))<.45;
const goods=h=>h.g.children.filter(c=>c.isInstancedMesh||c.geometry===pot||c.geometry===ring),lamps_=h=>h.g.children.filter(c=>c.isGroup);
const stocked=shops.filter((h,i)=>i>1&&i<18&&goods(h).length);
function an(k,apply){const e={k,o:[shops[2].g],p:at(0,0,0),on(){let h=shops[2+(R()*16|0)];if(k=='shelf')h=stocked[R()*stocked.length|0];const r=apply(h,shops.indexOf(h));this.undo=r.u;this.tick=r.t;this.o=r.o||[h.g];this.p=r.p||at(h.side*3,2,h.z)},off(){if(this.undo)this.undo();this.undo=this.tick=null}};return list.push(e)-1}
const swap=(obj,key,val)=>{const old=obj[key];obj[key]=val;return()=>obj[key]=old};
const all_=f=>{const u=f.filter(Boolean);return()=>u.forEach(q=>q())};
// signs
const s1=an('sign',h=>({u:swap(h.sign.scale,'x',-1)}));
const s2=an('sign',(h,i)=>{const c=[...names[i%8]],j=1+(R()*3|0);[c[j],c[j+1]]=[c[j+1],c[j]];return{u:swap(h.sign.material,'map',signTex(c.join('')))}});
const s3=an('sign',h=>{const r=h.sign.rotation;return{u:swap(r,'z',0),t:dt=>{if(unseen(at(h.side*3,3.1,h.z)))r.z=Math.min(.16,r.z+dt*.04)}}});
// lanterns
const l1=an('lamp',h=>({u:all_(lamps_(h).map(l=>swap(l.children[0],'material',glass[2])))}));
const l2=an('lamp',h=>({u:all_(lamps_(h).map(l=>swap(l.rotation,'x',0))),t:(dt,t)=>lamps_(h).forEach(l=>l.rotation.x=Math.sin(t*4)*.55)}));
const l3=an('lamp',h=>({u:all_(lamps_(h).map(l=>swap(l.position,'y',l.position.y-.7)))}));
// merchandise
const g1=an('shelf',h=>({u:all_(goods(h).map(m=>swap(m.position,'y',m.position.y+.14)))}));
const g2=an('shelf',h=>{const w=goods(h),u=all_(w.map(m=>swap(m.position,'x',m.position.x)));let d=0;return{u,t:dt=>{if(d<.45&&unseen(at(h.side*4,1.5,h.z))){d+=dt*.09;w.forEach(m=>m.position.x-=h.side*dt*.09)}}}});
const g3=an('shelf',h=>{const c=goods(h).map(m=>{const q=m.clone();q.position.y+=.33;h.g.add(q);return q});return{u:()=>c.forEach(q=>h.g.remove(q))}});
// architecture
const a1=an('wall',h=>({u:swap(h.g.children[0],'material',rugM[R()*4|0])}));
const a2=an('wall',h=>({u:swap(h.g.scale,'y',1.14)}));
function thing(k,make){return an(k,()=>{const s=R()<.5?-1:1,z=-10-R()*34,m=make(s,z);scene.add(m.m);return{o:[m.m],p:m.m.position,u:()=>scene.remove(m.m),t:m.t}})}
const flat=(w,h,m,x,y,z)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.x=-PI/2;return q};
const a3=thing('arch',(s,z)=>{const m=new T.Mesh(new T.BoxGeometry(.5,3.4,.7),stone);m.position.set(s*2.75,1.7,z);return{m}});
const a4=thing('arch',(s,z)=>{const m=new T.Mesh(new T.TorusGeometry(2.85,.2,8,40,PI),stone);m.position.set(0,3.4,z);return{m}});
const a5=thing('door',(s,z)=>{const m=new T.Mesh(new T.BoxGeometry(.08,1.15,.6),wood);m.position.set(s*2.74,.58,z);return{m}});
const a6=an('clock',()=>({o:[clock],p:clock.position,u:swap(clock.rotation,'z',0),t:dt=>{if(unseen(clock.position))clock.rotation.z+=dt*.25}}));
const glowM=new T.MeshBasicMaterial({color:0x2a6a55,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false});
const r1=thing('light',(s,z)=>({m:flat(1.1,1.8,glowM,s*1.3,.03,z)}));
const r2=thing('steps',(s,z)=>{const m=new T.Group();m.position.set(s*.8,0,z);for(let i=0;i<9;i++){const q=flat(.14,.3,ink,i%2*.22,.025,i*.45);q.visible=i<2;m.add(q)}let c=0;return{m,t:dt=>{if(unseen(m.position)){c+=dt;m.children.forEach((q,i)=>q.visible=i<2+c)}}}});
const r3=thing('stool',(s,z)=>{const m=new T.Group();m.position.set(s*.4,0,z);box(.4,.06,.4,wood,0,.45,0,m);box(.4,.5,.05,wood,0,.72,.18,m);for(const x of[-.16,.16])for(const y of[-.16,.16])box(.04,.45,.04,wood,x,.22,y,m);return{m}});
const eyeT=tex(64,48,(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);g.fillStyle='#bbb';g.beginPath();g.ellipse(32,24,24,11,0,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(32,24,8,0,7);g.fill()});
const r4=an('tv',()=>{const q=scene.children.filter(c=>c.material===tvM);return{o:q,p:q[0].position,u:swap(tvM,'map',eyeT)}});
// people
function folkX(mode,apply){const e={npc:true,k:'npc',o:[folk[0].g],p:folk[0].g.position,on(){const a=folk[R()*3|0];a.mode=mode;a.g.position.z=-14-R()*22;const r=apply(a);this.o=[a.g];this.p=a.g.position;this.tick=r.t;this.undo=()=>{if(r.u)r.u();a.mode='walk'}},off(){if(this.undo)this.undo();this.undo=this.tick=null}};return list.push(e)-1}
const p1=folkX('walk',a=>({u:swap(a.g.scale,'y',a.g.scale.y*1.17)}));
const p2=folkX('walk',a=>({u:all_(a.arms.map(j=>swap(j.scale,'y',1.35)))}));
const p3=folkX('stand',a=>({u:swap(a.head.rotation,'z',.55)}));
const p4=folkX('walk',a=>({u:all_([...a.eyes,a.mouth].map(q=>swap(q,'visible',false)))}));
const p5=folkX('stand',a=>{let done;const undo=[];return{u:()=>undo.forEach(q=>q()),t:()=>{if(!done&&unseen(a.g.position)){done=1;a.g.children.forEach(c=>{if(cloths.includes(c.material))undo.push(swap(c,'material',cloths[(cloths.indexOf(c.material)+1)%6]))})}}}});
const p6=folkX('stand',a=>({t:dt=>{const v=cam.position.clone().sub(a.g.position).setY(0);if(!NET.guest&&unseen(a.g.position)&&v.length()>1.8){a.g.position.addScaledVector(v.normalize(),dt*.7);a.g.rotation.y=Math.atan2(v.x,v.z)}}}));
const p7=folkX('walk',a=>({u:all_(a.g.children.filter(c=>c.material===blob).map(c=>swap(c,'visible',false)))}));
const p8=folkX('stand',a=>({u:swap(a.head.rotation,'x',-.75)}));
CH[0][2].push(s1,l1,a5,r3,p3);CH[1][2].push(s1,s2,l2,l3,g1,a1,a3,r1,r4,p1,p2,p4,p8);
CH[2][2].push(s2,s3,g1,g2,g3,a2,a3,a4,a6,r1,r2,p2,p5,p6);CH[3][2].push(s3,g2,g3,a2,a4,a6,r2,r4,p4,p5,p6,p7);

ren.setAnimationLoop(()=>{const dt=Math.min(clk.getDelta(),.05);t+=dt;
if(play){let f=(key.KeyW||key.ArrowUp?1:0)-(key.KeyS||key.ArrowDown?1:0),s=(key.KeyD||key.ArrowRight?1:0)-(key.KeyA||key.ArrowLeft?1:0);for(const p of ptr.values())if(p.w)f=1;
const P=cam.position,k=1-Math.exp(-dt*24);cam.rotation.y+=(yaw-cam.rotation.y)*k;cam.rotation.x+=(pit-cam.rotation.x)*k;
const y=cam.rotation.y,run=key.ShiftLeft||key.ShiftRight,sp=(run?3.8:2.1)/(Math.hypot(f,s)||1),a=1-Math.exp(-dt*(f||s?7:10));
vx+=((-Math.sin(y)*f+Math.cos(y)*s)*sp-vx)*a;vz+=((-Math.cos(y)*f-Math.sin(y)*s)*sp-vz)*a;
P.x=Math.max(-2.45,Math.min(2.45,P.x+vx*dt));P.z=Math.max(-58.8,Math.min(-1,P.z+vz*dt));
const v2=Math.hypot(vx,vz);walk+=dt*v2*3.6;stepT-=dt*v2;if(stepT<0){step();stepT=1.25}
P.y+=(1.65+Math.sin(walk)*.012*Math.min(v2,3.8)*bob-P.y)*k;
cam.rotation.z=(-s*.006+Math.sin(t*37)*ev*.004)*bob*fx;
const base=+$('fov').value||70,fov=zoom||key.KeyZ?32:run&&v2>2.6?base+4:base;if(Math.abs(cam.fov-fov)>.05){cam.fov+=(fov-cam.fov)*(1-Math.exp(-dt*5));cam.updateProjectionMatrix()}
bat=Math.max(0,Math.min(100,bat+dt*(on?-.5:1.5)));
animate(t);if(ch<4&&cardT<=0&&N.min<180)director(dt);
if(cardT>0){cardT-=dt;if(cardT<=0)shut1()}
else if(N.min>=180){}
else if(NET.guest){if(P.z<-57&&ch<4)decide()}
else if(ch<4){if(P.z<-57)decide(!cur)}
else{const v=P.clone().setY(0).sub(fig.position),d=v.length();cam.getWorldDirection(fwd);
if(v.clone().normalize().negate().dot(fwd)<.55)fig.position.addScaledVector(v.normalize(),dt*(key1?1.7:.8));
fig.rotation.y=Math.atan2(P.x-fig.position.x,P.z-fig.position.z);
if(d<1){chapter(4);N.mistake();ev=1;card('HE FOUND YOU','Keep your eyes on him. Try again.',5)}
else if(key1&&P.z>-3){play=false;const clean=!N.err,all=N.err<3;document.exitPointerLock&&document.exitPointerLock();try{localStorage.removeItem(SAVE)}catch(e){}mem=null;toTitle();
card(clean?'THE WATCH IS OVER':all?'MORNING':'THE NEW SHOPKEEPER',clean?'Not one mistake. Halil hands you the key and walks into the dawn.\nThe bazaar opens, and it is only a bazaar.':all?'You say his name. Halil stops, and remembers.\nTwo people walk out under the gate.':'You step into the light. Behind you a shutter rises.\nThe man opening it has your face.',15)}}
if(cur&&!cur.live){cam.getWorldDirection(fwd);const v=cur.p.clone().sub(P),dist=v.length();if(v.normalize().dot(fwd)<.3||dist>28){cur.on();cur.live=true;const i=list.indexOf(cur);cue(i%5,cur.p,.4,.75+i%7*.08)}}
listen();fly.rotation.y+=dt*.7;next-=dt;if(next<0&&!N.d){ambient();next=7+R()*11}msgT-=dt;if(msgT<0)$('msg').textContent=''}
if(title){const m=matchMedia('(prefers-reduced-motion:reduce)').matches?0:t;cam.position.set(Math.sin(m*.05)*.45,1.75,-2-3*(1-Math.cos(m*.035)));cam.rotation.set(.07,Math.sin(m*.04)*.07-.03,0);listen()}
if(title)sk.visible=cust.visible=fig.visible=false;else sk.visible=stage<4;
const near=nearL.sort((a,b)=>a.distanceToSquared(cam.position)-b.distanceToSquared(cam.position));
pool.forEach((l,i)=>{l.position.copy(near[i]);l.intensity=.95*glow*N.L*(1+Math.sin(t*9+near[i].z)*.03)*(ch>1&&Math.sin(t*1.7+near[i].z*3)>.96?.15:1)});
torch.intensity=on&&bat>0&&!title?1.6*N.TL*Math.min(1,.25+bat/40):0;dust.position.y=Math.sin(t*.2)*.15;dust.position.x=Math.sin(t*.13)*.2;
torch.target.position.x*=Math.exp(-dt*6);torch.target.position.y=Math.sin(walk*.5)*.08;dipT-=dt;glow+=((dipT>0?.2:1)-glow)*(1-Math.exp(-dt*8));const kf=1-Math.exp(-dt*1.2);scene.fog.color.lerp(N.col.copy(fogC).multiplyScalar(1-.55*N.p),kf);scene.fog.density+=(fogD+N.p*.018-scene.fog.density)*kf;scene.background.copy(scene.fog.color).multiplyScalar(.4);
fade=Math.min(1,fade+dt*.6);ev*=Math.exp(-dt*1.6);uT.value=t;for(let i=0;i<sway.length;i++)sway[i].rotation.z=Math.sin(t*(.6+i%5*.09)+i*1.7)*.022;
crowd(dt,t);atmos(dt,t);react-=dt;for(const a of list)if(a.live&&a.tick)a.tick(dt,t);N.update(dt,t);effects(dt);const U=film.uniforms;U.ex.value=.82*br*(1-.22*N.p);U.ev.value=ch==4&&play?Math.max(ev,Math.min(1,Math.max(0,(7-cam.position.distanceTo(fig.position))/6))):ev;U.ev.value=Math.max(U.ev.value,N.ev*fx);U.fx.value=fx;U.fade.value=title?1:fade;
film.uniforms.t.value=t%10;film.uniforms.d.value=title?0:Math.max(ch/4,N.p);
txt('st',ch<4?`${CH[ch][0]}  ${found}/${CH[ch][3]}`:key1?'Return to the entrance':'Find the key');txt('bt',`Flashlight %${bat|0}`);
comp.render()});
