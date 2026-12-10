import {drawing,blue,green,yellow,gray,type Entry} from './registry';
import {polygonGroup,compose,inverse,cycles,cayley,orbit,stabilizer,key,closure,type Permutation} from '../ir/groups';
import type {Point} from '../ir/scene';
type D=ReturnType<typeof drawing>;const mod=(a:number,n:number)=>(a%n+n)%n;const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
function ring(d:D,n:number,center:Point=[0,0],r=2){const p=Array.from({length:n},(_,i):Point=>[center[0]+r*Math.cos(2*Math.PI*i/n),center[1]+r*Math.sin(2*Math.PI*i/n)]);p.forEach((v,i)=>{d.line(v,p[(i+1)%n],gray);d.point(v,blue);d.label([v[0]+.18,v[1]+.2],String(i))});return p}
function arrow(d:D,a:Point,b:Point,c=green){d.line(a,b,c);const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l){const x=(b[0]-a[0])/l,y=(b[1]-a[1])/l;for(const s of [-1,1])d.line(b,[b[0]-.18*x+s*.09*y,b[1]-.18*y-s*.09*x],c)}}
function mapping(d:D,p:Permutation){const n=p.length;for(let i=0;i<n;i++){const y=2.3-4.6*i/(n-1);d.point([-3,y]);d.point([3,y],green);d.label([-3.4,y],String(i));d.label([3.4,y],String(i));arrow(d,[-2.8,y],[2.8,2.3-4.6*p[i]/(n-1)])}}
function table(d:D,t:number[][]){const n=t.length,s=4.8/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=-2.4+j*s,y=2.4-(i+1)*s;d.rect(x,y,s*.94,s*.94,[blue,green,yellow,'#9a72ac'][t[i][j]%4]);if(n<=12)d.label([x+s/2,y+s/2],String(t[i][j]))}}
function entry(id:string,title:string,topic:string,fn:(d:D,n:number,k:number)=>string):Entry{return {id:'group-'+id,title,field:'Álgebra',area:'Teoría de grupos',topic,description:'Modelo finito paramétrico de '+title.toLowerCase(),parameters:[{id:'n',label:'n',min:3,max:6,initial:4},{id:'k',label:'k',min:0,max:5,initial:1}],build({n,k}){const d=drawing();return {formula:fn(d,n,k),objects:d.objects}}}}
const cyclic=(id:string,title:string,fn:(d:D,n:number,k:number,p:Point[])=>string)=>entry(id,title,'Grupos cíclicos',(d,n,k)=>fn(d,n,k,ring(d,n)));
const perm=(id:string,title:string,fn:(n:number,k:number)=>Permutation,caption:(p:Permutation,n:number,k:number)=>string)=>entry(id,title,'Permutaciones',(d,n,k)=>{const p=fn(n,k);mapping(d,p);return caption(p,n,k)});
const rot=(n:number,k:number)=>Array.from({length:n},(_,i)=>mod(i+k,n));const refl=(n:number,k:number)=>Array.from({length:n},(_,i)=>mod(k-i,n));const notation=(p:Permutation)=>cycles(p).map(c=>'('+c.join(' ')+')').join('');
export const groupTheory:Entry[]=[
cyclic('cyclic','Grupo cíclico',(d,n,k,p)=>{p.forEach((v,i)=>arrow(d,v,p[mod(i+k,n)]));return `C_${n}: x ↦ x+${k} mod ${n}`}),
cyclic('identity','Elemento identidad',(d,n,k,p)=>{p.forEach(v=>d.point(v,yellow,.15));return 'e·g=g·e=g'}),
cyclic('generator','Generadores cíclicos',(d,n,k,p)=>{const g=gcd(n,k);p.forEach((v,i)=>{if(i%g===0)d.point(v,yellow,.15)});return `|⟨${k}⟩|=${n/g}`}),
cyclic('order','Orden de un elemento',(d,n,k,p)=>{for(let i=0;i<n/gcd(n,k);i++)arrow(d,p[mod(i*k,n)],p[mod((i+1)*k,n)]);return `ord(${k})=${n/gcd(n,k)}`}),
cyclic('inverse','Inverso cíclico',(d,n,k,p)=>{arrow(d,p[0],p[mod(k,n)]);arrow(d,p[mod(k,n)],p[0],yellow);return `${mod(k,n)}+${mod(-k,n)}≡0 mod ${n}`}),
cyclic('addition','Composición cíclica',(d,n,k,p)=>{arrow(d,p[0],p[mod(k,n)]);arrow(d,p[mod(k,n)],p[mod(k+1,n)],yellow);return `r·r^${k}=r^${mod(k+1,n)}`}),
cyclic('cayley-graph','Grafo de Cayley cíclico',(d,n,k,p)=>{p.forEach((v,i)=>arrow(d,v,p[(i+1)%n]));return `C_${n}=⟨r | r^${n}=e⟩`}),
perm('rotation','Rotación de un polígono',rot,(p,n,k)=>`r^${k}: ${notation(p)}`),
perm('reflection','Reflexión de un polígono',refl,p=>`s²=e; ${notation(p)}`),
perm('permutation','Permutación',rot,p=>notation(p)),
perm('transposition','Transposición',(n,k)=>{const p=rot(n,0),j=1+k%(n-1);[p[0],p[j]]=[p[j],p[0]];return p},p=>notation(p)),
perm('cycles','Descomposición en ciclos',rot,p=>notation(p)),
perm('inverse-permutation','Permutación inversa',(n,k)=>inverse(rot(n,k)),p=>notation(p)),
perm('composition','Composición de permutaciones',(n,k)=>compose(rot(n,k),refl(n,0)),p=>notation(p)),
perm('noncommutative','No conmutatividad',(n,k)=>compose(refl(n,0),rot(n,k)),(p,n,k)=>key(p)===key(compose(rot(n,k),refl(n,0)))?'sr^k=r^ks en este caso':'sr^k≠r^ks'),
perm('conjugation','Conjugación',(n,k)=>compose(compose(refl(n,0),rot(n,k)),refl(n,0)),p=>`sr^ks⁻¹=${notation(p)}`),
perm('parity','Paridad de permutación',rot,p=>`signo=${(-1)**(p.length-cycles(p).length)}`),
entry('cyclic-table','Tabla de Cayley cíclica','Tablas',(d,n)=>{table(d,cayley(polygonGroup(n,false).elements));return `|C_${n}|=${n}`}),
entry('dihedral-table','Tabla de Cayley diédrica','Tablas',(d,n)=>{table(d,cayley(polygonGroup(n).elements));return `|D_${n}|=${2*n}`}),
entry('symmetric-table','Grupo simétrico S₃','Tablas',(d)=>{table(d,cayley(closure([[1,0,2],[1,2,0]])));return '|S₃|=6'}),
entry('dihedral','Grupo diédrico','Simetrías',(d,n,k)=>{const p=ring(d,n);p.forEach((v,i)=>arrow(d,v,p[mod(k-i,n)]));return `D_${n}: ${2*n} simetrías`}),
entry('dihedral-graph','Grafo de Cayley diédrico','Simetrías',(d,n)=>{const a=ring(d,n,[-2.5,0],1.6),b=ring(d,n,[2.5,0],1.6);a.forEach((v,i)=>{arrow(d,v,a[(i+1)%n]);arrow(d,b[i],b[mod(i-1,n)]);d.line(v,b[i],yellow)});return 'Generadores r,s; sr=r⁻¹s'}),
entry('orbit','Órbita','Acciones',(d,n,k)=>{const p=ring(d,n);orbit(polygonGroup(n).elements,k%n).forEach(i=>d.point(p[i],yellow,.15));return `|Orb(${k%n})|=${n}`}),
entry('stabilizer','Estabilizador','Acciones',(d,n,k)=>{const p=ring(d,n),s=stabilizer(polygonGroup(n).elements,k%n);d.point(p[k%n],yellow,.18);s.forEach(g=>p.forEach((v,i)=>d.line(v,p[g[i]],green)));return `|Stab(${k%n})|=${s.length}`}),
entry('orbit-stabilizer','Órbita y estabilizador','Acciones',(d,n,k)=>{const p=ring(d,n);p.forEach(v=>d.point(v,yellow));d.label([0,0],`${n} × 2 = ${2*n}`);return '|G|=|Orb(x)|·|Stab(x)|'}),
];
function cosets(d:D,n:number,k:number){const g=gcd(n,k);for(let i=0;i<g;i++){const x=-4+8*(i+.5)/g;for(let j=0;j<n/g;j++){const y=2-j*.7;d.point([x,y],[blue,green,yellow,'#9a72ac'][i%4]);d.label([x+.25,y],String(i+j*g))}}return g}
groupTheory.push(
cyclic('subgroup','Subgrupo generado',(d,n,k,p)=>{const g=gcd(n,k);p.forEach((v,i)=>{if(i%g===0)d.point(v,yellow,.16)});return `H=⟨${k}⟩; |H|=${n/g}`}),
entry('cosets','Clases laterales','Subgrupos',(d,n,k)=>`[G:H]=${cosets(d,n,k)}`),
entry('lagrange','Teorema de Lagrange','Subgrupos',(d,n,k)=>{const g=cosets(d,n,k);return `${n}=${n/g}·${g}`}),
entry('normal','Subgrupo normal cíclico','Subgrupos',(d,n,k)=>{cosets(d,n,k);return 'g+H=H+g (grupo abeliano)'}),
entry('quotient','Grupo cociente cíclico','Subgrupos',(d,n,k)=>{const g=cosets(d,n,k);return `C_${n}/H ≅ C_${g}`}),
entry('homomorphism','Homomorfismo cíclico','Morfismos',(d,n,k)=>{mapping(d,rot(n,0).map(i=>mod(k*i,n)));return `f(x)=${k}x mod ${n}`}),
entry('kernel','Núcleo de homomorfismo','Morfismos',(d,n,k)=>{const p=ring(d,n);p.forEach((v,i)=>{if(mod(k*i,n)===0)d.point(v,yellow,.16)});return `|ker f|=${gcd(n,k)}`}),
entry('image','Imagen de homomorfismo','Morfismos',(d,n,k)=>{const p=ring(d,n);for(const i of new Set(p.map((_,i)=>mod(k*i,n))))d.point(p[i],yellow,.16);return `|im f|=${n/gcd(n,k)}`}),
entry('isomorphism','Automorfismo cíclico','Morfismos',(d,n,k)=>{mapping(d,rot(n,0).map(i=>mod(k*i,n)));return gcd(n,k)===1?'Automorfismo':'No es automorfismo'}),
entry('product','Producto directo','Construcciones',(d,n,k)=>{for(let i=0;i<n;i++)for(let j=0;j<2;j++){const x=-3+i*6/(n-1),y=j*2-1;d.point([x,y],i===k%n?yellow:blue);d.label([x,y+.3],`(${i},${j})`)}return `|C_${n} × C₂|=${2*n}`})
);
