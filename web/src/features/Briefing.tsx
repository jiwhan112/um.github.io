import { useEffect, useMemo, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { useWorkspaceExplorer } from '@/components/WorkspaceExplorer';
import { Bookmark, Check, Search, ChevronLeft, ChevronRight, ArrowUpRight, ArrowLeft } from 'lucide-react';
import { useData } from '@/lib/data';
import { keys, briefingState, useStored } from '@/lib/storage';
import { cleanTitle, dateLabel } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Empty } from '@/components/Common';
import { Blocks } from '@/components/Content';
import type { Article } from '@/lib/types';
const categories:Record<string,string>={'all':'전체','game-dev':'게임 개발 · 엔진','game-industry':'게임 산업',ai:'AI · 에이전트',opensource:'오픈소스 · 자료'};
const newCategories:Record<string,string>={...categories,ai:'AI','game-dev':'게임 개발 · 기술','game-industry':'게임 전반 이슈'};
const newCategoryOptions=['all','ai','game-dev','game-industry'];
const storageError='저장할 수 없습니다. 브라우저의 저장소 설정을 확인해 주세요.';
function ArticleReader({article:a,onBack,state,toggle,notice}:{article:Article;onBack:()=>void;state:ReturnType<typeof briefingState>;toggle:(type:'saved'|'read')=>void;notice:string}){
 return <article className="article-reader"><Button className="reader-back" variant="ghost" size="sm" onClick={onBack}><ArrowLeft/>기사 목록</Button><header className="article-heading"><div className="flex flex-wrap items-center gap-2"><span className={'category-tag '+a.category}>{(a.date>='2026-10-19'?newCategories:categories)[a.category]||a.category}</span>{a.date>='2026-10-19'&&<span className="muted">{a.depth==='brief'?'빠른 요약':'심층 해설'}</span>}<time>{dateLabel(a.date)}</time><Button className="article-read-toggle" size="sm" variant={state.read.includes(a.id)?'secondary':'outline'} aria-pressed={state.read.includes(a.id)} onClick={()=>toggle('read')}><Check/>{state.read.includes(a.id)?'읽음 완료':'읽음 표시'}</Button></div><h1>{cleanTitle(a.title)}</h1><p>{a.source}{a.published&&' · 발표 '+a.published}</p></header><Tabs key={a.id} defaultValue={a.depth==='brief'?'short':'easy'}><TabsList aria-label="읽기 방식">{a.depth!=='brief'&&<TabsTrigger value="easy">쉽게 설명</TabsTrigger>}<TabsTrigger value="short">{a.depth==='brief'?'빠른 요약':'간단 요약'}</TabsTrigger>{a.blocks.length>0&&<TabsTrigger value="original">보관 전문</TabsTrigger>}</TabsList><TabsContent value="easy"><div className="prose article-prose"><span className="eyebrow">01 / 무슨 소식인가요?</span><h2>먼저, 쉽게 이해하기</h2><p>{a.easy}</p>{a.technical&&<><span className="eyebrow">02 / 기술 배경</span><h2>어떻게 작동하나요?</h2><p>{a.technical}</p></>}{(a.developer||a.importance)&&<><span className="eyebrow">03 / 개발자 관점</span><h2>개발 업무와 연결하면</h2>{a.developer&&<p>{a.developer}</p>}{a.importance&&a.importance!==a.developer&&<p>{a.importance}</p>}</>}{a.blocks.length>0&&<p className="muted">과거 브리핑의 전체 설명과 코드·도표는 보관 전문 탭에 있습니다.</p>}</div></TabsContent><TabsContent value="short"><div className="prose"><span className="eyebrow">QUICK RECAP</span><h2>핵심만 빠르게</h2><ol className="summary-list">{a.short.map((s,i)=><li key={i}>{s}</li>)}</ol></div></TabsContent><TabsContent value="original"><div className="prose"><Blocks blocks={a.blocks}/></div></TabsContent></Tabs><div className="source-links"><span className="eyebrow">원문 · 참고 자료</span>{a.links.map(l=><a href={l.url} key={l.url} target="_blank" rel="noopener noreferrer">{l.label}<ArrowUpRight size={14}/></a>)}{!a.links.length&&<p className="muted">이 보관 기사에는 직접 출처 링크가 남아 있지 않습니다.</p>}</div><footer className="article-actions"><Button size="sm" variant={state.saved.includes(a.id)?'default':'outline'} aria-pressed={state.saved.includes(a.id)} onClick={()=>toggle('saved')}><Bookmark/>{state.saved.includes(a.id)?'북마크됨':'북마크'}</Button><small className="muted">현재 브라우저에 저장</small></footer>{notice&&<p role="alert" className="notice">{notice}</p>}</article>;
}
export default function Briefing({bookmarks=false}:{bookmarks?:boolean}){
 const {catalog,articles}=useData(),[params,setParams]=useSearchParams(),[raw,set]=useStored<unknown>(keys.briefing,{}),state=briefingState(raw),[mobileReader,setMobileReader]=useState(false);
 const explorer=useWorkspaceExplorer(),location=useLocation();
 useEffect(()=>{if(location.state?.workspaceReader)setMobileReader(true);},[location.key,location.state]);
 const [opened,setOpened]=useState<Article|null>(null),[notice,setNotice]=useState('');
 const view=params.get('view')||'daily',date=params.get('date')||catalog.dates[0]||'',category=params.get('category')||'all',query=params.get('q')||'',onlySaved=bookmarks||params.get('saved')==='1',unread=params.get('unread')==='1';
 function update(values:Record<string,string>){setOpened(null);setNotice('');const next=new URLSearchParams(params);if(!('article' in values))next.delete('article');for(const [key,value]of Object.entries(values)){if(value)next.set(key,value);else next.delete(key);}setParams(next,{replace:true});}
 const filtered=useMemo(()=>articles.filter(a=>(bookmarks||view==='all'||a.date===date)&&(category==='all'||a.category===category||(category==='game-dev'&&a.category==='opensource'))&&(!onlySaved||state.saved.includes(a.id))&&(!unread||!state.read.includes(a.id))&&(!query||[a.title,a.summary,a.easy,a.technical,a.developer,a.source,...(a.tags||[])].join(' ').toLocaleLowerCase().includes(query.toLocaleLowerCase()))),[articles,bookmarks,view,date,category,onlySaved,unread,query,raw]);
 const ordered=filtered; // Preserve date:index order and existing bookmark/read selections.
 const articleId=params.get('article');
 // Keep an explicitly opened article visible after it leaves the unread list.
 const selected=params.get('library')==='1'?articles.find(a=>a.id===params.get('article')):(unread&&opened?.id===articleId?opened:null)||ordered.find(a=>a.id===articleId)||ordered[0],index=catalog.dates.indexOf(date);
 function openArticle(article:Article){
  update({article:article.id});
  setOpened(article);
  setMobileReader(true);
  window.scrollTo({top:0,behavior:'instant'});
  if(!state.read.includes(article.id)){
   const ok=set((old:unknown)=>{const current=briefingState(old);return current.read.includes(article.id)?current:{...current,read:[...current.read,article.id]};});
   setNotice(ok?'':storageError);
  }
 }
 // Only explicit dashboard/search navigation carries this one-shot flag; plain URLs and reloads remain read-only.
 useEffect(()=>{if(location.state?.workspaceOpenArticle&&articleId){const article=articles.find(a=>a.id===articleId);if(article)openArticle(article);}},[location.key]);
 function toggleArticle(type:'saved'|'read'){
  if(!selected)return;
  const id=selected.id;
  const ok=set((old:unknown)=>{const current=briefingState(old),ids=current[type];return {...current,[type]:ids.includes(id)?ids.filter(value=>value!==id):[...ids,id]};});
  setNotice(ok?'':storageError);
 }
 if(params.get('library')==='1'){
  const article=articles.find(a=>a.id===articleId);
  return article?<ArticleReader key={article.id} article={article} state={state} toggle={toggleArticle} notice={notice} onBack={()=>setParams({date})}/>:<Empty/>;
 }
 const articleList=<div className="article-list" aria-label="기사 목록">{ordered.map(a=><button key={a.id} className={'article-list-item '+(selected?.id===a.id?'is-selected':'')} aria-current={selected?.id===a.id?'true':undefined} onClick={()=>openArticle(a)}><div className="flex justify-between items-center gap-2"><small>{(a.date>='2026-10-19'?newCategories:categories)[a.category]||a.category}{a.date>='2026-10-19'?' · '+(a.depth==='brief'?'빠른 요약':'심층 해설'):''} · {a.date.slice(5).replace('-','.')}</small>{state.saved.includes(a.id)&&<Bookmark size={13}/>}</div><strong>{cleanTitle(a.title)}</strong><p>{a.summary}</p>{state.read.includes(a.id)&&<span className="read-label"><Check size={12}/>읽음</span>}</button>)}{!ordered.length&&<Empty title="조건에 맞는 기사가 없습니다." description="다른 날짜나 필터를 선택해 주세요."/>}</div>;
 const listPanel=explorer&&selected?createPortal(<><div className="explorer-article-label"><span>{bookmarks?'저장된 기사':view==='all'?'전체 날짜':date}</span><strong>{ordered.length}건</strong></div>{articleList}</>,explorer):null;
 return <div className={'page briefing-page '+(mobileReader?'show-reader ':'')+(explorer?'ide-reader-page':'')}>{listPanel}<div className="briefing-toolbar"><div><p className="eyebrow">READING ROOM</p><h1>{bookmarks?'저장한 기사':'데일리 브리핑'}</h1></div><label className="search-input"><Search size={17}/><input aria-label="기사 검색" placeholder="기사 제목, 기술, 키워드" value={query} onChange={e=>update({q:e.target.value})}/></label></div><section className="briefing-controls" aria-label="기사 탐색"><div className="flex flex-wrap items-center gap-2">{!bookmarks&&<><Button size="sm" variant={view==='daily'?'secondary':'ghost'} onClick={()=>update({view:'daily'})}>날짜별 보기</Button><Button size="sm" variant={view==='all'?'secondary':'ghost'} onClick={()=>update({view:'all'})}>전체 날짜</Button>{view==='daily'&&<div className="date-control"><Button variant="ghost" size="icon" aria-label="이전 날짜" disabled={index<0||index>=catalog.dates.length-1} onClick={()=>update({date:catalog.dates[index+1]})}><ChevronLeft/></Button><select aria-label="브리핑 날짜" value={date} onChange={e=>update({date:e.target.value})}>{catalog.dates.map(d=><option key={d} value={d}>{d}</option>)}</select><Button variant="ghost" size="icon" aria-label="다음 날짜" disabled={index<=0} onClick={()=>update({date:catalog.dates[index-1]})}><ChevronRight/></Button></div>}</>}<span className="result-count">{filtered.length}개 기사</span></div><div className="category-filters">{(date>='2026-10-19'?newCategoryOptions:Object.keys(categories)).map(id=><button key={id} aria-pressed={category===id} onClick={()=>update({category:id})}>{(date>='2026-10-19'?newCategories:categories)[id]}</button>)}</div><div className="flex flex-wrap gap-4 items-center"><label className="check-row"><input type="checkbox" checked={onlySaved} disabled={bookmarks} onChange={e=>update({saved:e.target.checked?'1':''})}/>북마크만</label><label className="check-row"><input type="checkbox" checked={unread} onChange={e=>update({unread:e.target.checked?'1':''})}/>안 읽은 기사</label><Button size="sm" variant="ghost" onClick={()=>{setOpened(null);setNotice('');setParams(bookmarks?{}:{view:'daily'});}}>필터 초기화</Button></div></section>
 {selected?<div className="reader-layout">{!explorer&&articleList}<ArticleReader key={selected.id} article={selected} state={state} toggle={toggleArticle} notice={notice} onBack={()=>{update({article:''});setMobileReader(false);}}/></div>:<Empty title="조건에 맞는 기사가 없습니다." description="다른 날짜나 필터를 선택해 주세요."/>}</div>;
}
