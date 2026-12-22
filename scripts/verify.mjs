import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import crypto from 'node:crypto';
fs.mkdirSync('reports',{recursive:true});
for(const p of ['reports/results.json','reports/quality-gate.json'])if(fs.existsSync(p))fs.unlinkSync(p);
function run(command,args){const opts={stdio:'inherit',shell:process.platform==='win32'};const cmd=opts.shell&&command.includes(' ')?`"${command}"`:command;return spawnSync(cmd,args,opts).status===0;}
const hash=crypto.createHash('sha256').update(fs.readFileSync('app/src/main/java/edu/example/registration/web/RegistrationForm.java')).digest('hex');
fs.writeFileSync('reports/run-info.json',JSON.stringify({started:new Date().toISOString(),node:process.version,os:os.platform(),arch:os.arch(),formSourceSha256:hash,retries:0,workers:1,baseURL:'http://127.0.0.1:18080'},null,2));
if(!run('mvn',['-B','-f','app/pom.xml','clean','package'])){fs.writeFileSync('reports/quality-gate.json',JSON.stringify({pass:false,reasons:['Java 构建或单元测试失败；未进入 Web 测试']},null,2));process.exit(1);}
if(!run(process.execPath,['node_modules/typescript/bin/tsc','--noEmit']))process.exit(1);
process.exit(run(process.execPath,['scripts/test-gate.mjs'])?0:1);
