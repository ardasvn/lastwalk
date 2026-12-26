const MAX=4,rooms=new Map(),A='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const code=()=>{let c;do c=Array.from({length:5},()=>A[Math.random()*A.length|0]).join('');while(rooms.has(c));return c};
module.exports={MAX,
create(host,state){const r={code:code(),host,state,players:new Map()};rooms.set(r.code,r);return r},
get:c=>rooms.get(String(c||'').toUpperCase().trim()),
add(r,id,name){r.players.set(id,String(name||'Player').slice(0,16))},
leave(r,id){r.players.delete(id);const closed=id===r.host||!r.players.size;if(closed)rooms.delete(r.code);return closed},
list:r=>[...r.players].map(([id,name])=>({id,name,host:id===r.host}))};
