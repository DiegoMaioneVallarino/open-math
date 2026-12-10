import type {Point,Shape} from './scene';
export type Geometry = {kind:'segment'|'line';a:Point;b:Point}|{kind:'circle';at:Point;radius:number}|{kind:'ellipse';at:Point;rx:number;ry:number;rotation:number}|{kind:'arc';at:Point;radius:number;start:number;sweep:number}|{kind:'bezier';points:[Point,Point,Point,Point]}|{kind:'polygon'|'region';points:Point[]}|{kind:'angle';a:Point;at:Point;b:Point;radius:number}|{kind:'group';children:Shape[]};
export const isGeometry=(o:Shape):o is Extract<Shape,Geometry>=>!['point','path','label'].includes(o.kind);
export function geometryPoints(o:Geometry):Point[]{
 switch(o.kind){
 case 'segment':return [o.a,o.b];
 case 'line':{const dx=o.b[0]-o.a[0],dy=o.b[1]-o.a[1],l=Math.hypot(dx,dy);return [[o.a[0]-20*dx/l,o.a[1]-20*dy/l],[o.a[0]+20*dx/l,o.a[1]+20*dy/l]];}
 case 'circle':case 'ellipse':case 'arc':case 'angle':{const angle=o.kind==='angle';const start=angle?Math.atan2(o.a[1]-o.at[1],o.a[0]-o.at[0]):o.kind==='arc'?o.start:0;const sweep=angle?Math.atan2(Math.sin(Math.atan2(o.b[1]-o.at[1],o.b[0]-o.at[0])-start),Math.cos(Math.atan2(o.b[1]-o.at[1],o.b[0]-o.at[0])-start)):o.kind==='arc'?o.sweep:2*Math.PI;const rx=o.kind==='ellipse'?o.rx:o.radius,ry=o.kind==='ellipse'?o.ry:o.radius,r=o.kind==='ellipse'?o.rotation:0;return Array.from({length:129},(_,i)=>{const t=start+sweep*i/128,x=rx*Math.cos(t),y=ry*Math.sin(t);return [o.at[0]+x*Math.cos(r)-y*Math.sin(r),o.at[1]+x*Math.sin(r)+y*Math.cos(r)]});}
 case 'bezier':return Array.from({length:129},(_,i)=>{const t=i/128,u=1-t;return [0,1].map(k=>u**3*o.points[0][k]+3*u*u*t*o.points[1][k]+3*u*t*t*o.points[2][k]+t**3*o.points[3][k]) as Point});
 case 'polygon':case 'region':return o.points;
 case 'group':return o.children.flatMap(shapePoints);
 }
}
export function shapePoints(o:Shape):Point[]{return isGeometry(o)?geometryPoints(o):o.kind==='path'?o.points:[o.at]}
export function project(p:Point,a:Point,b:Point):Point{const dx=b[0]-a[0],dy=b[1]-a[1],d=dx*dx+dy*dy;if(!d)throw Error('Degenerate line');const t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/d;return [a[0]+t*dx,a[1]+t*dy]}
export function intersect(a:Point,b:Point,c:Point,d:Point):Point|null{const x=b[0]-a[0],y=b[1]-a[1],u=d[0]-c[0],v=d[1]-c[1],det=x*v-y*u;if(Math.abs(det)<1e-12)return null;const t=((c[0]-a[0])*v-(c[1]-a[1])*u)/det;return [a[0]+t*x,a[1]+t*y]}
