export type Tensor={shape:number[];data:number[]};
export function size(s:number[]){if(s.length>8||s.some(n=>!Number.isInteger(n)||n<1)||s.reduce((a,b)=>a*b,1)>100000)throw Error('Invalid shape');return s.reduce((a,b)=>a*b,1)}
export function tensor(shape:number[],data:number[]):Tensor{if(size(shape)!==data.length||!data.every(Number.isFinite))throw Error('Invalid data');return {shape:[...shape],data:[...data]}}
export function indices(s:number[],i:number){if(!Number.isInteger(i)||i<0||i>=size(s))throw Error('Invalid offset');return s.map((_,j)=>Math.floor(i/size(s.slice(j+1)))%s[j])}
export function get(t:Tensor,i:number[]){if(i.length!==t.shape.length||i.some((v,j)=>!Number.isInteger(v)||v<0||v>=t.shape[j]))throw Error('Invalid index');return t.data[i.reduce((a,v,j)=>a*t.shape[j]+v,0)]}
export function generate(s:number[],fn:(i:number[])=>number){return tensor(s,Array.from({length:size(s)},(_,i)=>fn(indices(s,i))))}
function axis(t:Tensor,a:number){if(!Number.isInteger(a)||a<0||a>=t.shape.length)throw Error('Invalid axis')}
export function slice(t:Tensor,a:number,k:number){axis(t,a);if(!Number.isInteger(k)||k<0||k>=t.shape[a])throw Error('Invalid slice');return generate(t.shape.filter((_,j)=>j!==a),i=>{i.splice(a,0,k);return get(t,i)})}
export function permute(t:Tensor,p:number[]){if(p.length!==t.shape.length||new Set(p).size!==p.length)throw Error('Invalid permutation');p.forEach(a=>axis(t,a));return generate(p.map(a=>t.shape[a]),i=>get(t,t.shape.map((_,j)=>i[p.indexOf(j)])))}
export function outer(a:Tensor,b:Tensor){return generate([...a.shape,...b.shape],i=>get(a,i.slice(0,a.shape.length))*get(b,i.slice(a.shape.length)))}
export function contract(t:Tensor,a:number,b:number){axis(t,a);axis(t,b);if(a===b||t.shape[a]!==t.shape[b])throw Error('Incompatible axes');return generate(t.shape.filter((_,j)=>j!==a&&j!==b),i=>{let sum=0;for(let k=0;k<t.shape[a];k++){let q=0;sum+=get(t,t.shape.map((_,j)=>j===a||j===b?k:i[q++]));}return sum})}
