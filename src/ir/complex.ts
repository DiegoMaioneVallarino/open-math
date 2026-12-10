export type Z=[number,number];
export const add=([a,b]:Z,[c,d]:Z):Z=>[a+c,b+d];
export const mul=([a,b]:Z,[c,d]:Z):Z=>[a*c-b*d,a*d+b*c];
export const abs=(z:Z)=>Math.hypot(...z);
export const arg=([a,b]:Z)=>Math.atan2(b,a);
export function div(a:Z,[c,d]:Z):Z{const m=c*c+d*d;if(!m)throw Error('Polo');return mul(a,[c/m,-d/m])}
export const maps={square:(z:Z)=>mul(z,z),cube:(z:Z)=>mul(mul(z,z),z),exp:([x,y]:Z):Z=>[Math.exp(x)*Math.cos(y),Math.exp(x)*Math.sin(y)],inverse:(z:Z)=>div([1,0],z),mobius:(z:Z)=>div(add(z,[-1,0]),add(z,[1,0]))};
export type MapId=keyof typeof maps;
export function roots(n:number):Z[]{if(!Number.isInteger(n)||n<1||n>128)throw Error('Invalid order');return Array.from({length:n},(_,i)=>[Math.cos(2*Math.PI*i/n),Math.sin(2*Math.PI*i/n)])}
export function mapped(z:Z,id:MapId,t=1):Z|null{if(!Number.isFinite(t)||t<0||t>1)throw Error('Invalid progress');if(!z.every(Number.isFinite))return null;if(t===0)return z;try{const w=maps[id](z),p:Z=[z[0]*(1-t)+w[0]*t,z[1]*(1-t)+w[1]*t];return p.every(Number.isFinite)?p:null}catch{return null}}
export function grid(id:MapId,t:number):Z[][]{const lines:Z[][]=[];for(let k=-8;k<=8;k++)for(const vertical of [true,false]){let line:Z[]=[];for(let i=0;i<=160;i++){const s=-2+i/40,z:Z=vertical?[k/4,s]:[s,k/4];const pole=t>0&&((id==='inverse'&&abs(z)<.08)||(id==='mobius'&&abs(add(z,[1,0]))<.08));const p=pole?null:mapped(z,id,t);if(!p||abs(p)>30){if(line.length>1)lines.push(line);line=[]}else line.push(p)}if(line.length>1)lines.push(line)}return lines}
export function color(z:Z|null):string{if(!z)return '#ffffff';const m=abs(z);if(m===0)return '#000000';return `hsl(${(arg(z)*180/Math.PI+360)%360},85%,${25+30*(1-Math.exp(-m))}%)`}
