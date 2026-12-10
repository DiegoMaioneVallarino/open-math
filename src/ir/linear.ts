import {parse,type Scene,type Point,type Shape} from './scene';
import {shapePoints} from './geometry';
export type Matrix=[Point,Point];
export const identity:Matrix=[[1,0],[0,1]];
export function matrix(m:unknown):Matrix{if(!Array.isArray(m)||m.length!==2||!m.every(r=>Array.isArray(r)&&r.length===2&&r.every(x=>typeof x==='number'&&Number.isFinite(x)&&Math.abs(x)<=1e6)))throw Error('Invalid matrix');return m as Matrix}
export function multiply(a:Matrix,b:Matrix):Matrix{matrix(a);matrix(b);const u=mapPoint(a,[b[0][0],b[1][0]]),v=mapPoint(a,[b[0][1],b[1][1]]);return matrix([[u[0],v[0]],[u[1],v[1]]])}
export function mapPoint(m:Matrix,[x,y]:Point):Point{return [m[0][0]*x+m[0][1]*y,m[1][0]*x+m[1][1]*y]}
export function determinant(m:Matrix){return m[0][0]*m[1][1]-m[0][1]*m[1][0]}
export function rank(m:Matrix){const scale=Math.max(...m.flat().map(Math.abs));return scale===0?0:Math.abs(determinant(m))/scale/scale<1e-10?1:2}
export function interpolate(m:Matrix,t:number):Matrix{return matrix(m.map((r,i)=>r.map((x,j)=>(i===j?1:0)*(1-t)+x*t)))}
export function transformScene(base:Scene,m:Matrix):Scene{matrix(m);const s=parse(base),f=(p:Point)=>mapPoint(m,p);s.objects=s.objects.map((o):Shape=>{if(o.kind==='group')return o;if(o.kind==='point'||o.kind==='label')return {...o,at:f(o.at)};if(o.kind==='bezier')return {...o,points:o.points.map(f) as typeof o.points};if(o.kind==='path'||o.kind==='polygon'||o.kind==='region')return {...o,points:o.points.map(f)};if(o.kind==='line'||o.kind==='segment'){const from=f(o.from),to=f(o.to);if(from[0]!==to[0]||from[1]!==to[1])return {...o,from,to};return {...o,kind:'path',points:[from,to],closed:false}}return {...o,kind:'path',points:shapePoints(o).map(f),closed:o.kind==='circle'||o.kind==='ellipse'};});return parse(s)}
