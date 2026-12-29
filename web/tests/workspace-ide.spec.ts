import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
import type {Catalog} from '../src/lib/types';
const catalog=JSON.parse(readFileSync('public/data/atlas/catalog.json','utf8')) as Catalog;
const newsDate='2026-11-06',first=newsDate+':0',second=newsDate+':1';
const newsUrl='daily-briefing/?date='+newsDate;
const tab=(id:string)=>'.workspace-tab[data-tab-id="'+id+'"]';
test('IDE keeps article tabs open, switches exact articles and closes without changing saved records',async({page,isMobile})=>{
 await page.goto(newsUrl);
 const cards=page.locator('.article-list-item');
 const tabs=page.getByRole('navigation',{name:'열린 문서 탭'});
 await expect(cards.first()).toBeVisible();
 if(!isMobile)await expect(page.locator('.ide-explorer .article-list')).toBeVisible();
 const title1=await cards.first().locator('strong').innerText();
 const title2=await cards.nth(1).locator('strong').innerText();
 await cards.first().click();
 await expect(page.locator('.article-heading h1')).toHaveText(title1);
 await expect(tabs.locator(tab('article:'+first))).toBeVisible();
 if(isMobile)await page.getByRole('button',{name:'기사 목록',exact:true}).click();
 await cards.nth(1).click();
 await expect(page.locator('.article-heading h1')).toHaveText(title2);
 await expect(tabs.locator(tab('article:'+second))).toBeVisible();
 await tabs.locator(tab('article:'+first)+' a').click();
 await expect(page.locator('.article-heading h1')).toHaveText(title1);
 await expect(page.getByRole('button',{name:'읽음 완료',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'북마크',exact:true}).click();
 const before=await page.evaluate(()=>localStorage.getItem('jiwhan-briefing-v1'));
 // Switch into programming and back; the article tab is independent of the active workspace.
 await tabs.locator(tab('/knowledge/')+' a').click();
 await expect(page.getByRole('heading',{name:'프로그래밍 학습',exact:true})).toBeVisible();
 await tabs.locator(tab('article:'+second)+' a').click();
 await expect(page.locator('.article-heading h1')).toHaveText(title2);
 await tabs.locator(tab('article:'+first)+' button').click();
 await expect(tabs.locator(tab('article:'+first))).toHaveCount(0);
 await expect(page.locator('.article-heading h1')).toHaveText(title2);
 expect(await page.evaluate(()=>localStorage.getItem('jiwhan-briefing-v1'))).toBe(before);
 await tabs.locator(tab('article:'+second)+' button').click();
 await expect(tabs.locator(tab('article:'+second))).toHaveCount(0);
 await expect(page.getByRole('heading',{name:'프로그래밍 학습',exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
test('desktop explorer collapses without losing article controls; mobile keeps the existing menu',async({page,isMobile})=>{
 await page.goto(newsUrl);
 const cards=page.locator('.article-list-item');
 await expect(cards.first()).toBeVisible();
 if(isMobile){
  await page.getByRole('button',{name:'사이트 메뉴 열기'}).click();
  await expect(page.getByRole('dialog',{name:'사이트 메뉴'})).toBeVisible();
  await page.keyboard.press('Escape');
 }else{
  await page.getByRole('button',{name:'탐색기 접기'}).click();
  await expect(page.locator('.ide-explorer')).toBeHidden();
  await expect(page.locator('main .article-list')).toBeVisible();
  await page.getByRole('button',{name:'탐색기 펼치기'}).click();
  await expect(page.locator('.ide-explorer .article-list')).toBeVisible();
 }
 await cards.first().click();
 await expect(page.getByRole('button',{name:'읽음 완료',exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
test('explicit home article opens a document tab and marks it read, plain URL still does not',async({page})=>{
 await page.goto('');
 await page.getByLabel('통합 검색').fill('데일리 브리핑');
 const link=page.locator('.cards a[data-entry^="/daily-briefing/"]').first();
 const href=await link.getAttribute('href');
 const id=new URL(href!,'https://example.invalid').searchParams.get('article')!;
 await link.click();
 await expect(page.locator('.article-heading h1')).toBeVisible();
 await expect(page.getByRole('button',{name:'읽음 완료',exact:true})).toBeVisible();
 await expect(page.locator(tab('article:'+id))).toBeVisible();
 await page.getByRole('button',{name:'읽음 완료',exact:true}).click();
 await expect(page.getByRole('button',{name:'읽음 표시',exact:true})).toBeVisible();
 await page.reload();
 await expect(page.locator('.article-heading h1')).toBeVisible();
 await expect(page.getByRole('button',{name:'읽음 표시',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'목록으로',exact:true}).click();
 await expect(link).toBeVisible();
 const stored=JSON.parse((await page.evaluate(()=>localStorage.getItem('jiwhan-briefing-v1')))!);
 expect(stored.read).not.toContain(id);
});

test('two teaching documents stay open in independent tabs and course view is restored',async({page})=>{
 await page.goto('knowledge/?course='+encodeURIComponent('DirectX 11'));
 const rows=page.getByTestId('library-card');
 const href1=await rows.nth(0).getAttribute('href'),href2=await rows.nth(1).getAttribute('href');
 const key1=new URL(href1!,'https://example.invalid').pathname.replace(/^\/um.github.io/,'');
 const key2=new URL(href2!,'https://example.invalid').pathname.replace(/^\/um.github.io/,'');
 await rows.first().click();
 await expect(page.locator(tab(key1))).toBeVisible();
 const title1=catalog.documents.find(d=>d.route===key1)!.title;
 await expect(page.locator('main h1')).toHaveText(title1);
 await page.locator(tab('/knowledge/')+' a').click();
 await expect(page).toHaveURL(/course=/);
 await rows.nth(1).click();
 const title2=catalog.documents.find(d=>d.route===key2)!.title;
 await expect(page.locator('main h1')).toHaveText(title2);
 expect(title2).not.toBe(title1);
 await expect(page.locator(tab(key2))).toBeVisible();
 await page.locator(tab(key1)+' a').click();
 await expect(page.locator('main h1')).toHaveText(title1);
 await page.locator(tab(key2)+' a').click();
 await expect(page.locator('main h1')).toHaveText(title2);
 expect(await page.evaluate(()=>localStorage.getItem('atlas-reading-v1'))).toBeNull();
 await page.getByRole('button',{name:'전체 닫기',exact:true}).click();
 await expect(page.locator('.workspace-tab')).toHaveCount(3);
 await expect(page.locator(tab('/')+' a')).toHaveAttribute('aria-current','page');
 await page.locator(tab('/knowledge/')+' a').click();
 await expect(page).toHaveURL(/course=/);
 expect(await page.evaluate(()=>localStorage.getItem('atlas-reading-v1'))).toBeNull();
});

test('close all keeps pinned tabs, clears overflow documents and does not erase saved state',async({page,isMobile})=>{
 await page.goto(newsUrl);
 const tabs=page.getByRole('navigation',{name:'열린 문서 탭'});
 const closeAll=tabs.getByRole('button',{name:'전체 닫기',exact:true});
 const cards=page.locator('.article-list-item');
 await expect(closeAll).toBeDisabled();
 for(let i=0;i<5;i++){
  if(i>0&&isMobile)await page.getByRole('button',{name:'기사 목록',exact:true}).click();
  await cards.nth(i).click();
  await expect(tabs.locator(tab('article:'+newsDate+':'+i))).toBeVisible();
 }
 await page.getByRole('button',{name:'북마크',exact:true}).click();
 const before=await page.evaluate(()=>localStorage.getItem('jiwhan-briefing-v1'));
 expect(JSON.parse(before!).read).toHaveLength(5);
 expect(JSON.parse(before!).saved).toContain(newsDate+':4');
 // Mobile header is not sticky; return to the header without scrolling the tab strip.
 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
 // The action must stay at the visible right edge even when the strip overflows.
 await expect(closeAll).toBeInViewport({ratio:1});
 expect(await tabs.locator('.workspace-tab-strip').evaluate(el=>el.scrollWidth>el.clientWidth)).toBe(true);
 await closeAll.click();
 await expect(tabs.locator('.workspace-tab')).toHaveCount(3);
 await expect(tabs.locator(tab('/')+' a')).toHaveAttribute('aria-current','page');
 await expect(closeAll).toBeDisabled();
 expect(await page.evaluate(()=>localStorage.getItem('jiwhan-briefing-v1'))).toBe(before);
 // Reopen a document, switch to a pinned route, then close all without leaving that route.
 await tabs.locator(tab('/daily-briefing/')+' a').click();
 await cards.first().click();
 await expect(tabs.locator(tab('article:'+first))).toBeVisible();
 await tabs.locator(tab('/daily-briefing/')+' a').click();
 const pinnedUrl=page.url();
 await closeAll.click();
 await expect(tabs.locator('.workspace-tab')).toHaveCount(3);
 await expect(page).toHaveURL(pinnedUrl);
 await expect(tabs.locator(tab('/daily-briefing/')+' a')).toHaveAttribute('aria-current','page');
 await expect(closeAll).toBeDisabled();
 expect(await page.evaluate(()=>localStorage.getItem('jiwhan-briefing-v1'))).toBe(before);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
