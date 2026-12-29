import { test, expect, type Page } from '@playwright/test';
import { siteSupabase, parseCloudConfig } from '../src/config/supabase';

const settingsKey='atlas-cloud-settings-v1', sessionKey='atlas-cloud-session-v1';
const oldToken='mock-existing-owner-token';
const localRecords={
 'jiwhan-briefing-v1':JSON.stringify({saved:['2026-10-12:0'],read:['2026-10-12:1']}),
 'atlas-reading-v1':JSON.stringify({'thinking-lab--ep-01-04-palindrome-permutation':true}),
 'atlas-language-sections-v1':JSON.stringify({'japanese:9:lang-grammar':true}),
 'atlas-review-v1':JSON.stringify({'review-example':true}),
 'thinking-ctci-1.4-draft':'// keep my C++ draft',
 'unrelated-value':'keep unrelated settings',
};
async function seed(page:Page,records:Record<string,string>){
 await page.addInitScript(records=>{
  if(localStorage.getItem('__atlas_defaults_seeded'))return;
  for(const [key,value] of Object.entries(records))localStorage.setItem(key,value);
  localStorage.setItem('__atlas_defaults_seeded','1');
 },records);
}
async function openDialog(page:Page){
 await page.getByRole('button',{name:'기록 동기화',exact:true}).click();
 return page.getByRole('dialog');
}
async function mockServer(page:Page,options:{owner?:boolean;url?:string;remote?:Record<string,string>;shared?:Map<string,string>;failWrites?:boolean}={}){
 const base=options.url||siteSupabase.url;
 const remote=options.shared??new Map(Object.entries(options.remote||{}));
 const calls:{path:string;method:string;headers:Record<string,string>}[]=[];
 const cors={'access-control-allow-origin':'*','access-control-allow-headers':'authorization,apikey,content-type,prefer','access-control-allow-methods':'GET,POST,OPTIONS'};
 await page.route(base+'/**',async route=>{
  const request=route.request(),url=new URL(request.url()),method=request.method();
  if(method==='OPTIONS'){await route.fulfill({status:204,headers:cors});return;}
  calls.push({path:url.pathname,method,headers:request.headers()});
  const reply=(body:unknown,status=200)=>route.fulfill({status,headers:cors,contentType:'application/json',body:JSON.stringify(body)});
  if(url.pathname==='/auth/v1/token')return reply({access_token:'mock-refreshed-owner-token',refresh_token:'mock-new-refresh',expires_in:3600});
  if(url.pathname==='/auth/v1/logout')return reply({});
  if(url.pathname==='/rest/v1/atlas_profile')return reply(options.owner===false?[]:[{user_id:1}]);
  if(url.pathname==='/rest/v1/atlas_state'){
   if(method==='POST'){
    if(options.failWrites)return reply({error:'temporarily unavailable'},503);
    const payload=request.postDataJSON();
    for(const body of Array.isArray(payload)?payload:[payload]){
     expect(body.user_id).toBe(1);
     expect(typeof body.value).toBe('string');
     remote.set(body.storage_key,body.value);
    }
    return route.fulfill({status:204,headers:cors});
   }
   return reply([...remote].map(([storage_key,value])=>({storage_key,value})));
  }
  return reply({error:'Unexpected mock endpoint'},400);
 });
 return {calls,remote};
}

test('fresh browser uses site defaults and GitHub redirect without exposing key in URL',async({page},info)=>{
 const external:string[]=[];
 await page.route(siteSupabase.url+'/**',async route=>{
  external.push(route.request().url());
  await route.fulfill({contentType:'text/html',body:'<h1>Mock GitHub authorization</h1>'});
 });
 await page.goto('');const dialog=await openDialog(page);
 await expect(dialog.locator('.sync-status')).toContainText('로그인 필요');
 await expect(dialog.locator('input')).toHaveCount(0);
 expect(external).toEqual([]);
 expect(await page.evaluate(key=>localStorage.getItem(key),settingsKey)).toBeNull();
 await page.screenshot({path:info.outputPath('default-sync-dialog.png')});
 await dialog.getByRole('button',{name:'GitHub 로그인',exact:true}).click();
 await expect(page).toHaveURL(new RegExp(siteSupabase.url.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'/auth/v1/authorize'));
 const url=new URL(page.url());
 expect(url.searchParams.get('provider')).toBe('github');
 expect(url.searchParams.get('redirect_to')).toBe('http://127.0.0.1:4173/um.github.io/');
 expect(page.url()).not.toContain(siteSupabase.key);
});

