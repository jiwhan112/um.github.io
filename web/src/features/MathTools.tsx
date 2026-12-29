import { useState, type ReactNode } from 'react';
import {useLessonURL} from '@/library/routes';
import { Link } from 'react-router-dom';
import { BookOpen, Check, Search, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mathKeys } from '@/lib/math-sync';
import { useStored } from '@/lib/storage';
import { course, type Chapter } from '@/lib/game-math';
import { godot } from './math-godot';
import { symbols } from './math-symbols';
import { workshops, type Workshop } from './math-workshops';
import { lessons, type Lesson } from './math-lessons';

const tools=['공식 사전','기호 사전','파트 복습','비교 실습','종합 실습'];
const references:Record<number,[string,string]>={
  61:['고정 시간 간격 해설 · Glenn Fiedler','https://gafferongames.com/post/fix_your_timestep/'],
  76:['자율 캐릭터 조향 · Craig Reynolds','https://www.red3d.com/cwr/steer/gdc99/'],
  81:['상호 충돌 회피 · ORCA 연구팀','https://gamma-web.iacs.umd.edu/ORCA/'],
  95:['개선형 노이즈 구현 · Ken Perlin','https://cs.nyu.edu/~perlin/noise/']
};
export function EngineCode({chapter,unity}:{chapter:Chapter;unity:string}){
  const [pref,setPref]=useStored<string>(mathKeys.engine,'unity');
  const isGodot=pref==='godot',ref=references[chapter.no];
  return <>
    <div className="gm-actions" role="group" aria-label="코드 엔진 선택">
      {['Unity C#','Godot 4 GDScript'].map((name,i)=>
        <Button key={name} size="sm" variant={i===Number(isGodot)?'secondary':'outline'}
          aria-pressed={i===Number(isGodot)} onClick={()=>setPref(i?'godot':'unity')}>{name}</Button>)}
    </div>
    <small className="muted">같은 계정으로 로그인하면 다른 기기에서도 선택한 엔진으로 열려요.</small>
    <p className="muted">{isGodot?'Godot 4 · 아래 함수는 수학 좌표를 써요. 화면에서 위가 양수인 그림을 2D 캔버스로 옮길 때는 y축 방향을 확인해요.':'Unity C# · UnityEngine을 사용하는 스크립트에서 계산 부분을 살펴보세요.'}</p>
    <pre aria-label="엔진 예제"><code>{isGodot?godot[chapter.no]:unity}</code></pre>
    {ref&&<p><a className="text-link" href={ref[1]} target="_blank" rel="noreferrer">{ref[0]} ↗</a></p>}
  </>;
}

function Links({ids}:{ids:number[]}){
  const lessonURL=useLessonURL();
  return <div className="gm-actions">{ids.map(id=><Link key={id} to={lessonURL(course[id-1].to)}>{id}강 · {course[id-1].title}</Link>)}</div>;
}

function Dictionary({chapter,symbol}:{chapter:Chapter;symbol:boolean}){
  const lessonURL=useLessonURL();
  const [query,setQuery]=useState('');
  const normalize=(s:string)=>s.toLowerCase().replace(/\s+/g,'');
  const entries=symbol?symbols.map(([key,name,description,n])=>({key,name,description,n})):
    course.map(ch=>({key:ch.formula,name:ch.title,description:ch.reading,n:ch.no}));
  const rows=entries.filter(e=>normalize([e.key,e.name,e.description,e.n+'강',course[e.n-1].title].join(' ')).includes(normalize(query)))
    .sort((a,b)=>Number(b.n===chapter.no)-Number(a.n===chapter.no));
  return <>
    <label className="gm-search"><Search size={16}/><input type="search" value={query} aria-label={symbol?'기호 검색':'공식 검색'}
      placeholder={symbol?'예) 델타, ∫, 시그마':'예) 점프, 사거리, 51강'} onChange={e=>setQuery(e.target.value)}/><small>{rows.length}개</small></label>
    <div className="gm-dictionary">
      {rows.map(({key,name,description,n})=><div key={key+n}>
        <b>{key}</b><strong>{name}</strong><p>{description}</p>
        <Link to={lessonURL(course[n-1].to)}>{n}강 · {symbol?course[n-1].title:'활용 예제 보기'} →</Link>
      </div>)}
      {!rows.length&&<p>일치하는 항목이 없어요. 기호 이름이나 짧은 단어로 찾아보세요.</p>}
    </div>
  </>;
}

