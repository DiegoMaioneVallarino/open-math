import {drawing,blue,green,yellow,gray,type Entry} from './registry';
export function valuation(x:number,p:number):number {if(x===0)return Infinity;let k=0;while(x%p===0){x/=p;k++}return k}
export function distance(a:number,b:number,p:number){return p**(-valuation(a-b,p))}
export function residue(x:number,m:number){return ((x%m)+m)%m}
export function digits(x:number,p:number,k:number){let r=residue(x,p**k);return Array.from({length:k},()=>{const d=r%p;r=Math.floor(r/p);return d})}
const families=['Valuation','Ultrametric distance','Residue tree','Nested balls','Digit expansion','Convergence','Strong triangle inequality','Negative integer expansion'];
export const padic:Entry[]=families.flatMap((topic,f)=>[2,3,5,7,11].map(p=>({id:`padic-${f}-${p}`,field:'Number theory',area:'P-adic arithmetic',topic,title:`${topic} · p=${p}`,description:'Finite integer models of p-adic arithmetic',parameters:[{id:'k',label:'Depth',min:1,max:5,initial:3}],build:({k})=>{const d=drawing();let formula='';const m=p**k;const bar=(x:number,y:number,v:number,c:string)=>d.rect(x,y,Math.max(.02,v),.25,c);
if(f===0){for(let i=0;i<=k;i++){d.label([-4,2-i*.7],`${p}^${i}`);bar(-2,1.9-i*.7,(i+1)*.8,blue)}formula=`v_${p}(${m})=${k}`}
if(f===1){for(let i=0;i<=k;i++){d.label([-4,2-i*.7],`d(0,${p**i})`);bar(-1,1.9-i*.7,4*p**(-i),yellow)}formula=`|${m}|_${p}=1/${m}`}
if(f===2){const depth=Math.min(k,p===2?5:p===3?3:2);for(let l=0;l<=depth;l++){const count=p**l;for(let j=0;j<count;j++){const x=-4.8+9.6*(j+.5)/count,y=2.5-l*5/depth;if(l)d.line([-4.8+9.6*(Math.floor(j/p)+.5)/(count/p),y+5/depth],[x,y],gray);d.point([x,y],j===0?yellow:blue,.04)}}formula=`Z/${p**depth}Z → Z/${p**(depth-1)}Z`}
if(f===3){for(let i=0;i<=k;i++){const r=2.6*(1-i/(k+1));d.objects.push({id:`circle${i}`,kind:'circle',at:[0,0],radius:r,color:i===k?yellow:blue,opacity:1});d.label([r+.1,0],`p^${i}`)}formula=`B(0,p^{-${k}})=p^${k} Z_p`}
if(f===4||f===7){const x=f===7?-1:37;const ds=digits(x,p,k);ds.forEach((v,i)=>{d.rect(-4+i*1.6,-.5,1.3,1.2,blue);d.label([-3.5+i*1.6,0],String(v),yellow);d.label([-3.5+i*1.6,-1],`p^${i}`)});formula=`${x} ≡ ${residue(x,m)} (mod ${m})`}
if(f===5){for(let i=0;i<=k;i++){d.point([-4+i*1.6,2-4*p**(-i)],yellow);if(i)d.line([-4+(i-1)*1.6,2-4*p**(-(i-1))],[-4+i*1.6,2-4*p**(-i)],blue)}d.line([-5,2],[5,2],gray);formula=`p^k → 0 in Z_p; |${m}|_p=${1/m}`}
if(f===6){const a=0,b=m,c=m+p**(k-1);const vals=[distance(a,b,p),distance(b,c,p),distance(a,c,p)];vals.forEach((v,i)=>{d.label([-4,1.5-i*1.4],['d(a,b)','d(b,c)','d(a,c)'][i]);bar(-1,1.4-i*1.4,4*v,i===2?yellow:green);d.label([3,1.5-i*1.4],v.toPrecision(3))});formula=`d(a,c) ≤ max(d(a,b),d(b,c))`}
return {objects:d.objects,formula}}})));
