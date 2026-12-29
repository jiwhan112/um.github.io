import {useLessonURL} from '@/library/routes';
import { Compare, EngineCode, StudyTools } from './MathTools';
import { Link, useNavigate } from 'react-router-dom';
import { InteractiveLesson } from './MathLab';
import { useState, type PointerEvent } from 'react';
import { Check, RotateCcw, Crosshair, Clock3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { gameMath, course, parts, type Chapter, measure } from '@/lib/game-math';
import { keys, objectBooleans, useStored } from '@/lib/storage';
import './game-math.css';

const initial = { x: 3, y: 4, range: 5 };
const limit = 7, step = 44, left = 42, bottom = 338;
const marks = Array.from({length: limit + 1}, (_, n) => n);
const clamp = (n: number) => Math.max(0, Math.min(limit, Math.round(n)));

function RangeLab() {
  const [scene, setScene] = useState(initial);
  const { x, y, range } = scene;
  const { squared, distance, hit } = measure(x, y, range);
  const px = left + x * step, py = bottom - y * step;
  const exact = Number.isInteger(distance);
  const length = exact ? String(distance) : distance.toFixed(2);
  const status = !hit ? '사거리 밖' : distance === range ? '공격 가능 · 경계선' : '공격 가능';
  function place(e: PointerEvent<SVGSVGElement>) {
    const matrix = e.currentTarget.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    setScene(s => ({ ...s, x: clamp((point.x-left)/step), y: clamp((bottom-point.y)/step) }));
  }
  return <section className="gm-lab" aria-label="공격 거리 시뮬레이션">
    <div className="gm-field">
      <div className="gm-legend"><span>플레이어</span><span>몬스터</span><span>사거리 {range} m</span></div>
      <svg className="gm-map" viewBox="0 0 384 382" role="img"
        aria-label={`플레이어 (0, 0), 몬스터 (${x}, ${y}), 거리 ${length} m, ${status}`}
        onPointerDown={e=>{if(e.isPrimary){e.currentTarget.setPointerCapture(e.pointerId);place(e);}}}
        onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))place(e);}}>
        <path d={`M42 338 v-${range*step} a${range*step} ${range*step} 0 0 1 ${range*step} ${range*step} Z`} fill="var(--accent)" fillOpacity=".09"/>
        {marks.map(n=><g key={n}>
          <path d={`M${left+n*step} 30 V338 M42 ${bottom-n*step} H350`} stroke="var(--line)"/>
          <text x={left+n*step} y="369">{n}</text>
          {n>0&&<text x="15" y={bottom-n*step+5}>{n}</text>}
        </g>)}
        <path d={`M42 ${bottom-range*step} a${range*step} ${range*step} 0 0 1 ${range*step} ${range*step}`} fill="none" stroke="var(--accent)" strokeWidth="2"/>
        {x>0&&y>0&&<g fill="none" stroke="var(--muted)" strokeWidth="2">
          <path d={`M42 338 H${px} V${py}`} strokeDasharray="6 5"/>
          <path d={`M${px-11} 338 v-11 h11`}/>
        </g>}
        <line x1="42" y1="338" x2={px} y2={py} stroke={hit?'var(--mint)':'var(--coral)'} strokeWidth="3"/>
        <g transform="translate(42 338)" fill="var(--mint)">
          <circle r="16" fill="var(--code)" stroke="currentColor" strokeWidth="2"/>
          <path d="M-9 7V-4H-6V-8H6V-4H9V7H4V4H-4V7Z"/>
          <path d="M-5-3H6V1H-5Z" fill="var(--code)"/>
        </g>
        <g transform={`translate(${px} ${py})`} fill="var(--coral)">
          <path d="M-13 9V-3H-9V-11L-4-6H4L9-11V-3H13V9H6V6H-6V9Z" stroke="var(--code)" strokeWidth="2"/>
          <path d="M-8-2L-3 0V3H-8ZM8-2L3 0V3H8Z" fill="var(--code)"/>
        </g>
      </svg>
      <p>한 칸은 1 m예요. 격자를 누르거나 몬스터를 끌어 보세요.</p>
    </div>
    <div className="gm-controls">
      <div className="gm-row"><h2><Crosshair size={17}/> 공격 판정</h2>
        <Button variant="ghost" size="sm" onClick={()=>setScene(initial)}><RotateCcw/>초기화</Button>
      </div>
      <div className="gm-row gm-reading" role="status">
        <strong>{!exact&&'약 '}{length} m</strong><span data-hit={hit}>{status}</span>
      </div>
      {([['x','가로 거리'],['y','세로 거리'],['range','공격 사거리']] as const).map(([key,label])=>
        <label key={key}>
          <span className="gm-row">{label}<b>{scene[key]} m</b></span>
          <input type="range" aria-label={label} min={key==='range'?1:0} max={limit} step="1" value={scene[key]}
            onChange={e=>setScene({...scene,[key]:e.target.valueAsNumber})}/>
        </label>)}
      <div className="gm-equation">
        <div>가로² + 세로² = 직선거리²</div>
        <strong>{x}² + {y}² = {x*x} + {y*y} = {squared}</strong>
        <strong>√{squared} {exact?'=':'≈'} {length} m</strong>
      </div>
      <p>{x===0&&y===0?'두 캐릭터가 같은 자리에 있어요.':distance===range?'경계에 닿아도 명중으로 처리해요.':hit?'몬스터가 보라색 원 안에 있어요.':`사거리를 ${(distance-range).toFixed(2)} m 정도 더 늘려야 해요.`}</p>
    </div>
  </section>;
}

