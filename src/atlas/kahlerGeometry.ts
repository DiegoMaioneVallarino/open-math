import {drawing,blue,green,yellow,white,gray,type Entry} from './registry';
import type {Point} from '../ir/scene';
export function J([x,y]:Point):Point{return [-y,x]}
export function metric(u:Point,v:Point,h=1){return h*(u[0]*v[0]+u[1]*v[1])}
export function omega(u:Point,v:Point,h=1){return metric(J(u),v,h)}
export function hermitian(u:Point,v:Point):Point{return [metric(u,v),omega(u,v)]}
export function rotate(u:Point,t:number):Point{return [u[0]*Math.cos(t)-u[1]*Math.sin(t),u[0]*Math.sin(t)+u[1]*Math.cos(t)]}
export function fs(z:Point){return 1/(1+metric(z,z))**2}
const names=['Hermitian product','Complex orthogonality in C²','Unitary rotations','Complex structure J','Hermitian metric','Symplectic area','Kähler compatibility','Kähler potential','Fubini–Study metric'];
export const kahlerGeometry:Entry[]=names.flatMap((name,k)=>Array.from({length:5},(_,i)=>({id:`kahler-${k}-${i}`,field:'Complex Structures',area:'Hermitian & Kähler Geometry',topic:name,title:`${name} · ${i+1}`,description:'Explicit low-dimensional model of compatible complex geometry.',parameters:[{id:'t',label:'Variation',min:0,max:12,initial:4}],build:({t})=>{const d=drawing(),a=t*Math.PI/6,b=.6+i*.22,u:Point=[1.4,0],v=rotate([b,0],a);let formula='';const arrow=(p:Point,c:string)=>{d.line([0,0],p,c);d.point(p,c)};d.line([-4,0],[4,0],gray);d.line([0,-2.8],[0,2.8],gray);
if(k===0){arrow(u,blue);arrow(v,green);const h=hermitian(u,v);d.point(h,yellow);formula=`<u,v> = ${h[0].toFixed(3)} + (${h[1].toFixed(3)})i`;}
else if(k===1){const p=rotate([b,0],a);d.line([-3,1],[-3+p[0],1+p[1]],blue);d.line([-3,-1],[-3-p[1],-1+p[0]],green);d.line([1,1],[1-p[1],1+p[0]],blue);d.line([1,-1],[1+p[0],-1+p[1]],green);d.label([-2,2],'u=(z, iz)');d.label([2,2],'v=(iz, z)');formula='Hermitian product in C²: <(z,iz),(iz,z)> = 0';}
else if(k===2){for(let j=0;j<12;j++){const p=rotate([b,0],j*Math.PI/6);d.point(p,blue);d.line(p,rotate(p,a),gray);d.point(rotate(p,a),green)}formula='U*U = I; |Uz| = |z|';}
else if(k===3){arrow(v,blue);arrow(J(v),green);arrow(J(J(v)),yellow);formula='J² = −I';}
else if(k===4||k===8){const h=k===8?fs(v):b;for(let j=0;j<5;j++){const x=j-2;for(let l=0;l<3;l++){const y=l-1,r=.3/Math.sqrt(k===8?fs([x*.5,y*.5]):h);d.objects.push({id:`c${j}-${l}`,kind:'circle',at:[x*1.6,y*1.7],radius:Math.min(.75,r),color:blue,opacity:1})}}formula=k===8?'g_FS = |dz|²/(1+|z|²)² (local metric; scaled glyphs)':`g = ${h.toFixed(2)} I`;}
else if(k===5||k===6){arrow(u,blue);arrow(v,green);d.objects.push({id:'area',kind:'region',points:[[0,0],u,[u[0]+v[0],v[1]],v],color:yellow,opacity:.5});if(k===6)arrow(J(u),white);formula=`ω(u,v) = g(Ju,v) = ${omega(u,v).toFixed(3)}`;}
else {for(let j=0;j<100;j++){const x=-2+j*.04,y=x+.04;d.line([x,Math.log(1+b*x*x)],[y,Math.log(1+b*y*y)],blue)}d.point([v[0],Math.log(1+b*v[0]**2)],yellow);formula='K(z)=log(1+b|z|²); K_z z̄=b/(1+b|z|²)²';}
return {objects:d.objects,formula}}})));
