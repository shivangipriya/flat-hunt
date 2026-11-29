import {createServer} from 'vite';
import {readFileSync,writeFileSync} from 'fs';
import {createRequire} from 'module';
const require=createRequire(process.cwd()+'/');
const React=require('react');const {renderToString}=require('react-dom/server');
const v=await createServer({root:process.cwd(),server:{middlewareMode:true},appType:'custom',logLevel:'silent',optimizeDeps:{noDiscovery:true,include:[]},ssr:{external:['react','react-dom']}});
const {App}=await v.ssrLoadModule('/src/App.tsx');
const html=renderToString(React.createElement(App));
const f='dist/index.html';let t=readFileSync(f,'utf8');
if(!t.includes('<!--app-html-->'))throw new Error('placeholder missing');
writeFileSync(f,t.replace('<!--app-html-->',html));
const {Story}=await v.ssrLoadModule('/src/Story.tsx');
{const SU='https://flat-hunt.pages.dev/why-i-built-this/';
 const ST='Why I built Flat Hunt: everyone remembers the balcony, nobody remembers the deposit';
 const SD='A short story about forgetting the deposit terms while remembering the balcony, and why I built a plain notebook for flat visits.';
 const ld=JSON.stringify({"@context":"https://schema.org","@type":"Article","headline":"Everyone Remembers the Balcony. Nobody Remembers the Deposit.","description":SD,"url":SU,"mainEntityOfPage":SU,"inLanguage":"en-IN","datePublished":"2026-11-27","dateModified":"2026-11-28","image":"https://flat-hunt.pages.dev/og-story.png","author":{"@type":"Person","name":"Shivangi Priya","url":"https://www.linkedin.com/in/shivangii-priyaa"},"publisher":{"@type":"Organization","name":"Flat Hunt","url":"https://flat-hunt.pages.dev/"}});
 let h=t.replace('<!--app-html-->',renderToString(React.createElement(Story)));
 const swap=(re,val)=>{if(!re.test(h))throw new Error('story swap missing '+re);h=h.replace(re,val);};
 const q=x=>x.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
 swap(/<title>[^<]*<\/title>/,'<title>'+q(ST)+'</title>');
 swap(/<meta name="description" content="[^"]*"\/>/,'<meta name="description" content="'+q(SD)+'"/>');
 swap(/<link rel="canonical" href="[^"]*"\/>/,'<link rel="canonical" href="'+SU+'"/>');
 swap(/<meta property="og:type" content="website"\/>/,'<meta property="og:type" content="article"/>');
 swap(/<meta property="og:title" content="[^"]*"\/>/,'<meta property="og:title" content="'+q(ST)+'"/>');
 swap(/<meta property="og:description" content="[^"]*"\/>/,'<meta property="og:description" content="'+q(SD)+'"/>');
 swap(/<meta property="og:url" content="[^"]*"\/>/,'<meta property="og:url" content="'+SU+'"/>');
 swap(/<meta property="og:image" content="[^"]*"\/>/,'<meta property="og:image" content="https://flat-hunt.pages.dev/og-story.png"/>');
 swap(/<meta property="og:image:alt" content="[^"]*"\/>/,'<meta property="og:image:alt" content="Everyone remembers the balcony. Nobody remembers the deposit."/>');
 swap(/<meta name="twitter:title" content="[^"]*"\/>/,'<meta name="twitter:title" content="'+q(ST)+'"/>');
 swap(/<meta name="twitter:description" content="[^"]*"\/>/,'<meta name="twitter:description" content="'+q(SD)+'"/>');
 swap(/<meta name="twitter:image" content="[^"]*"\/>/,'<meta name="twitter:image" content="https://flat-hunt.pages.dev/og-story.png"/>');
 swap(/<script type="application\/ld\+json">.*?<\/script>/s,'<script type="application/ld+json">'+ld+'</script>');
 const {mkdirSync:mk}=await import('fs');mk('dist/why-i-built-this',{recursive:true});writeFileSync('dist/why-i-built-this/index.html',h);console.log('story page',h.length);}

