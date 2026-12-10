export type Scene={a:number;x:number};
export type Op={type:'parameter.set';id:'a'|'x';value:number};
export const initial:Scene={a:.5,x:1.2};
export const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
export function apply(s:Scene,op:Op):Scene{if(!Number.isFinite(op.value))return s;return {...s,[op.id]:op.id==='a'?clamp(op.value,-3,3):clamp(op.value,-20,20)}}
export const evaluate=(s:Scene,x:number)=>s.a*x*x;
