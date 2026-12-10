import {apply,type Scene} from '../core/scene';
export const duration=6000;
export const clamp01=(v:number)=>Math.max(0,Math.min(1,v));
const smooth=(v:number)=>{const t=clamp01(v);return t*t*(3-2*t)};
export function sample(base:Scene,time:number){
 const t=clamp01(time/duration), u=smooth((t-.15)/.75);
 return {scene:apply(base,{type:'parameter.set',id:'q',value:u===1?base.x:base.q+(base.x-base.q)*u}),triangle:1-smooth((t-.8)/.15),line:smooth(t/.12)};
}