const first:Lesson['quiz']=['가로 6 m, 세로 8 m인 적과의 직선거리는?',['14 m','10 m','100 m'],1,'6² + 8² = 100이에요. 거리는 √100 = 10 m예요.'];
function Review({chapter,workshop}:{chapter:Chapter;workshop:Workshop}){
  const all=course.filter(ch=>ch.index===chapter.index).map(ch=>({
    id:ch.id, name:ch.no+'강', quiz:ch.no===1?first:lessons[ch.no].quiz, links:[ch.no]
  }));
  all.push({id:'part-'+chapter.index,name:'종합 문제',quiz:workshop.quiz,links:workshop.refs});
  const [answers,save]=useStored<Record<string,number>>(mathKeys.review,{});
  const [retry,setRetry]=useState<string[]|null>(null);
  const [cursor,setCursor]=useState(0);
  const active=retry?all.filter(r=>retry.includes(r.id)):all;
  const item=active[cursor]??active[0];
  const selected=answers?.[item.id], [question,options,right,why]=item.quiz;
  const wrong=all.filter(r=>answers?.[r.id]!==undefined&&answers[r.id]!==r.quiz[2]);
  const score=all.filter(r=>answers?.[r.id]===r.quiz[2]).length;
  function restart(missed:boolean){
    const batch=missed?wrong:all;
    const keep={...answers};
    for(const r of batch)delete keep[r.id];
    save(keep);
    setRetry(missed?batch.map(r=>r.id):null);setCursor(0);
  }
  return <>
    <div className="gm-row"><strong>{chapter.part} · 정답 {score}/{all.length}</strong>
      <div className="gm-actions">
        <Button variant="outline" size="sm" disabled={!wrong.length} onClick={()=>restart(true)}>오답 다시 풀기 ({wrong.length})</Button>
        <Button variant="ghost" size="sm" onClick={()=>restart(false)}>이 파트 다시 풀기</Button>
      </div>
    </div>
    <div className="gm-actions">{active.map((q,i)=><Button key={q.id} variant={item.id===q.id?'secondary':'outline'} size="sm" aria-pressed={q.id===item.id} onClick={()=>setCursor(i)}>
      {q.name}{answers?.[q.id]===undefined?'':answers[q.id]===q.quiz[2]?' ✓':' ×'}
    </Button>)}</div>
    <p>{question}</p>
    <div className="gm-choices">{options.map((o,i)=><Button key={i} variant={selected===i?'secondary':'outline'} aria-pressed={selected===i} onClick={()=>save(old=>({...old,[item.id]:i}))}>{o}</Button>)}</div>
    <div role="status">{selected!==undefined&&<><b>{selected===right?'정답이에요. ':'정답은 '+options[right]+'예요. '}</b>{why}<Links ids={item.links}/></>}</div>
    <div className="gm-row">
      <small>복습 답안은 기기에 저장되고, 로그인하면 계정과 동기화돼요.</small>
      {cursor<active.length-1?<Button size="sm" onClick={()=>setCursor(cursor+1)}>다음 문제 →</Button>:retry&&<Button size="sm" onClick={()=>{setRetry(null);setCursor(0);}}>전체 문제</Button>}
    </div>
  </>;
}

function Project({data,compare}:{data:Workshop;compare:boolean}){
  const defaults=()=>data.controls.map(c=>c[4]);
  const [values,setValues]=useState(defaults);
  const [a,x,b,y,pass]=data.run(values[0],values[1],values[2]??0);
  return <>
    <div className="gm-row"><h3>{data.name}</h3><Button variant="ghost" size="sm" onClick={()=>setValues(defaults())}><RotateCcw/>실습 초기화</Button></div>
    <p>{compare?data.comparison:data.goal}</p>
    <div className="gm-duo" aria-live="polite">
      <div><small>A · {a}</small><strong>{x}</strong></div>
      <div><small>B · {b}</small><strong>{y}</strong></div>
    </div>
    {data.controls.map(([label,unit,min,max,,step=1],i)=><label className="gm-param" key={label}>
      <span className="gm-row">{label}<b>{values[i]} {unit}</b></span>
      <input aria-label={label} type="range" min={min} max={max} value={values[i]} step={step} onChange={e=>{
        const v=e.target.valueAsNumber;setValues(values.map((old,j)=>i===j?v:old));
      }}/>
    </label>)}
    {!compare&&<><p>{data.comparison}</p><div className="gm-row" role="status">
      <b>{pass?<><Check size={15}/> 목표 달성</>:'아직 조건을 모두 만족하지 않았어요.'}</b></div>
      <details><summary>풀이와 예시 설정 보기</summary><p>{data.solution}</p></details></>}
    <Links ids={data.refs}/>
  </>;
}

export function StudyTools({chapter}:{chapter:Chapter}){
  const [active,setActive]=useState(-1);
  const data=workshops[chapter.index];
  return <>
    <div className="gm-actions gm-toolbar" role="group" aria-label="학습 도구">
      {tools.map((t,i)=><Button type="button" key={t} size="sm" variant={active===i?'secondary':'outline'} aria-expanded={active===i}
        onClick={()=>setActive(active===i?-1:i)}>{t}</Button>)}
    </div>
    {active>=0&&<aside className="gm-tool" key={active} aria-label={tools[active]}>
      <div className="gm-row"><b>{tools[active]}{active>=2?' · '+chapter.part:''}</b><Button variant="ghost" size="sm" onClick={()=>setActive(-1)}>닫기</Button></div>
      {active<2?<Dictionary chapter={chapter} symbol={active===1}/>:active===2?<Review chapter={chapter} workshop={data}/>:<Project data={data} compare={active===3}/>}
    </aside>}
    {chapter.requires.length>0&&<details className="gm-prereq">
      <summary><BookOpen size={14}/> 먼저 알아두면 좋은 강의 · {chapter.requires.map(n=>n+'강').join(', ')}</summary>
      <Links ids={chapter.requires}/>
    </details>}
  </>;
}

export function Compare({children}:{children:ReactNode}){
  const [open,setOpen]=useState(false);
  return <>
    <div className="gm-row gm-compare-bar">
      <small>{open?'A와 B의 입력을 따로 바꿔 결과를 비교하세요.':'같은 실험을 두 설정으로 비교할 수 있어요.'}</small>
      <Button variant="outline" size="sm" aria-pressed={open} onClick={()=>setOpen(!open)}>{open?'한 화면으로':'두 설정 비교'}</Button>
    </div>
    <div className={open?'gm-two':''}>
      <div>{open&&<b>설정 A</b>}{children}</div>
      {open&&<div><b>설정 B</b>{children}</div>}
    </div>
  </>;
}
