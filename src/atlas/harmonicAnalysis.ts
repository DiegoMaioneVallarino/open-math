import {drawing,blue,green,yellow,gray,type Entry} from './registry';
type D=ReturnType<typeof drawing>; type F=(x:number)=>number; const pi=Math.PI;
export function dft(a:number[]){return a.map((_,k)=>a.reduce(([r,i],v,j)=>[r+v*Math.cos(2*pi*k*j/a.length),i-v*Math.sin(2*pi*k*j/a.length)],[0,0]))}
export function convolution(a:number[],b:number[]){return Array.from({length:a.length+b.length-1},(_,k)=>a.reduce((s,v,j)=>s+v*(b[k-j]??0),0))}
export function square(x:number,n:number){return 4/pi*Array.from({length:n},(_,j)=>Math.sin((2*j+1)*x)/(2*j+1)).reduce((a,b)=>a+b,0)}
export function fejer(x:number,n:number){return Math.abs(Math.sin(x/2))<1e-10?n:Math.sin(n*x/2)**2/(n*Math.sin(x/2)**2)}
const sinc=(x:number)=>Math.abs(x)<1e-10?1:Math.sin(x)/x;
function graph(d:D,f:F,c=blue,scale=1){for(let j=0;j<160;j++){const a=-pi+2*pi*j/160,b=a+2*pi/160;const y=f(a)*scale,z=f(b)*scale;if(Math.abs(y)<=2.8&&Math.abs(z)<=2.8)d.line([a*1.4,y],[b*1.4,z],c)}}
function axes(d:D){d.line([-4.5,0],[4.5,0]);d.line([0,-2.7],[0,2.7])}
function bars(d:D,a:number[],c=blue){const m=Math.max(1,...a.map(Math.abs));a.forEach((v,j)=>{const x=-4+j*8/a.length;d.rect(x,Math.min(0,v/m*2.3),6/a.length,Math.abs(v/m*2.3),c)})}
function entry(id:string,topic:string,title:string,formula:string,draw:(d:D,n:number)=>void):Entry{return {id:'harm-'+id,field:'Cálculo y análisis',area:'Análisis armónico',topic,title,description:formula,parameters:[{id:'n',label:'Orden / escala',min:1,max:9,initial:4}],build:({n})=>{const d=drawing();axes(d);draw(d,n);return {objects:d.objects,formula}}}}
const e=entry; const wave='Series de Fourier',tr='Transformadas',co='Convolución',ke='Núcleos',wa='Wavelets';
export const harmonicAnalysis:Entry[]=[
e('sine',wave,'Armónico seno','sin(nx)',(d,n)=>graph(d,x=>Math.sin(n*x))),
e('cosine',wave,'Armónico coseno','cos(nx)',(d,n)=>graph(d,x=>Math.cos(n*x))),
e('phase',wave,'Desfase','sin(x+φ)',(d,n)=>{graph(d,Math.sin,gray);graph(d,x=>Math.sin(x+n*pi/9))}),
e('sum',wave,'Superposición','sin(x)+sin(nx)/2',(d,n)=>{graph(d,Math.sin,gray);graph(d,x=>Math.sin(n*x)/2,green);graph(d,x=>Math.sin(x)+Math.sin(n*x)/2)}),
e('beats',wave,'Batidos','sin(8x)+sin((8+δ)x)',(d,n)=>{graph(d,x=>Math.sin(8*x)+Math.sin((8+n/9)*x));graph(d,x=>2*Math.cos(n*x/18),green)}),
e('square',wave,'Onda cuadrada','4/π Σ sin((2k+1)x)/(2k+1)',(d,n)=>{graph(d,x=>Math.sign(x),gray);graph(d,x=>square(x,n))}),
e('triangle',wave,'Onda triangular','8/π² Σ (-1)^k sin((2k+1)x)/(2k+1)²',(d,n)=>graph(d,x=>8/pi**2*Array.from({length:n},(_,k)=>(-1)**k*Math.sin((2*k+1)*x)/(2*k+1)**2).reduce((a,b)=>a+b,0))),
e('saw',wave,'Diente de sierra','2/π Σ (-1)^(k+1) sin(kx)/k',(d,n)=>{graph(d,x=>x/pi,gray);graph(d,x=>2/pi*Array.from({length:n},(_,j)=>(-1)**j*Math.sin((j+1)*x)/(j+1)).reduce((a,b)=>a+b,0))}),
e('gibbs',wave,'Fenómeno de Gibbs','Sumas parciales cerca del salto',(d,n)=>{graph(d,x=>Math.sign(x),gray);graph(d,x=>square(x,n*4))}),
e('coefficients',wave,'Coeficientes impares','b₂ₖ₊₁=4/(π(2k+1))',(d,n)=>bars(d,Array.from({length:2*n},(_,j)=>j%2?0:4/(pi*(j+1))))),
e('orthogonal',wave,'Ortogonalidad de armónicos','∫ sin(x)sin(nx) dx',(d,n)=>{graph(d,Math.sin,gray);graph(d,x=>Math.sin(n*x),green);graph(d,x=>Math.sin(x)*Math.sin(n*x),yellow)}),
e('dft',tr,'Transformada discreta','X[k]=Σ x[j] exp(-2πikj/N)',(d,n)=>bars(d,dft(Array.from({length:32},(_,j)=>Math.cos(2*pi*n*j/32))).map(v=>Math.hypot(...v)))),
e('inverse',tr,'Reconstrucción discreta','x[j]=Σ X[k] exp(2πikj/N)/N',(d,n)=>{const a=Array.from({length:32},(_,j)=>Math.sin(2*pi*n*j/32));const X=dft(a);a.forEach((_,j)=>d.point([-4+j/4,X.reduce((s,[r,i],k)=>s+r*Math.cos(2*pi*k*j/32)-i*Math.sin(2*pi*k*j/32),0)/32]))}),
e('gauss',tr,'Transformada gaussiana','exp(-a x²) ↔ √(π/a) exp(-ω²/(4a))',(d,n)=>{graph(d,x=>Math.exp(-n*x*x/3));graph(d,x=>Math.sqrt(3*pi/n)*Math.exp(-3*x*x/(4*n)),green,.5)}),
e('box',tr,'Pulso rectangular y sinc','1[-a,a] ↔ 2a sinc(aω)',(d,n)=>{graph(d,x=>Math.abs(x)<n/4?1:0,gray);graph(d,x=>sinc(n*x/4),green)}),
e('shift',tr,'Traslación temporal','f(x-a)',(d,n)=>{graph(d,x=>Math.exp(-x*x),gray);graph(d,x=>Math.exp(-((x-n/4)**2)))}),
e('scale',tr,'Escalamiento','f(ax)',(d,n)=>{graph(d,x=>Math.exp(-x*x),gray);graph(d,x=>Math.exp(-((n*x/3)**2)))}),
e('modulation',tr,'Modulación','exp(-x²) cos(nx)',(d,n)=>graph(d,x=>Math.exp(-x*x)*Math.cos(n*x))),
e('parseval',tr,'Identidad de Parseval discreta','Σ|x|² = Σ|X|²/N',(d,n)=>{const a=Array.from({length:32},(_,j)=>Math.cos(2*pi*n*j/32));const s=a.reduce((s,v)=>s+v*v,0),t=dft(a).reduce((s,v)=>s+v[0]**2+v[1]**2,0)/32;d.rect(-2,0,1,s/10,blue);d.rect(1,0,1,t/10,green);d.label([-2,2.5],s.toFixed(2));d.label([1,2.5],t.toFixed(2))}),
e('alias',tr,'Aliasing','Muestras de sin(nx)',(d,n)=>{graph(d,x=>Math.sin(n*x),gray);for(let j=0;j<12;j++){const x=-pi+2*pi*j/12;d.point([x*1.4,Math.sin(n*x)],yellow)}}),
e('conv-box',co,'Convolución de pulsos','Rect * Rect',(d,n)=>bars(d,convolution(Array(n).fill(1),Array(n).fill(1)))),
e('conv-impulse',co,'Impulso discreto','a * δ = a',(d,n)=>bars(d,convolution([1,2,3,2,1],[1,...Array(n-1).fill(0)]))),
e('conv-average',co,'Media móvil','a * (1/n,…,1/n)',(d,n)=>bars(d,convolution([0,1,0,2,0,1,0],Array(n).fill(1/n)))),
e('conv-gauss',co,'Convolución gaussiana','Varianzas aditivas',(d,n)=>{graph(d,x=>Math.exp(-x*x/2),gray);graph(d,x=>Math.exp(-x*x/(2*(1+n/3)))/Math.sqrt(1+n/3),green)}),
e('correlation',co,'Autocorrelación discreta','Σ a[j]a[j+k]',(d,n)=>{const a=Array.from({length:16},(_,j)=>Math.cos(j*n*pi/8));bars(d,convolution(a,[...a].reverse()))}),
e('dirichlet',ke,'Núcleo de Dirichlet','1+2Σ cos(kx)',(d,n)=>graph(d,x=>(1+2*Array.from({length:n},(_,j)=>Math.cos((j+1)*x)).reduce((a,b)=>a+b,0))/(2*n+1)*2)),
e('fejer',ke,'Núcleo de Fejér','sin²(nx/2)/(n sin²(x/2))',(d,n)=>graph(d,x=>fejer(x,n)/n*2)),
e('poisson',ke,'Núcleo de Poisson','(1-r²)/(1-2r cos x+r²)',(d,n)=>{const r=n/10;graph(d,x=>(1-r*r)/(1-2*r*Math.cos(x)+r*r)*(1-r)/(1+r)*2)}),
e('approx-identity',ke,'Identidad aproximada','Gaussiana normalizada',(d,n)=>graph(d,x=>Math.sqrt(n/pi)*Math.exp(-n*x*x))),
e('haar',wa,'Wavelet de Haar','ψ(x)=1[0,1/2)-1[1/2,1)',(d,n)=>graph(d,x=>x>=0&&x<1/n?.9:x>=1/n&&x<2/n?-.9:0)),
e('morlet',wa,'Wavelet de Morlet real','cos(nx) exp(-x²/2)',(d,n)=>graph(d,x=>(Math.cos(n*x)-Math.exp(-n*n/2))*Math.exp(-x*x/2))),
e('mexican',wa,'Sombrero mexicano','(1-a²x²) exp(-a²x²/2)',(d,n)=>graph(d,x=>(1-((n*x/3)**2))*Math.exp(-((n*x/3)**2)/2))),
e('dilation',wa,'Dilatación wavelet','a^(-1/2) ψ(x/a)',(d,n)=>graph(d,x=>Math.cos(5*x/n)*Math.exp(-x*x/(2*n*n))/Math.sqrt(n))),
e('translation',wa,'Traslación wavelet','ψ(x-b)',(d,n)=>graph(d,x=>Math.cos(5*(x-n/4))*Math.exp(-((x-n/4)**2)/2))),
e('haar-detail',wa,'Detalle Haar discreto','d=(a-b)/√2',(d,n)=>{const a=Array.from({length:16},(_,j)=>Math.sin(j*n/8));bars(d,Array.from({length:8},(_,j)=>(a[2*j]-a[2*j+1])/Math.SQRT2),green)})];
