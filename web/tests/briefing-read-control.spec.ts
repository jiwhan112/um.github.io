import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
const date='2026-11-06',id=date+':0',other=date+':1';
const url='daily-briefing/?date='+date;
const storageKey='jiwhan-briefing-v1';

test('only opening a card marks it read, preserving bookmarks and the manual control',async({page,isMobile})=>{
 await page.addInitScript(({storageKey,id,other})=>{
  if(!localStorage.getItem('read-control-test-seeded')){
   localStorage.setItem(storageKey,JSON.stringify({saved:[id],read:[other]}));
   localStorage.setItem('unrelated-value','keep-me');
   localStorage.setItem('read-control-test-seeded','1');
  }
 },{storageKey,id,other});
 const stored=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)!),storageKey);
 const cards=page.locator('.article-list-item');
 const heading=page.locator('.article-heading');
 const completed=heading.getByRole('button',{name:'읽음 완료',exact:true});
 const unread=heading.getByRole('button',{name:'읽음 표시',exact:true});
 await page.goto(url);
 await expect(cards.first()).toBeVisible();
 await expect(cards.first().locator('.read-label')).toHaveCount(0);
 expect(await stored()).toEqual({saved:[id],read:[other]});

 if(isMobile)await cards.first().tap();else await cards.first().press('Enter');
 await expect(completed).toHaveAttribute('aria-pressed','true');
 if(!isMobile)await expect(cards.first().locator('.read-label')).toHaveText('읽음');
 const readBox=await completed.boundingBox(),titleBox=await heading.locator('h1').boundingBox();
 expect(readBox!.y+readBox!.height).toBeLessThanOrEqual(titleBox!.y);
 await expect(page.locator('.article-actions').getByRole('button',{name:/읽음/})).toHaveCount(0);
 expect(await stored()).toEqual({saved:[id],read:[other,id]});

 await page.reload();
 await expect(cards.first().locator('.read-label')).toHaveText('읽음');
 if(isMobile)await cards.first().click();
 await completed.click();
 await expect(unread).toHaveAttribute('aria-pressed','false');
 expect(await stored()).toEqual({saved:[id],read:[other]});
 await page.reload();
 await expect(cards.first()).toBeVisible();
 expect(await stored()).toEqual({saved:[id],read:[other]});
 if(isMobile)await cards.first().click();else await unread.click();
 await expect(completed).toHaveAttribute('aria-pressed','true');
 if(isMobile)await page.getByRole('button',{name:'기사 목록',exact:true}).click();
 await cards.nth(1).click();
 await expect(completed).toBeVisible();
 expect(await stored()).toEqual({saved:[id],read:[other,id]});
 expect(await page.evaluate(()=>localStorage.getItem('unrelated-value'))).toBe('keep-me');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

test('the last unread article stays open while disappearing from the filtered list',async({page,isMobile})=>{
 const {items}=JSON.parse(readFileSync('../daily-briefing/data/'+date+'.json','utf8')) as {items:unknown[]};
 const read=items.slice(1).map((_,i)=>date+':'+(i+1));
 await page.addInitScript(({storageKey,read})=>{
  if(!localStorage.getItem(storageKey))localStorage.setItem(storageKey,JSON.stringify({saved:[],read}));
 },{storageKey,read});
 await page.goto(url+'&unread=1');
 const filter=page.getByRole('checkbox',{name:'안 읽은 기사'});
 await expect(filter).toBeChecked();
 const cards=page.locator('.article-list-item');
 await expect(cards).toHaveCount(1);
 const title=await cards.first().locator('strong').innerText();
 await cards.first().click();
 await expect(page.locator('.article-heading h1')).toHaveText(title);
 await expect(page.getByRole('button',{name:'읽음 완료',exact:true})).toBeVisible();
 await expect(cards).toHaveCount(0);
 if(isMobile)await page.getByRole('button',{name:'기사 목록',exact:true}).click();
 await expect(page.getByText('조건에 맞는 기사가 없습니다.')).toBeVisible();
 await filter.click();
 await expect(filter).not.toBeChecked();
 await expect(cards.first().locator('.read-label')).toHaveText('읽음');
});
