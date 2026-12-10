import {drawing,blue,green,yellow,gray,type Entry} from './registry';
import type {Point} from '../ir/scene';
export const cubic=(x:number,a:number,b:number)=>x*x*x+a*x+b;
export const discriminant=(a:number,b:number)=>-16*(4*a*a*a+27*b*b)||0;
export const cusp=(t:number):Point=>[t*t,t*t*t];
export const node=(t:number):Point=>[t*t-1,t*(t*t-1)];
export const conic=(t:number):Point=>[(1-t*t)/(1+t*t),2*t/(1+t*t)];
export function chart(p:[number,number,number],k:number):[number,number,number]{if(!p[k])throw Error('Outside chart');return p.map(x=>x/p[k]) as [number,number,number]}
const names=['Algebraic curves','Projective coordinates','Elliptic curves','Cuspidal singularities','Nodal branches','Tangent spaces','Intersection multiplicity','Rational parametrization','Birational correspondence'];
export const complexAlgebraicGeometry:Entry[]=names.flatMap((topic,f)=>Array.from({length:5},(_,i)=>({id:`complex-algebraic-${f}-${i}`,field:'Complex Structures',area:'Complex Algebraic Geometry',topic,title:`${topic} ${i+1}`,description:'Real slices or coordinate diagrams of complex algebraic objects; not full complex surfaces.',parameters:[{id:'t',label:'Explore',min:0,max:12,initial:6}],build:({t})=>{const d=drawing(),a=i+1,b=i-2,u=(t-6)/5;let formula='';const curve=(fn:(x:number)=>Point|null,color=blue,lo=-2,hi=2)=>{let prev:Point|null=null;for(let j=0;j<=120;j++){const p=fn(lo+(hi-lo)*j/120);if(p&&Math.abs(p[0])<=5&&Math.abs(p[1])<=2.7){if(prev)d.line(prev,p,color);prev=p}else prev=null}};d.line([-5,0],[5,0]);d.line([0,-2.8],[0,2.8]);if(f===0||f===2){const A=f===2?-a:a,B=f===2?1:b;for(const s of [-1,1])curve(x=>{const y=cubic(x,A,B);return y>=0?[x,s*Math.sqrt(y)]:null});const x=u+1.4,y=cubic(x,A,B);if(y>=0&&Math.sqrt(y)<2.7)d.point([x,Math.sqrt(y)],yellow);formula=`y²=x³+(${A})x+(${B}); Δ=${discriminant(A,B)}`}
else if(f===1){const p:[number,number,number]=[a,u,1];const q=chart(p,0);for(let j=1;j<=5;j++)d.point([p[0]*j/6,p[1]*j/6],blue);d.line([0,0],[a,u],yellow);d.point([q[1],q[2]],green);d.label([0,-2.4],`[${a}:${u.toFixed(1)}:1]`);formula='[X:Y:Z]=[λX:λY:λZ], λ≠0; chart X≠0'}
else if(f===3||f===4){const fn=f===3?cusp:node;curve(fn,blue,-1.6,1.6);d.point([0,0],'#fc6255');const p=fn(u);if(Math.abs(p[1])<2.7)d.point(p,yellow);formula=f===3?'y²=x³; (x,y)=(t²,t³)':'y²=x²(x+1); (x,y)=(t²−1,t(t²−1))';if(f===4){d.line([-2,-2],[2,2],green);d.line([-2,2],[2,-2],green)}}
else if(f===5){curve(x=>[x,x*x/a]);const x=u,y=x*x/a,m=2*x/a;d.point([x,y],yellow);d.line([x-1,y-m],[x+1,y+m],green);formula=`F=y−x²/${a}; dF=dy−(2x/${a})dx`}
else if(f===6){const k=i+1;curve(x=>[x,x**k/a]);d.line([-3,0],[3,0],green);d.point([0,0],yellow);d.point([u,u**k/a],blue);formula=`y=0 ∩ y=x^${k}/${a}; local multiplicity ${k}`}
else if(f===7){curve(conic,blue,-12,12);const p=conic(u*a);d.point(p,yellow);d.line([-1,0],p,green);formula='x=(1−t²)/(1+t²), y=2t/(1+t²)'}
else {curve(node,blue,-1.6,1.6);const v=u*a/3,p=node(v);d.point(p,yellow);d.line([0,0],p,green);formula='t=y/x; x=t²−1, y=t(t²−1); inverse where x≠0'}return {objects:d.objects,formula}}})))
