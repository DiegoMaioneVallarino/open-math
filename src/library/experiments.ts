import type {Scene} from '../core/scene';
import type {IntegralScene} from '../core/integration';
import {examples,transform,nextOperation,type Equation} from '../core/algebra';
import {functions} from '../core/functions';
import type {Camera} from '../flowfeel/camera';
export type Snapshot={lesson:'derivative';scene:Scene;camera:Camera}|{lesson:'integral';scene:IntegralScene;functionId:string;stage:number}|{lesson:'linked';scene:Scene;functionId:string}|{lesson:'algebra';history:Equation[];example:number};
export type Experiment={version:1;id:string;created:number;snapshot:Snapshot};
const obj=(v:unknown):v is Record<string,unknown>=>typeof v==='object'&&v!==null;
const num=(v:unknown,min:number,max:number):v is number=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
const scene=(v:unknown)=>obj(v)&&num(v.a,-3,3)&&['h','k','x','q'].every(k=>num(v[k],-20,20));
const fn=(v:unknown)=>functions.some(f=>f.id===v);
export function validSnapshot(v:unknown):v is Snapshot{if(!obj(v))return false;switch(v.lesson){case 'derivative':return scene(v.scene)&&obj(v.camera)&&num(v.camera.x,-1e9,1e9)&&num(v.camera.y,-1e9,1e9)&&num(v.camera.scale,15,600);case 'linked':return scene(v.scene)&&obj(v.scene)&&num(v.scene.x,-4,4)&&fn(v.functionId);case 'integral':{const s=v.scene;return obj(s)&&num(s.a,-2,4)&&num(s.b,-2,4)&&(s.b as number)>(s.a as number)&&num(s.n,1,128)&&Number.isInteger(s.n)&&['left','right','midpoint'].includes(String(s.rule))&&fn(v.functionId)&&num(v.stage,0,4)&&Number.isInteger(v.stage);}case 'algebra':{if(!num(v.example,0,2)||!Number.isInteger(v.example)||!Array.isArray(v.history)||v.history.length<1||v.history.length>3)return false;let e=examples[v.example];return v.history.every((h,i)=>{if(i){const op=nextOperation(e);if(!op)return false;e=transform(e,op);}return obj(h)&&h.a===e.a&&h.b===e.b&&h.c===e.c;});}default:return false;}}
export function parseExperiment(v:unknown):Experiment{if(!obj(v)||v.version!==1||typeof v.id!=='string'||!v.id||v.id.length>100||!num(v.created,0,8640000000000000)||!validSnapshot(v.snapshot))throw Error('Experimento inválido o incompatible.');return v as Experiment;}
const key='math-explainer.experiments.v1';
export function loadExperiments():Experiment[]{const raw=localStorage.getItem(key);if(!raw)return [];const list:unknown=JSON.parse(raw);if(!Array.isArray(list))throw Error('Biblioteca local inválida.');return list.map(parseExperiment);}
export function storeExperiments(list:Experiment[]){localStorage.setItem(key,JSON.stringify(list));}
export function createExperiment(snapshot:Snapshot):Experiment{return parseExperiment({version:1,id:crypto.randomUUID(),created:Date.now(),snapshot});}
