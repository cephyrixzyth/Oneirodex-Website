'use strict';
const fs=require('node:fs'),path=require('node:path');
const {main,result}=require('./browser-host.cjs');
const controls='[data-play-clip]';
async function start(page,origin,options={}) {
  const p=await page(options);await p.goto(origin);await p.locator(controls).first().waitFor();return p;
}
const tests={
  async O01({page,origin,root}) {
    const p=await start(page,origin,{intercept:async(route,url)=>{
      if(url.origin===origin)return false;
      const headers={'access-control-allow-origin':'*'};
      if(url.pathname.endsWith('.mp4')){
        await route.fulfill({path:path.join(__dirname,'fixture.mp4'),contentType:'video/mp4',headers});return true;
      }
      if(url.pathname.endsWith('.vtt')){
        await route.fulfill({contentType:'text/vtt',headers,body:'WEBVTT\n\n00:00:00.000 --> 00:00:01.500\nControlled external caption.\n'});return true;
      }
      return false;
    }});
    const catalog=JSON.parse(fs.readFileSync(path.join(root,'assets/videos.json'),'utf8'));
    const observations=[];
    for(const clip of catalog){
      const b=p.locator('[data-play-clip="'+clip.name+'"]');await b.click();
      const outcome=await p.locator('#walkthrough-player').evaluate(async video=>{
        const track=video.querySelector('track[kind=captions]');if(!track)return {state:'absent',cues:0};
        track.track.mode='showing';
        const limit=performance.now()+3500;
        while(track.readyState<2 && performance.now()<limit) await new Promise(r=>setTimeout(r,25));
        return {state:track.readyState,cues:track.track.cues?.length || 0,source:new URL(track.src).origin===location.origin?'site file':'external fixture'};
      });observations.push({clip:clip.name,...outcome});
    }
    return result(catalog.length>=20 && observations.every(x=>x.state===2 && x.cues>0),observations);
  },
  async O02({page,origin}){
    const p=await start(page,origin);const candidate=p.locator('[data-play-clip=library]');await candidate.focus();await p.keyboard.press('Enter');
    const state=await candidate.evaluate(e=>({focused:document.activeElement===e,pressed:e.getAttribute('aria-pressed')}));
    return result(state.focused && state.pressed==='true',state);
  },
  async O03({page,origin}){
    const p=await start(page,origin);const tabs=p.locator('.viewer-tabs [role=tab]');
    const tabStops=await tabs.evaluateAll(list=>list.filter(b=>b.tabIndex===0).map(b=>b.id));
    await tabs.first().focus();await p.keyboard.press('End');await p.waitForFunction(()=>document.activeElement?.id==='tab-admin');
    const labelledBy=await p.locator('#viewer-panel').getAttribute('aria-labelledby');
    return result(tabStops.length===1 && tabStops[0]==='tab-discover' && labelledBy==='tab-admin',{tabStops,labelledBy});
  },
  async O04({page,origin}){
    const p=await start(page,origin,{options:{viewport:{width:390,height:600}}});
    const toggle=p.locator('.nav-toggle');await toggle.click();await p.locator('#site-nav [href="#features"]').click();
    const state={expanded:await toggle.getAttribute('aria-expanded'),name:await toggle.getAttribute('aria-label')};
    return result(state.expanded==='false' && /open/i.test(state.name),state);
  },
  async O05({page,origin}){
    const p=await start(page,origin);const groups=[];
    for(const button of await p.locator('[data-feature-group]').all()){await button.click();groups.push(await p.locator('.feature-item').count());}
    await p.locator('[data-video-filter=Admins]').click();const admin=await p.locator(controls).count();
    await p.locator('#video-search').fill('zzzz-no-such-walkthrough');const empty=await p.locator('#video-grid').innerText();
    return result(groups.join(',')==='10,10,9,11' && admin===6 && /no walkthroughs/i.test(empty),{groups,admin,empty});
  },
  async O06({page,origin}){
    const p=await page({intercept:async(route,url)=>{
      if(!url.pathname.endsWith('/videos.json'))return false;
      await route.fulfill({status:503,contentType:'text/plain',body:'Fixture: index unavailable'});return true;
    }});await p.goto(origin);const grid=p.locator('#watch');await p.waitForFunction(()=>document.querySelector('#video-grid')?.textContent.trim());
    const useful=await grid.getByRole('link').evaluateAll(es=>es.map(e=>[e.textContent.trim(),e.getAttribute('href')]).filter(([text,href])=>/guide|docs|documentation|transcript/i.test(text) && href && href!=='#'));
    return result(useful.length>0,{useful,notice:await p.locator('#video-grid').innerText()});
  }
};
main({domain:'oneirodex.com',tests});

