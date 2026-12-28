// 화면과 백업은 기존 답안 객체를 유지하고, 서버에는 서로 다른 기기의 풀이가
// 같은 행을 덮어쓰지 않도록 문제마다 별도 행을 사용한다.
export const mathKeys = {review:'atlas-math-review-v1',engine:'atlas-math-engine-v1'} as const;
const prefix = mathKeys.review + ':';
const question = /^(?:game-math(?:-(?:0[2-9]|[1-9]\d|10[0-8]))?|part-(?:[0-9]|1[01]))$/;
type Answers = Record<string,number>;
type Pending = Record<string,number>;
type Row = {storage_key:string;value:string};
function answers(raw:string|null):Answers {
 if(!raw)return {};
 try {
  const obj:unknown=JSON.parse(raw);
  if(obj && typeof obj==='object' && !Array.isArray(obj)){
   return Object.fromEntries(Object.entries(obj).filter(([id,v])=>question.test(id)&&[0,1,2].includes(v)));
  }
 }catch { /* 손상된 값을 서버로 보내지 않는다. */ }
 return {};
}

export function markReviewChanges(before:string|null,after:string|null,queue:Pending){
 const old=answers(before), current=answers(after);
 for(const id of new Set([...Object.keys(old),...Object.keys(current)])){
  if(old[id]!==current[id]){
   const key=prefix+id;
   queue[key]=Math.max(Date.now(),(queue[key]??0)+1);
  }
 }
}

export function reviewPlan(raw:string|null,records:Row[],queue:Pending){
 const local=answers(raw);
 const remote=new Map<string,string>();
 for(const {storage_key:key,value} of records){
  if(typeof key!=='string'||!key.startsWith(prefix)||!['0','1','2','null'].includes(value))continue;
  const id=key.slice(prefix.length);
  if(question.test(id))remote.set(id,value);
 }
 const ids=new Set([...Object.keys(local),...remote.keys()]);
 for(const key of Object.keys(queue)){
  if(key.startsWith(prefix)&&question.test(key.slice(prefix.length)))ids.add(key.slice(prefix.length));
 }
 const writes:Row[]=[],done:string[]=[];
 for(const id of ids){
  const key=prefix+id;
  const saved=remote.get(id);
  if(queue[key]!==undefined||saved===undefined){
   // 초기화한 문제도 전송한다. 다른 기기의 이전 답이 다시 올라오는 것을 막는다.
   const value=JSON.stringify(local[id]??null);
   if(value!==saved)writes.push({storage_key:key,value});
   if(queue[key]!==undefined)done.push(key);
  }else if(saved==='null')delete local[id];
  else local[id]=Number(saved);
 }
 return {merged:JSON.stringify(local),writes,done,hasRemote:remote.size>0};
}
