const {chromium} = require('playwright-core')
async function main(){
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
try {
 const p=await browser.newPage({viewport:{width:390,height:700}})
 const url='https://demo.oneirodex.blitz.cloud/demo'
 const results=[]
 p.setDefaultTimeout(5000)
 for(const pass of ['fresh context','repeat visit']){
  const start=Date.now()
  const response=await p.goto(url,{waitUntil:'domcontentloaded',timeout:35000})
  try{await p.getByRole('link',{name:/game catalog/i}).first().waitFor({timeout:15000})}catch{}
  const links=await p.locator('a').evaluateAll(es=>es.filter(e=>e.offsetWidth && e.offsetHeight).map(e=>[e.textContent.trim(),e.pathname]).slice(0,18))
  const catalog=p.getByRole('link',{name:/game catalog/i}).first()
  const menu=p.getByRole('button',{name:/open.*menu|open navigation|menu/i}).first()
  if(!await catalog.isVisible() && await menu.isVisible()) await menu.click()
  const hasCatalog=await catalog.isVisible()
  if(hasCatalog) await catalog.click()
  results.push({pass,status:response?.status(),elapsedSeconds:(Date.now()-start)/1000,landed:p.url(),hasCatalog,visibleLinks:links,excerpt:(await p.locator('body').innerText()).trim().slice(0,1700)})
 }
 console.log(JSON.stringify({device:'mobile viewport 390 × 700',results},null,2))
}finally {await browser.close()}
}main().catch(e=>{console.error(e);process.exitCode=1})