test('existing same-project login and every local record survive adopting public defaults',async({page})=>{
 const session={access_token:oldToken,refresh_token:'mock-refresh',expires_at:Date.now()+3600000};
 await seed(page,{...localRecords,[settingsKey]:JSON.stringify({url:siteSupabase.url+'/',key:'sb_publishable_previous_public_key'}),[sessionKey]:JSON.stringify(session)});
 const server=await mockServer(page);
 await page.goto('');const dialog=await openDialog(page);
 await expect(dialog.locator('.sync-status')).toContainText('동기화됨');
 const stored=await page.evaluate(()=>({...localStorage}));
 for(const [key,value] of Object.entries(localRecords))expect(stored[key]).toBe(value);
 expect(JSON.parse(stored[sessionKey])).toEqual(session);
 expect(server.calls.some(x=>x.path==='/auth/v1/token')).toBe(false);
 for(const call of server.calls.filter(x=>x.path.startsWith('/rest/'))){expect(call.headers.apikey).toBe(siteSupabase.key);expect(call.headers.authorization).toBe('Bearer '+oldToken);}
 expect(server.remote.has('unrelated-value')).toBe(false);
 expect(server.remote.get('thinking-ctci-1.4-draft')).toBe(localRecords['thinking-ctci-1.4-draft']);
 await page.reload();await openDialog(page);await expect(page.locator('.sync-status')).toContainText('동기화됨');
 expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).access_token,sessionKey)).toBe(oldToken);
});

test('OAuth return on a new device works with no saved settings and removes token hash',async({page})=>{
 const server=await mockServer(page,{remote:{'atlas-reading-v1':'{"mock-remote-document":true}'}});
 await page.goto('#access_token=mock-callback-token&refresh_token=mock-callback-refresh&expires_in=3600');
 await openDialog(page);await expect(page.locator('.sync-status')).toContainText('동기화됨');
 expect(new URL(page.url()).hash).toBe('');
 expect(await page.evaluate(key=>localStorage.getItem(key),settingsKey)).toBeNull();
 expect(await page.evaluate(()=>localStorage.getItem('atlas-reading-v1'))).toBe('{"mock-remote-document":true}');
 expect(server.calls.find(x=>x.path==='/rest/v1/atlas_profile')?.headers.authorization).toBe('Bearer mock-callback-token');
 await page.getByRole('dialog').getByRole('button',{name:'로그아웃',exact:true}).click();
 await expect(page.locator('.sync-status')).toContainText('로그인 필요');
 expect(await page.evaluate(key=>localStorage.getItem(key),sessionKey)).toBeNull();
 expect(await page.evaluate(()=>localStorage.getItem('atlas-reading-v1'))).toBe('{"mock-remote-document":true}');
});

test('expired same-project session refreshes using the default public key',async({page})=>{
 await seed(page,{...localRecords,[settingsKey]:JSON.stringify(siteSupabase),[sessionKey]:JSON.stringify({access_token:oldToken,refresh_token:'mock-old-refresh',expires_at:1})});
 const server=await mockServer(page);
 await page.goto('');await openDialog(page);await expect(page.locator('.sync-status')).toContainText('동기화됨');
 const refresh=server.calls.find(x=>x.path==='/auth/v1/token');expect(refresh).toBeDefined();expect(refresh?.headers.apikey).toBe(siteSupabase.key);
 expect(server.calls.find(x=>x.path==='/rest/v1/atlas_profile')?.headers.authorization).toBe('Bearer mock-refreshed-owner-token');
 expect(await page.evaluate(()=>localStorage.getItem('thinking-ctci-1.4-draft'))).toBe(localRecords['thinking-ctci-1.4-draft']);
});

test('unmapped owner does not upload or read personal state',async({page})=>{
 await seed(page,{...localRecords,[sessionKey]:JSON.stringify({access_token:oldToken,refresh_token:'mock-refresh',expires_at:Date.now()+3600000})});
 const server=await mockServer(page,{owner:false});
 await page.goto('');const dialog=await openDialog(page);
 await expect(dialog.locator('.sync-status')).toContainText('동기화 실패');
 await dialog.getByRole('button',{name:'지금 동기화'}).click();
 await expect(dialog).toContainText('사용자 1번이 아직 이 GitHub 계정에 연결되지 않았습니다');
 expect(server.calls.some(x=>x.path==='/rest/v1/atlas_state')).toBe(false);
 expect(await page.evaluate(()=>localStorage.getItem('thinking-ctci-1.4-draft'))).toBe(localRecords['thinking-ctci-1.4-draft']);
});

