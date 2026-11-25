const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
async function main(){
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
const results={}
try{
 const p=await browser.newPage({reducedMotion:'reduce'});p.setDefaultTimeout(20000);await p.route('https://static.cloudflareinsights.com/**',r=>r.abort())
 const origin='http://127.0.0.1:8741'
 await p.goto(origin+'/?clip=admin-settings#watch')
 const selected=()=>p.locator('[data-play-clip][aria-pressed=true]').getAttribute('data-play-clip')
 await p.locator('[data-play-clip]').first().waitFor()
 assert.equal(await selected(),'admin-settings')
 await p.locator('[data-play-clip=library]').click()
 assert.equal(await selected(),'library');assert.match(p.url(),/clip=library/)
 await p.goBack();assert.equal(await selected(),'admin-settings')
 await p.goForward();assert.equal(await selected(),'library')
 await p.locator('#queue-add').click()
 await p.locator('[data-video-filter=Admins]').click()
 const next=await selected();await p.locator('#queue-add').click()
 await p.locator('[data-play-clip=admin-settings]').click();await p.locator('#queue-add').click()
 assert.equal(await p.locator('#queue-list li').count(),3)
 await p.locator('#queue-list li').last().getByRole('button',{name:/move.*up/i}).click()
 assert.equal(await p.locator('#queue-list li').nth(1).locator('[data-queue-clip]').getAttribute('data-queue-clip'),'admin-settings')
 const queueLink=await p.locator('#queue-share').getAttribute('href');await p.reload();await p.locator('#queue-list li').first().waitFor();assert.equal(await p.locator('#queue-list li').count(),3)
 await p.locator('#queue-list li').first().getByRole('button',{name:/remove/i}).click()
 assert.equal(await p.locator('#queue-list li').count(),2)
 await p.goto(queueLink.replace('queue=','queue=retired%2C'));await p.getByText(/Unavailable walkthroughs omitted: retired/).waitFor();assert.match(await p.locator('#queue-status').innerText(),/retired/)
 await p.locator('#video-search').fill('this-is-no-match');assert.equal(await p.locator('.video-stage').isVisible(),false)
 await p.getByRole('button',{name:'Clear filters'}).click();assert.equal(await selected(),'tour')
 await p.goto(origin+'/?clip=missing#watch');assert.equal(await selected(),'tour');assert.match(await p.locator('#shared-notice').innerText(),/unavailable/)
 results.clipAndQueue={deepLink:true,backForward:true,selectionAfterClearing:'tour',shared:queueLink,retiredNotice:true,capacity:3,persistence:true,reorder:true,remove:true,secondClip:next}
 results.widths=[]
 for(const [width,height] of [[320,568],[390,600],[740,360],[768,900],[1440,900]]){
  await p.setViewportSize({width,height})
  await p.keyboard.press('Escape');const v=await p.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth}));assert.ok(v.document<=width,JSON.stringify(v));results.widths.push(v)
 }
 results.themes=[]
 for(const id of ['default','aurora','ember','violet','forest','ocean','rose','mono','sunset','ice']){
  await p.locator('#theme-picker summary').click();await p.locator('[data-theme-option="'+id+'"]').click()
  assert.equal(await p.locator('html').getAttribute('data-site-theme'),id);results.themes.push(id)
 }
 await p.goto(origin+'/plan/releases.html')
 let valid=0,other=0
 for(const a of ['1.2.0','1.2.1','1.2.2','1.2.3']) for(const b of ['1.2.0','1.2.1','1.2.2','1.2.3']){
  await p.selectOption('#from',a);await p.selectOption('#to',b)
  const expected=Math.max(0,Number(b.slice(-1))-Number(a.slice(-1)))
  assert.equal(await p.locator('[data-version]:visible').count(),expected)
  if(expected)valid++;else other++
 }
 results.releasePairs={supported:valid,reverseOrSame:other}
 await p.goto(origin+'/plan/devices.html')
 let combinations=0
 for(const h of ['computer','server'])for(const b of ['host','client','tv'])for(const g of ['browse','host','other','catalog']){
  await p.selectOption('#host',h);await p.selectOption('#browse',b);await p.selectOption('#play',g)
  assert.match(await p.locator('#play-guide').getAttribute('href'),new RegExp(g==='browse'?'browser-play':g==='catalog'?'library-and-systems':'desktop-companion'));combinations++
 }
 results.deviceCombinations=combinations
 const nojs=await browser.newPage({javaScriptEnabled:false})
 await nojs.goto(origin);assert(await nojs.getByRole('link',{name:'Set up my server'}).isVisible());assert(await nojs.getByText('Library and discovery',{exact:true}).isVisible());assert(await nojs.getByRole('link',{name:'Read the overview guide',exact:true}).isVisible())
 results.scriptFreeHome=true
 const broken=await browser.newPage();await broken.route('**/assets/videos.json*',route=>route.fulfill({json:[]}));await broken.goto(origin);await broken.getByRole('button',{name:'Retry loading walkthroughs'}).waitFor()
 await broken.unroute('**/assets/videos.json*');await broken.getByRole('button',{name:'Retry loading walkthroughs'}).click();await broken.locator('[data-play-clip]').first().waitFor();assert.equal(await broken.locator('[data-play-clip]').count(),20)
 results.retry=true
 await p.setViewportSize({width:1440,height:900});await p.goto(origin);await p.locator('#hero-title').waitFor();await p.screenshot({path:process.argv[2]+'/homepage.jpg',type:'jpeg',quality:78});await p.setViewportSize({width:390,height:700});await p.goto(origin+'/plan/');await p.locator('.cover img').evaluate(img=>img.decode());await p.screenshot({path:process.argv[2]+'/planner-mobile.jpg',type:'jpeg',quality:78})
 console.log(JSON.stringify(results,null,2))
}finally {await browser.close()}
}main().catch(e=>{ console.error(e);process.exitCode=1 })
