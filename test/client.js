// Runs the real game.js + multiplayer.js headlessly (no rendering) as one client.
const fs=require('fs'),path=require('path'),vm=require('vm');
const [role,url,file]=process.argv.slice(2),js=n=>fs.readFileSync(path.join(__dirname,'..','public','js',n),'utf8');
const real=setInterval,later=setTimeout,ivs=[],rafs=[];
global.require=require;global.real=real;global.later=later;global.ivs=ivs;global.rafs=rafs;global.ROLE=role;global.FILE=file;global.URL_=url;
vm.runInThisContext(fs.readFileSync(path.join(__dirname,'stubs.js'),'utf8')+js('game.js')+js('multiplayer.js')+fs.readFileSync(path.join(__dirname,'scenario.js'),'utf8'));
