import {drawing,blue,green,yellow,gray,type Entry} from './registry';
export function heatStep(u:number[],r:number){if(r<0||r>.5)throw Error('unstable heat step');return u.map((v,i)=>i===0||i===u.length-1?v:v+r*(u[i-1]-2*v+u[i+1]))}
export function upwind(u:number[],c:number){if(c<0||c>1)throw Error('invalid Courant number');return u.map((v,i)=>v-c*(v-u[(i+u.length-1)%u.length]))}
export function waveStep(prev:number[],u:number[],r:number){if(r<0||r>1||prev.length!==u.length)throw Error('invalid wave step');return u.map((v,i)=>i===0||i===u.length-1?0:2*v-prev[i]+r*r*(u[i-1]-2*v+u[i+1]))}
const pi=Math.PI;
type F=(x:number,t:number)=>number;
const modes=(m:number):F=>(x,t)=>Math.sin(m*pi*x)*Math.exp(-m*m*t);
const waves=(m:number):F=>(x,t)=>Math.sin(m*pi*x)*Math.cos(m*pi*t);
const entries:Entry[]=[];
function curve(id:string,area:string,title:string,formula:string,f:F){entries.push({id:'pde-'+id,field:'Matemáticas aplicadas',area:'Ecuaciones diferenciales parciales',topic:area,title,description:'Evolución de un perfil espacial en el tiempo.',parameters:[{id:'k',label:'Tiempo',min:1,max:9,initial:3}],build:({k})=>{const d=drawing();d.line([-4.5,0],[4.5,0]);d.line([-4.5,-2.5],[-4.5,2.5]);for(const [t,color] of [[0,gray],[k/10,blue]] as const){for(let i=0;i<100;i++){const x=i/100,z=(i+1)/100;d.line([-4.5+9*x,2*f(x,t)],[-4.5+9*z,2*f(z,t)],color)}}d.label([-3.5,2.8],`t = ${k/10}`,yellow);return {objects:d.objects,formula}}})}
for(let m=1;m<=5;m++){curve('heat-'+m,'Difusión',`Calor: modo ${m}`,`u=\\sin(${m}\\pi x)e^{-${m*m}t}`,modes(m));curve('wave-'+m,'Ondas',`Onda estacionaria: modo ${m}`,`u=\\sin(${m}\\pi x)\\cos(${m}\\pi t)`,waves(m))}
curve('heat-mix','Difusión','Superposición térmica','u=\\sin(\\pi x)e^{-t}+\\frac12\\sin(3\\pi x)e^{-9t}',(x,t)=>modes(1)(x,t)+.5*modes(3)(x,t));
curve('heat-high','Difusión','Disipación de frecuencias altas','u=\\tfrac12(u_2+u_5)',(x,t)=>(modes(2)(x,t)+modes(5)(x,t))/2);
curve('heat-gaussian','Difusión','Pulso gaussiano','u=(1+64t)^{-1/2}e^{-16(x-1/2)^2/(1+64t)}',(x,t)=>Math.exp(-16*(x-.5)**2/(1+64*t))/Math.sqrt(1+64*t));
curve('wave-mix','Ondas','Superposición de ondas','u=\\tfrac12(u_1+u_3)',(x,t)=>(waves(1)(x,t)+waves(3)(x,t))/2);
curve('wave-beat','Ondas','Batimiento de modos','u=\\tfrac12(u_4+u_5)',(x,t)=>(waves(4)(x,t)+waves(5)(x,t))/2);
for(let m=1;m<=5;m++)curve('transport-'+m,'Transporte',`Transporte periódico: modo ${m}`,`u=\\sin(2\\pi ${m}(x-t))`,(x,t)=>Math.sin(2*pi*m*(x-t)));
curve('pulse','Transporte','Traslación de pulso periódico','u=e^{-12\\sin^2(\\pi(x-t))}',(x,t)=>Math.exp(-12*Math.sin(pi*(x-t))**2));
curve('reaction','Reacción','Crecimiento local logístico','u_t=u(1-u)',(x,t)=>{const a=.2+.5*Math.sin(pi*x)**2;return a/(a+(1-a)*Math.exp(-t))});
function grid(id:string,topic:string,title:string,formula:string,f:(x:number,y:number,t:number)=>number){entries.push({id:'pde-'+id,field:'Matemáticas aplicadas',area:'Ecuaciones diferenciales parciales',topic,title,description:'Campo escalar muestreado; azul negativo, amarillo positivo.',parameters:[{id:'k',label:'Parámetro',min:1,max:9,initial:3}],build:({k})=>{const d=drawing();for(let i=0;i<21;i++)for(let j=0;j<15;j++){const x=(i-10)/10,y=(j-7)/7,v=Math.max(-1,Math.min(1,f(x,y,k/10)));const a=Math.round(35+190*Math.abs(v)).toString(16).padStart(2,'0');d.rect(-4.2+i*.4,-3+j*.4,.38,.38,v>=0?`#${a}${a}25`:`#2545${a}`)}return {objects:d.objects,formula}}})}
for(let m=1;m<=4;m++)grid('heat2-'+m,'Difusión 2D',`Difusión rectangular ${m}`,`u=\\sin(${m}\\pi X)\\sin(\\pi Y)e^{-(${m*m}+1)t}`,(x,y,t)=>Math.sin(m*pi*(x+1)/2)*Math.sin(pi*(y+1)/2)*Math.exp(-(m*m+1)*t));
for(let m=1;m<=4;m++)grid('wave2-'+m,'Ondas 2D',`Membrana: modo (${m},1)`,`u=\\sin(${m}\\pi X)\\sin(\\pi Y)\\cos(\\pi\\sqrt{${m*m+1}}t)`,(x,y,t)=>Math.sin(m*pi*(x+1)/2)*Math.sin(pi*(y+1)/2)*Math.cos(pi*Math.sqrt(m*m+1)*t));
grid('laplace-linear','Laplace','Potencial lineal','u=ax',(x,y,t)=>t*x);grid('laplace-saddle','Laplace','Potencial de silla','u=a(x^2-y^2)',(x,y,t)=>t*(x*x-y*y));grid('laplace-cross','Laplace','Potencial cruzado','u=axy',(x,y,t)=>t*x*y);grid('laplace-cubic','Laplace','Potencial armónico cúbico','u=a(x^3-3xy^2)',(x,y,t)=>t*(x*x*x-3*x*y*y)/2);grid('poisson','Poisson','Fuente uniforme','u=a(x^2+y^2)/2',(x,y,t)=>t*(x*x+y*y)/2);
function numerical(id:string,title:string,formula:string,solver:(k:number)=>number[]){entries.push({id:'pde-'+id,field:'Matemáticas aplicadas',area:'Ecuaciones diferenciales parciales',topic:'Diferencias finitas',title,description:'Perfil calculado sobre una malla discreta.',parameters:[{id:'k',label:'Pasos × 10',min:1,max:9,initial:3}],build:({k})=>{const d=drawing(),u=solver(k);d.line([-4.5,0],[4.5,0]);for(let i=0;i<u.length;i++){const x=-4.5+9*i/(u.length-1);d.point([x,2*u[i]],yellow,.045);if(i)d.line([-4.5+9*(i-1)/(u.length-1),2*u[i-1]],[x,2*u[i]],blue)}return {objects:d.objects,formula}}})}
const initial=()=>Array.from({length:61},(_,i)=>Math.sin(pi*i/60)**8);
for(const r of [.2,.45])numerical('fd-heat-'+r,`Calor explícito r=${r}`,'u_j^{n+1}=u_j^n+r(u_{j-1}^n-2u_j^n+u_{j+1}^n)',k=>{let u=initial();for(let i=0;i<10*k;i++)u=heatStep(u,r);return u});
for(const c of [.3,.8])numerical('fd-upwind-'+c,`Transporte upwind C=${c}`,'u_j^{n+1}=u_j^n-C(u_j^n-u_{j-1}^n)',k=>{let u=initial();for(let i=0;i<10*k;i++)u=upwind(u,c);return u});
numerical('fd-wave','Onda por diferencias centrales','u_j^{n+1}=2u_j^n-u_j^{n-1}+r^2\\Delta_h u_j^n',k=>{let p=initial(),u=heatStep(p,.125);for(let i=0;i<10*k;i++){const v=waveStep(p,u,.5);p=u;u=v}return u});
export const partialDifferential=entries;
