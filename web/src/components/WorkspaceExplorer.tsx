import { createContext, useContext, useEffect, useState } from 'react';
export const WorkspaceExplorerContext=createContext<HTMLElement|null>(null);
export function useWorkspaceExplorer(){return useContext(WorkspaceExplorerContext);}
export function useDesktopWorkspace(){
  const [desktop,setDesktop]=useState(()=>window.matchMedia('(min-width: 761px)').matches);
  useEffect(()=>{
    const media=window.matchMedia('(min-width: 761px)');
    const update=()=>setDesktop(media.matches);
    media.addEventListener('change',update);
    update();
    return ()=>media.removeEventListener('change',update);
  },[]);
  return desktop;
}
