import React,{useState,useRef,useEffect,useLayoutEffect} from 'react'
import {Icon,Art} from './Art'
import {entries,match,link,decode,defaults,categories,kinds,tags,type Entry,type State} from './catalog'

type Change=(data:Partial<State>,replace?:boolean)=>void
type Common={s:State;change:Change}
type Click={open:(e:Entry)=>void;save:(id:string)=>void;stars:string[]}
const catIcons=['code','math','puzzle','game','lab','lang','news','box']
const meta=(e:Entry)=>categories[e.cat]+'　·　'+(e.unit||kinds[e.kind])
function Button({title,icon,on,click,children}:{title:string;icon:string;on?:boolean;click:()=>void;children?:React.ReactNode}){
 return <button aria-label={title} title={title} aria-pressed={on} onClick={click}><Icon name={icon} fill={on&&icon==='bookmark'}/>{children}</button>
}
function Mark({e,save,stars}:{e:Entry}&Pick<Click,'save'|'stars'>){
 return <Button title={e.title+' 북마크'} on={stars.includes(e.id)} click={()=>save(e.id)} icon="bookmark"/>
}
function Filters({s,change,stars}:Common&{stars:string[]}){
 return <div className="filters">
  <h3>카테고리</h3>
  {['',...categories].map((c,i)=><button className="cat" key={c} aria-pressed={s.cat===c} onClick={()=>change({cat:s.cat===c?'':c})}><Icon name={catIcons[i-1]||'all'}/>{c||'전체 자료'}<small>{match({...s,cat:c,id:''},stars).length}</small></button>)}
  <h3>콘텐츠 유형</h3>
  {kinds.map(k=><button className="kind" key={k} aria-pressed={s.kind===k} onClick={()=>change({kind:k===s.kind?'':k})}><span>{s.kind===k&&<Icon size={13} name="check"/>}</span>{k}</button>)}
  <h3>태그</h3>
  <div className="tags">{tags.map(t=><button key={t} aria-pressed={t===s.tag} onClick={()=>change({tag:t===s.tag?'':t})}>{t}</button>)}</div>
 </div>
}
const clear={q:'',kind:'',cat:'',tag:'',star:''}
function Chips({s,change}:Common){
 const fields=(Object.keys(clear) as (keyof typeof clear)[]).filter(k=>s[k])
 return fields.length?<div className="chips">{fields.map(k=><button key={k} onClick={()=>change({[k]:''})}>{k==='star'?'북마크':s[k]}<Icon name="x" size={14}/></button>)}<button onClick={()=>change(clear)}>초기화</button></div>:null
}
function Sort({s,change}:Common){
 return <label className="sort"><select aria-label="정렬" value={s.sort} onChange={e=>change({sort:e.target.value})}><option value="">최신순</option><option value="old">오래된순</option><option value="title">제목순</option></select><Icon name="down" size={15}/></label>
}
const recommended=[0,2,3]
function Feature({index,set,open}:{index:number;set:(n:number)=>void}&Pick<Click,'open'>){
 const e=entries[recommended[index]]
 return <section className="feature" aria-label="추천 자료">
  <Art art={e.art} wide/>
  <div className="lead"><small><i/>추천 자료<span>/</span>{categories[e.cat]}</small>
  <h2><button onClick={()=>open(e)}>{e.title}</button></h2><p>{e.desc}</p>
  <button className="read" onClick={()=>open(e)}>자료 읽기 <Icon name="arrow" size={17}/></button></div>
  <div className="pager"><span>0{index+1} <em>/ 03</em></span><Button title="이전 추천" icon="prev" click={()=>set((index+2)%3)}/><Button title="다음 추천" icon="forward" click={()=>set((index+1)%3)}/></div>
 </section>
}
function Card({e,open,save,stars,s}:{e:Entry;s:State}&Click){
 return <article className="card">
  <Art art={e.art}/><div className="copy"><div className="meta">{meta(e)}</div>
  <h2><a href={link({...s,id:e.id})} onClick={ev=>{if(!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey){ev.preventDefault();open(e)}}}>{e.title}</a></h2>
  {s.view==='list'&&<p>{e.desc}</p>}
  <div className="date">{e.date.replace(/-/g,'.')} <span>·</span> {e.source?'기존 강의 발췌':'샘플'}</div></div>
  <Mark {...{e,stars,save}}/>
 </article>
}
function CardList({rows,s,...actions}:{rows:Entry[];s:State}&Click){
 const [page,setPage]=useState(1)
 return <><div className={s.view==='list'?'cards rows':'cards'}>{rows.slice(0,24*page).map(e=><Card key={e.id} {...{e,s,...actions}}/>)}</div>
 {rows.length>24*page&&<button className="more" onClick={()=>setPage(page+1)}>더 보기　{page*24} / {rows.length}<Icon name="down"/></button>}</>
}
function Rail({s,rows,change,open,scroll}:{rows:Entry[];scroll:React.MutableRefObject<number>}&Common&Pick<Click,'open'>){
 const rail=useRef<HTMLDivElement>(null)
 useLayoutEffect(()=>{
  const el=rail.current!
  if(scroll.current)el.scrollTop=scroll.current
  else {const a=el.querySelector<HTMLElement>('[aria-current]');if(a)el.scrollTop=Math.max(0,a.offsetTop-el.clientHeight/2)}
 },[])
 return <aside className="rail"><div className="line"><b>자료 목록 <small>{rows.length}</small></b><Sort {...{s,change}}/></div>
 <Chips {...{s,change}}/>
 <div ref={rail} className="rail-scroll" onScroll={e=>scroll.current=e.currentTarget.scrollTop}>
 {rows.map(e=><button className="item" key={e.id} aria-current={s.id===e.id?'page':undefined} onClick={()=>open(e)}><span>{meta(e)}</span>{e.title}</button>)}
 </div></aside>
}
function Reader({e,open,save,stars,go,rows}:{e:Entry;go:()=>void;rows:Entry[]}&Click){
 const body=useRef<HTMLDivElement>(null)
 const [progress,progressTo]=useState(0),[active,activate]=useState(0)
 const related=rows.filter(x=>x!==e).sort((a,b)=>Number(b.cat===e.cat)-Number(a.cat===e.cat)).slice(0,3)
 function update(){
  const el=body.current!
  const max=el.scrollHeight-el.clientHeight
  progressTo(max?Math.round(el.scrollTop/max*100):100)
  const nodes=Array.from(el.querySelectorAll<HTMLElement>('section'))
  activate(el.scrollTop>=max-2?nodes.length-1:Math.max(0,nodes.filter(n=>n.offsetTop<=el.scrollTop+120).length-1))
 }
 useLayoutEffect(()=>{let frame=0
  const ro=new ResizeObserver(()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update)})
  ro.observe(body.current!);ro.observe(body.current!.firstElementChild!);update()
  return()=>{ro.disconnect();cancelAnimationFrame(frame)}},[])
 return <div className="reader">
  <div className="readbar"><Button title="목록으로" icon="back" click={go}>목록으로</Button>
   <div className="contents"><select aria-label="고정 목차" value={active} onChange={ev=>{const n=Number(ev.target.value);const el=body.current!;el.scrollTop=n===0?0:el.querySelectorAll<HTMLElement>('section')[n].offsetTop-18;update()}}>{[...e.sections.map(a=>a[0]),'관련 자료'].map((t,i)=><option value={i} key={i}>목차　{i+1}. {t}</option>)}</select><Icon name="down" size={15}/></div>
   <small>{progress}%</small><Mark {...{e,stars,save}}/>
   <progress aria-label="읽기 진행률" max="100" value={progress}/></div>
  <div className="body" ref={body} onScroll={update} tabIndex={0} aria-label="자료 본문">
   <article><div className="meta">{meta(e)}</div><h1 tabIndex={-1}>{e.title}</h1>
   <div className="date">{e.date.replace(/-/g,'.')}　·　{e.source?'기존 강의 발췌':'미리보기용 샘플'}</div>
   <p className="intro">{e.desc}</p>
   <Art art={e.art}/>
   {e.sections.map(([t,...ps],i)=><section key={t}><h2><small>{String(i+1).padStart(2,'0')}</small>{t}</h2>{ps.map(p=><p key={p}>{p}</p>)}{i===2&&e.id==='path'&&<pre>f(n) = g(n) + h(n)</pre>}</section>)}
   <section><h2>관련 자료</h2>{e.source&&<a className="external" target="_blank" rel="noreferrer" href={'https://jiwhan112.github.io/um.github.io'+e.source}>ATLAS NOTE 원본 강의 열기 <Icon name="open"/></a>}
   {related.map(x=><button key={x.id} onClick={()=>open(x)}>{x.title}<Icon name="arrow"/></button>)}
   {!related.length&&<button onClick={go}>검색 결과로 돌아가기<Icon name="back"/></button>}</section></article>
  </div>
 </div>
}
function Split({value,min,max,label,resize}:{value:number;min:number;max:number;label:string;resize:(v:number)=>void}){
 const origin=useRef(0)
 const set=(n:number)=>resize(Math.round(Math.min(max,Math.max(min,n))))
 return <div className="split" role="separator" aria-label={label} aria-orientation="vertical" tabIndex={0} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value}
  onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);origin.current=value-e.clientX}}
  onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))set(origin.current+e.clientX)}}
  onKeyDown={e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();set(e.key==='Home'?min:e.key==='End'?max:value+(e.key==='ArrowRight'?16:-16))}}}/>
}
const starKey='atlas-prototype-only:bookmarks-v1'
function readStars():string[]{
 try{let a=JSON.parse(localStorage.getItem(starKey)||'[]');return Array.isArray(a)?a.filter(v=>typeof v==='string'):[]}catch{return []}
}
export default function Library(){
 const [s,set]=useState(()=>decode(location.hash))
 const [stars,setStars]=useState(readStars), [slide,setSlide]=useState(0)
 const [width,setWidth]=useState(innerWidth), [lw,left]=useState(252),[mw,mid]=useState(310)
 const [hideNav,toggleNav]=useState(false),[hideList,toggleList]=useState(false)
 const [notice,notify]=useState('')
 const search=useRef<HTMLInputElement>(null),dialog=useRef<HTMLDialogElement>(null),gallery=useRef<HTMLDivElement>(null),railPosition=useRef(0),last=useRef('')
 const narrow=width<1100,cell=width<720
 const rows=match(s,stars)
 const e=rows.find(x=>x.id===s.id)
 const reading=!!e
 const showNav=!narrow&&!hideNav,showList=!cell&&!hideList&&reading
 const l=Math.min(lw,Math.round(width*.25)),maxMid=Math.min(440,width-(showNav?l:0)-(narrow?445:515)),m=Math.min(mw,maxMid,narrow?Math.round(width*.34):mw)
 const offsets=useRef(new Map<string,number>())
 const query=link({...s,id:''})
 const change:Change=(data,replace=false)=>{
  const next={...s,...data}
  if(!('id' in data)&&!('sort' in data))next.id=''
  if(s.id&&!next.id)last.current=s.id
  if(link({...next,id:''})!==query){railPosition.current=0;}
  history[replace?'replaceState':'pushState']({},'',link(next))
  set(next)
 }
 const go=()=>change({id:''})
 const open=(x:Entry)=>{if(!s.id){railPosition.current=0;offsets.current.set(query,gallery.current?.scrollTop||0)}change({id:x.id})}
 function save(id:string){
  const v=stars.includes(id)?stars.filter(x=>x!==id):[...stars,id]
  if(s.star&&id===s.id&&stars.includes(id))go()
  setStars(v);try{localStorage.setItem(starKey,JSON.stringify(v))}catch{notify('이 창에서만 북마크가 유지됩니다.')}
 }
 useEffect(()=>{
  const sync=()=>set(decode(location.hash)),size=()=>setWidth(innerWidth)
  const key=(ev:KeyboardEvent)=>{
   if(dialog.current?.open)return
   if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();search.current?.focus();search.current?.select()}
   if(ev.key==='Escape'&&s.id&&document.activeElement!==search.current)go()
  }
  addEventListener('popstate',sync);addEventListener('hashchange',sync);addEventListener('resize',size);addEventListener('keydown',key)
  return()=>{removeEventListener('popstate',sync);removeEventListener('hashchange',sync);removeEventListener('resize',size);removeEventListener('keydown',key)}
 },[s])
 useLayoutEffect(()=>{
  if(!reading&&gallery.current)gallery.current.scrollTop=offsets.current.get(query)||0
  document.title=(e?.title||'라이브러리')+' · ATLAS NOTE 미리보기'
  if(e){
   last.current=e.id
   if(!document.activeElement?.closest('.rail'))document.querySelector<HTMLElement>('.body h1')?.focus({preventScroll:true})
  }
  else if(last.current){
   const a=Array.from(gallery.current?.querySelectorAll<HTMLAnchorElement>('a')||[]).find(a=>decode(new URL((a as HTMLAnchorElement).href).hash).id===last.current)
   if(document.activeElement===document.body)a?.focus({preventScroll:true})
   last.current=''
  }
 },[s.id,query])
 const props={s,change},actions={open,stars,save}
 const filtered=!!(s.star||s.cat||s.kind||s.tag||s.q.trim())
 const reset=()=>change({...clear,id:'',sort:''})
 return <div className={'app'+(reading?' reading':'')}>
  <header>
   <div className="brand"><button aria-label="ATLAS NOTE 홈" onClick={()=>change(defaults)}><svg width="30" height="29" viewBox="0 0 32 30" aria-hidden="true" fill="currentColor"><path d="M0 26 13 3h7L7 26zm11 0 11-19 4 7-7 12zm12 0 5-9 4 9z"/></svg>ATLAS NOTE</button><span>미리보기</span></div>
   <label className="search"><Icon name="search" size={20}/><input ref={search} type="search" aria-label="통합 검색" placeholder="제목, 주제, 태그 검색" value={s.q} onChange={ev=>change({q:ev.target.value},!!s.q&&!reading)}/><kbd>Ctrl K</kbd></label>
   <div className="tools">
    {narrow&&<Button title="필터 열기" icon="filter" click={()=>dialog.current?.showModal()}><span>필터</span></Button>}
    <Button title="북마크 모아보기" icon="bookmark" on={!!s.star} click={()=>change({star:s.star?'':'1'})}><span>북마크</span>{!!stars.length&&<small>{stars.length}</small>}</Button>
    {!reading?<div className="switch"><Button title="그리드 보기" icon="all" on={!s.view} click={()=>change({view:''})}/><Button title="목록 보기" icon="list" on={s.view==='list'} click={()=>change({view:'list'})}/></div>:
     <div className="switch">{!narrow&&<Button title={showNav?'탐색 패널 접기':'탐색 패널 열기'} icon="panel" on={showNav} click={()=>toggleNav(!hideNav)}/>}{!cell&&<Button title={showList?'목록 패널 접기':'목록 패널 열기'} icon="list" on={showList} click={()=>toggleList(!hideList)}/>}</div>}
   </div>
  </header>
  {notice&&<div role="status">{notice}</div>}
  <main>
   {showNav&&<><aside className="nav" style={{width:reading?l:252}}><Filters {...props} stars={stars}/></aside>{reading&&<Split value={l} min={210} max={Math.min(330,Math.round(width*.25))} resize={left} label="탐색 너비"/>}</>}
   <div className="gallery" ref={gallery} hidden={reading} onScroll={ev=>{if(!reading&&ev.currentTarget.clientHeight)offsets.current.set(query,ev.currentTarget.scrollTop)}}>
    <div className="wrap">
    {!filtered&&<Feature index={slide} set={setSlide} open={open}/>}
    <div className="line heading"><h1>{s.star?'북마크':filtered?'검색 결과':'라이브러리'} <small aria-live="polite">{rows.length}</small></h1><Sort {...props}/></div>
    <Chips {...props}/>
    {s.id&&!e?<div role="alert" className="empty"><h2>자료를 찾을 수 없어요</h2><p>주소나 필터를 확인해 주세요.</p><button onClick={go}>목록으로</button></div>:
    rows.length?<CardList key={query} rows={filtered?rows:rows.filter(x=>x!==entries[recommended[slide]])} {...{s,...actions}}/>:
    <div className="empty" role="status"><Icon name="search" size={30}/><h2>{s.star&&!stars.length?'아직 북마크가 없어요':'일치하는 자료가 없어요'}</h2><p>다른 키워드나 필터를 사용해 보세요.</p><button onClick={reset}>전체 자료 보기</button></div>}
    </div>
   </div>
   {showList&&<><div className="middle" style={{width:m}}><Rail {...props} {...{rows,open,scroll:railPosition}}/></div><Split value={m} min={224} max={narrow?Math.min(maxMid,Math.round(width*.34)):maxMid} resize={mid} label="목록 너비"/></>}
   {e&&<Reader key={e.id} {...{e,go,rows,...actions}}/>}
  </main>
  <dialog ref={dialog} aria-label="자료 필터" onClick={ev=>{if(ev.target===ev.currentTarget)dialog.current?.close()}}>
   <div><div className="line"><b>필터</b><Button title="필터 닫기" icon="x" click={()=>dialog.current?.close()}/></div>
    <Filters {...props} stars={stars}/><footer><button onClick={reset}>초기화</button><button className="read" onClick={()=>dialog.current?.close()}>결과 {rows.length}개 보기</button></footer>
   </div>
  </dialog>
 </div>
}