test('a different legacy project is not silently replaced and switch requires new login',async({page})=>{
 const previous={url:'https://previous-atlas-project.supabase.co',key:'sb_publishable_mock_previous_project'};
 await seed(page,{...localRecords,[settingsKey]:JSON.stringify(previous),[sessionKey]:JSON.stringify({access_token:oldToken,refresh_token:'mock-refresh',expires_at:Date.now()+3600000})});
 const oldServer=await mockServer(page,{url:previous.url}),newServer=await mockServer(page);
 await page.goto('');const dialog=await openDialog(page);
 await expect(dialog.locator('.sync-status')).toContainText('동기화됨');
 await expect(dialog).toContainText('다른 서버의 연결 설정');
 expect(newServer.calls).toEqual([]);expect(oldServer.calls.length).toBeGreaterThan(0);
 await dialog.getByRole('button',{name:'ATLAS NOTE 기본 서버로 전환'}).click();
 await expect(dialog.locator('.sync-status')).toContainText('로그인 필요');
 await expect(dialog).toContainText('서버가 기본 설정되어 있습니다');
 expect(await page.evaluate(key=>localStorage.getItem(key),sessionKey)).toBeNull();
 expect(await page.evaluate(()=>localStorage.getItem('thinking-ctci-1.4-draft'))).toBe(localRecords['thinking-ctci-1.4-draft']);
 expect(newServer.calls).toEqual([]);
});

test('corrupt settings fall back safely; privileged API keys are not accepted as public config',async({page})=>{
 const serviceJWT='e30.'+Buffer.from(JSON.stringify({role:'service_role'})).toString('base64url')+'.test';
 expect(parseCloudConfig({url:siteSupabase.url,key:'sb_secret_do_not_accept'})).toBeNull();
 expect(parseCloudConfig({url:siteSupabase.url,key:serviceJWT})).toBeNull();
 expect(parseCloudConfig(siteSupabase)).toEqual(siteSupabase);
 await seed(page,{[settingsKey]:'{"url":123,"key":null}','unrelated-value':'still here'});
 await page.goto('');const dialog=await openDialog(page);
 await expect(dialog.locator('.sync-status')).toContainText('로그인 필요');
 await expect(dialog).toContainText('서버가 기본 설정되어 있습니다');
 await expect(dialog.locator('input')).toHaveCount(0);
 expect(await page.evaluate(()=>localStorage.getItem('unrelated-value'))).toBe('still here');
});

const mathReview='atlas-math-review-v1', mathEngine='atlas-math-engine-v1';
const mockLogin=()=>JSON.stringify({access_token:oldToken,refresh_token:'mock-refresh',expires_at:Date.now()+3600000});

test('게임 수학은 두 기기에서 예전 복습 답안을 합치고 엔진 선택, 오답 초기화와 새 답을 주고받는다',async({page,browser,isMobile})=>{
 const server=await mockServer(page);
 await seed(page,{[sessionKey]:mockLogin(),[mathEngine]:'"godot"',
  [mathReview]:JSON.stringify({'game-math-49':1,'part-6':0})});
 await page.goto('game-math/51/');
 await expect.poll(()=>server.remote.get(mathReview+':part-6')).toBe('0');
 expect(server.remote.get(mathReview+':game-math-49')).toBe('1');
 expect(server.remote.get(mathEngine)).toBe('"godot"');
 const other=await browser.newContext({serviceWorkers:'block',viewport:isMobile?{width:1440,height:1000}:{width:390,height:844}});
 try{
  const second=await other.newPage();
  await mockServer(second,{shared:server.remote});
  await seed(second,{[sessionKey]:mockLogin(),[mathEngine]:'"unity"',
   [mathReview]:JSON.stringify({'game-math-51':0,'part-6':2})});
  await second.goto(page.url());
  await expect(second.getByRole('button',{name:'Godot 4 GDScript'})).toHaveAttribute('aria-pressed','true');
  await expect.poll(()=>server.remote.get(mathReview+':game-math-51')).toBe('0');
  await second.getByRole('button',{name:'파트 복습'}).click();
  const review=second.locator('.gm-tool');
  await expect(review.getByRole('button',{name:'49강 ✓'})).toBeVisible();
  await review.getByRole('button',{name:'오답 다시 풀기 (1)'}).click();
  await expect.poll(()=>server.remote.get(mathReview+':part-6')).toBe('null');
  await second.getByRole('button',{name:'Unity C#'}).click();
  await expect.poll(()=>server.remote.get(mathEngine)).toBe('"unity"');
  await page.evaluate(()=>window.dispatchEvent(new Event('focus')));
  await expect(page.getByRole('button',{name:'Unity C#'})).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'파트 복습'}).click();
  const first=page.locator('.gm-tool');
  await expect(first.getByRole('button',{name:'51강 ✓'})).toBeVisible();
  await first.getByRole('button',{name:'종합 문제',exact:true}).click();
  await expect(first.getByRole('status')).toBeEmpty();
  await first.getByRole('button',{name:'상대 이동 구간의 충돌 검사'}).click();
  await expect.poll(()=>server.remote.get(mathReview+':part-6')).toBe('2');
  await second.evaluate(()=>window.dispatchEvent(new Event('online')));
  await expect(review.getByRole('status')).toContainText('정답이에요');
  await review.getByRole('button',{name:'이 파트 다시 풀기'}).click();
  await expect.poll(()=>server.remote.get(mathReview+':game-math-49')).toBe('null');
  await page.reload();
  await expect.poll(()=>page.evaluate(key=>localStorage.getItem(key),mathReview)).toBe('{}');
  expect(server.remote.get(mathReview+':part-6')).toBe('null');
  expect(server.remote.has(mathReview)).toBe(false);
 }finally{await other.close();}
});

