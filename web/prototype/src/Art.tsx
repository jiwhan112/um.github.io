import React,{useEffect,useRef} from 'react'

const paths:Record<string,string>={
 all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
 code:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 math:'M3 17 10 5l11 14H3zM10 5v14M10 16h3v3',
 puzzle:'M9 4H4v5a3 3 0 1 1 0 6v5h5a3 3 0 1 1 6 0h5v-5a3 3 0 1 0 0-6V4h-5a3 3 0 1 0-6 0z',
 game:'M8 6h8q4 0 5 6l1 5q-1 5-6-1H8q-5 6-6 1l1-5q1-6 5-6M6 11h4M8 9v4m7-1h.3m2-2h.3',
 lab:'M9 3h6m-5 0v7L3 20q0 1 1 1h16q1 0 1-1l-7-10V3M7 15h10',
 lang:'M2 5h12M8 2v3M5 8q2 5 6 7m1-10Q10 13 3 17m8 4 5-12 5 12m-8-4h6',
 news:'M5 4h16v15q0 2-2 2H4q-2 0-2-2V9h3M5 4v14M9 9h3v4H9zM15 9h3m-3 4h3M9 17h9',
 box:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10m-4-18 9 5',
 arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
 forward:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',down:'m6 9 6 6 6-6',
 x:'M5 5l14 14M19 5 5 19', bookmark:'M6 3h12v18l-6-4-6 4z',
 search:'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0M16 16l5 5',
 filter:'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z',
 panel:'M3 4h18v16H3zM10 4v16',check:'m4 12 5 5L20 6',
 open:'M5 19 19 5M6 5h13v13',clock:'M12 3a9 9 0 1 1 0 18 9 9 0 1 1 0-18M12 7v5l3 2',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'
}
export function Icon({name,size=18,fill=false}:{name:string;size?:number;fill?:boolean}){
 return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" fill={fill?'currentColor':'none'} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>
}
type P=[number,number]
const palettes=[['#121c18','#c5fc68'],['#132740','#81c9ff'],['#392018','#ff9765'],['#281f43','#bea5ff'],['#103130','#61edce'],['#38242e','#f993bb']]
const pi=Math.PI,{sin,cos,exp}=Math
export function Art({art,wide=false}:{art:number;wide?:boolean}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
  const el=ref.current!,ctx=el.getContext('2d')!
  const [base,ink]=palettes[art]
  const draw=()=>{
   const w=el.clientWidth,h=el.clientHeight
   if(!w||!h)return
   const d=Math.min(2,Math.max(1.5,devicePixelRatio))
   el.width=w*d;el.height=h*d
   const c=ctx,scale=Math.min(w/500,h/235)*(art===1?.85:1)
   c.setTransform(d*scale,0,0,d*scale,d*w/2,d*h/2)
   const line=(pts:P[],stroke=ink,width=1,fill='')=>{
    c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
   }
   const dot=(p:P,r:number,col:string)=>{c.fillStyle=col;c.beginPath();c.arc(...p,r,0,pi*2);c.fill()}
   c.fillStyle=base;c.fillRect(-1000,-500,2000,1000)
   const seq=(n:number,f:(i:number)=>P)=>Array.from({length:n},(_,i)=>f(i))
   for(let x=-650;x<660;x+=25)line([[x,-400],[x,400]],ink+'18',.8)
   for(let y=-350;y<360;y+=25)line([[-700,y],[700,y]],ink+'18',.8)
   for(let x=-600;x<620;x+=100)for(let y=-200;y<220;y+=100){
    line([[x-3,y],[x+3,y]],ink+'5e');line([[x,y-3],[x,y+3]],ink+'5e')
   }
   if(art===0||art===3){
    const terrain=(x:number,z:number):P=>{
     const hill=(u:number,v:number,a:number,b:number)=>exp(-(((x-u)/a)**2+((z-v)/b)**2))
     const y=art===0?134*hill(87,-21,66,57)+87*hill(-93,24,61,48)+55*hill(222,60,75,57)+57*hill(-196,-66,52,55):68*sin(x/58+z/53)*cos(z/42)+44*cos(x/40-z/45)
     return [x+z*.32,57+z*.62-y+9*sin(x/39+z/29)]
    }
    for(let z=-115;z<168;z+=5){
     let arr=seq(161,i=>terrain(i*5-400,z))
     line([...arr,[500,410],[-500,410]],'',0,base)
     line(arr,ink+(z< -75?'65':'d8'),art===3?1.4:.83)
     for(let x=-400;x<=400;x+=10)line([terrain(x,z),terrain(x,z-5)],ink+'7b',.72)
    }
    if(art===0){
     const pts:P[]=[[-174,61],[-138,36],[-117,3],[-63,-3],[-36,18],[13,6],[39,-37],[92,-82],[156,-40],[184,-49]]
     line(pts,base,5);line(pts,'#f6ffc7',2.2)
     pts.forEach((p,i)=>{const end=i===0||i===pts.length-1;dot(p,end?7:3.5,base);dot(p,end?5:2.2,'#edffa9')
      if(end){line([[p[0],p[1]-22],p],'#e3ff98',1)
       c.fillStyle='#d4ff75';c.fillRect(p[0]-10,p[1]-41,20,20);c.fillStyle=base;c.font='bold 13px monospace';c.textAlign='center';c.fillText(i?'B':'A',p[0],p[1]-26)}
     })
    }
   }else if(art===1){
    const project=(x:number,y:number,z:number):P=>[(x-y)*44,(x+y)*19-z*44+9]
    for(let z=-1;z<=1;z++)for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++){
     const P=(a:number,b:number,t:number)=>project(x*1.13+a*.48,y*1.13+b*.48,z*1.13+t*.48)
     if(x===1&&y===0&&z===1)continue
     const gl=x===0&&y===0&&z===1
     line([P(-1,1,-1),P(1,1,-1),P(1,1,1),P(-1,1,1)],ink,1.15,gl?'#80c9ff':'#224d81')
     line([P(1,-1,-1),P(1,1,-1),P(1,1,1),P(1,-1,1)],ink,1.15,gl?'#4695ef':'#18385e')
     line([P(1,1,1),P(-1,1,1),P(-1,-1,1),P(1,-1,1)],ink,1.15,gl?'#d6fbff':'#34659b')
    }
    c.setLineDash([5,5]);line([[-220,95],[220,-95]],ink,1);c.setLineDash([])
   }else if(art===2){
    for(let i=0;i<8;i++)line(seq(101,n=>[-185+n*(4.2-i*.27),74-(95+20*i)*4*n/100*(1-n/100)]),ink+(i===3?'ff':'76'),i===3?2.8:1)
    line([[-240,74],[250,74]],ink+'aa')
    const pt:P=[94,-17];c.setLineDash([5,5]);line([[-185,74],pt,[94,74]],'#ffdeb1',1.5);c.setLineDash([])
    for(let i=0;i<4;i++)line(seq(91,n=>[pt[0]+cos(n*pi/45)*(10+i*10),pt[1]+sin(n*pi/45)*(10+i*10)]),ink+'ae',1.3)
    dot(pt,5,'#fff4df');dot([-185,74],6,ink)
   }else if(art===4){
    for(let j=0;j<=4;j++)for(let i=0;i<2**j;i++){
     const node=(q:number,k:number):P=>[(q+.5)*420/(2**k)-210,k*45-90]
     let p=node(i,j)
     if(j>0)line([node(Math.floor(i/2),j-1),p],ink,1.3)
     dot(p,8,ink);dot(p,6,i%3===0?ink:base)
    }
   }else{
    for(let i=0;i<42;i++)line(seq(110,n=>{let t=n*pi/54,a=i*pi/42;return [cos(t)*105+sin(t)*cos(a)*60,sin(t)*80+cos(t)*sin(a)*62]}),ink+'a8',1.3)
   }
  }
  let frame=0
  const ro=new ResizeObserver(()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)})
  ro.observe(el.parentElement!);draw()
  return()=>{ro.disconnect();cancelAnimationFrame(frame)}
 },[art])
 return <div className={'visual art'+art+(wide?' wide':'')} style={{background:palettes[art][0]}}><canvas ref={ref} role="img" aria-label={['지형 위 A에서 B까지의 경로','3차원 복셀 격자','거리와 높이에 따른 궤적','주파수가 다른 지형의 표면','이진 트리의 연결 구조','입체 곡면을 구성하는 선'][art]}/></div>
}
