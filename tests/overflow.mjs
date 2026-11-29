import {chromium} from 'playwright-core';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
const server=spawn('python3',['-m','http.server','8768','--directory','dist'],{stdio:'ignore'});
await new Promise(r=>setTimeout(r,700));
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome-stable',headless:true,args:['--no-sandbox']});
try{
for(const W of [360,390]){
  const p=await b.newPage({viewport:{width:W,height:844}});
  await p.goto('http://localhost:8768');await p.waitForSelector('.fh-app');
  for(const name of ['https://example.com/listing/'+'a'.repeat(100),'Second place']){
    await p.getByRole('button',{name:/add your first place|\+ add a place/i}).first().click();
    await p.fill('#place-name',name.slice(0,120));
    await p.getByRole('button',{name:/add to shortlist/i}).last().click();
    await p.waitForTimeout(250);
  }
  assert.equal(await p.locator('.fh-compare button').count(),2,'two places in the at-a-glance list');
  const sw=await p.evaluate(()=>document.documentElement.scrollWidth);
  assert.ok(sw<=W,'no sideways scroll with a long unbroken place name at '+W+' (scrollWidth '+sw+')');
  await p.close();
}
console.log('OVERFLOW CHECKS PASS');
}finally{await b.close();server.kill();}
