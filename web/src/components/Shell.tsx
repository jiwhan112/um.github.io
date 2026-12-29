import { course, gameMath, parts } from '@/lib/game-math';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Home, Newspaper, BookOpen, Braces, FlaskConical, Archive, Bookmark, Search, Menu, Sparkles, ArrowUpRight, Cloud, Check, Gamepad2, LibraryBig, PanelLeftClose, PanelLeftOpen, FolderTree, Calculator } from 'lucide-react';
import { useData } from '@/lib/data';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { cleanTitle, dateLabel } from '@/lib/utils';
import { keys, useStored, objectBooleans } from '@/lib/storage';
import { lessonProgress } from '@/lib/language-progress';
import { matchesSearchRow } from '@/lib/search';
import { startCloud } from '@/lib/cloud';
import { ThinkingSidebar } from '@/features/Thinking';
import { LearningSidebar } from '@/features/Learning';
import { SyncSettings } from './SyncSettings';
import { Library } from '@/library/Library';
import { useWorkspaceTabs } from './WorkspaceTabs';
import { WorkspaceExplorerContext, useDesktopWorkspace } from './WorkspaceExplorer';
const navigation=[{to:'/',name:'홈',icon:Home},{to:'/daily-briefing/',name:'데일리 브리핑',icon:Newspaper},{to:'/language-study/',name:'언어 학습',icon:BookOpen},{to:'/knowledge/',name:'프로그래밍 학습',icon:LibraryBig},{to:'/thinking-lab/',name:'사고력 훈련',icon:Braces},{to:'/game-design/',name:'게임 기획 연구실',icon:Gamepad2},{to:gameMath.to,name:gameMath.category,icon:Calculator},{to:'/ai-asset-lab/',name:'AI 리소스 실험실',icon:FlaskConical},{to:'/opensource-lab/',name:'오픈소스 보관함',icon:Archive}];
export function Sidebar({onNavigate,explorerOnly=false}:{onNavigate?:()=>void;explorerOnly?:boolean}){
 const {catalog}=useData(),{pathname,search}=useLocation(),[langStored]=useStored<unknown>(keys.language,{}),[readStored]=useStored<unknown>(keys.reading,{}),read=objectBooleans(readStored);
 const section=pathname.split('/')[1];const docs=catalog.documents.filter(d=>d.route.startsWith('/'+section+'/')&&d.kind!=='report');
 const language=pathname.includes('/japanese/')||(!pathname.includes('/english/')&&new URLSearchParams(search).get('language')==='japanese')?'japanese':'english';
 return <>{(!explorerOnly||!section||section==='archive')&&<><Link className="brand" to="/" onClick={onNavigate}><Sparkles/><span>ATLAS NOTE<small>LEARN · BUILD · EXPLORE</small></span></Link><div className="nav-label">WORKSPACE</div><nav aria-label="사이트 메뉴" className="site-nav">{navigation.map(({to,name,icon:Icon})=><NavLink key={to} to={to} end={to==='/'} onClick={onNavigate}><Icon size={17}/>{name}</NavLink>)}</nav><div className="nav-divider"/><nav className="site-nav" aria-label="개인 자료"><NavLink to="/bookmarks/" onClick={onNavigate}><Bookmark size={17}/>북마크</NavLink><NavLink to="/archive/" onClick={onNavigate}><Archive size={17}/>전체 아카이브</NavLink></nav></>}
 {section===gameMath.id&&<nav className="chapter-nav gm-explorer" aria-label="게임 수학 강의">
   <div className="gm-level-menu">
     {['기초','응용'].map(level=>{
       const subset=course.filter(ch=>ch.level===level);
       const resume=subset.find(ch=>!read[ch.key])??subset[0];
       return <Link key={level} onClick={onNavigate} to={resume.to}>{level} 과정 · {subset.length}강</Link>;
     })}
   </div>
   {parts.map((part,index)=>{
     const group=course.filter(ch=>ch.part===part);
     return <details key={part+pathname} open={group.some(ch=>ch.to===pathname.replace(/\/?$/,'/'))}>
       <summary>{index<5?'기초':'응용'} {index<5?index+1:index-4} · {part} <small>{group.filter(ch=>read[ch.key]).length}/{group.length}</small></summary>
       {group.map(ch=><NavLink key={ch.id} end to={ch.to} onClick={onNavigate}>
         <span className="chapter-number">{ch.label}</span><span>{ch.title}</span>
         {read[ch.key]&&<Check className="chapter-complete" size={13} aria-label="학습 완료"/>}
       </NavLink>)}
     </details>;
   })}
 </nav>}
 {section==='thinking-lab'&&<ThinkingSidebar docs={docs} onNavigate={onNavigate}/>}
 {(section==='knowledge'||section==='game-design')&&<LearningSidebar docs={docs} kind={section} onNavigate={onNavigate}/>}
 {section!=='thinking-lab'&&section!=='knowledge'&&section!=='game-design'&&docs.length>0&&<><div className="nav-label">{section==='thinking-lab'?'PROBLEMS':'DOCUMENTS'}</div><nav className="chapter-nav" aria-label="회차 목록">{docs.map(d=><NavLink key={d.id} to={d.route} onClick={onNavigate}>{d.number&&<span className="chapter-number">{d.number}</span>}<span>{cleanTitle(d.title)}</span>{read[d.route.replace(/^\//,'')]&&<Check className="chapter-complete" size={13} aria-label="학습 완료"/>}</NavLink>)}</nav></>}
 {section==='language-study'&&<><div className="nav-label">LANGUAGE</div><div className="language-switch"><Link to="/language-study/?language=english" onClick={onNavigate}>English</Link><Link to="/language-study/?language=japanese" onClick={onNavigate}>日本語</Link><Link to="/language-study/?view=review" onClick={onNavigate}>복습</Link></div><nav className="chapter-nav" aria-label="레슨 목록">{catalog.languages[language].map(m=>{const p=lessonProgress(langStored,language,m);return <NavLink key={m.id} to={`/language-study/${language}/${m.id}/`} onClick={onNavigate}><span className="chapter-number">{m.id}</span><span>{m.title}</span>{p.done&&<Check size={13} className="chapter-complete" aria-label="학습 완료"/>}</NavLink>;})}</nav></>}
 <div className="side-foot"><span className="avatar">A</span><span>나의 학습 공간<small>ATLAS NOTE · React</small></span></div></>;
}
export function SearchDialog({open,onOpenChange}:{open:boolean;onOpenChange:(value:boolean)=>void}){
 const {catalog,articles}=useData(),[query,setQuery]=useState('');
 const rows=useMemo(()=>[...catalog.documents.map(d=>({title:d.title,topic:d.topic,category:d.kind==='thinking'?'사고력':d.kind==='knowledge'?'프로그래밍':'문서',to:d.route})),...(['english','japanese'] as const).flatMap(lang=>catalog.languages[lang].map(m=>({title:m.title,category:lang==='english'?'영어':'일본어',to:`/language-study/${lang}/${m.id}/`}))),...course,...articles.map(a=>({title:cleanTitle(a.title),category:'브리핑',to:'/daily-briefing/?article='+encodeURIComponent(a.id)+'&date='+a.date}))],[catalog,articles]);
 const filtered=rows.filter(x=>matchesSearchRow(x,query)).slice(0,24);
 return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="search-dialog"><DialogTitle>학습 자료 검색</DialogTitle><DialogDescription>기사 제목, 레슨, 문제와 실험 기록을 검색합니다.</DialogDescription><label className="search-input"><Search size={17}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="검색어를 입력하세요" aria-label="통합 검색"/></label><div className="search-results">{filtered.map((row,i)=><Link to={row.to} key={i} state={row.category==='브리핑'?{workspaceReader:true,workspaceOpenArticle:true}:null} onClick={()=>onOpenChange(false)}><span className="badge">{row.category}</span><span>{row.title}</span><ArrowUpRight size={15}/></Link>)}{!filtered.length&&<p>검색 결과가 없습니다.</p>}</div></DialogContent></Dialog>;
}
export function Shell({children}:{children:ReactNode}){
 const location=useLocation(),[menu,setMenu]=useState(false),[search,setSearch]=useState(false),[sync,setSync]=useState(false),[collapsed,setCollapsed]=useState(false),[explorerTarget,setExplorerTarget]=useState<HTMLDivElement|null>(null);
 const desktop=useDesktopWorkspace();
 const tabs=useWorkspaceTabs();
 const params=new URLSearchParams(location.search);
 const library=location.pathname==='/'?params.get('workspace')!=='studio':params.get('library')==='1';
 const {catalog}=useData();const section=navigation.find(n=>n.to!=='/'&&location.pathname.startsWith(n.to));
 const briefing=location.pathname.startsWith('/daily-briefing/')||location.pathname.startsWith('/bookmarks/');
 const sectionName=section?.name||(location.pathname.startsWith('/bookmarks/')?'북마크':location.pathname.startsWith('/archive/')?'전체 아카이브':'개요');
 useEffect(()=>{startCloud();},[]);
 useEffect(()=>{document.documentElement.dataset.theme='dark';document.title=(sectionName==='개요'?'':sectionName+' | ')+'ATLAS NOTE';},[sectionName]);
 useEffect(()=>{const handler=(e:KeyboardEvent)=>{if(library)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setSearch(s=>!s);}};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler);},[library]);
 useEffect(()=>{setMenu(false);window.scrollTo({top:0,behavior:'instant'});},[location.pathname]);
 const dialogs=<><Dialog open={menu} onOpenChange={setMenu}><DialogContent className="mobile-drawer"><DialogTitle className="sr-only">사이트 메뉴</DialogTitle><DialogDescription className="sr-only">학습 페이지를 선택하세요.</DialogDescription><Sidebar onNavigate={()=>setMenu(false)}/></DialogContent></Dialog><SyncSettings open={sync} onOpenChange={setSync}/></>;
 if(library)return <><Library tabs={tabs} menu={()=>setMenu(true)} sync={()=>setSync(true)}>{children}</Library>{dialogs}</>;
 return <div className={'app-shell ide-workspace'+(desktop&&collapsed?' explorer-collapsed':'')} data-theme="dark" data-framework="react">
 <a className="skip-link" href="#main-content">본문으로 바로가기</a>
 <aside className="activity-rail" aria-label="작업 공간">
   <Link className="activity-mark" to="/" aria-label="ATLAS NOTE 홈"><Sparkles size={22}/></Link>
   <nav aria-label="작업 공간 메뉴">
    {navigation.map(({to,name,icon:Icon})=><NavLink key={to} to={to} end={to==='/'} title={name}><Icon size={20}/><span>{name.replace('데일리 ','').replace('프로그래밍 학습','프로그래밍').replace(' 연구실','').replace('AI 리소스 실험실','리소스 실험').replace(' 보관함','')}</span></NavLink>)}
    <NavLink to="/bookmarks/" title="북마크"><Bookmark size={20}/><span>북마크</span></NavLink>
    <NavLink to="/archive/" title="전체 아카이브"><Archive size={20}/><span>전체 자료</span></NavLink>
   </nav>
   <span className="rail-avatar" aria-hidden="true">A</span>
 </aside>
 <aside className="sidebar ide-explorer" aria-label="탐색기" hidden={desktop&&collapsed}>
  <div className="explorer-heading"><FolderTree size={15}/><span>EXPLORER</span><Button variant="ghost" size="icon" aria-label="탐색기 접기" onClick={()=>setCollapsed(true)}><PanelLeftClose size={16}/></Button></div>
  <div className="explorer-caption">{briefing?'기사 탐색기':sectionName==='개요'?'워크스페이스':sectionName}</div>
  {briefing?<div className="briefing-explorer-slot" ref={setExplorerTarget}/>:<Sidebar explorerOnly/>}
 </aside>
 <div className="app-frame">
  <div className="workspace-head"><header className="topbar"><div className="flex items-center gap-3">
    <Button variant="ghost" size="icon" className="mobile-menu" aria-label="사이트 메뉴 열기" onClick={()=>setMenu(true)}><Menu/></Button>
    {collapsed&&desktop&&<Button variant="ghost" size="icon" aria-label="탐색기 펼치기" onClick={()=>setCollapsed(false)}><PanelLeftOpen size={16}/></Button>}
    <Link to="/" className="breadcrumb-home">워크스페이스</Link><span className="muted">/</span><span>{sectionName}</span>
   </div><div className="flex items-center gap-4"><Button variant="outline" size="sm" className="top-search" onClick={()=>setSearch(true)}><Search/><span>학습 자료 검색</span><kbd>Ctrl K</kbd></Button><Button variant="outline" size="sm" onClick={()=>setSync(true)} className="sync-launch"><Cloud size={15}/>기록 동기화</Button><span className="revision" title="콘텐츠 버전">{dateLabel(catalog.dates[0]||'')}</span></div></header>
   {tabs}
  </div>
  <main id="main-content"><WorkspaceExplorerContext.Provider value={desktop&&!collapsed&&briefing?explorerTarget:null}>{children}</WorkspaceExplorerContext.Provider></main>
 </div>
 {dialogs}<SearchDialog open={search} onOpenChange={setSearch}/>
 </div>;
}
