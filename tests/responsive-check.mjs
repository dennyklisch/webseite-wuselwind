// Browser regression for the built static site; run npm run build first.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import { resolve, extname, relative } from 'node:path';
const root=resolve('dist');
const headers=Object.fromEntries((await readFile(resolve(root,'_headers'),'utf8')).split('\n').filter(l=>l.startsWith('  ')).map(l=>l.trim().split(/: (.*)/s).slice(0,2)));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.txt':'text/plain'};
const server=createServer(async (req,res)=>{
 let dest=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);let code=200;
 try{if(relative(root,dest).startsWith('..'))throw new Error('bad path');if((await stat(dest)).isDirectory())dest=resolve(dest,'index.html');await stat(dest)}catch{dest=resolve(root,'404.html');code=404}
 try {res.writeHead(code,{...headers,'Content-Type':mime[extname(dest)]||'application/octet-stream'});res.end(await readFile(dest))}catch{res.end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/';
const browser=await chromium.launch({headless:true,...(process.env.WW_CHROMIUM_PATH?{executablePath:process.env.WW_CHROMIUM_PATH}:{}),...(process.env.WW_CHROMIUM_ARGS?{args:JSON.parse(process.env.WW_CHROMIUM_ARGS)}:{})});
const context=await browser.newContext({viewport:{width:1440,height:900},permissions:['clipboard-read','clipboard-write']});const page=await context.newPage();
const routes=['','projekte/','ueber-uns/','spenden/','mitglied-werden/','unternehmen/','kontakt/','impressum/','datenschutz/','projekte/fruehlingsfest-2026/','projekte/sommerfest-zirkus-2026/','projekte/st-martinsfest-2026/','projekte/buchlesung-2025/','projekte/sachspenden-2025/','404.html'];
const widths=[320,360,375,390,430,540,650,651,768,820,900,901,1024,1280,1440];
const dir=process.env.WW_QA_OUTPUT||'test-results/responsive';await mkdir(dir,{recursive:true});
let results=[],errors=[];let current='';page.on('pageerror',e=>errors.push({page:current,message:e.message}));page.on('console',m=>{if(m.type()==='error')errors.push({page:current,message:m.text()})});
try{
 for(const width of widths){
  await page.setViewportSize({width,height:900});
  for(const route of routes){
   current=width+' '+route;
   const response=await page.goto(base+route,{waitUntil:'load'});
   assert.equal(response.status(),200,`HTTP response: ${current}`);
   await page.evaluate(async()=>{for(const i of document.images){i.loading='eager';try{await i.decode()}catch{}}});
   const stats=await page.evaluate(()=>{
    const vw=document.documentElement.clientWidth;
    const desc=e=>e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.trim().replace(/\s+/g,'.'):'');
    const over=[];
    const visible=e=>e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0&&getComputedStyle(e).visibility!=='hidden';
    for(const e of document.querySelectorAll('body *')) {
     if(!visible(e)||e.matches('.skip'))continue;
     const r=e.getBoundingClientRect(), st=getComputedStyle(e);
     if(r.right>vw+1||r.left<-1)over.push({kind:'viewport',el:desc(e),l:Math.round(r.left),r:Math.round(r.right),text:e.textContent?.trim().slice(0,48)});
     if((e.scrollWidth-e.clientWidth)>2 && e.clientWidth>0 && ['block','flex','grid','inline-block','inline-flex'].includes(st.display) && !e.matches('.hero,.hero-grid,main,header,footer,.header,.container,.nav-panel,.head-inner,.section,.impact-grid,.content-grid,.help-grid,.footer-grid,.roadmap-teaser,.split,.faq-wrap,.page-top,.project-detail,.strip'))over.push({kind:'internal',el:desc(e),delta:e.scrollWidth-e.clientWidth,text:e.textContent?.trim().slice(0,48)});
    }
    const imgs=[...document.querySelectorAll('img')].filter(visible).map(e=>{
     let st=getComputedStyle(e),w=e.clientWidth,h=e.clientHeight,nw=e.naturalWidth,nh=e.naturalHeight;let fraction=1;
     if(st.objectFit==='cover'&&nw&&nh){let s=Math.max(w/nw,h/nh);fraction=Math.min(w/(nw*s),h/(nh*s))}
     return {src:e.getAttribute('src'),class:e.className,w,h,nw,nh,fit:st.objectFit,fraction:Math.round(fraction*100)/100,aspectError:nw&&nh&&w&&h?Math.abs((w/h)/(nw/nh)-1):1}
    });
    return {vw,scroll:document.documentElement.scrollWidth,over:over.slice(0,10),imgs,broken:imgs.filter(i=>!i.nw).length,title:document.title};
   });results.push({width,route:route||'/',...stats});
   if([390,651,768,1440].includes(width)&&['','projekte/','spenden/','mitglied-werden/','unternehmen/','kontakt/','ueber-uns/'].includes(route)){
     await page.screenshot({path:dir+'/'+width+'-'+(route.replaceAll('/','')||'home')+'.png',fullPage:true,animations:'disabled'});
   }
  }
  console.log('checked '+width+'px');
 }
 // Exercise actual mobile controls and keyboard behaviour.
 current='mobile interactions';
 await page.setViewportSize({width:390,height:844});
 await page.goto(base);
 const menu=page.locator('.menu-toggle'), nav=page.locator('#primary-navigation');
 assert.equal(await nav.isVisible(),false);
 await menu.click();
 assert.equal(await nav.isVisible(),true);
 assert.equal(await menu.getAttribute('aria-expanded'),'true');
 await page.keyboard.press('Escape');
 assert.equal(await nav.isVisible(),false);
 assert.equal(await menu.evaluate(e=>document.activeElement===e),true);
 await menu.click();
 await nav.locator('a[href="/projekte/"]').click();
 assert.equal(new URL(page.url()).pathname,'/projekte/');
 await page.goto(base+'spenden/');
 const regular=page.locator('#regular-tab'), once=page.locator('#once-tab');
 assert.equal(await page.locator('#once-panel').isVisible(),true);
 assert.equal(await page.locator('#regular-panel').isVisible(),false);
 await regular.click();
 assert.equal(await page.locator('#regular-panel').isVisible(),true);
 assert.equal(await page.locator('#once-panel').isVisible(),false);
 await regular.press('ArrowLeft');
 assert.equal(await once.getAttribute('aria-selected'),'true');
 assert.equal(await page.locator('#once-panel').isVisible(),true);
 const expectedIban=(await page.locator('#iban').textContent()).replace(/\s/g,'');
 await page.locator('#copy-iban').click();
 await page.waitForFunction(()=>document.querySelector('#copy-status').textContent.length>0);
 const copied=await page.locator('#copy-status').textContent();
 // The browser may deny clipboard permission; the accessible selection fallback must work too.
 if(copied.includes('kopiert.'))assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),expectedIban);
 else assert.equal(await page.evaluate(()=>getSelection().toString().replace(/\s/g,'')),expectedIban);
 const detail=page.locator('.faq-list details').first();
 await detail.locator('summary').click();assert.equal(await detail.getAttribute('open'),'');
 await detail.locator('summary').press('Enter');assert.equal(await detail.getAttribute('open'),null);
 for(const width of [901,1440]){await page.setViewportSize({width,height:900});assert.equal(await nav.isVisible(),true);assert.equal(await menu.isVisible(),false)}
 const noJs=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}});
 try{const p=await noJs.newPage();await p.goto(base+'spenden/');
 assert.equal(await p.locator('#primary-navigation').isVisible(),true);
 assert.equal(await p.locator('#once-panel').isVisible(),true);
 assert.equal(await p.locator('#regular-panel').isVisible(),true);
 assert.equal(await p.locator('#copy-iban').isVisible(),false);
 assert.equal(await p.locator('.tabs').isVisible(),false);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),true);
 }finally{await noJs.close()}
 console.log('Mobile navigation, keyboard, tabs, clipboard, FAQ, desktop navigation and no-JS: OK');
}finally{await writeFile(dir+'/results.json',JSON.stringify({results,errors},null,2));await browser.close();await new Promise(r=>server.close(r))}
const overflow=results.filter(x=>x.scroll>x.vw+1||x.over.length);
const images=results.filter(x=>x.imgs.some(i=>i.fraction<0.98||i.aspectError>0.04||!i.nw));
console.log(`Checked ${results.length} route-width combinations; overflow: ${overflow.length}; image issues: ${images.length}; console errors: ${errors.length}`);
assert.equal(results.length,routes.length*widths.length);
assert.equal(overflow.length,0,JSON.stringify(overflow.map(({width,route,over,scroll})=>({width,route,over,scroll}))));
assert.equal(images.length,0,JSON.stringify(images.map(({width,route,imgs})=>({width,route,imgs:imgs.filter(i=>i.fraction<0.98||i.aspectError>0.04||!i.nw)}))));
assert.equal(errors.length,0,JSON.stringify(errors));
