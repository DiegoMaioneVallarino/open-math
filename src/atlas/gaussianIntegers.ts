import {drawing,blue,green,yellow,gray,type Entry} from './registry';
import type {Point} from '../ir/scene';
export const norm=([a,b]:Point)=>a*a+b*b;
export const mul=([a,b]:Point,[c,d]:Point):Point=>[a*c-b*d,a*d+b*c];
export const sub=([a,b]:Point,[c,d]:Point):Point=>[a-c,b-d];
export function divide(a:Point,b:Point){const n=norm(b);if(!n)throw Error('zero divisor');const [x,y]=mul(a,[b[0],-b[1]]);const q:Point=[Math.round(x/n),Math.round(y/n)];return {q,r:sub(a,mul(q,b))};}
export function gcd(a:Point,b:Point):Point{while(norm(b)){const r=divide(a,b).r;a=b;b=r}return a}
export function prime(n:number){if(n<2||!Number.isInteger(n))return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
export function gaussianPrime([a,b]:Point){return a*b===0?prime(Math.abs(a||b))&&Math.abs(a||b)%4===3:prime(a*a+b*b)}
const fmt=([a,b]:Point)=>`${a}${b<0?'':'+'}${b}i`;
const titles=['Gaussian lattice','Norm and conjugation','Geometric multiplication','Units and associates','Gaussian divisibility','Gaussian primes','Rational prime factorization','Euclidean division','Gaussian gcd'];
export const gaussianIntegers:Entry[]=titles.flatMap((title,k)=>Array.from({length:5},(_,j)=>({id:`gaussian-${k}-${j}`,field:'Complex structures',area:'Gaussian integers',topic:title,title:`${title} ${j+1}`,description:'Finite Gaussian integer experiment',parameters:[{id:'t',label:'Integer parameter',min:0,max:12,initial:4}],build:({t})=>{const d=drawing(),a:Point=[j+2,t-6],b:Point=[2,j%3+1],s=.35;const p=(v:Point):Point=>[v[0]*s,v[1]*s];const mark=(v:Point,c=yellow)=>d.point(p(v),c,.12);const arrow=(v:Point,c=blue)=>{d.line([0,0],p(v),c);mark(v,c)};let formula='';for(let x=-10;x<=10;x++)for(let y=-7;y<=7;y++){const v:Point=[x,y];d.point(p(v),k===5&&gaussianPrime(v)?green:k===4&&norm(divide(v,b).r)===0?green:gray,.035)}
if(k===0){mark(a);formula=`z=${fmt(a)}`}
if(k===1){arrow(a);arrow([a[0],-a[1]],green);formula=`N(${fmt(a)})=${norm(a)}`}
if(k===2){const c=mul(a,b);const scale=3/Math.max(8,Math.abs(c[0]),Math.abs(c[1]));d.line([0,0],[c[0]*scale,c[1]*scale],green);arrow(a);arrow(b,yellow);formula=`(${fmt(a)})(${fmt(b)})=${fmt(c)}; product rescaled`}
if(k===3){for(const u of [[1,0],[0,1],[-1,0],[0,-1]] as Point[])arrow(mul(a,u),green);formula=`Associates of ${fmt(a)}`}
if(k===4){mark(a);formula=`${fmt(b)} divides ${fmt(a)}: ${norm(divide(a,b).r)===0}`}
if(k===5){mark(a);formula=`${fmt(a)} Gaussian prime: ${gaussianPrime(a)}`}
if(k===6){const q=[2,3,5,7,13][j];const ps=[2,3,5,7,13,17,19,23,29,31,37,41,43];const n=ps[(ps.indexOf(q)+t)%ps.length];if(n%4===1||n===2){let x=1;while(!Number.isInteger(Math.sqrt(n-x*x)))x++;const y=Math.sqrt(n-x*x);arrow([x,y]);arrow([x,-y],green);formula=`${n}=(${fmt([x,y])})(${fmt([x,-y])})`}else{mark([Math.min(n,10),0]);formula=`${n} remains prime in Z[i] (marker clipped)`}}
if(k===7){const {q,r}=divide(a,b);arrow(a);arrow(r,green);formula=`${fmt(a)}=(${fmt(q)})(${fmt(b)})+(${fmt(r)}); N(r)<N(b)`}
if(k===8){let x=a,y=b;arrow(x);while(norm(y)){arrow(y,green);const r=divide(x,y).r;x=y;y=r}formula=`gcd(${fmt(a)},${fmt(b)}) ~ ${fmt(x)}`}
return {objects:d.objects,formula}}})));
