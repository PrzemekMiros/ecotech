import fs from 'node:fs/promises';
import {parse} from 'node-html-parser';
const dir='tmp/live-audit-2026-12-20', origin='https://ecotechnew.netlify.app';
const wb=JSON.parse(await fs.readFile(`${dir}/workbook.json`,'utf8'));
const rows=Object.values(wb)[0].slice(1).map(({row,cells:c})=>({row,path:new URL(c['A'+row]).pathname,decision:c['C'+row],action:c['C'+row].startsWith('301')?'redirect':c['C'+row].startsWith('410')?'gone':c['C'+row].includes('odtw')?'restore':'keep',target:c['D'+row]||'',preview:c['B'+row]||''}));
const local=JSON.parse(await fs.readFile('src/data/seo-migration.json','utf8'));
console.log('Rows',rows.length,'local differences',rows.filter(r=>!local.some(l=>l.row===r.row&&l.path===r.path&&l.action===r.action&&(l.target||'')===r.target)).length);
const results=[]; let i=0;
async function check(r){
 const out={...r,expected:r.action==='redirect'?301:r.action==='gone'?410:200};
 try{
 const res=await fetch(origin+r.path,{redirect:'manual',signal:AbortSignal.timeout(25000),headers:{Accept:'text/html'}});
 out.status=res.status;out.location=res.headers.get('location');out.type=res.headers.get('content-type');
 if(res.status===200){const html=await res.text();const doc=parse(html);out.title=doc.querySelector('title')?.textContent;out.canonical=doc.querySelector('link[rel=canonical]')?.getAttribute('href');out.mainChars=doc.querySelector('main')?.textContent.trim().length||0;out.noindex=/noindex/i.test(doc.querySelector('meta[name=robots]')?.getAttribute('content')||'');
 await fs.writeFile(`${dir}/${r.row}.html`,html);
 }else await res.body?.cancel();
 out.pass=out.status===out.expected&&(out.expected!==301||out.location===out.target)&&(out.expected!==200||(out.mainChars>0&&!/404|not found|nie znaleziono/i.test(out.title||'')));
 }catch(e){out.error=e.message;out.pass=false;}return out;
}
await Promise.all(Array.from({length:10},async()=>{while(i<rows.length){const r=rows[i++];results.push(await check(r));if(results.length%200===0)console.log('Checked',results.length,'failures',results.filter(x=>!x.pass).length);}}));
for(const r of results.filter(x=>x.error)){Object.assign(r,await check(rows.find(a=>a.row===r.row)));}
results.sort((a,b)=>a.row-b.row);await fs.writeFile(`${dir}/results.json`,JSON.stringify({origin,checkedAt:new Date().toISOString(),results},null,2));
console.log(JSON.stringify({total:results.length,actions:Object.fromEntries(['keep','restore','redirect','gone'].map(a=>[a,{total:results.filter(x=>x.action===a).length,pass:results.filter(x=>x.action===a&&x.pass).length}])),failures:results.filter(x=>!x.pass)},null,2));
