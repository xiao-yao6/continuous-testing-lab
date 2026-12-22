import fs from 'node:fs';
const mode=process.argv[2];
if(!['seeded','fixed'].includes(mode))throw new Error('使用 node scripts/variant.mjs seeded|fixed');
const path='app/src/main/java/edu/example/registration/web/RegistrationForm.java';
let text=fs.readFileSync(path,'utf8');
const replacements=[['@Size(min = 2, max = 20','@Size(min = 1, max = 20'],['regexp = "1[3-9]\\\\d{9}"','regexp = "1\\\\d{10}"']];
for(const [fixed,seeded] of replacements){if(!text.includes(fixed)&&!text.includes(seeded))throw new Error('源码已自行修改；未覆盖，请手工检查 '+fixed);text=text.replace(mode==='seeded'?fixed:seeded,mode==='seeded'?seeded:fixed);}
fs.writeFileSync(path,text);console.log(`已切换 ${mode}。必须重新构建后运行。此命令只修改两处验证规则。`);
