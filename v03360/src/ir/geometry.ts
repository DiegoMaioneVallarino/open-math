import type {Point,Shape} from './scene';
export function shapePoints(o:Shape):Point[]{
 switch(o.kind){
 case 'segment':return [o.from,o.to];
 case 'line':{const dx=o.to[0]-o.from[0],dy=o.to[1]-o.from[1],l=Math.hypot(dx,dy);return [[o.from[0]-20*dx/l,o.from[1]-20*dy/l],[o.from[0]+20*dx/l,o.from[1]+20*dy/l]];}
 case 'circle':case 'ellipse':case 'arc':case 'angle':{const start='start' in o?o.start:0,sweep='sweep' in o?o.sweep:2*Math.PI;const [rx,ry]=o.kind==='ellipse'?o.radii:[o.radius,o.radius],r=o.kind==='ellipse'?o.rotation:0;return Array.from({length:129},(_,i)=>{const t=start+sweep*i/128,x=rx*Math.cos(t),y=ry*Math.sin(t);return [o.at[0]+x*Math.cos(r)-y*Math.sin(r),o.at[1]+x*Math.sin(r)+y*Math.cos(r)]});}
 case 'bezier':return Array.from({length:129},(_,i)=>{const t=i/128,u=1-t;return [0,1].map(k=>u**3*o.points[0][k]+3*u*u*t*o.points[1][k]+3*u*t*t*o.points[2][k]+t**3*o.points[3][k]) as Point});
 case 'polygon':case 'region':case 'path':return o.points;
 case 'group':return [];
 default:return [o.at];
 }
}
export function project(p:Point,a:Point,b:Point):Point{const dx=b[0]-a[0],dy=b[1]-a[1],d=dx*dx+dy*dy;if(!d)throw Error('Degenerate line');const t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/d;return [a[0]+t*dx,a[1]+t*dy]}
export function intersect(a:Point,b:Point,c:Point,d:Point):Point|null{const x=b[0]-a[0],y=b[1]-a[1],u=d[0]-c[0],v=d[1]-c[1],det=x*v-y*u;if(Math.abs(det)<1e-12)return null;const t=((c[0]-a[0])*v-(c[1]-a[1])*u)/det;return [a[0]+t*x,a[1]+t*y]}
