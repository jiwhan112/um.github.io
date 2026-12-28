import { course } from '@/lib/game-math';
import { Link } from 'react-router-dom';
import { Newspaper, BookOpen, Braces, LibraryBig, FlaskConical, ArrowUpRight, ArrowRight, CheckCircle2, Gamepad2, Archive } from 'lucide-react';
import { PageHeader, Panel } from '@/components/Common';
import { useData } from '@/lib/data';
import { cleanTitle, dateLabel, asset } from '@/lib/utils';
import { keys, useStored, objectBooleans, briefingState } from '@/lib/storage';
const quick=[
 {path:'/knowledge/',title:'프로그래밍 학습',sub:'C++ · DirectX · 알고리즘',icon:LibraryBig,tone:'blue',kind:'knowledge'},
 {path:'/thinking-lab/',title:'사고력 훈련',sub:'알고리즘 · C++11',icon:Braces,tone:'violet',kind:'thinking'},
 {path:'/game-design/',title:'게임 기획 연구실',sub:'게임 시스템 · 사례 연구',icon:Gamepad2,tone:'rose',kind:'game-design'},
 {path:'/language-study/',title:'언어 학습',sub:'English · 日本語',icon:BookOpen,tone:'sky',kind:'language'},
 {path:'/ai-asset-lab/',title:'AI 리소스 실험실',sub:'생성 · 비교 · 검증',icon:FlaskConical,tone:'green',kind:'asset'},
 {path:'/opensource-lab/',title:'오픈소스 보관함',sub:'프로젝트와 자료 분석',icon:Archive,tone:'blue',kind:'opensource'}
];
export default function Dashboard(){
 const {catalog,articles}=useData(),[rv]=useStored<unknown>(keys.reading,{}),[bv]=useStored<unknown>(keys.briefing,{});const read=objectBooleans(rv),news=briefingState(bv);
 const thinking=catalog.documents.filter(d=>d.kind==='thinking').sort((a,b)=>b.date.localeCompare(a.date))[0],latest=articles[0],today=articles.filter(a=>a.date===catalog.dates[0]);
 const readingKeys=[...catalog.documents.map(d=>d.route.slice(1)),...course.map(ch=>ch.key)];
 const total=readingKeys.length,complete=readingKeys.filter(key=>read[key]).length,readCount=news.read.filter(id=>articles.some(a=>a.id===id)).length;
 const newsLink=(a:typeof latest)=>'/daily-briefing/?date='+a.date+'&article='+encodeURIComponent(a.id);
 const categories:Record<string,string>={'game-dev':'게임 개발','game-industry':'게임 소식',ai:'AI',opensource:'오픈소스'};
 const count=(kind:string)=>kind==='language'?catalog.languages.english.length+catalog.languages.japanese.length:kind==='asset'?catalog.assets.length:catalog.documents.filter(d=>d.kind===kind).length;
 return <div className="page dashboard studio-dashboard">
  <PageHeader eyebrow="ATLAS STUDIO / WORKSPACE" title="ATLAS Studio" description="읽고, 배우고, 실험하는 개인 작업 공간. 탐색기와 문서 탭으로 필요한 자료를 바로 열어 보세요."/>
  <div className="studio-status"><span><i/>오늘의 브리핑 <b>{today.length}건</b></span><span>학습 문서 <b>{total}개</b></span><span>읽은 기사 <b>{readCount}건</b></span><span>북마크 <b>{news.saved.length}건</b></span></div>
  <div className="studio-dashboard-grid">
   <section className="studio-start-panel">
    <div className="section-heading"><div><span className="eyebrow">START</span><h2>시작하기</h2></div><Link to="/archive/">전체 자료 <ArrowRight size={14}/></Link></div>
    <div className="quick-grid">{quick.map(({path,title,sub,icon:Icon,tone,kind})=><Link className="quick-card" to={path} key={path}><span className={'icon-tile '+tone}><Icon size={19}/></span><div><strong>{title}</strong><small>{sub} · {count(kind)}개</small></div><ArrowUpRight className="quick-arrow" size={14}/></Link>)}</div>
    <div className="section-heading"><div><span className="eyebrow">NEWS / {catalog.dates[0]||''}</span><h2>최근 등록된 기사</h2></div><Link to="/daily-briefing/">전체 기사 <ArrowRight size={14}/></Link></div>
    <div className="studio-news-list">{today.map(a=><Link key={a.id} to={newsLink(a)} state={{workspaceReader:true,workspaceOpenArticle:true}}><div><div className="studio-news-meta"><span className={'category-tag '+a.category}>{categories[a.category]||a.category}</span><span>{a.depth==='brief'?'빠른 요약':'심층 해설'}</span>{news.read.includes(a.id)&&<span className="read-label">읽음</span>}</div><strong>{cleanTitle(a.title)}</strong></div><ArrowUpRight size={15}/></Link>)}</div>
    {thinking&&<div className="studio-task"><span className="eyebrow">THINKING CHALLENGE</span><Link to={thinking.route}><strong>{thinking.number} · {thinking.title}</strong><ArrowRight size={15}/></Link><p>{thinking.subtitle}</p></div>}
   </section>
   <aside className="studio-side">
    <Panel title="오늘의 브리핑"><Link className="featured-news" to={latest?newsLink(latest):'/daily-briefing/'} state={latest?{workspaceReader:true,workspaceOpenArticle:true}:null}><div><span className="studio-feature-icon"><Newspaper size={24}/></span><span className="badge">FEATURED</span><h3>{cleanTitle(latest?.title||'새로운 브리핑을 기다리고 있어요.')}</h3><p>{latest?.summary}</p><small>{dateLabel(latest?.date||'')}</small><span className="text-link">기사 열기 <ArrowRight size={14}/></span></div></Link></Panel>
    <Panel title="리소스 연구"><div className="mini-assets">{catalog.assets.map(a=><Link to={a.route} key={a.id}><img src={asset(a.src)} alt={a.name}/></Link>)}</div><p className="muted">판타지 포션 아이콘 · 제작 및 검증 기록</p><Link className="text-link" to="/ai-asset-lab/">리소스 갤러리 <ArrowRight size={14}/></Link></Panel>
    <Panel title="나의 학습 기록"><div className="metric-row"><span>학습 완료 문서</span><strong>{complete} / {total}</strong></div><div className="progress-track"><i style={{width:`${complete/total*100}%`}}/></div><div className="metric-row"><span>읽은 기사</span><strong>{readCount}건</strong></div><div className="metric-row"><span>저장한 기사</span><strong>{news.saved.length}건</strong></div><Link className="text-link" to="/bookmarks/"><CheckCircle2 size={15}/>저장한 자료 확인하기</Link><p className="muted">기록은 브라우저에 저장되고 연결 시 동기화됩니다.</p></Panel>
   </aside>
  </div>
 </div>;
}
