import {evaluate,type Scene} from './scene';
export type Point={x:number;y:number};
export function resolve(s:Scene){
 const P:Point={x:s.x,y:evaluate(s,s.x)}, Q:Point={x:s.q,y:evaluate(s,s.q)};
 const dx=Q.x-P.x, dy=Q.y-P.y;
 // Exact polynomial divided difference, avoiding cancellation near coincidence.
 const tangent=dx===0, slope=s.a*(s.x+s.q-2*s.h);
 return {P,Q,dx,dy,tangent,slope,quotient:tangent?null:slope,line:(x:number)=>P.y+slope*(x-P.x)};
}
export const dependencyGraph={P:['a','h','k','x'],Q:['a','h','k','q'],dx:['P','Q'],dy:['P','Q'],slope:['a','h','x','q'],line:['P','slope']} as const;
