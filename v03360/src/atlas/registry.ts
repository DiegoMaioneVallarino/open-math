import {parse,type Scene,type Shape,type Point} from '../ir/scene';
export type Parameter={id:string;label:string;min:number;max:number;initial:number};
export type Values=Record<string,number>;
export type Entry={id:string;field:string;area:string;topic:string;title:string;description:string;parameters:Parameter[];build:(v:Values)=>{objects:Shape[];formula:string}};
export function defaults(e:Entry):Values{return Object.fromEntries(e.parameters.map(p=>[p.id,p.initial]))}
export function resolve(e:Entry,v:Values):{scene:Scene;formula:string}{for(const p of e.parameters)if(!Number.isInteger(v[p.id])||v[p.id]<p.min||v[p.id]>p.max)throw Error('Invalid parameter '+p.id);const r=e.build(v);return {scene:parse({version:1,id:e.id,title:e.title,objects:r.objects}),formula:r.formula}}
export const blue='#58c4dd',green='#83c167',yellow='#ffff00',white='#ffffff',gray='#888888';
export function drawing(){const objects:Shape[]=[];const id=()=>`o${objects.length}`;return {objects,point(at:Point,color=blue,radius=.09){objects.push({id:id(),kind:'point',at,radius,color,opacity:1})},line(from:Point,to:Point,color=gray){if(from[0]!==to[0]||from[1]!==to[1])objects.push({id:id(),kind:'segment',from,to,color,opacity:1})},label(at:Point,text:string,color=white){objects.push({id:id(),kind:'label',at,text,color,opacity:1})},rect(x:number,y:number,w:number,h:number,color=blue){if(w>0&&h>0)objects.push({id:id(),kind:'region',points:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],color,opacity:1})}}}
