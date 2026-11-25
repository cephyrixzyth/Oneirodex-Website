const {chromium} = require('playwright-core')
const assert = require('node:assert/strict')
async function main(){
 const browser = await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
 try{
  const p=await browser.newPage({reducedMotion:'reduce'})
  await p.route('https://static.cloudflareinsights.com/**',r=>r.abort())
  const trials=[]
  for(const {name} of require(process.argv[2])){
   await p.goto('http://127.0.0.1:8741/?clip='+name+'#watch',{waitUntil:'domcontentloaded'})
   await p.locator('[data-play-clip="'+name+'"]').click()
   const observation=await p.locator('video').evaluate(async v=>{
    v.muted=true
    const track=v.querySelector('track')
    track.track.mode='showing'
    await Promise.race([v.play(),new Promise((_,reject)=>setTimeout(()=>reject(Error('play timeout '+v.error?.message)),20000))])
    const end=Date.now()+20000
    while ((!track.track.activeCues?.length || v.currentTime<0.3) && Date.now()<end) await new Promise(r=>setTimeout(r,80))
    const first=track.track.activeCues?.[0]?.text
    const t=v.currentTime
    const later=track.track.cues?.[Math.min(2,track.track.cues.length-1)]
    v.currentTime=later.startTime+.2
    const deadline=Date.now()+3000
    while(!Array.from(track.track.activeCues || []).includes(later) && Date.now()<deadline) await new Promise(r=>setTimeout(r,40))
    const after=track.track.activeCues?.[0]?.text
    const cues=track.track.cues.length
    track.track.mode='disabled'
    return {first,time:t,after,seekTime:v.currentTime,duration:v.duration,cues,trackCount:v.querySelectorAll('track').length,state:track.readyState,disabled:track.track.mode==='disabled'}
   })
   assert(observation.first && observation.after && observation.first!==observation.after && observation.state===2 && observation.disabled)
   trials.push({name,...observation})
   process.stderr.write(name+' '+observation.cues+' cues\n')
  }
  console.log(JSON.stringify({browser:browser.version(),source:'Pinned public GitHub MP4 and local release captions',passed:trials.length,trials},null,2))
 }finally{await browser.close()}
}main().catch(e=>{console.error(e);process.exitCode=1})
