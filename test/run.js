// npm test: starts the server, two independent client processes, then a capacity check.
const {spawn}=require('child_process'),path=require('path'),os=require('os');
const port=3999,url='http://localhost:'+port,file=path.join(os.tmpdir(),'lw-room');process.env.PORT=port;
const server=require('../server/server'),ioc=require('socket.io-client');
server.on('listening',async()=>{const run=r=>new Promise(done=>spawn(process.execPath,[path.join(__dirname,'client.js'),r,url,file],{stdio:['ignore','inherit','pipe']}).on('exit',done).stderr.on('data',d=>{if(!String(d).startsWith('THREE'))process.stderr.write(d)}));
const codes=await Promise.all([run('host'),run('guest')]);
const socks=[0,1,2,3,4].map(()=>ioc(url,{transports:['websocket']})),ask=(s,...a)=>new Promise(r=>s.emit(...a,r));
const {code}=await ask(socks[0],'create','a'),res=[];for(const s of socks.slice(1))res.push((await ask(s,'join',code,'b')).error||'joined');
console.log('exit codes',codes,'joins 2-5:',res);process.exit(codes.some(Boolean)?1:0)});
