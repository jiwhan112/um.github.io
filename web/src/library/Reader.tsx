import {useLayoutEffect,useRef,useState,type ReactNode} from 'react';
import {Icon} from './Art';

export function Reader({children,back,bookmark,related}:{children:ReactNode;back:()=>void;bookmark:ReactNode;related:ReactNode}){
 const body=useRef<HTMLDivElement>(null);
 const [heads,setHeads]=useState<HTMLElement[]>([]);
 const [progress,setProgress]=useState(0),[current,select]=useState(0);
 useLayoutEffect(()=>{
  const el=body.current!, content=el.firstElementChild!;
  let frame=0,nodes:HTMLElement[]=[];
  function update(){
   const max=el.scrollHeight-el.clientHeight;
   const y=el.getBoundingClientRect().top+75;
   setProgress(max?Math.min(100,Math.round(el.scrollTop/max*100)):100);
   select(max>0&&el.scrollTop>=max-1?nodes.length:nodes.filter(n=>n.getBoundingClientRect().top<=y).length);
  }
  function scan(){
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    nodes=Array.from(el.querySelectorAll<HTMLElement>('h2, .prose section>h3:first-child, .gm-notes h3')).filter(n=>n.offsetHeight&&n.textContent?.trim());
    setHeads(nodes);update();
   });
  }
  const ro=new ResizeObserver(scan),mo=new MutationObserver(scan);
  ro.observe(el);ro.observe(content);mo.observe(content,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open']});
  el.addEventListener('scroll',update);scan();
  if(document.activeElement===document.body)el.focus({preventScroll:true});
  return()=>{ro.disconnect();mo.disconnect();el.removeEventListener('scroll',update);cancelAnimationFrame(frame)};
 },[]);
 return <div className="reader">
  <div className="readbar">
   <button onClick={back}><Icon name="back"/>목록으로</button>
   <div className="contents"><select aria-label="고정 목차" value={current} onChange={ev=>{
    const el=body.current!,node=heads[Number(ev.target.value)-1];
    el.scrollTop=node?el.scrollTop+node.getBoundingClientRect().top-el.getBoundingClientRect().top-18:0;
   }}><option value="0">목차 · 처음으로</option>{heads.map((n,i)=><option key={i} value={i+1}>{i+1}. {n.textContent}</option>)}</select><Icon name="down" size={15}/></div>
   <small>{progress}%</small>{bookmark}<progress aria-label="읽기 진행률" max="100" value={progress}/>
  </div>
  <div className="body" ref={body} tabIndex={0} aria-label="자료 본문">
   <div className="atlas-content">{children}{related}</div>
  </div>
 </div>;
}
