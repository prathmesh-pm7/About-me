import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
const sourceRoot=resolve('about-me');
const root=process.env.PUBLIC_BUILD==='1'?resolve(sourceRoot,'dist'):sourceRoot;
const config=JSON.parse(await readFile(resolve(sourceRoot,'vercel.json'),'utf8'));
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.vcf':'text/vcard'};
const common=Object.fromEntries(config.headers.filter(x=>x.source!=='/sw.js').flatMap(x=>x.headers).map(({key,value})=>[key,value]));
const worker=Object.fromEntries(config.headers.filter(x=>x.source==='/(.*)'||x.source==='/sw.js').flatMap(x=>x.headers).map(({key,value})=>[key,value]));
const server=createServer(async(req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname;
 const file=resolve(root,pathname==='/'?'index.html':decodeURIComponent(pathname.slice(1)));
 if(!file.startsWith(root+'/')){res.writeHead(404).end();return;}
 try{
  const headers=pathname==='/sw.js'?worker:common;
  for(const [key,value] of Object.entries(headers))res.setHeader(key,value);
  res.setHeader('Content-Type',mime[extname(file)]??'application/octet-stream');
  res.end(await readFile(file));
 }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
let browser;
try{
 browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 for(const viewport of [{width:320,height:568},{width:390,height:844},{width:1366,height:900}]){
  const mobile=viewport.width<=390;
  const context=await browser.newContext({viewport,hasTouch:mobile,acceptDownloads:true});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if(message.type()==='error'&&/Content Security Policy|violates the following/i.test(message.text()))errors.push(message.text())});
  
  const response=await page.goto(base);
  assert.equal(response.status(),200);
  assert.match(response.headers()['content-security-policy'],/connect-src 'none'/);
  const noOverflow=()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth);
  const target=async(locator,label)=>{const box=await locator.boundingBox();assert(box, label+' invisible');assert(box.height>=44&&box.width>=44,label+' touch target '+JSON.stringify(box));return box;};
  assert(await noOverflow(),viewport.width+' overflow at initial load');
  const apps=page.getByRole('link',{name:'Apps',exact:true});
  await target(apps,'Apps navigation');
  await apps.click();
  assert.equal(new URL(page.url()).hash,'#apps');
  const launcher=page.locator('.launcher-grid');
  const links=launcher.getByRole('link');
  assert.equal(await links.count(),6);
  const urls=['campusbyprathmesh.vercel.app','planbyprathmesh.vercel.app','shelfbyprathmesh.vercel.app','schoolbyprathmesh.vercel.app','rpsbyprathmesh.vercel.app','prathmesh-id.vercel.app'];
  for(let i=0;i<urls.length;i++){
   const item=links.nth(i);
   await target(item,'App launcher '+i);
   assert.equal(new URL(await item.getAttribute('href')).host,urls[i]);
  }
  await page.getByRole('link',{name:'Project details ↓'}).click();
  assert.equal(new URL(page.url()).hash,'#work');
  assert.equal(await page.locator('.project').count(),7);
  const indexLinks=page.locator('.project-index a');
  assert.equal(await indexLinks.count(),7);
  const query=page.getByRole('searchbox',{name:'Find a project'});
  await target(query,'Project query');
  await query.fill('inventory');
  assert(await page.locator('#project-shelf').isVisible());
  assert.equal(await page.locator('#project-rps').isVisible(),false);
  await query.fill('zzzzz');
  assert(await page.getByText('No matching projects. Try a technology or a project name.').isVisible());
  await query.fill('Python');
  await indexLinks.first().click();
  assert.equal(await query.inputValue(),'');
  assert.equal(await page.locator('.project:visible').count(),7);
  for(const link of await indexLinks.all()){
    await target(link,'Project index');
    const hash=await link.getAttribute('href');
    await link.click();
    assert.equal(new URL(page.url()).hash,hash);
    assert.equal(await page.locator(hash).count(),1);
    await page.reload();
    assert.equal(new URL(page.url()).hash,hash);
    assert.equal(await page.locator(hash).count(),1);
  }
  if(viewport.width===390){
    const days=process.env.REGRESSION_4Y==='1'?1461:2922;
    // Synthetic daily intent inventory. Validate actual published href targets without visitor analytics.
    const ids=await indexLinks.evaluateAll(links=>links.map(a=>a.hash));
    const appUrls=await links.evaluateAll(items=>items.map(a=>a.href));
    let morning=0, recruiter=0, launches=0, contact=0;
    for(let day=0;day<days;day++){
      if(day%7<5){assert.match(appUrls[day%appUrls.length],/^https:\/\//);morning++;}
      if(day%9===0){assert.equal(await page.locator(ids[day%ids.length]).count(),1);recruiter++;}
      if(day%31===0){assert.equal(await page.locator(ids[Math.floor(day/31)%ids.length]).count(),1);launches++;}
      if(day%14===0){assert.equal(await page.locator('#contact').count(),1);contact++;}
    }
    console.log(JSON.stringify({days,morningAppLaunchIntents:morning,recruiterDeepLinkChecks:recruiter,ownerProjectShareIntents:launches,contactIntents:contact}));
  }
  for(const a of await page.locator('.project-actions a').all())await target(a,'Project action');
  await page.emulateMedia({media:'print'});
  assert.equal(await launcher.isVisible(),false);
  await page.emulateMedia({media:'screen'});
  await page.getByRole('link',{name:'Contact',exact:true}).click();
  assert.equal(new URL(page.url()).hash,'#contact');
  assert.equal(await page.getByRole('link',{name:/Email.*@gmail.com/}).count(),1);
  assert(await noOverflow(),viewport.width+' overflow after actions');
  assert.deepEqual(errors,[]);
  await context.close();
  console.log('Verified '+viewport.width+'px '+'portfolio launcher, project links and navigation');
 }
}finally{if(browser)await browser.close();server.close();}
