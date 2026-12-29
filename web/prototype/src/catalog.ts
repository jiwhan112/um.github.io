import excerpts from './lessons.json'
export type Entry={id:string;cat:number;kind:number;title:string;art:number;date:string;tags:string[];desc:string;unit?:string;source?:string;sections:string[][]}
export const categories=['프로그래밍 학습','게임 수학·물리학','사고력 훈련','게임 기획 연구실','AI 리소스 실험실','언어 학습','데일리 브리핑','오픈소스 보관함']
export const kinds=['강의','아티클','실험','문제']
export const tags=['Unity','Godot','C++','알고리즘','AI','3D','기초','응용','그래픽스']
const samples:[string,number,number,number,string,string,string,string,string][]=[
 ['path',0,1,0,'3D 공간에서 길을 찾는 법','알고리즘 3D Unity','복셀로 공간을 나누고 A*로 경로를 찾는 과정을 따라갑니다.','비행하는 캐릭터에게는 벽을 돌아가는 길과 위로 넘어가는 길이 모두 있어요. 바닥에 그린 지도 한 장으로는 이 차이를 표현하기 어렵습니다.','먼저 공간을 일정한 크기의 정육면체로 나눕니다. 각각의 작은 칸을 복셀이라고 해요. 캐릭터가 들어갈 수 있는 빈 칸을 연결하면 공간을 탐색할 수 있는 그래프가 됩니다.'],
 ['voxel',0,0,1,'복셀로 만드는 3D 내비게이션','Unity 3D 알고리즘','공간을 격자로 나누고 이동 가능한 칸을 연결해 봅니다.','복셀 한 변을 절반으로 줄이면 한 공간에 필요한 칸은 여덟 배로 늘어납니다.','비어 있는 큰 공간은 묶어 두고 장애물 경계에서만 더 작은 칸을 사용해 보세요.'],
 ['shot',1,2,2,'움직이는 적을 맞히는 예측 사격','Unity Godot 응용','총알과 표적이 같은 시각에 도착할 좌표를 구합니다.','오른쪽 8 m에서 위로 달리는 적을 생각해 봅시다. 표적의 속력은 3 m/s이고 총알은 5 m/s입니다.','2초 뒤 표적은 (8, 6)에 도달합니다. 이 점까지의 직선거리는 10 m로 총알이 2초 동안 가는 거리와 같아요.'],
 ['noise',4,2,3,'노이즈로 자연스러운 지형 만들기','그래픽스 3D Godot','큰 산맥과 작은 바위의 높이를 서로 다른 주기로 합칩니다.','완만한 언덕에 세밀한 질감을 더할 때는 주기를 짧게 하고 진폭도 줄입니다.','첫 번째 층은 지형의 윤곽을 결정합니다. 두 번째 층의 진폭을 절반으로 줄이며 경사면을 비교해 보세요.'],
 ['tree',2,3,4,'두 트리의 첫 공통 조상 찾기','C++ 알고리즘','깊이가 다른 두 노드의 부모를 거슬러 올라갑니다.','두 노드 모두 부모 참조를 가지고 있다고 가정합니다. 루트까지 몇 번 이동해야 하는지 각각 세어 보세요.','더 깊은 노드만 깊이 차이만큼 올립니다. 이제 두 노드를 한 단계씩 함께 움직이고 처음 만난 지점을 반환합니다.'],
 ['light',0,1,5,'표면의 법선과 빛의 방향','그래픽스 3D','빛이 닿는 각도로 표면의 밝기를 계산합니다.','법선과 광원을 향하는 방향을 먼저 단위 벡터로 만듭니다.','두 벡터의 내적이 0보다 작다면 직접광은 0으로 제한합니다. 표면을 60도 돌려 밝기 변화를 관찰하세요.'],
 ['store',3,1,0,'편의점 시뮬레이션의 가격 설계','기초','판매가와 판매량을 함께 바꿔 하루 이익을 비교합니다.','판매가가 오르면 한 개를 팔아 남는 금액은 늘지만 수요는 줄어들 수 있습니다.','같은 원가 조건에서 가격별 예상 판매량을 적고 단위 이익을 곱해 보세요.'],
 ['gpu',6,1,1,'렌더링 비용을 읽는 세 가지 지표','그래픽스','프레임 시간, 드로 콜, 메모리 사용량을 한 장면에서 비교합니다.','초당 프레임 수를 시간으로 바꾸면 실제 비용이 보입니다.','60 FPS에서는 프레임 하나에 약 16.7 ms를 쓸 수 있습니다. 같은 장면에서 한 가지 설정만 바꿔 다시 측정합니다.'],
 ['words',5,0,2,'개발 영어로 읽는 충돌 판정','기초','충돌 이벤트와 겹침 검사를 설명하는 영어 표현을 익힙니다.','Overlap은 두 영역이 겹쳐 있는 상태를 설명합니다.','Enter는 진입한 순간을, stay는 계속 겹친 동안을 가리킵니다. 상태와 사건을 구분해 문장을 적어보세요.'],
 ['ai',4,2,5,'아이템 아이콘의 실루엣 비교 실험','AI 그래픽스','작은 크기에서도 구분되는 게임 아이콘을 실험합니다.','색을 걷어 내고 단색 윤곽만 남겨 서로 구분되는지 봅니다.','같은 도형을 24픽셀과 48픽셀에서 나란히 비교하세요. 작은 크기에서도 병목과 몸통의 차이가 드러나야 합니다.'],
 ['code',7,1,3,'Godot의 씬 트리 구조 읽기','Godot C++','엔진 소스를 열기 전에 노드의 소유와 생명주기를 정리합니다.','노드는 트리의 한 지점이고 씬은 저장해서 다시 쓸 수 있는 노드의 묶음입니다.','부모와 자식이 각각 준비되는 시점을 출력해 실행 순서를 확인합니다.'],
 ['long',2,3,4,'여러 층을 오가는 캐릭터가 움직이는 발판에서 내려 좁은 통로를 지나기까지 필요한 경로 탐색 조건 정리하기','알고리즘 응용','도착 시간에 따라 연결이 달라지는 그래프를 설계합니다.','움직이는 발판은 특정 시각에만 건너갈 수 있는 연결입니다.','플레이어가 발판에 도착한 시간과 다음 탑승 가능 시간의 차이를 경로 비용에 더합니다.']
]
export const demo:Entry[]=samples.map(([id,cat,kind,art,title,words,desc,a,b],i)=>({
 id,cat,kind,art,title,tags:words.split(' '),desc,date:i<6?'2026-12-29':'2026-12-2'+(7-(i-6)),
 sections:i===0?[
 ['공간 나누기',a,b],
 ['이웃 연결하기','각 칸에서 면이 맞닿은 여섯 방향을 먼저 연결합니다. 대각선까지 허용하면 이웃은 최대 26개가 돼요. 두 칸 사이에 벽이 끼어 있는지 확인해야 모서리를 뚫고 이동하는 문제를 막을 수 있습니다.','통로의 너비도 중요합니다. 캐릭터의 중심만 지나갈 수 있는 좁은 틈은 몸체가 통과할 수 있는 길에서 제외합니다.'],
 ['A*로 탐색하기','지금까지 실제로 이동한 거리 g와 목표까지 남은 거리의 추정값 h를 더합니다. 이 합이 가장 작은 후보부터 살펴봅니다.','한 변이 1인 빈 공간에서 현재 좌표가 (0, 0, 0)이고 목적지가 (3, 4, 0)이라면 직선거리는 5입니다. 실제 거리로 비용을 계산하면 장애물이 있어도 5는 남은 이동 거리의 하한으로 쓸 수 있습니다.'],
 ['경로 다듬기','탐색이 끝난 뒤 중간 지점을 하나씩 건너뛰어 봅니다. 몸체가 장애물에 닿지 않고 이동할 수 있다면 불필요한 꺾임을 줄일 수 있어요.','같은 공간에서 복셀의 한 변을 절반으로 줄여 보세요. 방문한 칸 수와 최종 이동 거리를 함께 비교하면 더 세밀한 지도가 필요한지 판단하기 쉽습니다.']
 ]:[['문제 살펴보기',a],['핵심 아이디어',b]]
}))
export const entries:Entry[]=[...demo,...excerpts]
export type State={cat:string;kind:string;tag:string;q:string;sort:string;view:string;id:string;star:string}
export const defaults:State={cat:'',kind:'',tag:'',q:'',sort:'',view:'',id:'',star:''}
export function decode(hash:string){
 const raw=new URLSearchParams(hash.slice(1)),value={...defaults}
 for(const k of Object.keys(value) as (keyof State)[])value[k]=raw.get(k)||''
 return value
}
export function link(s:State){
 const p=new URLSearchParams()
 for(const [k,v] of Object.entries(s))if(v)p.set(k,v)
 return '#'+p.toString()
}
const norm=(s:string)=>s.normalize('NFC').toLowerCase().replace(/\s/g,'')
export function match(s:State,stars:string[]){
 const words=s.q.toLowerCase().trim().split(/\s+/)
 const rows=entries.filter(e=>(!s.star||stars.includes(e.id))&&(!s.cat||categories[e.cat]===s.cat)&&(!s.kind||kinds[e.kind]===s.kind)&&(!s.tag||e.tags.includes(s.tag))&&words.every(w=>norm([e.title,e.unit,categories[e.cat],kinds[e.kind],e.desc,...e.tags].join(' ')).includes(norm(w))))
 return rows.sort((a,b)=>s.sort==='title'?a.title.localeCompare(b.title,'ko',{numeric:true}):s.sort==='old'?a.date.localeCompare(b.date):b.date.localeCompare(a.date))
}
