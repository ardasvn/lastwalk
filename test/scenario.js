global.THREE;real(()=>{loop();ivs.forEach(f=>f());rafs.splice(0).forEach(f=>f(performance.now()))},40);
for(const[i,v]of[['sfx','1'],['amb','1'],['fov','70'],['mn',ROLE]])$(i).value=v;
const at_=(ms,f)=>later(f,ms),log_=(k,v)=>console.log(ROLE,k,JSON.stringify(v));
const view=()=>({ch,min:N.min,err:N.err,an:list.map((a,i)=>a.live?i+':'+a.seed:0).filter(Boolean),npcZ:folk.map(a=>Math.round(a.g.position.z))});
if(ROLE==='host'){$('mc').onclick();at_(500,()=>require('fs').writeFileSync(FILE,MP.room));
at_(1200,()=>{$('mgo').onclick();cardT=0});at_(2000,()=>{chapter(2);cardT=0});at_(3000,()=>{N.mistake();cam.position.z=-9});
at_(4200,()=>{log_('before guest report',view());log_('sees guest at z',avatarsZ())});at_(6000,()=>{log_('after guest report',{err:N.err,status:$('ms').textContent});process.exit()})}
else{at_(900,()=>{$('mj').value=require('fs').readFileSync(FILE,'utf8');$('mjn').onclick()});
at_(2200,()=>{$('mgo').onclick();cardT=0;cam.position.z=-5});at_(3500,()=>cardT=0);
at_(4500,()=>{log_('state',view());log_('sees host at z',[...avatarsZ()]);cam.rotation.set(1.4,0,0);yaw=0;pit=1.4;report();report()});at_(5300,()=>process.exit())}
function avatarsZ(){return scene.children.filter(o=>o.isGroup&&o.visible&&o.children.some(c=>c.isSprite)).map(o=>Math.round(o.position.z))}
