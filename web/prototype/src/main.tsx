import React from 'react'
import {createRoot} from 'react-dom/client'
import Library from './Library'
import './style.css'
class Boundary extends React.Component<{children:React.ReactNode}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<div className="empty" role="alert"><h1>자료를 열 수 없어요</h1><button onClick={()=>location.reload()}>다시 불러오기</button></div>:this.props.children}
}
createRoot(document.getElementById('root')!).render(<Boundary><Library/></Boundary>)
