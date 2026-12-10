import {drawing,blue,green,yellow,gray,type Entry,type Parameter} from './registry';
type D=ReturnType<typeof drawing>;
export const mod=(a:number,n:number)=>(a%n+n)%n;
export const gcd=(a:number,b:number):number=>b?gcd(b,a%b):Math.abs(a);
export const inverse=(a:number,n:number)=>Array.from({length:n},(_,i)=>i).find(i=>mod(a*i,n)===1);
export const gf4=(a:number,b:number)=>{let r=0;for(let i=0;i<2;i++)if(b&(1<<i))r^=a<<i;return r&4?r^7:r};
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const p=(id:string,min:number,max:number,initial:number):Parameter=>({id,label:id,min,max,initial});
const params=[p('n',2,9,6),p('a',0,8,2)];
function entry(id:string,title:string,topic:string,fn:(d:D,n:number,a:number)=>string,parameters=params):Entry{return {id:'ring-'+id,title,field:'Álgebra',area:'Anillos y cuerpos',topic,description:'Exploración paramétrica: '+title,parameters,build(v){const d=drawing();return {objects:d.objects,formula:fn(d,v.n??4,v.a??1)}}}}
function table(d:D,n:number,f:(i:number,j:number)=>number,highlight:(i:number,j:number,v:number)=>boolean=()=>false){const s=4.8/n;for(const i of seq(n)){d.label([-2.7,2.4-(i+.5)*s],String(i),gray);d.label([-2.4+(i+.5)*s,2.7],String(i),gray);for(const j of seq(n)){const v=f(i,j),x=-2.4+j*s,y=2.4-(i+1)*s,c=highlight(i,j,v)?yellow:blue;d.rect(x,y,s*.95,s*.95,c);d.label([x+s/2,y+s/2],String(v),c)}}}
function row(d:D,n:number,selected:(i:number)=>boolean){for(const i of seq(n)){const x=(i-(n-1)/2)*.85;d.point([x,0],selected(i)?yellow:gray,.15);d.label([x,-.45],String(i))}}
function map(d:D,n:number,m:number,f:(i:number)=>number){const y=(i:number,k:number)=>2.3-4.6*i/Math.max(1,k-1);for(const i of seq(n)){d.point([-3,y(i,n)]);d.label([-3.4,y(i,n)],String(i));d.line([-2.8,y(i,n)],[2.8,y(f(i),m)],blue)}for(const j of seq(m)){d.point([3,y(j,m)],green);d.label([3.4,y(j,m)],String(j))}}
function lattice(d:D,f:(x:number,y:number)=>boolean){for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)d.point([x*.8,y*.8],f(x,y)?yellow:gray,.09);d.line([-3,0],[3,0]);d.line([0,-3],[0,3])}
const modular=(id:string,title:string,fn:(d:D,n:number,a:number)=>string)=>entry(id,title,'Aritmética modular',fn);
const ideal=(id:string,title:string,fn:(d:D,n:number,a:number)=>string)=>entry(id,title,'Ideales y cocientes',fn);
const field=(id:string,title:string,fn:(d:D,n:number,a:number)=>string)=>entry(id,title,'Cuerpos finitos',fn,[p('n',0,3,2),p('a',0,6,2)]);
const prime=(n:number)=>[2,3,5,7][n];
function poly(d:D,coeff:number[]){coeff.forEach((v,i)=>{const x=-3+i*1.4;d.rect(x,Math.min(0,v*.45),.8,Math.abs(v)*.45,v<0?green:blue);d.label([x+.4,-2.7],`x^${i}`);d.label([x+.4,v*.45+(v<0?-.25:.25)],String(v))});d.line([-4,0],[4,0])}
export const ringsFields:Entry[]=[
modular('addition','Suma modular',(d,n,a)=>{table(d,n,(i,j)=>mod(i+j,n),(i,j)=>i===a%n);return `Z/${n}Z: suma`}),
modular('multiplication','Multiplicación modular',(d,n,a)=>{table(d,n,(i,j)=>mod(i*j,n),(i,j)=>i===a%n);return `Z/${n}Z: producto`}),
modular('zero','Cero aditivo',(d,n,a)=>{table(d,n,(i,j)=>mod(i+j,n),(i,j)=>i===0||j===0);return '0+x=x'}),
modular('one','Unidad multiplicativa',(d,n,a)=>{table(d,n,(i,j)=>mod(i*j,n),(i,j)=>i===1||j===1);return '1·x=x'}),
modular('negation','Inverso aditivo',(d,n,a)=>{map(d,n,n,i=>mod(-i,n));return `−${a%n} ≡ ${mod(-a,n)} mod ${n}`}),
modular('units','Unidades del anillo',(d,n,a)=>{row(d,n,i=>gcd(i,n)===1);return `Unidades: ${seq(n).filter(i=>gcd(i,n)===1).join(', ')}`}),
modular('inverse','Inverso multiplicativo',(d,n,a)=>{table(d,n,(i,j)=>mod(i*j,n),(i,j,v)=>i===a%n&&v===1);return `Inverso de ${a%n}: ${inverse(a,n)??'no existe'}`}),
modular('zero-divisors','Divisores de cero',(d,n,a)=>{table(d,n,(i,j)=>mod(i*j,n),(i,j,v)=>i>0&&j>0&&v===0);return 'Pares no nulos con ab=0'}),
modular('nilpotent','Elementos nilpotentes',(d,n,a)=>{row(d,n,i=>{let v=i;for(let k=0;k<n;k++)v=mod(v*i,n);return v===0});return 'Amarillo: alguna potencia es cero'}),
modular('idempotent','Elementos idempotentes',(d,n,a)=>{row(d,n,i=>mod(i*i,n)===i);return 'e²=e'}),
modular('distributive','Distributividad',(d,n,a)=>{map(d,n,n,i=>mod(a*i,n));return `${a}(x+y)=${a}x+${a}y mod ${n}`}),
modular('domain','Dominio íntegro',(d,n,a)=>{table(d,n,(i,j)=>mod(i*j,n),(i,j,v)=>i*j!==0&&v===0);return seq(n).slice(1).every(i=>gcd(i,n)===1)?'Dominio íntegro':'No es dominio íntegro'}),
ideal('principal','Ideal principal',(d,n,a)=>{row(d,n,i=>i%gcd(n,a)===0);return `(${a})=(${gcd(n,a)}) en Z/${n}Z`}),
ideal('absorption','Absorción de ideales',(d,n,a)=>{const g=gcd(n,a);table(d,n,(i,j)=>mod(i*j,n),(i,j)=>i%g===0);return 'rI ⊆ I'}),
ideal('cosets','Clases de un ideal',(d,n,a)=>{const g=gcd(n,a);map(d,n,g,i=>i%g);return `Clases módulo ${g}`}),
ideal('quotient','Anillo cociente',(d,n,a)=>{const g=gcd(n,a);table(d,g,(i,j)=>mod(i*j,g));return `(Z/${n}Z)/(${a}) ≅ Z/${g}Z`}),
ideal('kernel','Núcleo de reducción',(d,n,a)=>{const g=gcd(n,a);map(d,n,g,i=>i%g);return `ker π = (${g})`}),
ideal('maximal','Ideal maximal',(d,n,a)=>{const g=gcd(n,a);row(d,n,i=>i%g===0);return [2,3,5,7].includes(g)?'Ideal maximal':'Ideal no maximal'}),
ideal('prime','Ideal primo',(d,n,a)=>{const g=gcd(n,a);table(d,g,(i,j)=>mod(i*j,g),(i,j,v)=>i*j!==0&&v===0);return [2,3,5,7].includes(g)?'Ideal primo':'Ideal no primo'}),
ideal('integer-ideal','Ideales en los enteros',(d,n,a)=>{for(let i=-5;i<=5;i++){d.point([i*.85,0],i%n===0?yellow:gray);d.label([i*.85,-.4],String(i))}return `${n}Z ⊂ Z (ventana finita)`}),
field('prime-add','Suma en Fp',(d,n,a)=>{const q=prime(n);table(d,q,(i,j)=>mod(i+j,q));return `F_${q}: suma`}),
field('prime-mul','Producto en Fp',(d,n,a)=>{const q=prime(n);table(d,q,(i,j)=>mod(i*j,q),(i,j,v)=>v===1);return `F_${q}: todo no nulo tiene inverso`}),
field('division','División en Fp',(d,n,a)=>{const q=prime(n),b=1+a%(q-1),inv=inverse(b,q)!;map(d,q,q,i=>mod(i*inv,q));return `Dividir por ${b} equivale a multiplicar por ${inv}`}),
field('characteristic','Característica',(d,n,a)=>{const q=prime(n);row(d,q,i=>i===a%q);return `char(F_${q})=${q}`}),
field('frobenius','Frobenius en cuerpo primo',(d,n,a)=>{const q=prime(n);map(d,q,q,i=>mod(i**q,q));return `x^${q}=x en F_${q}`}),
entry('gf4-add','Suma en F4','Extensiones',(d,n,a)=>{table(d,4,(i,j)=>i^j);return 'F4: 0, 1, α, 1+α (códigos 0–3)'},[p('a',0,3,1)]),
entry('gf4-mul','Producto en F4','Extensiones',(d,n,a)=>{table(d,4,gf4,(i,j,v)=>v===1);return 'α²=α+1; códigos 0–3'},[p('a',0,3,1)]),
entry('gf4-frob','Frobenius en F4','Extensiones',(d,n,a)=>{map(d,4,4,i=>gf4(i,i));return 'x ↦ x²; automorfismo de orden 2'},[p('a',0,3,1)]),
entry('irreducible','Polinomio irreducible sobre F2','Polinomios',(d,n,a)=>{poly(d,[1,a,1]);return a?'x²+x+1: sin raíces en F2':'x²+1=(x+1)² en F2'},[p('a',0,1,1)]),
entry('poly-add','Suma de polinomios','Polinomios',(d,n,a)=>{poly(d,[a+1,n-2,2]);return `(${a}+${n}x+x²)+(1−2x+x²)`},[p('n',2,5,3),p('a',0,4,2)]),
entry('poly-mul','Producto de polinomios','Polinomios',(d,n,a)=>{poly(d,[a*n,a+n,1]);return `(x+${a})(x+${n})`},[p('n',1,3,2),p('a',0,2,1)]),
entry('poly-remainder','Resto polinómico','Polinomios',(d,n,a)=>{poly(d,[a+n*n]);return `x²+${a} mod (x−${n}) = ${a+n*n}`},[p('n',0,2,1),p('a',0,2,1)]),
entry('gaussian','Enteros gaussianos','Extensiones',(d,n,a)=>{lattice(d,(x,y)=>x===a&&y===n);return `z=${a}+${n}i`},[p('n',-3,3,1),p('a',-3,3,2)]),
entry('gaussian-norm','Norma gaussiana','Extensiones',(d,n,a)=>{lattice(d,(x,y)=>x*x+y*y===a*a+n*n);return `N(${a}+${n}i)=${a*a+n*n}`},[p('n',-3,3,1),p('a',-3,3,2)]),
entry('quadratic-extension','Extensión cuadrática real','Extensiones',(d,n,a)=>{for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++){d.point([x*1.4,y*1.1],x===a&&y===n?yellow:blue);d.label([x*1.4,y*1.1-.25],`${x}+${y}√2`)}return `Q(√2): ${a}+${n}√2 (coeficientes enteros visibles)`},[p('n',-2,2,1),p('a',-2,2,1)])
];
