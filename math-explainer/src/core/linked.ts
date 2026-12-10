import {evaluate,type Scene} from './scene';
export const derivative=(s:Scene,x:number)=>2*s.a*(x-s.h);
export function linked(s:Scene){const x=s.x,y=evaluate(s,x),slope=derivative(s,x);return {x,y,slope,tangent:(u:number)=>y+slope*(u-x)};}
