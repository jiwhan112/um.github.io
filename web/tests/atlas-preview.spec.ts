import {test,expect} from '@playwright/test';
import {build} from 'vite';
import {resolve} from 'node:path';

test('ATLAS library prototype • standalone layout and state',async({page},info)=>{
 test.setTimeout(100000);
 const mobile=info.project.name==='mobile';
 const out=await build({root:resolve('prototype'),configFile:false,logLevel:'error',build:{write:false,assetsInlineLimit:0}});
 if(!('output' in out))throw new Error('Missing preview build');
 const files=out.output;
 await page.route('**/preview.atlas.test/**',async route=>{
  const path=new URL(route.request().url()).pathname.slice(1)||'index.html';
  const f=files.find(it=>it.fileName===path);
  if(!f)return route.fulfill({status:404});
  await route.fulfill({body:f.type==='chunk'?f.code:Buffer.from(f.source),contentType:path.endsWith('html')?'text/html; charset=utf-8':path.endsWith('css')?'text/css':'application/javascript'});
 });
 const errors:string[]=[];
 page.on('pageerror',err=>errors.push(err.message));
 const home='https://preview.atlas.test/';
 const button=(name:string)=>page.getByRole('button',{name,exact:true});
 const sel=(s:string)=>page.locator(s);
 const shot=async(name:string,width:number)=>{
  await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
  const path=info.outputPath(name+'-'+width+'.png');
  await page.screenshot({path,animations:'disabled'});
  await info.attach(name+'-'+width,{path,contentType:'image/png'});
  const spill=await page.evaluate(()=>Array.from(document.querySelectorAll('html,body,main,.gallery,.reader,.rail-scroll,.body,.card,.copy,.nav,header')).filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+1).map(el=>[el.className,el.clientWidth,el.scrollWidth]));
  expect.soft(spill).toEqual([]);
 };
 for(const [width,height] of mobile?[[390,844]]:[[1440,950],[768,1024]]){
  await page.setViewportSize({width,height});await page.goto(home);
  await expect(sel('.feature')).toBeVisible();
  await shot('Explore',width);
  await sel('.lead .read').click();
  await expect(sel('.body h1')).toHaveText('3D 공간에서 길을 찾는 법');
  await shot('Read',width);
  await expect(sel('.rail:visible')).toHaveCount(width<720?0:1);
  await expect(sel('.nav:visible')).toHaveCount(width<1100?0:1);
  await sel('.contents select').selectOption('2');
  await expect.poll(()=>sel('progress').evaluate((el:HTMLProgressElement)=>el.value)).toBeGreaterThan(0);
  if(width>=720){
   const list=sel('.rail-scroll');
   await list.evaluate(el=>el.scrollTop=410);
   const pos=await list.evaluate(el=>el.scrollTop);
   await list.locator('.item').nth(7).click();
   await expect.poll(()=>list.evaluate(el=>el.scrollTop)).toBe(pos);
   if(width>=1100){
    const bar=page.getByRole('separator',{name:'목록 너비'});
    const old=Number(await bar.getAttribute('aria-valuenow'));
    await bar.press('ArrowRight');await expect(bar).toHaveAttribute('aria-valuenow',String(old+16));
    const box=(await bar.boundingBox())!;
    await page.mouse.move(box.x+0.5,box.y+30);await page.mouse.down();
    await page.mouse.move(box.x+32,box.y+30,{steps:6});await page.mouse.up();
    await expect.poll(async()=>Number(await bar.getAttribute('aria-valuenow'))).toBeGreaterThan(old+16);
    await button('탐색 패널 접기').click();await expect(sel('.nav')).toHaveCount(0);
    await button('탐색 패널 열기').click();
   }
   await button('목록 패널 접기').click();await expect(sel('.rail')).toHaveCount(0);
   await button('목록 패널 열기').click();
  }
  await button('목록으로').click();await button('목록 보기').click();
  await shot('List',width);
  await sel('.more').click();await expect(sel('.card')).toHaveCount(48);
  const card=sel('.card h2 a').nth(27);await card.scrollIntoViewIfNeeded();
  const pos=await sel('.gallery').evaluate(el=>el.scrollTop);
  await card.click();await expect(sel('.reader')).toBeVisible();await page.goBack();
  await expect(sel('.gallery')).toBeVisible();
  await expect.poll(()=>sel('.gallery').evaluate(el=>el.scrollTop)).toBe(pos);
  await page.getByRole('searchbox').fill('예측 사격');
  if(width<1100)await button('필터 열기').click();
  await sel('.kind:visible').filter({hasText:'실험'}).click();
  await sel('.tags button:visible').filter({hasText:'Unity'}).click();
  if(width<1100)await button('결과 1개 보기').click();
  await expect(sel('.card')).toHaveCount(1);
  await sel('.heading select').selectOption('title');
  await sel('.card h2 a').click();await page.reload();
  await expect(sel('.body h1')).toHaveText('움직이는 적을 맞히는 예측 사격');
  await button('목록으로').click();
  await expect(sel('.heading select')).toHaveValue('title');
  await expect(sel('.card')).toHaveCount(1);
  await page.getByRole('searchbox').fill('zzzzzzz');await expect(sel('.empty')).toBeVisible();
  await sel('.empty button').click();
  await page.getByRole('searchbox').fill('여러 층');await expect(sel('.card')).toHaveCount(1);
  await shot('Long',width);
  await sel('.card>button').click();await sel('.chips button').last().click();
  await button('북마크 모아보기').click();await expect(sel('.card')).toHaveCount(1);
  await sel('.card>button').click();await expect(sel('.empty')).toBeVisible();
  await page.goto(home+'#id=broken');await expect(sel('[role=alert]')).toBeVisible();
  await page.goto('about:blank');
 }
 expect(errors).toEqual([]);
});
