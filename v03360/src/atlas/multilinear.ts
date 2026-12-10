import {drawing,blue,green,yellow,gray,type Entry} from './registry';
import {tensor,outer,contract,permute,slice,generate,type Tensor} from '../ir/tensor';
type D=ReturnType<typeof drawing>; type V=[number,number];
export const dot=(u:V,v:V)=>u[0]*v[0]+u[1]*v[1];
export const wedge=(u:V,v:V)=>u[0]*v[1]-u[1]*v[0];
export const bilinear=(u:V,v:V,a:number)=>u[0]*v[0]+a*u[1]*v[1];
const p=(id:string,min:number,max:number,initial:number)=>({id,label:id,min,max,initial});
function entry(id:string,title:string,topic:string,fn:(d:D,a:number,b:number)=>string):Entry{return {id:'multi-'+id,title,field:'Álgebra',area:'Álgebra multilineal',topic,description:title+' en dimensiones finitas.',parameters:[p('a',-2,2,1),p('b',-2,2,2)],build(v){const d=drawing();return {objects:d.objects,formula:fn(d,v.a,v.b)}}}}
function matrix(d:D,t:Tensor,x=0,y=0){const rows=t.shape[0]??1,cols=t.shape[1]??1,s=.85;for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const v=t.data[i*cols+j];const xx=x+(j-cols/2)*s,yy=y+(rows/2-i-1)*s;d.rect(xx,yy,s*.95,s*.95,v<0?green:blue);d.label([xx+s/2,yy+s/2],String(v),v===0?gray:yellow)}}
function vec(d:D,u:V,c=blue){d.line([0,0],u,c);d.point(u,c,.12)}
function axes(d:D){d.line([-4,0],[4,0]);d.line([0,-3],[0,3])}
function area(d:D,u:V,v:V){axes(d);vec(d,u);vec(d,v,green);const w:V=[u[0]+v[0],u[1]+v[1]];d.line(u,w,yellow);d.line(v,w,yellow)}
function pair(a:number,b:number):[V,V]{return [[a,1],[1,b]]}
const ten=(id:string,title:string,fn:(d:D,a:number,b:number)=>string)=>entry(id,title,'Tensores',fn);
const form=(id:string,title:string,fn:(d:D,a:number,b:number)=>string)=>entry(id,title,'Formas y dualidad',fn);
const ext=(id:string,title:string,fn:(d:D,a:number,b:number)=>string)=>entry(id,title,'Álgebra exterior',fn);
const mat=(a:number,b:number)=>tensor([2,2],[a,1,2,b]);
const cube=(a:number,b:number)=>generate([2,2,2],([i,j,k])=>a*i+b*j+k);
export const multilinear:Entry[]=[
ten('scalar','Tensor de orden cero',(d,a,b)=>{matrix(d,tensor([], [a+b]));return `T = ${a+b}`}),
ten('vector','Tensor de orden uno',(d,a,b)=>{matrix(d,tensor([2],[a,b]));return 'T ∈ R²'}),
ten('matrix','Tensor de orden dos',(d,a,b)=>{matrix(d,mat(a,b));return 'T ∈ R²⊗R²'}),
ten('cube','Tensor de orden tres',(d,a,b)=>{const t=cube(a,b);matrix(d,slice(t,0,0),-2);matrix(d,slice(t,0,1),2);return 'T ∈ R²⊗R²⊗R²'}),
ten('outer','Producto tensorial de vectores',(d,a,b)=>{const [u,v]=pair(a,b);matrix(d,outer(tensor([2],u),tensor([2],v)));return 'Tᵢⱼ = uᵢvⱼ'}),
ten('outer-matrix','Producto tensorial de matrices',(d,a,b)=>{const t=outer(mat(a,b),tensor([2,2],[1,0,0,1]));matrix(d,tensor([4,4],generate([4,4],([i,j])=>t.data[((Math.floor(i/2)*2+Math.floor(j/2))*2+i%2)*2+j%2]).data));return 'A ⊗ I₂'}),
ten('slice','Corte tensorial',(d,a,b)=>{matrix(d,slice(cube(a,b),0,Math.abs(a)%2));return `T[${Math.abs(a)%2},:,:]`}),
ten('transpose','Permutación de índices',(d,a,b)=>{matrix(d,mat(a,b),-2);matrix(d,permute(mat(a,b),[1,0]),2);return 'Tᵢⱼ → Tⱼᵢ'}),
ten('trace','Contracción de dos índices',(d,a,b)=>{matrix(d,mat(a,b),-2);matrix(d,contract(mat(a,b),0,1),2);return `Σ Tᵢᵢ = ${a+b}`}),
ten('contract3','Contracción de orden tres',(d,a,b)=>{matrix(d,contract(cube(a,b),0,1));return 'Sₖ = Σ Tᵢᵢₖ'}),
ten('einstein','Sumación de Einstein',(d,a,b)=>{const [u,v]=pair(a,b);matrix(d,tensor([2],u),-2);matrix(d,tensor([2],v),0);matrix(d,tensor([], [dot(u,v)]),2);return `uᵢvᵢ = ${dot(u,v)}`}),
ten('network','Red tensorial: producto matricial',(d,a,b)=>{matrix(d,mat(a,b),-2);matrix(d,mat(b,a),2);d.line([-1,0],[1,0],yellow);return 'Cᵢₖ = Σ AᵢⱼBⱼₖ'}),
form('covector','Covector',(d,a,b)=>{axes(d);vec(d,[a,b]);for(let x=-3;x<=3;x++)for(let y=-2;y<=2;y++)if(a*x+b*y===1)d.point([x,y],yellow);return `φ(x,y) = ${a}x + ${b}y`}),
form('dual','Base dual estándar',(d,a,b)=>{axes(d);vec(d,[a,b]);d.line([a,b],[a,0],yellow);d.line([a,b],[0,b],green);return `e¹(v)=${a}, e²(v)=${b}`}),
form('evaluation','Evaluación dual',(d,a,b)=>{matrix(d,tensor([1,2],[a,1]),-2);matrix(d,tensor([2],[1,b]),0);matrix(d,tensor([], [a+b]),2);return `φ(v) = ${a+b}`}),
form('bilinear','Forma bilineal',(d,a,b)=>{const [u,v]=pair(a,b);area(d,u,v);return `B(u,v) = ${bilinear(u,v,2)}`}),
form('quadratic','Forma cuadrática',(d,a,b)=>{axes(d);vec(d,[a,b]);return `Q(v)=x²+2y²=${a*a+2*b*b}`}),
form('symmetric','Forma simétrica',(d,a,b)=>{matrix(d,tensor([2,2],[a,b,b,1]));return 'B(u,v)=B(v,u)'}),
form('alternating','Forma alternante',(d,a,b)=>{matrix(d,tensor([2,2],[0,a,-a,0]));return `B(v,v)=0; v=(${a},${b})`}),
form('metric','Métrica diagonal',(d,a,b)=>{axes(d);vec(d,[a,b]);return `||v||²_G = ${2*a*a+b*b}`}),
form('basis','Cambio de base por cizalla',(d,a,b)=>{axes(d);vec(d,[1,0]);vec(d,[a,1],green);vec(d,[b+a,1],yellow);return `v = ${b}e₁ + e₂ en la nueva base`}),
form('pullback','Pullback de covectores',(d,a,b)=>{matrix(d,tensor([1,2],[a,b]),-2);matrix(d,tensor([1,2],[a,a+b]),2);return 'φ∘A, A=[[1,1],[0,1]]'}),
form('bilinear-add','Linealidad en una entrada',(d,a,b)=>{axes(d);vec(d,[a,0]);vec(d,[0,b],green);vec(d,[a,b],yellow);return `B(u+v,(1,1))=${a+b}`}),
ext('wedge','Producto exterior',(d,a,b)=>{const [u,v]=pair(a,b);area(d,u,v);return `u∧v = ${wedge(u,v)} e₁∧e₂`}),
ext('swap','Antisimetría exterior',(d,a,b)=>{const [u,v]=pair(a,b);area(d,v,u);return `v∧u = ${wedge(v,u)} = −(u∧v)`}),
ext('self','Producto exterior consigo mismo',(d,a,b)=>{axes(d);vec(d,[a,b]);return 'v∧v = 0'}),
ext('area','Área orientada',(d,a,b)=>{const [u,v]=pair(a,b);area(d,u,v);return `Área orientada = ${wedge(u,v)}`}),
ext('dependent','Dependencia y producto exterior',(d,a,b)=>{area(d,[a,b],[2*a,2*b]);return 'u∧2u = 0'}),
ext('two-form','2-forma en R²',(d,a,b)=>{area(d,[a,0],[0,b]);return `dx∧dy(u,v) = ${a*b}`}),
ext('volume','3-forma diagonal',(d,a,b)=>{matrix(d,tensor([3,3],[a,0,0,0,b,0,0,0,2]));return `dx∧dy∧dz(u,v,w) = ${2*a*b}`})];
