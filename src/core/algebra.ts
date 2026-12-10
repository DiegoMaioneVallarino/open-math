export type Equation={a:number;b:number;c:number};
export type Operation='subtract'|'divide';
export const examples:Equation[]=[{a:2,b:3,c:7},{a:3,b:-5,c:7},{a:-2,b:4,c:10}];
export function nextOperation(e:Equation):Operation|null{return e.b!==0?'subtract':e.a!==1?'divide':null;}
export function transform(e:Equation,op:Operation):Equation{if(op!==nextOperation(e)||e.a===0)throw Error('Invalid operation');return op==='subtract'?{a:e.a,b:0,c:e.c-e.b}:{a:1,b:0,c:e.c/e.a};}
export const solution=(e:Equation)=>(e.c-e.b)/e.a;
