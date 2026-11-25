'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright-core');
const origin = 'http://127.0.0.1:8000';
const mime = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json', '.vtt':'text/vtt', '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp', '.svg':'image/svg+xml', '.mp4':'video/mp4', '.pdf':'application/pdf', '.avif':'image/avif'};
function result(pass, observed) {return {status: pass ? 'PASS' : 'FAIL', observed};}
async function run({domain, build = '.', tests}) {
  const [checkout, ...options] = process.argv.slice(2);
  if (!checkout) throw new Error('Usage: node verify.cjs PATH_TO_CHECKOUT [CHECK_ID ...] [--evidence OUTPUT_DIRECTORY]');
  const ids = options.filter((v,i) => v !== '--evidence' && options[i-1] !== '--evidence');
  const selected = ids.length ? ids : Object.keys(tests);
  for (const id of selected) if (!tests[id]) throw new Error('Unknown check '+id);
  const root = fs.realpathSync(path.resolve(checkout, build));
  if (fs.readFileSync(path.join(root,'CNAME'),'utf8').trim() !== domain) throw new Error('Unexpected site root. Verify checkout path and CNAME.');
  let evidence;
  if (options.includes('--evidence')) {
    const dir = options[options.indexOf('--evidence')+1];
    if (!dir) throw new Error('Supply an output directory for --evidence');
    fs.mkdirSync(dir,{recursive:true});
    evidence = fs.mkdtempSync(path.join(path.resolve(dir),'site-check-'));
  }
  let revision, checkoutHasChanges;
  try { revision=execFileSync('git',['-C',checkout,'rev-parse','HEAD'],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim(); checkoutHasChanges=Boolean(execFileSync('git',['-C',checkout,'status','--porcelain'],{encoding:'utf8'}).trim()); } catch { revision='unavailable'; }
  const browser = await chromium.launch(process.env.BROWSER_PATH ? {executablePath:process.env.BROWSER_PATH} : {});
  const rows = [];
  try {
    for (const id of selected) {
      const contexts = [];
      async function page({options = {}, intercept} = {}) {
        const ctx = await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce',serviceWorkers:'block',...options});
        contexts.push(ctx);
        await ctx.route('**/*', async route => {
          const url = new URL(route.request().url());
          if (intercept && await intercept(route,url)) return;
          if (url.origin !== origin) return route.abort();
          const routePath = decodeURIComponent(url.pathname);
          const filename = path.resolve(root, '.' + routePath + (routePath.endsWith('/') ? 'index.html' : ''));
          if (!filename.startsWith(root+path.sep) || !fs.existsSync(filename) || !fs.statSync(filename).isFile()) return route.fulfill({status:404, body:'File unavailable'});
          const resolved = fs.realpathSync(filename);
          if (!resolved.startsWith(root+path.sep)) return route.fulfill({status:404,body:'File unavailable'});
          return route.fulfill({path:resolved,contentType:mime[path.extname(filename)] || 'application/octet-stream'});
        });
        const p = await ctx.newPage();
        p.setDefaultTimeout(20000);
        return p;
      }
      try { rows.push({id,...await tests[id]({page,origin,root,evidence})}); }
      catch (e) {rows.push({id,status:'ERROR',observed:e.message});}
      finally {for (const ctx of contexts) await ctx.close();}
    }
    console.log(JSON.stringify({site:domain,revision,checkoutHasChanges,node:process.version,platform:process.platform,playwright:require('playwright-core/package.json').version,browser:browser.version(),evidence,checks:rows},null,2));
    process.exitCode = rows.some(x=>x.status==='ERROR') ? 2 : rows.some(x=>x.status==='FAIL') ? 1 : 0;
  } finally { await browser.close(); }
}
function main(spec){run(spec).catch(e=>{console.error(e.message); process.exitCode=2;});}
module.exports={main,result};

