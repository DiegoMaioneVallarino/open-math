import {drawing,blue,green,yellow,gray,type Entry} from './registry';
import type {Point} from '../ir/scene';
export const mul=(a:Point,b:Point):Point=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
export const term=(n:number,s:number,t:number):Point=>[n**(-s)*Math.cos(t*Math.log(n)),-(n**(-s))*Math.sin(t*Math.log(n))];
export const primes=(n:number)=>Array.from({length:n-1},(_,i)=>i+2).filter(p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true});
export function factor(p:number,s:number,t:number):Point{const [a,b]=term(p,s,t),d=(1-a)**2+b*b;return [(1-a)/d,b/d]}
export function sums(n:number,s:number,t:number):Point[]{let a:Point=[0,0];return [a,...Array.from({length:n},(_,i)=>{const b=term(i+1,s,t);return a=[a[0]+b[0],a[1]+b[1]]})]}
export function products(n:number,s:number,t:number):Point[]{let a:Point=[1,0];return [a,...primes(n).map(p=>a=mul(a,factor(p,s,t)))]}
const names=['Dirichlet series','Partial sum paths','Absolute convergence','Convergence regions','Prime geometric factors','Euler expansion','Partial Euler products','Log Euler product','Dirichlet convolution','Nonvanishing half-plane'];
export const riemannDirichlet:Entry[]=names.flatMap((title,k)=>Array.from({length:5},(_,i)=>({id:`rh-dirichlet-${k}-${i}`,field:'Riemann Hypothesis Research Atlas',area:'Dirichlet Series & Euler Products',topic:title,title:`${title} · ${i+1}`,description:'Finite numerical models; infinite identities require absolute convergence.',parameters:[{id:'t',label:'Terms / imaginary coordinate',min:0,max:12,initial:6}],build:({t})=>{const d=drawing(),s=1.25+i*.25,N=20+10*t,T=t+i;let formula='';const plot=(a:Point[],color=blue)=>{const m=Math.max(1,...a.map(p=>Math.max(Math.abs(p[0]),Math.abs(p[1]))));const P=(p:Point):Point=>[p[0]*2.5/m,p[1]*2.5/m];for(let j=1;j<a.length;j++)d.line(P(a[j-1]),P(a[j]),color);d.point(P(a[a.length-1]),yellow)};const graph=(a:number[],color=blue)=>{const m=Math.max(1,...a.map(Math.abs));for(let j=1;j<a.length;j++)d.line([-4+8*(j-1)/(a.length-1),2.4*a[j-1]/m],[-4+8*j/(a.length-1),2.4*a[j]/m],color)};
if(k===0||k===1){d.line([-4,0],[4,0],gray);d.line([0,-3],[0,3],gray);plot(sums(N,s,k===0?0:T));formula=`Σ n^(-s), N=${N}, σ=${s}, t=${k===0?0:T}`}
else if(k===2){graph(sums(N,s,0).map(p=>p[0]));formula=`Absolute partial sums, σ=${s}`}
else if(k===3){d.rect(0,-2.5,4,5,green);d.line([0,-2.5],[0,2.5],yellow);d.label([0,-2.8],'σ=1');d.point([(s-1)*2,(t-6)/3],yellow);formula='Absolute convergence of ζ series: Re(s)>1'}
else if(k===4){const p=primes(20)[i],a:Point[]=[[0,0]];for(let j=0;j<=t;j++){const q=term(p**j,s,T),r=a[a.length-1];a.push([r[0]+q[0],r[1]+q[1]])}plot(a);formula=`Geometric factor p=${p}: sum through exponent ${t}`}
else if(k===5){const ps=primes(12).slice(0,i+1);for(let n=1;n<=N;n++){let a=n;for(const p of ps)while(a%p===0)a/=p;const x=-4+8*((n-1)%20)/20,y=2.5-Math.floor((n-1)/20)*.7;d.point([x,y],a===1?yellow:gray,.08)}formula=`Integers ≤${N} supported on primes ${ps.join(',')}`}
else if(k===6){plot(products(N,s,T));formula=`Partial Euler product, p≤${N}`}
else if(k===7){let a:Point=[0,0];const path:Point[]=[a];for(const p of primes(N))for(let j=1;j<=5;j++){const q=term(p**j,s,T);a=[a[0]+q[0]/j,a[1]+q[1]/j];path.push(a)}plot(path);formula='Log Euler product: finite sum of p^(-ks)/k, k≤5'}
else if(k===8){const n=12+i*6+t;for(let j=1;j<=n;j++)if(n%j===0){const x=-4+8*j/n;d.line([x,-1],[4-8*(n/j)/n,1],blue);d.label([x,-1.3],String(j))}formula=`Convolution at n=${n}: divisor pairs d·(n/d)=n`}
else{graph(products(N,s,T).map(p=>Math.log(Math.hypot(...p))));formula='Log modulus of finite nonzero Euler products; infinite nonvanishing follows from absolute log convergence'}return {objects:d.objects,formula}}})));
