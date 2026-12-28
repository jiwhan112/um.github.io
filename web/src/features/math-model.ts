// 수업 모델은 DOM이나 프레임 시간에 의존하지 않는다. 단위는 입력과 그림에 함께 표시한다.
export type Control = [label:string, unit:string, min:number, max:number, start:number, step?:number];
export type Point = [number,number];
type Line = {points:Point[]; color:string; dash:boolean; arrow:boolean};
export type Drawing =
  | {kind:'plot'; bounds:[number,number,number,number]; lines:Line[]; axes:string; equal:boolean}
  | {kind:'bars'; rows:[string,number][]; max:number; unit:string};
type Result = {value:string; formula:string; caption:string; drawing:Drawing};
export type Lesson = {
  intro:string; controls:Control[]; run:(a:number,b:number,c:number)=>Result;
  concept:string; worked:string; task:string;
  quiz:[question:string,choices:string[],answer:number,explain:string];
  code:string; note:string;
};
export const mint='var(--mint)', coral='var(--coral)', purple='var(--accent)';
export const rad=Math.PI/180;
export const f=(n:number)=>String(+n.toFixed(2));
export const pt=(x:number,y:number):Point=>[x,y];
export const polar=(r:number,a:number):Point=>pt(r*Math.cos(a*rad),r*Math.sin(a*rad));
export const vec=(p:Point)=>'('+p.map(f).join(', ')+')';
export const line=(points:Point[],color=mint,dash=false,arrow=false):Line=>({points,color,dash,arrow});
export const dot=(p:Point,color=mint)=>line([p],color);
export const arrow=(p:Point,q:Point,color=mint)=>line([p,q],color,false,true);
export const O=pt(0,0);
export const curve=(end:number,fn:(t:number)=>Point,color=mint,dash=false)=>line(Array.from({length:101},(_,i)=>fn(end*i/100)),color,dash);
export const plot=(bounds:[number,number,number,number],axes:string,lines:Line[],equal=false):Drawing=>({kind:'plot',bounds,axes,lines,equal});
export const plane=(size:number,lines:Line[],axes='가로 x · 세로 y')=>plot([-size,size,-size,size],axes,lines,true);
export const bars=(unit:string,max:number,...rows:[string,number][]):Drawing=>({kind:'bars',rows,max,unit});
export const show=(value:string,formula:string,caption:string,drawing:Drawing):Result=>({value,formula,caption,drawing});
export const clamp=(x:number,a:number,b:number)=>Math.min(b,Math.max(a,x));
export const plus=(a:Point,b:Point)=>pt(a[0]+b[0],a[1]+b[1]);
export function unit(x:number,y:number,r:number):Point {
  const k=r/(Math.hypot(x,y)||1);
  return pt(x*k,y*k);
}
export const ring=(x:number,y:number,r:number,color=coral)=>curve(360,t=>plus(pt(x,y),polar(r,t)),color);
export const triangle=(x:number,y:number)=>plot([-2,8,-2,8],'바닥 좌표 (m)',[line([O,pt(6,0),pt(0,6),O]),dot(pt(x,y),coral)],true);
export function rotate([x,y]:Point,a:number){
  const c=Math.cos(a*rad),s=Math.sin(a*rad);
  return pt(x*c-y*s,x*s+y*c);
}
export const box=(x:number,y:number,a:number,color=mint)=>line([pt(-3,-1),pt(3,-1),pt(3,1),pt(-3,1),pt(-3,-1)].map(p=>plus(pt(x,y),rotate(p,a))),color);
export const radius=(a:number)=>3*Math.abs(Math.cos(a*rad))+Math.abs(Math.sin(a*rad));
export function tracks(x:number,y:number){
  const m=Math.max(5,Math.abs(x)+1,Math.abs(y)+1);
  return plot([-m,m,0,3],'가로 성분 · 아래 주황 / 위 민트',[arrow(pt(0,1),pt(x,1),coral),dot(pt(x,1),coral),arrow(pt(0,2),pt(y,2)),dot(pt(y,2))]);
}
export function fall(n:number,g:number,semi:boolean){
  const points=(s:number)=>Array.from({length:n+1},(_,i)=>pt(i/n,g*i*(i+s)/(2*n*n)));
  const early=points(-1),late=points(1);
  return show(f((semi?late:early)[n][1])+' m','명시적 '+f(early[n][1])+' / 반암시적 '+f(late[n][1])+' m','보라가 실제 낙하 거리, 주황 점선이 명시적, 민트가 반암시적 계산이에요.',
    plot([0,1,0,g],'시간(초) · 낙하 거리(m)',[line(early,coral,true),line(late),curve(1,t=>pt(t,g*t*t/2),purple)]));
}
export const ease=(t:number,b:number,fn:(t:number)=>number,name:string)=>show(f(b*fn(t))+' m',name+' '+f(fn(t)*100)+'%','주황은 일정 속력, 민트는 양쪽에서 느려지는 이동이에요.',plot([0,1,0,b],'진행률 · 이동(m)',[line([O,pt(1,b)],coral,true),curve(1,x=>pt(x,b*fn(x))),dot(pt(t,b*fn(t)))]));
export const hermite=(t:number,a:number,b:number)=>2+2*t*t*(3-2*t)+t*(1-t)*((1-t)*a-t*b);
export function arcLab(n:number,t:number){
  const pos=(u:number)=>pt(8*u*u,6*u);
  const p=Array.from({length:n+1},(_,i)=>pos(i/n)),lengths=[0];
  for(let i=1;i<=n;i++)lengths.push(lengths[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
  const d=lengths[n]*t,i=Math.max(1,lengths.findIndex(v=>v>=d)),k=(d-lengths[i-1])/(lengths[i]-lengths[i-1]);
  const q=pt(p[i-1][0]*(1-k)+p[i][0]*k,p[i-1][1]*(1-k)+p[i][1]*k);
  return show(vec(q),'경로 길이 약 '+f(lengths[n]),'민트는 거리 기준, 주황은 원래 진행률 기준이에요. 점선은 표본을 이은 선이에요.',plot([-1,9,-1,7],'가로 · 세로',[curve(1,pos),line(p,purple,true),dot(pos(t),coral),dot(q)],true));
}
export function leg(x:number,y:number){
  const d=Math.hypot(x,y),r=clamp(d,1,5),q=unit(x,y,r),s=(r*r+5)/(2*r);
  const knee=plus(unit(x,y,s),unit(-y,x,Math.sqrt(Math.max(0,9-s*s))));
  return show(d<=5?'닿아요':'범위 밖','목표 거리 '+f(d)+' m','보라 점은 원하는 위치예요. 민트 선이 다리, 주황 점이 발이에요.',plot([-7,7,-7,5],'가로 · 세로 (m)',[line([O,knee,q]),dot(knee),dot(pt(x,y),purple),dot(q,coral)],true));
}
export function fabrik(x:number,y:number,n:number){
  const p=[O,pt(2,0),pt(4,0),pt(6,0)],goal=pt(x,y);
  const place=(a:Point,b:Point)=>plus(a,unit(b[0]-a[0],b[1]-a[1],2));
  if(Math.hypot(x,y)>=6){
    for(let i=1;i<=3;i++)p[i]=unit(x,y,2*i);
  }else for(let k=0;k<n;k++){
    p[3]=goal;
    for(let i=2;i>=0;i--)p[i]=place(p[i+1],p[i]);
    p[0]=O;
    for(let i=1;i<=3;i++)p[i]=place(p[i-1],p[i]);
  }
  return show('오차 '+f(Math.hypot(x-p[3][0],y-p[3][1]))+' m','끝점 '+vec(p[3]),'보라 점선은 최대 길이, 주황은 목표예요.',plot([-7,7,-7,7],'가로 · 세로 (m)',[curve(360,t=>polar(6,t),purple,true),line(p),...p.map(q=>dot(q)),dot(goal,coral)],true));
}
export function field(x:number,y:number){
  const arrows:Line[]=[];
  for(let i=0;i<=6;i++)for(let j=0;j<=6;j++){
    const a=pt(i,j);
    if(i!==x||j!==y)arrows.push(arrow(a,plus(a,unit(x-i,y-j,.66)),i===1&&j===1?purple:mint));
  }
  return show(vec(unit(x-1,y-1,1)),'(1,1)에서의 단위 방향','주황 점이 목적지예요. (1,1)의 방향은 보라색으로 강조해요.',plot([-1,7,-1,7],'가로 · 세로 (칸)',[...arrows,dot(pt(x,y),coral)],true));
}
export const fade=(t:number)=>t*t*t*(t*(6*t-15)+10);
export const noise=(t:number,a:number,b:number)=>a*t*(1-fade(t))+b*(t-1)*fade(t);
export function mountains(n:number,b:number,x:number){
  const layer=(s:number)=>{const k=Math.floor(s),g=k%2?-1:1;return noise(s-k,g,-g);};
  function sample(t:number){
    let sum=0;
    for(let i=0;i<n;i++)sum+=b**i*layer(t*2**i);
    return sum;
  }
  return show(f(sample(x)),'가장 작은 진폭 '+f(b**(n-1)),'주황 점선이 첫 층, 민트가 층을 합친 결과예요.',plot([0,3,-1.8,1.8],'위치 · 높이',[curve(3,t=>pt(t,layer(t)),coral,true),line(Array.from({length:481},(_,i)=>pt(i/160,sample(i/160)))),dot(pt(x,sample(x)),purple)]));
}
export function uv(u:number,v:number){
  const i=Math.min(7,Math.floor(8*u)),j=Math.min(7,Math.floor(8*v));
  const grid:Line[]=[];
  for(let k=0;k<=8;k++)grid.push(line([pt(0,k),pt(8,k)],'var(--line)'),line([pt(k,0),pt(k,8)],'var(--line)'));
  return show(vec(pt(i,j)),'격자 좌표 '+vec(pt(u*8,v*8)),'주황이 입력 위치, 민트 테두리가 선택한 칸이에요.',plot([0,8,0,8],'가로 · 세로 (칸)',[...grid,line([pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),pt(i,j)]),dot(pt(8*u,8*v),coral)],true));
}
export function regions(a:number,b:number,c:number){
  const sites=[pt(1,1),pt(7,1),pt(c,7)],colors=[mint,coral,purple],dots:Line[]=[];
  const distances=(x:number,y:number)=>sites.map(([i,j])=>(i-x)**2+(j-y)**2);
  const owner=(v:number[])=>v.indexOf(Math.min(...v));
  for(let x=0;x<=8;x++)for(let y=0;y<=8;y++)dots.push(dot(pt(x,y),colors[owner(distances(x,y))]));
  const v=distances(a,b);
  return show('거점 '+'ABC'[owner(v)],'거리 제곱 '+v.join(' / '),'A는 민트, B는 주황, C는 보라예요. 선택점은 흰 고리로 표시해요.',plot([-1,9,-1,9],'가로 · 세로 (칸)',[...dots,...sites.map(([x,y],i)=>ring(x,y,.32,colors[i])),ring(a,b,.45,'var(--text)')],true));
}
export function battle(a:number,b:number,c:number){
  const p=a/100;
  let state=c,wins=0;
  function next(){state=(1664525*state+1013904223)%4294967296;return state/4294967296;}
  for(let i=0;i<b;i++){
    let hits=0;
    for(let j=0;j<3;j++)if(next()<p)hits++;
    if(hits>=2)wins++;
  }
  return show(f(100*wins/b)+'% 승리',wins+'승 '+(b-wins)+'패','주황 이론값은 2회 성공과 3회 성공 확률의 합이에요.',bars('%',100,['모의 전투',100*wins/b],['이론',100*(3*p*p-2*p**3)]));
}
