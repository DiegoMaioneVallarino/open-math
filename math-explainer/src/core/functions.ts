export type FunctionSpec={id:string;label:string;tex:string;derivativeTex:string;value:(x:number)=>number;derivative:(x:number)=>number;primitive:(x:number)=>number};
export const functions:readonly FunctionSpec[]=[
{id:'quadratic',label:'Parábola',tex:'\\frac{x^2}{2}',derivativeTex:'x',value:x=>x*x/2,derivative:x=>x,primitive:x=>x**3/6},
{id:'sine',label:'Seno',tex:'\\sin(x)',derivativeTex:'\\cos(x)',value:Math.sin,derivative:Math.cos,primitive:x=>-Math.cos(x)},
{id:'cubic',label:'Cúbica',tex:'\\frac{x^3}{8}',derivativeTex:'\\frac{3x^2}{8}',value:x=>x**3/8,derivative:x=>3*x*x/8,primitive:x=>x**4/32},
{id:'exponential',label:'Exponencial',tex:'e^{x/2}',derivativeTex:'\\frac12 e^{x/2}',value:x=>Math.exp(x/2),derivative:x=>Math.exp(x/2)/2,primitive:x=>2*Math.exp(x/2)}];
export const defaultFunction=functions[0];
export function relation(f:FunctionSpec,x:number){const y=f.value(x),slope=f.derivative(x);return {x,y,slope,tangent:(u:number)=>y+slope*(u-x)}}