function Practice() {
  const [answer,setAnswer] = useState<number>();
  const options = [
    [7,'7은 4 + 3이에요. 두 축을 따라 꺾어서 걸었을 때의 거리예요.'],
    [5,'맞았어요! 4² + 3² = 16 + 9 = 25이고 √25는 5예요. 사거리 5 m에 딱 닿아요.'],
    [25,'25는 거리의 제곱이에요. 어떤 수를 두 번 곱하면 25가 되는지 생각해 보세요.']
  ] as const;
  return <section>
    <h2>직접 풀어 보기</h2>
    <p>플레이어는 (2, 1), 몬스터는 (6, 4)에 있어요. 가로 차이는 6 − 2 = 4 m, 세로 차이는 4 − 1 = 3 m예요. 두 캐릭터 사이의 직선거리는 얼마일까요?</p>
    <div className="gm-choices">{options.map(([n])=><Button key={n} variant={answer===n?'secondary':'outline'} aria-pressed={answer===n} onClick={()=>setAnswer(n)}>{n} m</Button>)}</div>
    <p role="status">{options.find(([n])=>n===answer)?.[1]}</p>
  </section>;
}

const example = `// Unity C# · 2D에서 두 캐릭터의 중심을 기준으로 판정합니다.
bool CanHit(Vector2 player, Vector2 enemy, float range)
{
    float dx = enemy.x - player.x;  // 가로 좌표의 차이
    float dy = enemy.y - player.y;  // 세로 좌표의 차이
    float distance = Mathf.Sqrt(dx * dx + dy * dy);
    return distance <= range;       // 경계에 있어도 명중
}`;

