import {evaluate,type Scene} from '../core/scene';
export type Target={id:string;x:number;y:number;label:string};
export function targets(s:Scene,kind:string):Target[]{
 const other=kind==='point'?s.q:s.x;
 const t:Target[]=[{id:'coincidence',x:other,y:evaluate(s,other),label:'P = Q'},{id:'axis',x:0,y:evaluate(s,0),label:'Eje y'}];
 if(s.a!==0){t.push({id:'vertex',x:s.h,y:s.k,label:'Vértice'});const r=-s.k/s.a;if(r>=0){const d=Math.sqrt(r);t.push({id:'root-left',x:s.h-d,y:0,label:'Raíz'});if(d>0)t.push({id:'root-right',x:s.h+d,y:0,label:'Raíz'});}}
 return t.filter(t=>Math.abs(t.x)<=20&&Number.isFinite(t.y));
}
export function magnet(raw:number,scale:number,items:Target[],locked:string|null,disabled=false){
 if(disabled)return {value:raw,target:null};
 const previous=items.find(t=>t.id===locked);
 if(previous&&Math.abs(previous.x-raw)*scale<=22)return {value:previous.x,target:previous};
 const nearest=items.reduce<Target|null>((best,t)=>!best||Math.abs(t.x-raw)<Math.abs(best.x-raw)?t:best,null);
 return nearest&&Math.abs(nearest.x-raw)*scale<=12?{value:nearest.x,target:nearest}:{value:raw,target:null};
}
