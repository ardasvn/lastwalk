// Host-authoritative co-op. The host's browser simulates the world; guests mirror it.
// Loads after game.js and replaces a few of its functions only while in a room.
(()=>{
let sock=null,me=null,room=null,walkN=0,seenWalk=-1,forced=null,world=null,lastMsg='',endSent=false,entered=false;
const remote=new Map(),status=t=>$('ms').textContent=t;
// every anomaly activation gets a seed so all clients build the same one
list.forEach(a=>{const on=a.on;a.on=function(){const seed=forced!==null?forced:Math.random()*2147483646+1|0;this.seed=seed;let s=seed;const old=R;R=()=>(s=s*48271%2147483647)/2147483647;try{on.call(this)}finally{R=old}}});
const orig={round,decide,report,crowd,director,save,stop,stalk:N.stalk,title:act.title};
round=function(){if(!NET.guest){walkN++;return orig.round()}cam.position.set(0,1.65,-2);cam.rotation.set(0,0,0);sync();vx=vz=0;fade=0};
decide=ok=>{if(!NET.guest)return orig.decide(ok);if(!endSent){endSent=true;sock.emit('action',{t:'end'})}};
report=()=>{if(!NET.guest||!play||cardT>0)return orig.report();if(N.min>=180)return;
if(performance.now()>pend){pend=performance.now()+4000;say('You study it closely. Press E again to report.');return}pend=0;sock.emit('action',{t:'report',pose:pose6()})};
director=dt=>{if(!NET.guest)orig.director(dt)};
save=()=>{if(!NET.on)orig.save()};
stop=()=>{if(!NET.on)return orig.stop();if(N.d)return;back='pause';$('menu').hidden=false;$('menu').className='paused';show('pause');for(const k in key)key[k]=0}; // co-op never freezes
N.stalk=(...a)=>{if(!NET.guest)orig.stalk.apply(N,a)};
act.title=()=>{leave('Offline.');orig.title()};
// remote players reuse the game's character builder
const avatars=[0,1,2].map(i=>{const a=person(i+1);a.g.traverse(q=>q.raycast=()=>{});
const l=new T.SpotLight(0xfff1d8,0,18,.42,.6,1.4);l.position.set(.2,1.35,.1);l.target.position.set(0,1.2,6);a.g.add(l,l.target);
const c=document.createElement('canvas');c.width=256;c.height=48;const tx=new T.CanvasTexture(c),tag=new T.Sprite(new T.SpriteMaterial({map:tx,depthTest:false}));tag.scale.set(1,.19,1);tag.position.y=2.02;tag.raycast=()=>{};a.g.add(tag);
return Object.assign(a,{l,c,tx,id:null,to:null,ph:0})});
function roster(players){const others=players.filter(p=>p.id!==me);remote.clear();
avatars.forEach((a,i)=>{const p=others[i];a.g.visible=false;a.to=null;a.id=p?p.id:null;if(!p)return;remote.set(p.id,a);const x=a.c.getContext('2d');x.clearRect(0,0,256,48);x.fillStyle='#eadfc8';x.font='28px Georgia';x.textAlign='center';x.fillText(p.name,128,34);a.tx.needsUpdate=true});
status('Room '+room+': '+players.map(p=>p.name+(p.host?' (host)':'')).join(', ')+' ['+players.length+'/4]')}
const pose6=()=>[cam.position.x,cam.position.y,cam.position.z,cam.rotation.y,cam.rotation.x,on&&bat>0?1:0];
function snapshot(){return{walk:walkN,ch,found,min:N.min,err:N.err,cr:cur?list.indexOf(cur):-1,an:list.map((a,i)=>a.live?[i,a.seed]:null).filter(Boolean),
npc:folk.map(a=>[a.g.visible?1:0,a.g.position.x,a.g.position.y,a.g.position.z,a.g.rotation.y,a.g.rotation.z,a.head.rotation.y,a.legs[0].rotation.x,a.knees[0].rotation.x,a.knees[1].rotation.x,a.arms[0].rotation.x,a.arms[1].rotation.x,a.elbows[0].rotation.x,a.eyes[0].scale.y,a.mouth.scale.x,a.mouth.scale.y]),
mon:[mon.visible?1:0,mon.position.x,mon.position.y,mon.position.z,mon.rotation.y],fig:[fig.visible?1:0,fig.position.x,fig.position.z,fig.rotation.y],msg:$('msg').textContent}}
function apply(w){world=w;if(!entered)return;
if(N.d&&w.min<180)load(null);
if(w.ch!==ch)chapter(w.ch,true);
list.forEach((a,i)=>{const s=w.an.find(q=>q[0]===i);if(a.live&&(!s||s[1]!==a.seed)){a.off();a.live=false}});
for(const[i,seed]of w.an){const a=list[i];if(a&&!a.live){forced=seed;a.on();forced=null;a.live=true}}
cur=list[w.cr]||null;found=w.found;N.min=w.min;N.err=w.err;
if(w.walk!==seenWalk){seenWalk=w.walk;endSent=false;round()}
if(w.msg&&w.msg!==lastMsg)say(w.msg);lastMsg=w.msg}
const turn=(o,y,k)=>o.rotation.y+=Math.atan2(Math.sin(y-o.rotation.y),Math.cos(y-o.rotation.y))*k;
crowd=(dt,t)=>{if(!NET.guest)return orig.crowd(dt,t);if(!world)return;const k=1-Math.exp(-dt*12);
folk.forEach((a,i)=>{const n=world.npc[i],p=a.g.position;a.g.visible=!!n[0]&&!N.d;if(Math.hypot(n[1]-p.x,n[3]-p.z)>3)p.set(n[1],n[2],n[3]);else{p.x+=(n[1]-p.x)*k;p.y+=(n[2]-p.y)*k;p.z+=(n[3]-p.z)*k}
turn(a.g,n[4],k);a.g.rotation.z=n[5];a.head.rotation.y=n[6];a.legs[0].rotation.x=n[7];a.legs[1].rotation.x=-n[7];a.knees.forEach((q,j)=>q.rotation.x=n[8+j]);a.arms.forEach((q,j)=>q.rotation.x=n[10+j]);a.elbows.forEach(q=>q.rotation.x=n[12]);a.eyes.forEach(q=>q.scale.y=n[13]);a.mouth.scale.set(n[14],n[15],1)});
if(twin)twin.visible=!N.d;
if(!N.d){const m=world.mon;mon.visible=!!m[0];mon.position.set(m[1],m[2],m[3]);mon.rotation.y=m[4]}
const g=world.fig;fig.visible=!!g[0];fig.position.set(g[1],0,g[2]);fig.rotation.y=g[3]};
// the host judges a guest's report from the guest's viewpoint
function action(id,a){if(!play||cardT>0||N.d)return;
if(a.t==='end'){const who=remote.get(id);if(ch<4&&who&&who.to&&who.to[2]<-55)orig.decide(!cur);return}
const q=a.pose;if(!Array.isArray(q))return;const p=cam.position.clone(),r=cam.rotation.clone(),n=walkN,c=ch;
cam.position.set(q[0],q[1],q[2]);cam.rotation.set(q[4],q[3],0);cam.updateMatrixWorld(true);pend=Infinity;orig.report();
if(walkN===n&&ch===c){cam.position.copy(p);cam.rotation.copy(r);cam.updateMatrixWorld(true)}}
function leave(text){if(!room)return;sock.emit('leave');reset(text)}
function reset(text){room=null;NET.on=NET.guest=false;world=null;entered=false;seenWalk=-1;remote.clear();avatars.forEach(a=>{a.g.visible=false;a.to=null});$('mgo').hidden=true;status(text)}
function connect(){if(typeof io==='undefined'){status('Run the game through the server (npm start).');return false}if(sock)return true;
sock=io();sock.on('players',roster);sock.on('closed',t=>{reset(t);orig.title()});sock.on('disconnect',()=>{if(room){reset('Connection lost.');orig.title()}});
sock.on('world',w=>{if(NET.guest)apply(w)});sock.on('action',action);sock.on('pose',(id,p)=>{const a=remote.get(id);if(a){if(!a.to)a.g.position.set(p[0],0,p[2]);a.to=p}});return true}
function joined(res){if(res.error)return status(res.error);room=res.code;me=res.id;NET.on=true;NET.guest=res.host!==me;world=res.state;$('mgo').hidden=false}
$('mc').onclick=()=>{audio();if(connect()){leave('');sock.emit('create',$('mn').value,joined)}};
$('mjn').onclick=()=>{audio();if(connect()){leave('');sock.emit('join',$('mj').value,$('mn').value,joined)}};
$('mgo').onclick=()=>{audio();if(NET.guest&&!world)return status('Waiting for the host to enter first.');
entered=true;seenWalk=-1;load(null);if(NET.guest)apply(world)};
setInterval(()=>{if(!NET.on||!entered)return;sock.volatile.emit('pose',pose6());if(!NET.guest&&!title)sock.emit('world',snapshot())},80);
let last=performance.now();
(function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000||0,.1);last=now;
for(const a of avatars){const p=a.to;a.g.visible=!!p&&entered&&!title;a.l.intensity=a.g.visible&&p[5]?1.2:0;if(!a.g.visible)continue;
const g=a.g.position,k=1-Math.exp(-dt*12),dx=(p[0]-g.x)*k,dz=(p[2]-g.z)*k,v=Math.min(4,Math.hypot(dx,dz)/(dt||1));g.x+=dx;g.z+=dz;turn(a.g,p[3]+PI,k);a.head.rotation.x=-p[4]*.6;
a.ph+=dt*v*4;const sw=Math.sin(a.ph)*Math.min(.55,v*.25);a.legs.forEach((l,j)=>l.rotation.x=j?sw:-sw);a.arms.forEach((l,j)=>l.rotation.x=(j?-sw:sw)*.7);a.knees.forEach((q,j)=>q.rotation.x=Math.max(0,(j?-1:1)*Math.cos(a.ph))*Math.min(.7,v*.35))}})(last);
window.MP={get room(){return room},snapshot};
})();
