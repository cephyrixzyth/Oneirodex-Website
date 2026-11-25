'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');
const {PDFDocument} = require('pdf-lib');
const schema = require('./expectations.json');
async function main() {
  const browser = await chromium.launch(process.env.BROWSER_PATH ? {executablePath: process.env.BROWSER_PATH} : {});
  const url = pathToFileURL(path.join(__dirname,'preview.html')).href;
  const context = await browser.newContext({acceptDownloads:true});
  const p = await context.newPage();
  const errors = [], remote = [];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if (/^https?:/.test(r.url())) remote.push(r.url());});
  const rows = [];
  try {
    await p.goto(url);
    await p.locator('figure img').evaluate(img=>img.decode());
    for (const entry of schema.cases) {
      for (const [key, value] of Object.entries(entry.params)) await p.locator('#'+key).selectOption(value);
      const title = await p.locator('#result h2').innerText();
      assert.equal(title,entry.title);
      const text=await p.locator('#result').innerText();
      for (const expected of entry.required) assert.ok(text.includes(expected),expected);
      assert.equal(await p.locator('#result li').count(),3);
      if (schema.site==='portfolio') {
        const steps=await p.locator('#result li h3').allTextContents();
        assert.equal(steps.reduce((sum,h)=>sum+parseInt(h,10),0),Number(entry.params.minutes));
      }
      if (schema.site==='oneiro') {
        const links=await p.locator('#result a').evaluateAll(es=>es.map(e=>e.href));
        for(const suffix of entry.documents) assert.ok(links.some(link=>link.endsWith(suffix)),suffix);
      }
      const download = p.waitForEvent('download');
      await p.locator('#save').click();
      const file=await download;
      const output=await fs.readFile(await file.path(),'utf8');
      assert.ok(output.includes(entry.title));
      for(const expected of entry.required) assert.ok(output.includes(expected),expected);
      const paper={};
      for(const format of ['Letter','A4']){
        const pdfBytes=await p.pdf({format,preferCSSPageSize:true,displayHeaderFooter:false});
        const pdf=await PDFDocument.load(pdfBytes),dims=pdf.getPage(0).getSize();
        assert.equal(pdf.getPageCount(),1);
        const [w,h]=format==='Letter'?[612,792]:[595.3,841.9];
        assert.ok(Math.abs(dims.width-w)<2 && Math.abs(dims.height-h)<2);
        if(process.env.FEATURE_PDF_DIR){
          await fs.mkdir(process.env.FEATURE_PDF_DIR,{recursive:true});
          await fs.writeFile(path.join(process.env.FEATURE_PDF_DIR,[schema.site,...Object.values(entry.params),format].join('-')+'.pdf'),pdfBytes);
        }
        paper[format]=pdf.getPageCount();
      }
      await p.reload();
      assert.equal(await p.locator('#result h2').innerText(),entry.title);
      rows.push({title,paper,download:file.suggestedFilename()});
    }
    const widthChecks=[];
    for(const [width,height] of [[320,568],[390,600],[740,360],[1440,900]]){
      await p.setViewportSize({width,height});
      const documentWidth=await p.evaluate(()=>document.documentElement.scrollWidth);
      assert.ok(documentWidth<=width,{width,documentWidth});widthChecks.push([width,height]);
    }
    const last=schema.cases.at(-1);
    const partial=new URLSearchParams(last.params);
    partial.set(Object.keys(last.params)[0],'unknown');
    await p.goto(url+'#'+partial);await p.reload();
    const keys=Object.keys(last.params);
    assert.equal(await p.locator('#'+keys[0]).inputValue(),schema.cases[0].params[keys[0]]);
    assert.equal(await p.locator('#'+keys[1]).inputValue(),last.params[keys[1]]);
    const plain=await browser.newContext({javaScriptEnabled:false});
    const raw=await plain.newPage();await raw.goto(url);
    assert.equal(await raw.locator('#result h2').innerText(),schema.cases[0].title);
    assert.equal(await raw.locator('#result li').count(),3);
    assert.equal(await raw.locator('#choices').isVisible(),false);
    await plain.close();
    assert.deepEqual(remote,[]);assert.deepEqual(errors,[]);
    console.log(JSON.stringify({site:schema.site,browser:browser.version(),cases:rows,viewports:widthChecks,invalidValueFallback:true,scriptFreeExample:true,remoteRequests:remote,pageErrors:errors},null,2));
  } finally { await browser.close(); }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
