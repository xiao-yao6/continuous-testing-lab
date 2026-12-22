import fs from 'node:fs';
const name=process.argv[2];
if(!name||!/^[a-zA-Z0-9_-]+$/.test(name))throw new Error('用法 npm run archive -- baseline|seeded|repaired（仅字母数字短横线）');
const dest=`evidence/runs/${name}`;if(fs.existsSync(dest))throw new Error('归档已存在，请使用新名称，避免覆盖证据');
fs.mkdirSync(dest,{recursive:true});
for(const p of ['reports','test-results','app/target/surefire-reports'])if(fs.existsSync(p))fs.cpSync(p,`${dest}/${p}`,{recursive:true});
fs.copyFileSync('app/src/main/java/edu/example/registration/web/RegistrationForm.java',`${dest}/RegistrationForm.java`);
console.log(`已归档 ${dest}`);
