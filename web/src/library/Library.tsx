import {useState,useEffect,useRef,useMemo,useLayoutEffect,type ReactNode} from 'react'
import {Link,useLocation,useNavigate} from 'react-router-dom'
import {Menu,Cloud} from 'lucide-react'
import {useData,useResource} from '@/lib/data'
import {useStored,keys,objectBooleans,briefingState} from '@/lib/storage'
import {lessonProgress} from '@/lib/language-progress'
import {foundationSchema,foundationProgress} from '@/lib/japanese-foundation'
import {Icon,Art} from './Art'
import {Reader} from './Reader'
import {buildIndex,results,categories,destinations,kinds,tags,type Entry} from './catalog'
import {libraryURL,filtersFrom,defaults,type FiltersState as State} from './routes'

type Change=(data:Partial<State>,replace?:boolean)=>void
type Common={s:State;change:Change}
type Click={open:(e:Entry)=>void;save:(id:string)=>void;stars:Set<string>}
const catIcons=['code','math','puzzle','game','lab','lang','news','box']
const meta=(e:Entry)=>categories[e.cat]+'　·　'+(e.unit||kinds[e.kind])
function Button({title,icon,on,click,children}:{title:string;icon:string;on?:boolean;click:()=>void;children?:React.ReactNode}){
 return <button aria-label={title} title={title} aria-pressed={on} onClick={click}><Icon name={icon} fill={on&&icon==='bookmark'}/>{children}</button>
}
function Mark({e,save,stars}:{e:Entry}&Pick<Click,'save'|'stars'>){
 return <Button title={e.title+' 북마크'} on={stars.has(e.id)} click={()=>save(e.id)} icon="bookmark"/>
}
function Filters({s,change,counts}:Common&{counts:number[]}){
 return <div className="filters">
  <h3>카테고리</h3>
  {['',...categories].map((c,i)=><button className="cat" key={c} aria-pressed={s.cat===c} onClick={()=>change({cat:s.cat===c?'':c})}><Icon name={catIcons[i-1]||'all'}/>{c||'전체 자료'}<small>{counts[i]}</small></button>)}
  <h3>콘텐츠 유형</h3>
  {kinds.map(k=><button className="kind" key={k} aria-pressed={s.kind===k} onClick={()=>change({kind:k===s.kind?'':k})}><span>{s.kind===k&&<Icon size={13} name="check"/>}</span>{k}</button>)}
  <h3>태그</h3>
  <div className="tags">{tags.map(t=><button key={t} aria-pressed={t===s.tag} onClick={()=>change({tag:t===s.tag?'':t})}>{t}</button>)}</div>
  <h3>학습 공간</h3>
  <nav aria-label="작업 공간 메뉴" className="shortcuts">
   {categories.map((c,i)=><Link to={destinations[i]} key={c}>{c}<Icon name="open" size={14}/></Link>)}
   <Link to="/language-study/?view=review">언어 복습</Link>
   <Link to="/language-study/notebooks/">단어 노트</Link>
   <Link to="/?workspace=studio">기존 대시보드</Link>
  </nav>
 </div>
}
const clear={q:'',kind:'',cat:'',tag:'',star:''}
function Chips({s,change}:Common){
 const fields=(Object.keys(clear) as (keyof typeof clear)[]).filter(k=>s[k])
 return fields.length?<div className="chips">{fields.map(k=><button key={k} onClick={()=>change({[k]:''})}>{k==='star'?'북마크':k==='q'?'검색 “'+s[k]+'”':s[k]}<Icon name="x" size={14}/></button>)}<button onClick={()=>change(clear)}>초기화</button></div>:null
}
function Sort({s,change}:Common){
 return <label className="sort"><select aria-label="정렬" value={s.sort} onChange={e=>change({sort:e.target.value})}><option value="">최신순</option><option value="old">오래된순</option><option value="title">제목순</option></select><Icon name="down" size={15}/></label>
}
function Feature({index,set,open,recommended}:{index:number;set:(n:number)=>void;recommended:Entry[]}&Pick<Click,'open'>){
 const e=recommended[index]
 return <section className="feature" aria-label="추천 자료">
  <Art art={e.art} wide/>
  <div className="lead"><small><i/>추천 자료<span>/</span>{categories[e.cat]}</small>
  <h2><button onClick={()=>open(e)}>{e.title}</button></h2><p>{e.desc}</p>
  <button className="read" onClick={()=>open(e)}>자료 읽기 <Icon name="arrow" size={17}/></button></div>
  <div className="pager"><span>0{index+1} <em>/ 03</em></span><Button title="이전 추천" icon="prev" click={()=>set((index+2)%3)}/><Button title="다음 추천" icon="forward" click={()=>set((index+1)%3)}/></div>
 </section>
}
function Card({e,open,save,stars,s,done}:{e:Entry;s:State;done:boolean}&Click){
 return <article className="card">
  <Art art={e.art}/><div className="copy"><div className="meta">{meta(e)}</div>
  <h2><Link data-entry={e.id} to={libraryURL(e.id,s)} onClick={ev=>{if(!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey){ev.preventDefault();open(e)}}}>{e.title}</Link></h2>
  {s.view==='list'&&<p>{e.desc}</p>}
  <div className="date">{e.date.replace(/-/g,'.')} <span>·</span> {done?(e.news?'읽음':'학습 완료'):kinds[e.kind]}</div></div>
  <Mark {...{e,stars,save}}/>
 </article>
}
function Rail({s,rows,change,open,scroll,id}:{rows:Entry[];scroll:React.MutableRefObject<number>;id:string}&Common&Pick<Click,'open'>){
 const rail=useRef<HTMLDivElement>(null)
 useLayoutEffect(()=>{
  const el=rail.current!
  if(scroll.current)el.scrollTop=scroll.current
  else {const a=el.querySelector<HTMLElement>('[aria-current]');if(a)el.scrollTop=Math.max(0,a.offsetTop-el.clientHeight/2)}
 },[])
 return <aside className="rail"><div className="line"><b>자료 목록 <small>{rows.length}</small></b><Sort {...{s,change}}/></div>
 <Chips {...{s,change}}/>
 {!rows.length&&<div className="empty" role="status">일치하는 자료가 없어요.<button onClick={()=>change(clear)}>초기화</button></div>}
 <div ref={rail} className="rail-scroll" onScroll={e=>scroll.current=e.currentTarget.scrollTop}>
 {rows.map(e=><button className="item" key={e.id} aria-current={id===e.id?'page':undefined} onClick={()=>open(e)}><span>{meta(e)}</span>{e.title}</button>)}
 </div></aside>
}
function Split({value,min,max,label,resize}:{value:number;min:number;max:number;label:string;resize:(v:number)=>void}){
 const origin=useRef(0)
 const set=(n:number)=>resize(Math.round(Math.min(max,Math.max(min,n))))
 return <div className="split" role="separator" aria-label={label} aria-orientation="vertical" tabIndex={0} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value}
  onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);origin.current=value-e.clientX}}
  onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))set(origin.current+e.clientX)}}
  onKeyDown={e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();set(e.key==='Home'?min:e.key==='End'?max:value+(e.key==='ArrowRight'?16:-16))}}}/>
}
const strings=(v:unknown)=>Array.isArray(v)?v.filter((x):x is string=>typeof x==='string'):[]
const toggle=(v:unknown,id:string)=>strings(v).includes(id)?strings(v).filter(x=>x!==id):[...strings(v),id]
const positions=new Map<string,{top:number;page:number;slide:number}>()

