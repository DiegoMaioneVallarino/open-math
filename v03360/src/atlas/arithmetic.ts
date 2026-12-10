import {drawing,blue,green,yellow,gray,white,type Entry,type Parameter,type Values} from './registry';
const p=(id:string,label:string,min:number,max:number,initial:number):Parameter=>({id,label,min,max,initial});
const a=p('a','a',1,10,6),b=p('b','b',1,10,4),n=p('n','n',1,12,5),signed=p('a','a',-10,10,-3),den=p('b','Denominador',1,12,8),num=p('a','Numerador',0,12,3);
type D=ReturnType<typeof drawing>;
const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
const prime=(n:number)=>n>1&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).every(i=>n%i!==0);
function axis(d:D,values:number[]){d.line([-5,0],[5,0]);for(let i=-10;i<=10;i++){d.line([i*.45,-.08],[i*.45,.08]);if(i%2===0)d.label([i*.45,-.35],String(i),gray)}values.forEach((v,i)=>d.point([v*.45,i*.18],i?yellow:blue))}
function grid(d:D,cols:number,rows:number,active=cols*rows){const s=Math.min(.55,8/cols,4/rows);for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)d.point([(i-(cols-1)/2)*s,((rows-1)/2-j)*s],j*cols+i<active?blue:gray,s*.24)}
function bars(d:D,values:number[]){const m=Math.max(1,...values);values.forEach((v,i)=>{const x=-4+i*8/values.length,w=6/values.length;d.rect(x,-2,w,4*v/m,i%2?green:blue);d.label([x+w/2,-2.35],String(v))})}
function fraction(d:D,a:number,b:number,y=0){for(let i=0;i<b;i++)d.rect(-4+i*8/b,y,7.8/b,.65,i<a?blue:gray)}
function entry(id:string,topic:string,title:string,description:string,parameters:Parameter[],f:(d:D,v:Values)=>string):Entry{return {id,field:'Fundamentos',area:'Aritmética',topic,title,description,parameters,build(v){const d=drawing();const formula=f(d,v);return {objects:d.objects,formula}}}}
export const arithmetic:Entry[]=[
entry('number-line','Enteros','Recta numérica','La posición representa un entero con signo.',[signed],(d,{a})=>{axis(d,[a]);return `x = ${a}`}),
entry('addition','Operaciones','Suma','Concatenar dos colecciones.',[a,b],(d,{a,b})=>{for(let i=0;i<a+b;i++)d.point([-4+i*.4,0],i<a?blue:green);return `${a} + ${b} = ${a+b}`}),
entry('subtraction','Operaciones','Resta','Retirar elementos de una colección.',[a,b],(d,{a,b})=>{axis(d,[a,a-b]);return `${a} − ${b} = ${a-b}`}),
entry('multiplication','Operaciones','Multiplicación','Producto como arreglo rectangular.',[a,b],(d,{a,b})=>{grid(d,a,b);return `${a} × ${b} = ${a*b}`}),
entry('division','Operaciones','División euclidiana','Grupos completos y resto.',[p('a','Dividendo',1,60,23),b],(d,{a,b})=>{grid(d,b,Math.ceil(a/b),a);return `${a} = ${b} × ${Math.floor(a/b)} + ${a%b}`}),
entry('absolute','Enteros','Valor absoluto','Distancia al origen.',[signed],(d,{a})=>{axis(d,[a,0]);d.line([0,.4],[a*.45,.4],yellow);return `|${a}| = ${Math.abs(a)}`}),
entry('opposite','Enteros','Opuestos','Reflexión respecto al origen.',[signed],(d,{a})=>{axis(d,[a,-a]);return `−(${a}) = ${-a}`}),
entry('order','Enteros','Orden','Comparación de posiciones.',[signed,p('b','b',-10,10,4)],(d,{a,b})=>{axis(d,[a,b]);return `${a} ${a<b?' < ':a>b?' > ':' = '} ${b}`}),
entry('fraction','Racionales','Fracciones','Partes seleccionadas de una unidad o más.',[num,den],(d,{a,b})=>{for(let k=0;k<Math.max(1,Math.ceil(a/b));k++)fraction(d,a-k*b,b,2-k*.75);return `${a}/${b} = ${(a/b).toFixed(3)}`}),
entry('equivalent','Racionales','Fracciones equivalentes','Refinar la partición conserva la proporción.',[p('a','Numerador',1,4,2),p('b','Factor',1,4,3)],(d,{a,b})=>{fraction(d,a,4,1);fraction(d,a*b,4*b,-1);return `${a}/4 = ${a*b}/${4*b}`}),
entry('fraction-add','Racionales','Suma de fracciones','Sumar partes de igual denominador.',[p('a','Primer numerador',0,5,2),p('b','Segundo numerador',0,5,3)],(d,{a,b})=>{fraction(d,a,10,1);fraction(d,b,10,0);fraction(d,a+b,10,-1);return `${a}/10 + ${b}/10 = ${a+b}/10`}),
entry('fraction-reduce','Racionales','Simplificación','Dividir numerador y denominador por su MCD.',[a,b],(d,{a,b})=>{const g=gcd(a,b);bars(d,[a,b,a/g,b/g]);return `${a}/${b} = ${a/g}/${b/g}`}),
entry('decimal','Racionales','Decimales','Décimas como partición de la unidad.',[p('n','Décimas',0,10,7)],(d,{n})=>{fraction(d,n,10);return `${n}/10 = ${(n/10).toFixed(1)}`}),
entry('percentage','Racionales','Porcentajes','Partes de cien.',[p('n','Porcentaje',0,100,35)],(d,{n})=>{grid(d,10,10,n);return `${n}% = ${n}/100`}),
entry('divisibility','Divisibilidad','Divisibilidad','Comprobar si el resto es cero.',[a,b],(d,{a,b})=>{grid(d,b,Math.ceil(a/b),a);return `${b} ${a%b?'no divide':'divide'} ${a}; resto ${a%b}`}),
entry('multiples','Divisibilidad','Múltiplos','Saltos de longitud constante.',[a],(d,{a})=>{bars(d,[a,2*a,3*a,4*a,5*a]);return `k × ${a}, k = 1,…,5`}),
entry('factors','Divisibilidad','Divisores','Enumerar divisores positivos.',[p('n','Número',1,60,24)],(d,{n})=>{const f=Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0);bars(d,f);return `D(${n}) = {${f.join(', ')}}`}),
entry('primes','Divisibilidad','Números primos','Identificar primos hasta un límite.',[p('n','Límite',2,100,50)],(d,{n})=>{for(let i=1;i<=n;i++)d.label([-4.5+(i-1)%10,2.5-Math.floor((i-1)/10)*.55],String(i),prime(i)?yellow:gray);return `Primos ≤ ${n}: ${Array.from({length:n},(_,i)=>i+1).filter(prime).length}`}),
entry('gcd','Divisibilidad','Máximo común divisor','Restos sucesivos del algoritmo de Euclides.',[a,b],(d,{a,b})=>{const seq=[a,b];let x=a,y=b;while(y){const r=x%y;seq.push(r);x=y;y=r}bars(d,seq);return `MCD(${a}, ${b}) = ${x}`}),
entry('lcm','Divisibilidad','Mínimo común múltiplo','Primer múltiplo positivo compartido.',[a,b],(d,{a,b})=>{const m=a*b/gcd(a,b);for(let i=0;i<=m;i++){if(i%a===0)d.point([-4+8*i/m,1],blue);if(i%b===0)d.point([-4+8*i/m,-1],green)}d.line([4,-1],[4,1],yellow);return `MCM(${a}, ${b}) = ${m}`}),
entry('powers','Potencias y raíces','Potencias','Crecimiento por multiplicación repetida.',[p('a','Base',2,5,2),p('n','Exponente',1,6,4)],(d,{a,n})=>{bars(d,Array.from({length:n+1},(_,i)=>a**i));return `${a}^${n} = ${a**n}`}),
entry('square-root','Potencias y raíces','Raíz cuadrada','Lado de un cuadrado de área dada.',[p('n','Área',1,100,25)],(d,{n})=>{const s=Math.sqrt(n)*.45;d.rect(-s/2,-s/2,s,s);d.label([0,0],`A = ${n}`);return `√${n} ≈ ${Math.sqrt(n).toFixed(3)}`}),
entry('irrational','Sistemas numéricos','Irracional √2','Diagonal de un cuadrado unitario.',[p('n','Decimales',1,10,4)],(d,{n})=>{d.rect(-1,-1,2,2);d.line([-1,-1],[1,1],yellow);d.label([0,-1.4],'1');d.label([0,.3],'√2');return `√2 ≈ ${Math.SQRT2.toFixed(n)}`}),
entry('logarithm','Potencias y raíces','Logaritmos','Exponente necesario para obtener una potencia.',[p('a','Base',2,5,2),p('n','Exponente',1,6,4)],(d,{a,n})=>{bars(d,Array.from({length:n+1},(_,i)=>a**i));return `log_${a}(${a**n}) = ${n}`}),
entry('bases','Sistemas numéricos','Bases numéricas','Descomposición posicional en una base.',[p('n','Número',1,100,42),p('b','Base',2,10,2)],(d,{n,b})=>{const digits=n.toString(b).split('').reverse();bars(d,digits.map((x,i)=>Number(x)*b**i));return `${n} = (${n.toString(b)}) base ${b}`})];
