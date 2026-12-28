import { Compare, EngineCode } from './MathTools';
import { useEffect, useState } from 'react';
import { Clock3, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Chapter } from '@/lib/game-math';
import { lessons, type Drawing, type Point, type Lesson } from './math-lessons';

const round = (n:number)=>+n.toFixed(2);
function Diagram({drawing:d,summary}:{drawing:Drawing;summary:string}){
  if(d.kind==='bars')return <div className="gm-bars" role="img" aria-label={d.rows.map(([label,n])=>label+' '+round(n)+d.unit).join(', ')}>
    {d.rows.map(([label,n])=><div key={label}>
      <div className="gm-row"><span>{label}</span><b>{round(n)}{d.unit}</b></div>
      <div className="gm-track"><div style={{width:100*n/d.max+'%'}}/></div>
    </div>)}
  </div>;
  const [x0,x1,y0,y1]=d.bounds;
  // 같은 길이가 같은 픽셀 수가 되어야 하는 장면에서만 두 축을 같은 비율로 그린다.
  const unit=Math.min(298/(x1-x0),246/(y1-y0));
  const w=d.equal?unit*(x1-x0):298, h=d.equal?unit*(y1-y0):246;
  const l=48+(298-w)/2, top=15+(246-h)/2;
  const X=(x:number)=>l+w*(x-x0)/(x1-x0);
  const Y=(y:number)=>top+h*(y1-y)/(y1-y0);
  const screen=([x,y]:Point):Point=>[X(x),Y(y)];
  const ticks=(a:number,b:number,num:number)=>Array.from({length:num+1},(_,i)=>a+(b-a)*i/num);
  const tx=ticks(x0,x1,w<180?2:4),ty=ticks(y0,y1,h<180?2:4);
  return <figure className="gm-chart">
    <svg role="img" aria-label={summary+' · '+d.axes} viewBox="0 0 376 298">
      {tx.map(x=><g key={x}>
        <line x1={X(x)} x2={X(x)} y1={top} y2={top+h} stroke="var(--line)"/>
        <text x={X(x)} y={top+h+22} textAnchor="middle">{round(x)}</text>
      </g>)}
      {ty.map(y=><g key={y}>
        <line x1={l} x2={l+w} y1={Y(y)} y2={Y(y)} stroke="var(--line)"/>
        <text x={l-8} y={Y(y)+5} textAnchor="end">{round(y)}</text>
      </g>)}
      {x0<=0&&x1>=0&&<line x1={X(0)} x2={X(0)} y1={top} y2={top+h} stroke="var(--muted)"/>}
      {y0<=0&&y1>=0&&<line y1={Y(0)} y2={Y(0)} x1={l} x2={l+w} stroke="var(--muted)"/>}
      {d.lines.map(({points,color,dash,arrow},i)=>{
        const pts=points.map(screen),[x,y]=pts[pts.length-1];
        if(pts.length===1)return <circle key={i} cx={x} cy={y} r="5.2" stroke="var(--code)" strokeWidth="1.6" fill={color}/>;
        const [a,b]=pts[pts.length-2],deg=Math.atan2(y-b,x-a)*180/Math.PI;
        return <g key={i}>
          <polyline points={pts.map(p=>p.map(round).join(',')).join(' ')} fill="none"
            stroke={color} strokeWidth={dash?2:2.6} strokeLinejoin="round" strokeDasharray={dash?'5 5':undefined}/>
          {arrow&&Math.hypot(x-a,y-b)>5&&<path d="M1 0 L-10 -5 L-10 5 Z" transform={`translate(${x} ${y}) rotate(${deg})`} fill={color}/>}
        </g>;
      })}
    </svg>
    <figcaption>{d.axes}</figcaption>
  </figure>;
}

