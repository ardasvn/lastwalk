const num=Number.isFinite;
module.exports={
create:()=>null,
validPose:p=>Array.isArray(p)&&p.length===6&&p.every(num),
apply(room,w){if(!w||!num(w.min)||!num(w.ch)||!Array.isArray(w.an)||!Array.isArray(w.npc))return false;room.state=w;return true}};