const C=await v.ssrLoadModule('/src/content.ts');
const esc=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const groups=C.VISIT.map(([h,items])=>`<h3>${esc(h)}</h3><ul>${items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`).join('');
const total=C.VISIT.reduce((n,[,a])=>n+a.length,0);
const asks=`<ol>${C.ASK.map(i=>`<li>${esc(i)}</li>`).join('')}</ol>`;
const mv=C.MOVEIN.map(i=>`<p>${esc(i)}</p>`).join('');
const T='Flat visit checklist for India: what to check before you pay a token | Flat Hunt';
const D=`${total} things to check when you visit a flat or PG in an Indian city, from water timing and damp to the questions to ask before paying a token. Free, no sign-up.`;
const U='https://flat-hunt.pages.dev/flat-visit-checklist/';
const ld=JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":T,"url":U,"description":D,"inLanguage":"en-IN","isPartOf":{"@type":"WebSite","name":"Flat Hunt","url":"https://flat-hunt.pages.dev/"},"author":{"@type":"Person","name":"Shivangi Priya","url":"https://www.linkedin.com/in/shivangii-priyaa"},"about":"Checking a rental flat or PG in India before paying a token amount"}).replace(/</g,'\\u003c');
const CSS=`@font-face{font-family:"Bricolage Grotesque";font-weight:200 800;font-display:swap;src:url(/fonts/1-bricolage-grotesque-latin.woff2) format("woff2")}
@font-face{font-family:"Plus Jakarta Sans";font-weight:200 800;font-display:swap;src:url(/fonts/2-plus-jakarta-sans-latin.woff2) format("woff2")}
:root{--ink:#1f332c;--muted:#52645b;--green:#134236;--cream:#f7f3e8;--line:#d9e1d3;--accent:#c4622d;--mint:#e6efe3}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:#fbfaf5;color:var(--ink);font:17px/1.7 "Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.top{background:var(--green);padding:16px 20px}.top a{color:#fffaf0;text-decoration:none;font:700 22px "Bricolage Grotesque",sans-serif;letter-spacing:-.4px}.top .d{color:#f2c46b}
main{max-width:680px;margin:0 auto;padding:32px 20px 56px}
h1{font:700 clamp(29px,7vw,44px)/1.12 "Bricolage Grotesque",sans-serif;letter-spacing:-1px;color:var(--green);margin:0 0 20px}
h2{font:700 25px/1.25 "Bricolage Grotesque",sans-serif;letter-spacing:-.4px;color:var(--green);margin:40px 0 10px}
h3{font:700 18px/1.35 "Plus Jakarta Sans",sans-serif;margin:26px 0 4px}
p{margin:0 0 16px}ul{margin:0 0 18px;padding-left:22px}li{margin:0 0 8px}
a{color:var(--green);text-decoration-thickness:1px;text-underline-offset:3px}a:hover{color:var(--accent)}
figure{margin:26px 0}figure img{display:block;width:100%;height:auto;border-radius:14px;border:1px solid var(--line)}
figcaption{font-size:14px;line-height:1.5;color:var(--muted);margin-top:8px}
.faq{background:#fff;border:1px solid var(--line);border-radius:16px;padding:6px 20px 8px;margin:18px 0 26px}
.faq h3{margin-top:18px}.faq h3+p{margin-bottom:0}.faq p{padding-bottom:14px;border-bottom:1px solid var(--line)}.faq p:last-child{border-bottom:0}
.tool{background:var(--mint);border-radius:16px;padding:20px 20px 4px;margin:28px 0}
.src li{margin-bottom:6px}
.author{display:flex;gap:16px;align-items:center;background:var(--cream);border:1px solid var(--line);border-radius:16px;padding:18px;margin-top:40px}
.author img{width:64px;height:64px;border-radius:50%;object-fit:cover;flex:none}
.author b{display:block;font-size:17px}.author span{display:block;font-size:15px;line-height:1.5;color:var(--muted)}
.foot{max-width:680px;margin:0 auto;padding:8px 20px 44px;font-size:14px;color:var(--muted);border-top:1px solid var(--line)}.foot nav{display:grid;grid-template-columns:1fr 1fr;gap:0 16px;padding-top:10px;max-width:460px}.foot nav a{display:flex;align-items:center;min-height:46px;padding:0;font-size:15px}.foot p{margin:4px 0 0}.foot p a{font-weight:700;text-decoration-thickness:2px;text-decoration-color:var(--accent);text-underline-offset:4px}
@media(min-width:768px){body{font-size:18px}main{padding-top:56px}.top{padding:18px 36px}}`;
const CSS2=CSS+'.cta{display:inline-block;margin:6px 0 14px;padding:12px 18px;background:var(--green);color:#fff;border-radius:10px;text-decoration:none;font-weight:700}.cta:hover{color:#fff;background:#0e3027}ol{padding-left:24px}';
const page=`<!doctype html><html lang="en-IN"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width, initial-scale=1.0"/><meta name="theme-color" content="#164b40"/><title>${esc(T)}</title><meta name="description" content="${esc(D)}"/><link rel="canonical" href="${U}"/><meta property="og:type" content="article"/><meta property="og:site_name" content="Flat Hunt"/><meta property="og:title" content="${esc(T)}"/><meta property="og:description" content="${esc(D)}"/><meta property="og:url" content="${U}"/><meta property="og:image" content="https://flat-hunt.pages.dev/og-checklist.png"/><meta name="twitter:card" content="summary_large_image"/><script type="application/ld+json">${ld}</script><style>${CSS2}</style></head><body><header class="top"><a href="/">&#8962; flat hunt<span class="d">.</span></a></header><main><p><a href="/">&larr; Back to the notebook</a></p><h1>Flat visit checklist for India: what to check before you pay a token</h1><p>You leave a flat visit knowing the rent and holding a few photos. This is the list of what to check while you are standing in the flat, and what to ask before any token money changes hands. It is the same ${total}-point list used in the Flat Hunt notebook, written out so you can read it here or print it.</p><p><a class="cta" href="/">Use it in the notebook (free, no account)</a></p><h2>${total} things to check during the visit</h2>${groups}<h2>Before you pay a token amount</h2>${asks}<p>For more on tokens, who to pay and what to write down, read <a href="/blog/token-money-rent-bangalore/">Token money for rent in Bangalore</a>.</p><h2>On move-in day</h2>${mv}<h2>About this list</h2><p>The checks are practical prompts, not legal advice. Rules on agreements, police or tenant verification and deposits differ by city and state, so confirm the local rules where you are renting.</p><p>Flat Hunt is a small free notebook for flat and PG hunting in Indian cities. You add each place you see, tick the checks per place, and compare rent, deposit, lock-in, commute and brokerage side by side. It has no listings, no account and never ranks your places. Saved entries stay in your own browser. It is an early version made by <a href="https://www.linkedin.com/in/shivangii-priyaa">Shivangi Priya</a>; the <a href="https://github.com/shivangipriya/flat-hunt">source is on GitHub</a>.</p></main><footer class="foot"><nav aria-label="Footer"><a href="/flat-visit-checklist/">Flat visit checklist</a><a href="/blog/token-money-rent-bangalore/">Token money guide</a><a href="/blog/security-deposit-refund-bangalore/">Deposit refund guide</a><a href="/why-i-built-this/">Why I built this</a><a href="https://github.com/shivangipriya/flat-hunt" target="_blank" rel="noreferrer">Source on GitHub</a></nav><p>Made with care by <a href="https://www.linkedin.com/in/shivangii-priyaa" target="_blank" rel="noreferrer">Shivangi Priya <span aria-hidden="true">&#8599;</span></a></p></footer></body></html>`;
import {mkdirSync} from 'fs';mkdirSync('dist/flat-visit-checklist',{recursive:true});writeFileSync('dist/flat-visit-checklist/index.html',page);console.log('checklist page',page.length);
console.log('prerendered',html.length);await v.close();process.exit(0);
