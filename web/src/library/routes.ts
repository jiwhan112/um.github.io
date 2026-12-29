import {useLocation} from 'react-router-dom';

export const defaults={cat:'',kind:'',tag:'',q:'',sort:'',view:'',star:''};
export type FiltersState=typeof defaults;
export function filtersFrom(search:string){
 const p=new URLSearchParams(search), next={...defaults};
 for(const field of Object.keys(next) as (keyof FiltersState)[])next[field]=p.get('lib-'+field)||'';
 return next;
}
export function libraryURL(to:string,state:FiltersState){
 const [path,query]=to.split('?');
 const params=new URLSearchParams(query);
 if(path!=='/')params.set('library','1');
 for(const [field,v] of Object.entries(state))if(v)params.set('lib-'+field,v);
 return path+(params.size?'?'+params.toString():'');
}
// Keep library context on lesson paging, without changing links in the standalone workspace.
export function useLessonURL(){
 const {search}=useLocation();
 return (to:string)=>new URLSearchParams(search).get('library')==='1'?libraryURL(to,filtersFrom(search)):to;
}
export function selectTab(params:URLSearchParams,tab:string){
 const next=new URLSearchParams(params);
 next.set('tab',tab);
 return next;
}
