import type {Scene,Shape,Point} from '../ir/scene';
const path=(id:string,points:Point[],color='#58c4dd',closed=false):Shape=>({id,kind:'path',points,color,closed,opacity:1});
const dot=(id:string,at:Point):Shape=>({id,kind:'point',at,radius:.09,color:'#ffff00',opacity:1});
const label=(id:string,at:Point,text:string):Shape=>({id,kind:'label',at,text,color:'#ffffff',opacity:1});
export const examples:Scene[]=[{version:1,id:'triangle',title:'Geometría euclidiana',objects:[path('triangle',[[-2,-1],[2,-1],[0,2]],'#58c4dd',true),dot('A',[-2,-1]),dot('B',[2,-1]),dot('C',[0,2]),label('title',[0,-2],'Triángulo ABC')]},{version:1,id:'network',title:'Relaciones discretas',objects:[path('ab',[[-2,1],[2,1]]),path('bc',[[2,1],[0,-2]]),path('ca',[[0,-2],[-2,1]]),dot('A',[-2,1]),dot('B',[2,1]),dot('C',[0,-2])]},{version:1,id:'spiral',title:'Curva paramétrica muestreada',objects:[path('spiral',Array.from({length:301},(_,i)=>{const t=i/300*6*Math.PI;return [t/7*Math.cos(t),t/7*Math.sin(t)]})),dot('origin',[0,0])]}];
const style={color:'#58c4dd',opacity:1};
examples.push({version:1,id:'geometry-atlas',title:'Atlas geométrico',objects:[
 {...style,id:'circle',kind:'circle',at:[-3,1.5],radius:1},
 {...style,id:'ellipse',kind:'ellipse',at:[0,1.5],radii:[1.2,.65],rotation:.4},
 {...style,id:'arc',kind:'arc',at:[3,1.5],radius:1,start:0,sweep:Math.PI*1.5},
 {...style,id:'bezier',kind:'bezier',points:[[-4,-2],[-3,0],[-2,-3],[-1,-1]]},
 {...style,id:'polygon',kind:'polygon',points:[[0,-2.5],[1,-2],[.8,-.7],[-.4,-1]]},
 {...style,id:'segment',kind:'segment',from:[2,-2.5],to:[4,-.7]},
 {...style,id:'angle',kind:'angle',at:[2,-2.5],radius:.6,start:0,sweep:Math.atan2(1.8,2)},
 {...style,id:'pair',kind:'group',children:['segment','angle']}
]});