test('게임 수학 전송 실패 후 다른 기기의 답을 유지하며 재연결하고 미전송 값만 올린다',async({page})=>{
 const options={failWrites:true};
 const {remote}=await mockServer(page,options);
 await seed(page,{[sessionKey]:mockLogin()});
 await page.goto('game-math/51/');
 await page.getByRole('button',{name:'파트 복습'}).click();
 await page.locator('.gm-tool').getByRole('button',{name:'−3 m/s',exact:true}).click();
 await page.getByRole('button',{name:'Godot 4 GDScript'}).click();
 const dialog=await openDialog(page);
 await expect(dialog.locator('.sync-status')).toContainText('동기화 실패');
 expect(remote.size).toBe(0);
 remote.set(mathReview+':game-math-51','0');
 options.failWrites=false;
 await page.evaluate(()=>window.dispatchEvent(new Event('online')));
 await expect(dialog.locator('.sync-status')).toContainText('동기화됨');
 expect(remote.get(mathEngine)).toBe('"godot"');
 expect(remote.get(mathReview+':game-math-49')).toBe('1');
 expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!),mathReview)).toEqual({'game-math-49':1,'game-math-51':0});
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('atlas-cloud-pending-v1')!))).toEqual({});
});

test('library keeps account records across workspaces, close-all and a second device',async({page,browser,isMobile})=>{
 const key='atlas-library-bookmarks-v1';
 const server=await mockServer(page);
 await seed(page,{...localRecords,[sessionKey]:mockLogin(),[mathEngine]:'"godot"',[mathReview]:'{"game-math-49":1}'});
 await page.goto('game-math/?library=1');
 await expect(page.getByRole('button',{name:'Godot 4 GDScript'})).toHaveAttribute('aria-pressed','true');
 await expect.poll(()=>server.remote.get(mathReview+':game-math-49')).toBe('1');
 await page.locator('.readbar button[aria-label$="북마크"]').click();
 await expect.poll(()=>server.remote.get(key)).toBe('["/game-math/"]');
 await page.getByRole('button',{name:'전체 닫기',exact:true}).click();
 await expect(page.locator('.workspace-tab')).toHaveCount(3);
 const after=await page.evaluate(()=>({...localStorage}));
 for(const [k,value] of Object.entries(localRecords))expect(after[k]).toBe(value);
 const secondContext=await browser.newContext({serviceWorkers:'block',viewport:isMobile?{width:1440,height:950}:{width:390,height:844}});
 try{
  const second=await secondContext.newPage();
  await mockServer(second,{shared:server.remote});
  await seed(second,{[sessionKey]:mockLogin()});
  await second.goto(page.url());
  await second.getByRole('button',{name:'북마크 모아보기'}).click();
  await second.locator('.card a[data-entry="/game-math/"]').click();
  await expect(second.getByRole('button',{name:'Godot 4 GDScript'})).toHaveAttribute('aria-pressed','true');
  await expect(second.locator('.readbar button[aria-label$="북마크"]')).toHaveAttribute('aria-pressed','true');
  expect(await second.evaluate(k=>JSON.parse(localStorage.getItem(k)!)['game-math-49'],mathReview)).toBe(1);
 }finally{await secondContext.close();}
});