export default function GameMath({chapter}:{chapter:Chapter}) {
  const navigate=useNavigate();const lessonURL=useLessonURL();
  const group=course.filter(ch=>ch.level===chapter.level);
  const pos=group.indexOf(chapter);
  const previous=group[pos-1],next=group[pos+1];
  const mathReadingKey=chapter.key;
  const [record,save] = useStored<Record<string,boolean>>(keys.reading,{});
  const read=objectBooleans(record);
  const done=!!read[mathReadingKey];
  const completed=group.filter(ch=>read[ch.key]).length;
  const remaining=group.find(ch=>!read[ch.key]);
  const [failed,setFailed] = useState(false);
  return <article className="page gm-lesson">
    <div className="gm-course">
      <nav className="gm-levels" aria-label="수학 과정 선택">
        {['기초','응용'].map(level=>{
          const list=course.filter(ch=>ch.level===level);
          const resume=list.find(ch=>!read[ch.key])??list[0];
          return <Link key={level} aria-current={level===chapter.level?'page':undefined} to={lessonURL(resume.to)}>
            <strong>{level} 과정</strong><span>{list[0].no}~{list[list.length-1].no}강</span>
            <small>{list.filter(ch=>read[ch.key]).length} / {list.length} 완료</small>
          </Link>;
        })}
      </nav>
      <div className="gm-row">
        <label htmlFor="gm-skip">{chapter.level} 과정　{completed} / {group.length} 완료</label>
        {remaining&&remaining.no!==chapter.no&&<Link to={lessonURL(remaining.to)}>이어 공부하기 · {remaining.label}강 →</Link>}
      </div>
      <progress value={completed} max={group.length} aria-label="게임 수학 진도"/>
      <select id="gm-skip" aria-label="강의 바로가기" value={chapter.to} onChange={e=>navigate(lessonURL(e.target.value))}>
        {parts.filter(part=>group.some(ch=>ch.part===part)).map(part=><optgroup key={part} label={part}>
          {course.filter(ch=>ch.part===part).map(ch=><option key={ch.id} value={ch.to}>{read[ch.key]?'✓ ':''}{ch.label}강 · {ch.title}</option>)}
        </optgroup>)}
      </select>
    </div>
    <StudyTools chapter={chapter}/>
    {chapter.no===1?<><header>
      <div className="gm-kicker"><span>기초 수학　/　01강</span><Clock3 size={14}/> 약 10분</div>
      <h1>{gameMath.title}</h1>
      <p>사거리가 <b>5 m</b>인 활을 들고 있어요. 오른쪽으로 3 m, 위로 4 m 떨어진 몬스터에게 화살이 닿을까요?</p>
      <p>길을 따라 걸으면 3 + 4 = 7 m예요. 화살은 장애물 없이 두 캐릭터의 중심을 잇는 직선으로 날아가요.</p>
    </header>
    <Compare><RangeLab/></Compare>
    <div className="gm-notes">
      <section>
        <h2>직선거리 5 m는 어떻게 나올까요?</h2>
        <p>처음 그림에서 가로와 세로 점선은 직각(90°)으로 만나요. 두 점선과 화살의 경로가 만든 직각삼각형에서 직각 맞은편의 긴 변을 <b>빗변</b>이라고 해요.</p>
        <p>피타고라스의 정리에 따르면 <b>두 짧은 변을 각각 제곱해서 더하면 빗변의 제곱</b>이 돼요. 세 변에 각각 정사각형을 그려서 넓이를 비교해 볼게요.</p>
        <figure className="gm-squares" aria-label="9칸과 16칸을 합하면 25칸">
          {[3,4,5].map((n,i)=><div key={n}><span style={{width:n*17,height:n*17}}/>{n}² = {n*n}{i<2&&<i>{i===0?'+':'='}</i>}</div>)}
        </figure>
        <ol>
          <li><b>제곱</b>은 같은 수를 두 번 곱하는 거예요. 3²은 ‘3의 제곱’으로 읽고 3 × 3 = 9예요. 4²은 16이에요.</li>
          <li>두 넓이를 더하면 9 m² + 16 m² = 25 m²예요. m²는 넓이를 나타내는 ‘제곱미터’예요. 이제 넓이가 25 m²인 정사각형의 한 변을 찾으면 돼요.</li>
          <li><b>√25</b>는 ‘루트 25’라고 읽어요. 제곱하면 25가 되는 0 이상의 수를 뜻해요. 5 × 5 = 25이므로 빗변은 <b>5 m</b>예요.</li>
        </ol>
        <p className="gm-tip"><b>한 칸 더 이동하면?</b> 초기화한 뒤 가로 거리를 4 m로 바꿔 보세요. √32 ≈ 5.66 m라서 화살이 짧아요. ≈는 ‘거의 같다’는 뜻이에요.</p>
      </section>
      <Practice/>
      <section>
        <h2>게임 코드에서 찾아보기</h2>
        <p>각 좌표를 빼고 제곱한 다음 더해요. 루트 계산은 <code>Mathf.Sqrt</code>가 해 줘요. 사거리는 0 이상이라고 가정해요.</p>
        <EngineCode chapter={chapter} unity={example}/>
        <details><summary>거리 표시 없이 공격 가능 여부만 필요하다면?</summary>
          <p>거리와 사거리는 둘 다 0 이상이라 제곱해도 대소 관계가 유지돼요. 그래서 양쪽을 제곱한 값끼리 비교할 수 있어요.</p>
          <p>두 좌표 차이의 제곱합 ≤ 사거리²</p>
          <p>위 실습에서도 판정에는 제곱값을 쓰고, 화면에 보여 줄 때만 거리를 소수 둘째 자리까지 반올림해요.</p>
        </details>
      </section>
    </div></>:<InteractiveLesson chapter={chapter}/>}
    <div className="gm-notes">
      <footer>
        <Button variant={done?'secondary':'default'} aria-pressed={done} onClick={()=>{
          setFailed(!save(old=>({...old,[mathReadingKey]:!old?.[mathReadingKey]})));
        }}><Check/>{done?'학습 완료 취소':chapter.no+'강 학습 완료'}</Button>
        {failed&&<p role="alert">기록을 저장하지 못했어요. 브라우저의 저장 설정을 확인해 주세요.</p>}
        {completed===group.length&&<p role="status">{chapter.level} 과정 {group.length}강을 모두 마쳤어요. 강의 목록에서 다시 실험할 주제를 골라 보세요.</p>}
        <nav aria-label="강의 이동" className="gm-pager">
          {previous&&<Link to={lessonURL(previous.to)}><b>← 이전 강의 · {previous.label}</b><span>{previous.title}</span></Link>}
          {next&&<Link to={lessonURL(next.to)}><b>다음 강의 · {next.label} →</b><span>{next.title}</span></Link>}
        </nav>
        {chapter.no===36&&<Link className="text-link" to={lessonURL(course[36].to)}>응용 과정 시작 · 37강으로 →</Link>}
        {chapter.no===37&&<Link className="text-link" to={lessonURL(course[35].to)}>← 기초 과정 마지막 강의</Link>}
      </footer>
    </div>
  </article>;
}
