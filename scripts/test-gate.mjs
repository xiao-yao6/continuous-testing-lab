import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
fs.mkdirSync('reports',{recursive:true});
for(const p of ['reports/results.json','reports/quality-gate.json'])if(fs.existsSync(p))fs.unlinkSync(p);
const test=spawnSync(process.execPath,['node_modules/@playwright/test/cli.js','test',...process.argv.slice(2)],{stdio:'inherit'});
const gate=spawnSync(process.execPath,['scripts/gate.mjs'],{stdio:'inherit'});
process.exit(test.status===0 && gate.status===0 ? 0 : 1);