export function Library({children,tabs:tabStrip,menu,sync}:{children:ReactNode;tabs:ReactNode;menu:()=>void;sync:()=>void}){
 const {catalog,articles}=useData()
 const foundation=useResource('data/atlas/japanese-foundation.json',foundationSchema)
 const entries=useMemo(()=>buildIndex(catalog,articles,foundation.data),[catalog,articles,foundation.data])
 const loc=useLocation(),navigate=useNavigate()
 const s=useMemo(()=>filtersFrom(loc.search),[loc.search])
 const query=libraryURL('/',s)
 const [news,setNews]=useStored<unknown>(keys.briefing,null)
 const [design,setDesign]=useStored<unknown>(keys.gameDesignBookmarks,null)
 const [other,setOther]=useStored<unknown>(keys.libraryBookmarks,null)
 const [readingRecord]=useStored<unknown>(keys.reading,{})
 const [language]=useStored<unknown>(keys.language,{})
 const read=objectBooleans(readingRecord),brief=briefingState(news)
 const stars=useMemo(()=>new Set([...strings(design),...strings(other),...entries.filter(x=>x.news&&brief.saved.includes(x.news)).map(x=>x.id)]),[design,other,entries,news])
 const {rows,counts}=useMemo(()=>results(entries,s,stars),[s,entries,stars])
 const article=new URLSearchParams(loc.search).get('article')
 const e=entries.find(x=>x.news?loc.pathname==='/daily-briefing/'&&x.news===article:x.id===loc.pathname)
 const reading=loc.pathname!=='/'
 const done=(x:Entry)=>x.news?brief.read.includes(x.news):x.lesson?lessonProgress(language,...x.lesson).done:x.foundation?foundationProgress(objectBooleans(language),x.foundation).done:!!read[x.id.slice(1)]
 const recommended=[entries[0],entries[48],entries[86]]
 const [slide,setSlide]=useState(positions.get(query)?.slide||0)
 const [page,setPage]=useState(positions.get(query)?.page||1)
 const [width,setWidth]=useState(innerWidth), [lw,left]=useState(252),[mw,mid]=useState(310)
 const [hideNav,toggleNav]=useState(false),[hideList,toggleList]=useState(false)
 const [notice,notify]=useState('')
 const search=useRef<HTMLInputElement>(null),dialog=useRef<HTMLDialogElement>(null),gallery=useRef<HTMLDivElement>(null),railPosition=useRef(0),last=useRef('')
 const narrow=width<1100,cell=width<720
 const showNav=!narrow&&(!hideNav||!reading),showList=!cell&&!hideList&&reading
 const l=Math.min(lw,Math.round(width*.25)),maxMid=Math.min(440,width-(showNav?l:0)-(narrow?445:515)),m=Math.min(mw,maxMid,narrow?Math.round(width*.34):mw)
 const change:Change=(data,replace=false)=>{
  // BrowserRouter writes the URL before React commits the next render. Preserve rapid, consecutive changes.
  const next={...filtersFrom(window.location.search),...data}
  const to=libraryURL(reading&&e&&Object.keys(data).length===1&&'sort' in data?e.id:'/',next)
  if(libraryURL('/',next)!==query)railPosition.current=0
  navigate(to,{replace})
 }
 // Avoid overwriting Korean IME composition with a pending router render.
 useLayoutEffect(()=>{
  if(search.current&&loc.search===window.location.search&&search.current.value!==s.q)search.current.value=s.q
 },[loc.search,s.q])
 const go=()=>navigate(query)
 function remember(){
  if(positions.size>=60&&!positions.has(query))positions.delete(positions.keys().next().value!)
  positions.set(query,{top:gallery.current?.scrollTop||0,page,slide})
 }
 function open(x:Entry){
  if(!reading){remember();railPosition.current=0}
  if(x.news&&!brief.read.includes(x.news)){
   const id=x.news
   if(!setNews((v:unknown)=>{const b=briefingState(v);return {...b,read:[...new Set([...b.read,id])]}}))notify('읽음 표시를 저장하지 못했어요.')
  }
  if(e?.id!==x.id)navigate(libraryURL(x.id,s))
 }
 function save(id:string){
  const item=entries.find(x=>x.id===id)!
  const ok=item.news?setNews((v:unknown)=>{const b=briefingState(v);return {...b,saved:toggle(b.saved,item.news!)}})
   :item.cat===3?setDesign((v:unknown)=>toggle(v,id)):setOther((v:unknown)=>toggle(v,id))
  notify(ok?'':'북마크를 저장하지 못했어요.')
 }
 useEffect(()=>{
  const size=()=>setWidth(innerWidth)
  const key=(ev:KeyboardEvent)=>{
   if(dialog.current?.open||document.querySelector('[role="dialog"]'))return
   if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();search.current?.focus();search.current?.select()}
   if(ev.key==='Escape'&&reading&&!ev.defaultPrevented&&!document.activeElement?.matches('input,textarea,select,[contenteditable]'))go()
  }
  addEventListener('resize',size);addEventListener('keydown',key)
  return()=>{removeEventListener('resize',size);removeEventListener('keydown',key)}
 },[reading,query])
 useLayoutEffect(()=>{
  if(reading){last.current=e?.id||'';return}
  const pos=positions.get(query)
  setPage(pos?.page||1);setSlide(pos?.slide||0)
  const view=gallery.current!
  view.scrollTop=pos?.top||0
  if(last.current&&document.activeElement===document.body){
   const a=Array.from(view.querySelectorAll<HTMLElement>('[data-entry]')).find(n=>n.dataset.entry===last.current)
   ;(a||view.querySelector<HTMLElement>('.lead h2 button'))?.focus({preventScroll:true})
  }
  last.current=''
 },[reading,e?.id,query])
 useLayoutEffect(()=>{if(!reading&&gallery.current)gallery.current.scrollTop=positions.get(query)?.top||0},[query,page,reading,foundation.data])
 const props={s,change},actions={open,stars,save}
 const filtered=!!(s.star||s.cat||s.kind||s.tag||s.q.trim())
 const reset=()=>change({...clear,sort:''})
 const cards=filtered?rows:rows.filter(x=>x!==recommended[slide])
 const related=e?rows.filter(x=>x.cat===e.cat&&x!==e).slice(0,3):[]
 return <div className="app-shell atlas-root" data-framework="react" data-theme="dark"><a className="skip-link" href="#main-content">본문으로 바로가기</a><div className={'atlas-ui'+(reading?' reading':'')}>
  <header className="atlas-header">
   <div className="atlas-brand"><button className="menu-toggle" aria-label="사이트 메뉴 열기" onClick={menu}><Menu size={19}/></button><button aria-label="ATLAS NOTE 홈" onClick={()=>change(defaults)}><svg width="30" height="29" viewBox="0 0 32 30" aria-hidden="true" fill="currentColor"><path d="M0 26 13 3h7L7 26zm11 0 11-19 4 7-7 12zm12 0 5-9 4 9z"/></svg>ATLAS NOTE</button></div>
   <label className="search"><Icon name="search" size={20}/><input ref={search} type="search" aria-label="통합 검색" placeholder="제목, 주제, 태그 검색" defaultValue={s.q} onChange={ev=>change({q:ev.target.value},!!filtersFrom(window.location.search).q&&!reading)}/><kbd>Ctrl K</kbd></label>
   <div className="tools">
    <button onClick={sync} aria-label="기록 동기화" title="기록 동기화"><Cloud size={19}/><span>기록 동기화</span></button>
    {narrow&&<Button title="필터 열기" icon="filter" click={()=>dialog.current?.showModal()}><span>필터</span></Button>}
    <Button title="북마크 모아보기" icon="bookmark" on={!!s.star} click={()=>change({star:s.star?'':'1'})}><span>북마크</span>{!!stars.size&&<small>{stars.size}</small>}</Button>
    {!reading?<div className="switch"><Button title="그리드 보기" icon="all" on={!s.view} click={()=>change({view:''})}/><Button title="목록 보기" icon="list" on={s.view==='list'} click={()=>change({view:'list'})}/></div>:
     <div className="switch">{!narrow&&<Button title={showNav?'탐색 패널 접기':'탐색 패널 열기'} icon="panel" on={showNav} click={()=>toggleNav(!hideNav)}/>}{!cell&&<Button title={showList?'목록 패널 접기':'목록 패널 열기'} icon="list" on={showList} click={()=>toggleList(!hideList)}/>}</div>}
   </div>
  </header>
  {tabStrip}
  {notice&&<div role="status">{notice}</div>}
  <main id="main-content">
   {showNav&&<><aside className="nav sidebar" style={{width:reading?l:252}}><Filters {...props} counts={counts}/></aside>{reading&&<Split value={l} min={210} max={Math.min(330,Math.round(width*.25))} resize={left} label="탐색 너비"/>}</>}
   {!reading&&<div className="gallery" ref={gallery} onScroll={remember}>
    <div className="wrap">
    {foundation.error&&<p role="alert">일본어 기초 교재 목록을 불러오지 못했어요. <Link to="/language-study/foundation/">교재 열기</Link></p>}
    {!filtered&&<Feature recommended={recommended} index={slide} set={setSlide} open={open}/>}
    <div className="line heading"><h1>{s.star?'북마크':filtered?'검색 결과':'라이브러리'} <small aria-live="polite">{rows.length}</small></h1><Sort {...props}/></div>
    <Chips {...props}/>
    {rows.length?<><div className={'cards'+(s.q?' atlas-results':'')+(s.view?' rows':'')}>{cards.slice(0,page*24).map(x=><Card key={x.id} e={x} done={done(x)} s={s} {...actions}/>)}</div>
     {cards.length>page*24&&<button className="more" onClick={()=>{remember();setPage(page+1)}}>더 보기　{page*24} / {cards.length}<Icon name="down"/></button>}</>:
    <div className="empty" role="status"><Icon name="search" size={30}/><h2>{s.star&&!stars.size?'아직 북마크가 없어요':'일치하는 자료가 없어요'}</h2><p>다른 키워드나 필터를 사용해 보세요.</p><button onClick={reset}>전체 자료 보기</button></div>}
    </div>
   </div>}
   {showList&&<><div className="middle" style={{width:m}}><Rail key={query} id={e?.id||''} {...props} {...{rows,open,scroll:railPosition}}/></div><Split value={m} min={224} max={narrow?Math.min(maxMid,Math.round(width*.34)):maxMid} resize={mid} label="목록 너비"/></>}
   {reading&&<Reader key={loc.pathname+(article||'')} back={go}
    bookmark={e&&<Mark {...{e,stars,save}}/>}
    related={related.length>0&&<section className="atlas-related"><h2>관련 자료</h2>{related.map(x=><button key={x.id} onClick={()=>open(x)}>{x.title}<Icon name="arrow"/></button>)}</section>}>
    {e||loc.pathname.startsWith('/language-study/foundation/')?children:<div role="alert" className="empty">자료를 찾을 수 없어요. <button onClick={go}>목록으로</button></div>}
   </Reader>}
  </main>
  <dialog ref={dialog} aria-label="자료 필터" onClick={ev=>{if(ev.target===ev.currentTarget)dialog.current?.close()}}>
   <div><div className="line"><b>필터</b><Button title="필터 닫기" icon="x" click={()=>dialog.current?.close()}/></div>
    <Filters {...props} counts={counts}/><footer><button onClick={reset}>초기화</button><button className="read" onClick={()=>dialog.current?.close()}>결과 {rows.length}개 보기</button></footer>
   </div>
  </dialog></div>
 </div>
}
