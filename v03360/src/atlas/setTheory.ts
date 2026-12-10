import {drawing,blue,green,yellow,gray,white,type Entry,type Values,type Parameter} from './registry';
const p=(id:string,label:string,min:number,max:number,initial:number):Parameter=>({id,label,min,max,initial});
const n=p('n','Elementos',1,8,5), a=p('a','Máscara A',0,15,7), b=p('b','Máscara B',0,15,12), k=p('k','Módulo',2,5,3);
type D=ReturnType<typeof drawing>;
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
const members=(m:number)=>range(4).filter(i=>m&(1<<i));
const fmt=(m:number)=>'{'+members(m).map(i=>i+1).join(',')+'}';
function entry(id:string,topic:string,title:string,description:string,parameters:Parameter[],f:(d:D,v:Values)=>string):Entry{return {id:'sets-'+id,field:'Fundamentos',area:'Teoría de conjuntos',topic,title,description,parameters,build(v){const d=drawing();return {formula:f(d,v),objects:d.objects}}}}
function rows(d:D,ms:number[],names:string[]){ms.forEach((m,j)=>{const y=2-j*1.2;d.label([-4,y],names[j]);range(4).forEach(i=>{const x=-2+i*1.5;d.rect(x-.45,y-.35,.9,.7,m&(1<<i)?blue:gray);d.label([x,y-.08],String(i+1),m&(1<<i)?yellow:gray)})})}
function op(id:string,title:string,symbol:string,f:(a:number,b:number)=>number){return entry(id,'Operaciones',title,'Las filas muestran pertenencia en un universo de cuatro elementos.',[a,b],(d,{a,b})=>{const r=f(a,b)&15;rows(d,[a,b,r],['A','B','R']);return `${fmt(a)} ${symbol} ${fmt(b)} = ${fmt(r)}`})}
function pairs(d:D,n:number,m:number,f:(i:number,j:number)=>boolean){const s=Math.min(.65,4.5/Math.max(n,m));range(n).forEach(i=>range(m).forEach(j=>{d.point([(i-(n-1)/2)*s,(j-(m-1)/2)*s],f(i,j)?yellow:gray,.09)}))}
function mapping(d:D,n:number,f:(i:number)=>number){range(n).forEach(i=>{const y=2-i*4/Math.max(1,n-1);d.label([-3,y],String(i+1),blue);d.label([3,y],String(f(i)),green);d.line([-2.6,y],[2.6,y],gray)})}
function classes(d:D,n:number,k:number){range(k).forEach(j=>{const x=-4+j*8/k;d.rect(x,-2,7.5/k,4,blue);d.label([x+3.75/k,1.7],`[${j}]`,yellow);range(n).filter(i=>i%k===j).forEach((i,l)=>d.label([x+3.75/k,1-l*.65],String(i)))})}
export const setTheory:Entry[]=[
entry('membership','Fundamentos','Pertenencia','Seleccionar un elemento del universo.',[a,p('i','Elemento',1,4,2)],(d,{a,i})=>{rows(d,[a,1<<(i-1)],['A','x']);return `${i} ${a&(1<<(i-1))?'∈':'∉'} A`}),
entry('empty','Fundamentos','Conjunto vacío','Comparar un conjunto con el vacío.',[a],(d,{a})=>{rows(d,[a,0],['A','∅']);return `|∅| = 0; |A| = ${members(a).length}`}),
entry('subset','Fundamentos','Subconjunto','Comprobar inclusión de todos los elementos.',[a,b],(d,{a,b})=>{rows(d,[a,b,a&~b],['A','B','A\\B']);return `A ${ (a&b)===a?'⊆':'⊈'} B`}),
entry('proper','Fundamentos','Subconjunto propio','Inclusión estricta.',[a,b],(d,{a,b})=>{rows(d,[a,b,b&~a],['A','B','B\\A']);return `A ${(a&b)===a&&a!==b?'⊊':'no ⊊'} B`}),
entry('equality','Fundamentos','Igualdad de conjuntos','Igualdad por pertenencia.',[a,b],(d,{a,b})=>{rows(d,[a,b,a^b],['A','B','Δ']);return `A ${a===b?'=':'≠'} B`}),
op('union','Unión','∪',(a,b)=>a|b),op('intersection','Intersección','∩',(a,b)=>a&b),op('difference','Diferencia','\\',(a,b)=>a&~b),op('symmetric','Diferencia simétrica','Δ',(a,b)=>a^b),
entry('complement','Operaciones','Complemento','Elementos del universo fuera de A.',[a],(d,{a})=>{rows(d,[15,a,15^a],['U','A','Aᶜ']);return `Aᶜ = ${fmt(15^a)}`}),
entry('demorgan-union','Identidades','De Morgan: unión','Comparar complemento de unión e intersección de complementos.',[a,b],(d,{a,b})=>{rows(d,[15^(a|b),(15^a)&(15^b)],['(A∪B)ᶜ','Aᶜ∩Bᶜ']);return '(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ'}),
entry('demorgan-intersection','Identidades','De Morgan: intersección','Comparar complemento de intersección y unión de complementos.',[a,b],(d,{a,b})=>{rows(d,[15^(a&b),(15^a)|(15^b)],['(A∩B)ᶜ','Aᶜ∪Bᶜ']);return '(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ'}),
entry('power','Construcciones','Conjunto potencia','Enumerar subconjuntos de un conjunto pequeño.',[p('n','Elementos',1,4,3)],(d,{n})=>{range(2**n).forEach(i=>d.label([-3.8+i%4*2.5,2-Math.floor(i/4)*1.1],fmt(i),blue));return `|P(A)| = 2^${n} = ${2**n}`}),
entry('product','Construcciones','Producto cartesiano','Cada punto representa un par ordenado.',[n,p('m','Elementos B',1,8,4)],(d,{n,m})=>{pairs(d,n,m,()=>true);return `|A × B| = ${n} × ${m} = ${n*m}`}),
entry('cardinality','Cardinalidad','Cardinalidad finita','Contar elementos distintos.',[n],(d,{n})=>{range(n).forEach(i=>{d.point([-3.5+i,0],blue,.15);d.label([-3.5+i,-.5],String(i+1))});return `|A| = ${n}`}),
entry('bijection','Cardinalidad','Equipotencia finita','Emparejamiento uno a uno con orden invertido.',[n],(d,{n})=>{mapping(d,n,i=>n-i);return `|A| = |B| = ${n}`}),
entry('naturals','Infinito','Naturales y pares','Prefijo de la biyección n ↦ 2n.',[n],(d,{n})=>{mapping(d,n,i=>2*(i+1));return 'n ↦ 2n, n ≥ 1'}),
entry('integers','Infinito','Enumeración de enteros','Prefijo de 0, 1, −1, 2, −2, …',[n],(d,{n})=>{mapping(d,n,i=>i%2? (i+1)/2:-i/2);return 'ℕ⁺ ↔ ℤ'}),
entry('diagonal','Infinito','Diagonalización de Cantor','Prefijo de una matriz binaria y su antidiagonal; el argumento infinito requiere todas las filas.',[n],(d,{n})=>{range(n).forEach(i=>{range(n).forEach(j=>d.label([-3+j*.65,2-i*.5],String((i*3+j+i*j)%2),i===j?yellow:gray));d.label([-3+i*.65,-2.5],String(1-(i*4+i*i)%2),green)});return 'bᵢ = 1 − aᵢᵢ'}),
entry('partition','Relaciones','Partición','Agrupar por resto módulo k.',[n,k],(d,{n,k})=>{classes(d,n,k);return `Partes no vacías: ${Math.min(n,k)}`}),
entry('equivalence','Relaciones','Relación de equivalencia','Pares con el mismo resto.',[n,k],(d,{n,k})=>{pairs(d,n,n,(i,j)=>i%k===j%k);return `i ~ j ⇔ i ≡ j (mod ${k})`}),
entry('quotient','Relaciones','Conjunto cociente','Clases no vacías de equivalencia.',[n,k],(d,{n,k})=>{classes(d,n,Math.min(n,k));return `|A/~| = ${Math.min(n,k)}`}),
entry('order','Relaciones','Orden parcial','Relación de divisibilidad en enteros positivos.',[n],(d,{n})=>{pairs(d,n,n,(i,j)=>(j+1)%(i+1)===0);return 'i ≼ j ⇔ i divide j'}),
entry('disjoint','Operaciones','Conjuntos disjuntos','Intersección vacía como criterio.',[a,b],(d,{a,b})=>{rows(d,[a,b,a&b],['A','B','∩']);return a&b?'A ∩ B ≠ ∅':'A ∩ B = ∅'}),
entry('inclusion-exclusion','Cardinalidad','Inclusión-exclusión','Corregir el doble conteo de la intersección.',[a,b],(d,{a,b})=>{rows(d,[a,b,a&b,a|b],['A','B','∩','∪']);return `${members(a|b).length} = ${members(a).length} + ${members(b).length} − ${members(a&b).length}`})];
