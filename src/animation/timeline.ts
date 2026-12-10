import {apply,type Scene} from '../core/scene';
export const duration=6000;
export const clamp01=(v:number)=>Math.max(0,Math.min(1,v));
const smooth=(v:number)=>{const t=clamp01(v);return t*t*(3-2*t)};
export function sample(base:Scene,time:number){
 const u=smooth((time-1600)/4400);
 return {scene:apply(base,{type:'parameter.set',id:'q',value:u===1?base.x:base.q+(base.x-base.q)*u}),points:smooth(time/800),line:smooth((time-800)/800),triangle:smooth((time-800)/800)*(1-smooth((time-4800)/1200))};
}
