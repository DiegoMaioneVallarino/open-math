import {defaultFunction,type FunctionSpec} from './functions';
export type Rule='left'|'midpoint'|'right';
export type IntegralScene={a:number;b:number;n:number;rule:Rule};
export const integralInitial:IntegralScene={a:0,b:3,n:4,rule:'midpoint'};
export const integrand=(x:number)=>x*x/2;
export function integrate(s:IntegralScene,f:FunctionSpec=defaultFunction){const dx=(s.b-s.a)/s.n;const offset=s.rule==='left'?0:s.rule==='right'?1:.5;const rectangles=Array.from({length:s.n},(_,i)=>{const x=s.a+i*dx;return {x,width:dx,height:f.value(x+offset*dx)}});const sum=rectangles.reduce((v,r)=>v+r.width*r.height,0);const exact=f.primitive(s.b)-f.primitive(s.a);return {dx,rectangles,sum,exact,error:Math.abs(sum-exact)}}
export function endpoint(s:IntegralScene,key:'a'|'b',value:number):IntegralScene{return {...s,[key]:key==='a'?Math.max(-2,Math.min(s.b-.05,value)):Math.min(4,Math.max(s.a+.05,value))}}
