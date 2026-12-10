export type Scene={a:number;h:number;k:number;x:number;q:number};
export type Op={type:'parameter.set';id:keyof Scene;value:number}|{type:'vertex.set';h:number;k:number};
export const initial:Scene={a:.5,h:0,k:0,x:1.2,q:2.8};
export const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
export function apply(s:Scene,op:Op):Scene{
 if(op.type==='vertex.set')return Number.isFinite(op.h)&&Number.isFinite(op.k)?{...s,h:clamp(op.h,-20,20),k:clamp(op.k,-20,20)}:s;
 if(!Number.isFinite(op.value))return s;
 return {...s,[op.id]:op.id==='a'?clamp(op.value,-3,3):clamp(op.value,-20,20)};
}
export const evaluate=(s:Scene,x:number)=>s.a*(x-s.h)**2+s.k;
export const coefficientAt=(s:Scene,y:number)=> (y-s.k)/4;