function Experiment({lesson}:{lesson:Lesson}){
  const {controls,run}=lesson;
  const initial=()=>controls.map(c=>c[4]);
  const [inputs,setInputs]=useState(initial);
  const [playing,setPlaying]=useState(false);
  const clock=controls.findIndex(([label])=>['경과 시간','진행률','비행 진행률'].includes(label));
  const {drawing,value,formula,caption}=run(inputs[0],inputs[1],inputs[2]??0);
  useEffect(()=>{
    if(!playing||clock<0)return;
    const [,,min,max,,step=1]=controls[clock];
    const timer=window.setInterval(()=>{
      setInputs(old=>old.map((v,i)=>i===clock?Math.min(max,round(v+step)):v));
    },4000*step/(max-min));
    return ()=>window.clearInterval(timer);
  },[playing,clock,controls]);
  useEffect(()=>{
    if(playing&&inputs[clock]>=controls[clock][3])setPlaying(false);
  },[playing,inputs,clock,controls]);
  function toggle(){
    if(!playing&&inputs[clock]>=controls[clock][3]){
      setInputs(inputs.map((v,i)=>i===clock?controls[i][2]:v));
    }
    setPlaying(!playing);
  }
  return <section className="gm-lab" aria-label="수학 시뮬레이션">
    <div className="gm-field">
      <Diagram drawing={drawing} summary={value+' · '+caption}/>
      <p>{caption}</p>
    </div>
    <div className="gm-controls">
      <div className="gm-row"><h2><SlidersHorizontal size={17}/> 실험하기</h2>
        <Button variant="ghost" size="sm" onClick={()=>{setPlaying(false);setInputs(initial());}}><RotateCcw/>초기화</Button>
      </div>
      <div className="gm-row gm-reading">
        <strong aria-live={playing?'off':'polite'}>{value}</strong>
        {clock>=0&&<Button variant="secondary" size="sm" onClick={toggle}>{playing?'일시정지':'과정 재생'}</Button>}
      </div>
      {controls.map(([label,unit,min,max,,step=1],i)=><label key={label}>
        <span className="gm-row">{label}<b>{inputs[i]} {unit}</b></span>
        <input type="range" min={min} max={max} step={step} aria-label={label} value={inputs[i]}
          aria-valuetext={inputs[i]+' '+unit} onChange={e=>{
            setPlaying(false);
            const v=e.target.valueAsNumber;
            setInputs(inputs.map((old,j)=>i===j?v:old));
          }}/>
      </label>)}
      <div className="gm-equation"><div>지금 설정으로 계산한 값</div><strong>{formula}</strong></div>
      <p>표시값은 필요할 때 소수 둘째 자리까지 반올림해요.</p>
    </div>
  </section>;
}

function Practice({quiz,seed}:{quiz:Lesson['quiz'];seed:number}){
  const [question,options,correct,explain]=quiz;
  const [answer,setAnswer]=useState<number>();
  const order=[0,1,2].map(i=>(i+Math.floor(seed*seed/5))%3);
  return <section>
    <h2>직접 풀어 보기</h2><p>{question}</p>
    <div className="gm-choices">{order.map(i=><Button key={i} aria-pressed={answer===i}
      variant={answer===i?'secondary':'outline'} onClick={()=>setAnswer(i)}>{options[i]}</Button>)}</div>
    <p role="status">{answer!==undefined&&<><b>{answer===correct?'맞았어요! ':'다시 생각해 봐요. '}</b>{explain}</>}</p>
  </section>;
}

export function InteractiveLesson({chapter}:{chapter:Chapter}){
  const lesson=lessons[chapter.no];
  return <>
    <header>
      <div className="gm-kicker"><span>{chapter.part}　/　{chapter.label}강</span><Clock3 size={14}/> 약 {chapter.no>36?'10~15':'10'}분</div>
      <h1>{chapter.title}</h1><p>{lesson.intro}</p>
    </header>
    <Compare><Experiment lesson={lesson}/></Compare>
    <div className="gm-notes">
      <section>
        <h2>원리부터 살펴보기</h2>
        <p>{lesson.concept}</p>
        <details className="gm-derivation"><summary>공식 읽기와 계산 원리</summary>
          <b>{chapter.formula}</b><p>{chapter.reading}</p>
          <p>{lesson.note}</p>
        </details>
        <p><b>숫자로 풀어 보면</b>　{lesson.worked}</p>
        <p className="gm-tip"><b>직접 바꿔 보기</b>　{lesson.task}</p>
      </section>
      <Practice quiz={lesson.quiz} seed={chapter.no}/>
      <section>
        <h2>게임 코드에서 찾아보기</h2>
        <EngineCode chapter={chapter} unity={lesson.code}/>
      </section>
    </div>
  </>;
}
