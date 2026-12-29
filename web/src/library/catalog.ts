import {course} from '@/lib/game-math';
import {cleanTitle} from '@/lib/utils';
import {foundationModules,type Foundation} from '@/lib/japanese-foundation';
import type {Catalog,Article,Language,LessonMeta} from '@/lib/types';
import type {FiltersState} from './routes';

export const categories=['프로그래밍 학습','게임 수학·물리학','사고력 훈련','게임 기획 연구실','AI 리소스 실험실','언어 학습','데일리 브리핑','오픈소스 보관함'];
export const destinations=['/knowledge/','/game-math/','/thinking-lab/','/game-design/','/ai-asset-lab/','/language-study/','/daily-briefing/','/opensource-lab/'];
export const kinds=['강의','아티클','실험','문제'];
export const tags=['Unity','Godot','C++','알고리즘','AI','3D','기초','응용','그래픽스','영어','일본어'];
type RecordInfo={id:string;cat:number;kind:number;title:string;art:number;date:string;tags:string[];desc:string;unit?:string;
 news?:string;lesson?:[Language,LessonMeta];foundation?:string;topic?:string};
export type Entry=RecordInfo&{terms:string};
const norm=(s:string)=>s.normalize('NFC').toLowerCase().replace(/\s/g,'');
const categoryIds={knowledge:0,thinking:2,'game-design':3,asset:4,report:4,opensource:7};
export function buildIndex(catalog:Catalog,articles:Article[],foundation?:Foundation):Entry[]{
 const all:RecordInfo[]=[];
 for(const ch of course)all.push({id:ch.to,cat:1,kind:0,title:ch.title,art:ch.no===1?0:ch.no%6,date:ch.date,
  tags:[ch.level,ch.part,'Unity','Godot'],desc:ch.reading,topic:ch.topic,unit:ch.level+' '+ch.label+'강'});
 for(const d of catalog.documents){
  const cat=categoryIds[d.kind];
  all.push({id:d.route,cat,kind:cat===2?3:cat===4?2:cat===7?1:0,title:cleanTitle(d.title),art:cat===2?4:all.length%6,date:d.date,
   tags:[...d.tags,d.category,...(cat===2?['알고리즘']:cat===4?['AI']:[])],desc:d.subtitle,topic:d.topic,unit:[d.category,d.number].filter(Boolean).join(' · ')});
 }
 for(const lang of ['english','japanese'] as const)for(const m of catalog.languages[lang]){
  const label=lang==='english'?'영어':'일본어';
  all.push({id:'/language-study/'+lang+'/'+m.id+'/',cat:5,kind:0,title:m.title,art:m.id%6,date:m.date,tags:[label],unit:label+' '+m.id+'강',desc:m.date+' '+label+' 학습',lesson:[lang,m]});
 }
 if(foundation)for(const u of foundation.units)all.push({id:'/language-study/foundation/'+u.id+'/',cat:5,kind:0,title:u.title,art:u.order%6,date:foundation.publishedDate,
  tags:['기초','일본어',foundationModules[u.module]],desc:u.summary,unit:'일본어 기초 '+u.order+'강',foundation:u.id});
 for(const a of articles)all.push({id:'/daily-briefing/?date='+a.date+'&article='+encodeURIComponent(a.id),news:a.id,cat:6,kind:1,title:cleanTitle(a.title),
  art:all.length%6,date:a.date,tags:[...(a.tags||[]),a.category==='ai'?'AI':a.category],desc:a.summary,topic:a.source,unit:a.depth==='brief'?'빠른 요약':'심층 해설'});
 return all.map(e=>{
  const terms=norm([e.title,e.unit,e.topic,categories[e.cat],kinds[e.kind],e.desc,...e.tags].join(' '));
  return {...e,terms,tags:[...new Set([...e.tags,...tags.filter(t=>{
   if(e.cat===1&&(t==='기초'||t==='응용'))return false;
   return t==='AI'?/\bAI\b/i.test(e.title):terms.includes(norm(t))})])]};
 });
}
export function results(entries:Entry[],s:FiltersState,saved:Set<string>){
 const words=s.q.trim().split(/\s+/).map(norm);
 const counts=categories.map(()=>0);
 const candidates=entries.filter(e=>(!s.star||saved.has(e.id))&&(!s.kind||kinds[e.kind]===s.kind)&&(!s.tag||e.tags.includes(s.tag))&&words.every(w=>e.terms.includes(w)));
 for(const e of candidates)counts[e.cat]++;
 const rows=candidates.filter(e=>!s.cat||categories[e.cat]===s.cat);
 const collator=new Intl.Collator('ko',{numeric:true});
 rows.sort((a,b)=>s.sort==='title'?collator.compare(a.title,b.title):s.sort==='old'?a.date.localeCompare(b.date):b.date.localeCompare(a.date));
 return {rows,counts:[candidates.length,...counts]};
}
