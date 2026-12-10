import {drawing,blue,green,yellow,gray,type Entry} from './registry';
import type {Point} from '../ir/scene';
export type C2=[Point,Point];
export const norm2=(z:C2)=>z.flat().reduce((s,x)=>s+x*x,0);
export const mul=([a,b]:Point,[c,d]:Point):Point=>[a*c-b*d,a*d+b*c];
export const inBall=(z:C2,r=1)=>norm2(z)<r*r;
export const inPolydisc=(z:C2,r=1)=>z.every(([x,y])=>x*x+y*y<r*r);
export const wirtinger=(dx:Point,dy:Point):[Point,Point]=>[[(dx[0]+dy[1])/2,(dx[1]-dy[0])/2],[(dx[0]-dy[1])/2,(dx[1]+dy[0])/2]];
export const levi=(z:C2,a=1)=>a*norm2(z);
export const hartogs=(z:C2,r=.4)=>inPolydisc(z)&&(Math.hypot(...z[0])<r||Math.hypot(...z[1])>r);
const names=['Complex vector spaces','Polydiscs','Complex balls','Multivariable holomorphy','Wirtinger derivatives','Complex hypersurfaces','Hartogs figure','Pseudoconvex domains','Levi form'];
export const severalComplexVariables:Entry[]=names.flatMap((name,k)=>Array.from({length:k===8?3:5},(_,i)=>({id:`scv-${k}-${i}`,field:'Complex Structures',area:'Several Complex Variables',topic:name,title:`${name} · ${i+1}`,description:'Explicit low-dimensional sections or projections of complex domains.',parameters:[{id:'t',label:'Section / variation',min:0,max:12,initial:4}],build:({t})=>{const d=drawing(),a=t/12,b=.35+i*.1,z:Point=[a*Math.cos(i),a*Math.sin(i)];let formula='';const circle=(at:Point,r:number,c:string)=>{if(r>0)d.objects.push({id:`o${d.objects.length}`,kind:'circle',at,radius:r,color:c,opacity:1})};
if(k===0){for(const [j,p] of [z,[b,a] as Point].entries()){const x=j*4-2;circle([x,0],1.5,gray);d.line([x,0],[x+p[0],p[1]],blue);d.point([x+p[0],p[1]],yellow);d.label([x,-2],`z${j+1}`)}formula='C² = R⁴; two complex coordinate planes';}
else if(k===1||k===2||k===6||k===7){for(let x=0;x<25;x++)for(let y=0;y<25;y++){const u=(x-12)/12,v=(y-12)/12,p:C2=[[u,0],[v,a*b]];const inside=k===1?inPolydisc(p):k===6?hartogs(p,b):inBall(p);if(inside)d.point([u*2.7,v*2.7],blue,.065);else if(k===6&&inPolydisc(p))d.point([u*2.7,v*2.7],gray,.035)}formula=k===1?'|z₁|<1, |z₂|<1':k===6?`Hartogs figure: |z₁|<${b.toFixed(2)} or |z₂|>${b.toFixed(2)}, inside unit polydisc; holomorphic extension to polydisc`:k===7?'ρ=|z₁|²+|z₂|²−1; Levi matrix I > 0':'|z₁|²+|z₂|²<1';}
else if(k===3||k===4){const w:Point=[b,a],f=mul(z,w);d.line([-3,0],[-3+z[0],z[1]],blue);d.line([-1,0],[-1+w[0],w[1]],green);d.line([2,0],[2+f[0],f[1]],yellow);d.label([-3,-1],'z₁');d.label([-1,-1],'z₂');d.label([2,-1],'f');formula=k===3?'f(z₁,z₂)=z₁z₂; holomorphic polynomial':'∂f/∂z̄₁=∂f/∂z̄₂=0; ∂f/∂z₁=z₂';}
else if(k===5){for(let j=0;j<9;j++){const x=(j-4)*.65;for(let l=0;l<24;l++){const u=l*Math.PI/12,p:Point=[b*Math.cos(u),b*Math.sin(u)],q=mul(p,p);d.point([x+q[0],(j-4)*.3+q[1]+a*.2],blue,.045)}}formula='z₂=z₁²; schematic stacked projections of a complex curve';}
else {for(let j=0;j<12;j++){const u=j*Math.PI/6;const p:Point=[Math.cos(u),Math.sin(u)];d.line([0,0],[p[0]*(1+b),p[1]*(1+b)],green)}circle([0,0],a+.1,yellow);formula=`ρ=a|z|²; Levi(v)=a||v||²; a=${b.toFixed(2)}>0`;}
return {objects:d.objects,formula}}})));
