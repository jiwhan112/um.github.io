import { course } from '@/lib/game-math';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, FileText, Home, Newspaper, X, XCircle } from 'lucide-react';
import { useData } from '@/lib/data';
import { cleanTitle } from '@/lib/utils';

type WorkTab = { id: string; href: string; title: string; kind: 'home'|'news'|'book'|'file'; pinned?: boolean };
const pinned: WorkTab[] = [
  {id:'/',href:'/',title:'시작',kind:'home',pinned:true},
  {id:'/daily-briefing/',href:'/daily-briefing/',title:'브리핑',kind:'news',pinned:true},
  {id:'/knowledge/',href:'/knowledge/',title:'프로그래밍',kind:'book',pinned:true}
];
const sections: Record<string,string> = {
  'daily-briefing':'데일리 브리핑','bookmarks':'북마크','archive':'전체 아카이브',
  'knowledge':'프로그래밍 학습','thinking-lab':'사고력 훈련','game-design':'게임 기획 연구실',
  'language-study':'언어 학습','ai-asset-lab':'AI 리소스 실험실','opensource-lab':'오픈소스 보관함'
};
const icon = {home:Home,news:Newspaper,book:BookOpen,file:FileText};
export function useWorkspaceTabs(){
  const location=useLocation(),navigate=useNavigate(),{catalog,articles}=useData();
  const [tabs,setTabs]=useState<WorkTab[]>(pinned);
  const strip=useRef<HTMLDivElement>(null),activeRef=useRef<HTMLAnchorElement>(null);
  const current=useMemo<WorkTab>(() => {
    const path=location.pathname.replace(/\/?$/,'/'),section=path.split('/')[1];
    const articleId=new URLSearchParams(location.search).get('article');
    const article=(section==='daily-briefing'||section==='bookmarks')&&articleId?articles.find(a=>a.id===articleId):null;
    if(article) return {id:'article:'+article.id,href:new URLSearchParams(location.search).has('library')?location.pathname+location.search:'/daily-briefing/?date='+article.date+'&article='+encodeURIComponent(article.id),title:cleanTitle(article.title),kind:'news'};
    const document=catalog.documents.find(d=>d.route===path);
    if(document)return {id:path,href:location.pathname+location.search+location.hash,title:cleanTitle(document.title),kind:'file'};
    const lesson=path.match(/^\/language-study\/(english|japanese)\/(\d+)\/$/);
    const lessonTitle=lesson?catalog.languages[lesson[1] as 'english'|'japanese'].find(m=>Number(m.id)===Number(lesson[2]))?.title:undefined;
    const math=course.find(ch=>ch.to===path);
    const fixedTitle=math?'수학 '+math.label+' · '+math.title:path==='/language-study/foundation/'?'일본어 기초':path.startsWith('/language-study/foundation/')?'일본어 기초 '+path.split('/')[3]:path==='/language-study/notebooks/'?'단어 노트':undefined;
    const fixed=pinned.find(t=>t.id===path);
    if(fixed&&path==='/'&&new URLSearchParams(location.hash.slice(1)).has('access_token'))return fixed;
    return {...(fixed||{id:path,title:lessonTitle||fixedTitle||sections[section]||'문서',kind:lessonTitle||fixedTitle?'book':'file'}),href:location.pathname+location.search+location.hash};
  },[location.pathname,location.search,location.hash,catalog,articles]);
  useEffect(()=>{
    setTabs(previous=>{
      const index=previous.findIndex(tab=>tab.id===current.id);
      if(index<0)return [...previous,current];
      const old=previous[index];
      return old.href===current.href&&old.title===current.title?previous:previous.map((t,i)=>i===index?{...current,pinned:old.pinned}:t);
    });
  },[current]);
  useEffect(()=>{
    const container=strip.current,active=activeRef.current;
    if(!container||!active)return;
    const c=container.getBoundingClientRect(),a=(active.parentElement||active).getBoundingClientRect();
    if(a.left<c.left)container.scrollLeft-=c.left-a.left+10;
    else if(a.right>c.right)container.scrollLeft+=a.right-c.right+10;
  },[current.id,tabs.length]);
  function close(tab:WorkTab){
    const index=tabs.findIndex(t=>t.id===tab.id);
    const next=tabs.filter(t=>t.id!==tab.id);
    setTabs(next);
    if(current.id===tab.id){
      const target=tabs[index-1]||tabs[index+1]||pinned[0];
      navigate(target.href,{state:target.kind==='news'&&target.id.startsWith('article:')?{workspaceReader:true}:null});
    }
  }
  function closeAll(){
    setTabs(previous=>previous.filter(tab=>tab.pinned));
    if(!current.pinned)navigate(tabs.find(tab=>tab.id==='/')?.href||'/');
  }
  return <nav className="workspace-tabs" aria-label="열린 문서 탭">
    <div ref={strip} className="workspace-tab-strip">
    {tabs.map(tab=>{
      const Icon=icon[tab.kind],active=tab.id===current.id;
      return <div className={'workspace-tab'+(active?' is-active':'')} key={tab.id} data-tab-id={tab.id}>
        <Link ref={active?activeRef:undefined} to={tab.href} state={tab.id.startsWith('article:')?{workspaceReader:true}:null} aria-current={active?'page':undefined} title={tab.title}><Icon size={14}/><span>{tab.title}</span></Link>
        {!tab.pinned&&<button type="button" onClick={()=>close(tab)} aria-label={tab.title+' 탭 닫기'} title="탭 닫기"><X size={13}/></button>}
      </div>;
    })}
    </div>
    <button type="button" className="workspace-close-all" disabled={!tabs.some(tab=>!tab.pinned)} onClick={closeAll} title="열린 문서 탭 전체 닫기 (기본 탭 유지)"><XCircle size={15} aria-hidden="true"/><span>전체 닫기</span></button>
  </nav>;
}
