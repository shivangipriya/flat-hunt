import {chromium} from 'playwright-core';import {spawn} from 'node:child_process';import {gunzipSync} from 'node:zlib';import assert from 'node:assert/strict';
const server=spawn('python3',['-m','http.server','8766','--directory','dist'],{stdio:'ignore'});await new Promise(r=>setTimeout(r,600));
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome-stable',headless:true,args:['--no-sandbox']});
let n=0;const ok=(v,m)=>{assert.ok(v,m);console.log('PASS',++n,m)};
try{
 const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();const ext=[];const bodies=[];
 await p.route(u=>!u.hostname.includes('localhost'),async r=>{const q=r.request();ext.push(q.url());console.log('HDR',q.url(),JSON.stringify(q.headers()['content-type']),q.postDataBuffer()?.subarray(0,12).toString('hex'));bodies.push(q.postDataBuffer()||Buffer.from(new URL(q.url()).search));await r.fulfill({status:200,body:'1'});});
 await p.goto('http://localhost:8766/',{referer:'https://www.linkedin.com/feed/?secret=abc'});await p.waitForTimeout(800);
 ok(await p.getByText('Count visits?').count()===1,'notice shown');
 await p.getByRole('button',{name:'Try an example'}).click();await p.waitForTimeout(500);
 ok(ext.length===0,'no external request before Allow (got '+ext.length+')');
 ok((await p.evaluate(()=>performance.getEntriesByType('resource').map(e=>e.name).filter(x=>/mixpanel/i.test(x)))).length===0,'mixpanel chunk not even fetched before Allow');
 await p.screenshot({path:'/tmp/shots2/an-mobile-notice.png'});
 await p.getByRole('button',{name:'Details'}).click();await p.screenshot({path:'/tmp/shots2/an-mobile-details.png'});await p.getByRole('button',{name:'Hide details'}).click();
 await p.getByRole('button',{name:'Allow counts'}).click();await p.waitForTimeout(1500);
 await p.getByRole('tab',{name:'On the visit'}).click();await p.locator('.fh-check input').nth(0).check();await p.locator('.fh-check input').nth(1).check();await p.waitForTimeout(1500);
 console.log('REQUESTS',ext.map(u=>u.split('?')[0]));
 const evs=[];for(const bd of bodies){let buf=bd;if(buf[0]===0x1f&&buf[1]===0x8b)buf=gunzipSync(buf);let raw=buf.toString();const m=/^data=(.*)$/s.exec(raw);if(m){raw=decodeURIComponent(m[1].split('&')[0]);if(!/^[\[{]/.test(raw))raw=Buffer.from(raw,'base64').toString();}try{const j=JSON.parse(raw);(Array.isArray(j)?j:[j]).forEach(e=>evs.push(e))}catch(e){console.log('unparsed',raw.slice(0,300))}}
 console.log(JSON.stringify(evs,null,1));
 const names=evs.map(e=>e.event);ok(names.includes('visit')&&names.includes('check_used'),'visit, example_tried sent (example sent after Allow? '+names+')');
 ok(names.filter(x=>x==='check_used').length<=1,'check_used at most once');
 const keys=new Set(evs.flatMap(e=>Object.keys(e.properties||{})));console.log('KEYS',[...keys]);
 ok([...keys].every(k=>['token','distinct_id','$device_id','time','$insert_id','source'].includes(k)),'only allowlisted fields');
 const v=evs.find(e=>e.event==='visit');ok(v?.properties.source==='linkedin','source bucket linkedin, no full referrer');
 ok(!JSON.stringify(evs).includes('secret'),'no referrer path/query leaked');
 await p.screenshot({path:'/tmp/shots2/an-mobile-after.png'});
 // turn off
 await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
 const before=ext.length;await p.getByRole('button',{name:'Turn off'}).click();await p.getByRole('tab',{name:'On the visit'}).click();await p.locator('.fh-check input').nth(5).check();await p.waitForTimeout(1200);
 ok(ext.length===before,'no request after Turn off');
 await p.reload();await p.waitForTimeout(800);ok(await p.getByText('Visit counts: off').count()===1,'off persists on reload');
 // decline path fresh
 const c2=await b.newContext({viewport:{width:1280,height:900}});const q=await c2.newPage();let e2=0;await q.route(u=>!u.hostname.includes('localhost'),r=>{e2++;r.fulfill({status:200,body:'1'})});
 await q.goto('http://localhost:8766/');await q.waitForTimeout(600);await q.screenshot({path:'/tmp/shots2/an-desktop-top.png'});await q.screenshot({path:'/tmp/shots2/an-desktop-notice.png'});
 await q.getByRole('button',{name:'No thanks'}).click();await q.getByRole('button',{name:'Try an example'}).click();await q.waitForTimeout(800);ok(e2===0,'No thanks sends nothing');
 console.log('ANALYTICS CHECKS',n);
}finally{await b.close();server.kill();}
