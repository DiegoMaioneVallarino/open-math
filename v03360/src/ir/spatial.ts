export type Vec3=[number,number,number];
export type Mesh={vertices:Vec3[];faces:number[][]};
export type Camera={yaw:number;pitch:number;zoom:number;perspective:boolean};
export function project([x,y,z]:Vec3,c:Camera){const a=c.yaw,b=c.pitch;const u=x*Math.cos(a)-z*Math.sin(a),w=x*Math.sin(a)+z*Math.cos(a),v=y*Math.cos(b)-w*Math.sin(b),depth=y*Math.sin(b)+w*Math.cos(b);const k=c.zoom*(c.perspective?8/Math.max(.5,8-depth):1);return {x: u*k,y:-v*k,depth};}
export const cube:Mesh={vertices:[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],faces:[[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[0,3,7,4],[1,5,6,2]]};
export const tetrahedron:Mesh={vertices:[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]],faces:[[0,1,2],[0,3,1],[0,2,3],[1,3,2]]};
export function surface(fn:(u:number,v:number)=>Vec3,nu=24,nv=16):Mesh{if(!Number.isInteger(nu)||!Number.isInteger(nv)||nu<1||nv<1||nu>100||nv>100)throw Error('Invalid resolution');const vertices:Vec3[]=[],faces:number[][]=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=fn(i/nu,j/nv);if(!p.every(Number.isFinite))throw Error('Invalid vertex');vertices.push(p);if(i<nu&&j<nv){const k=j*(nu+1)+i;faces.push([k,k+1,k+nu+2,k+nu+1])}}return {vertices,faces}}
export const sphere=surface((u,v)=>{const a=u*2*Math.PI,b=v*Math.PI;return [1.5*Math.sin(b)*Math.cos(a),1.5*Math.cos(b),1.5*Math.sin(b)*Math.sin(a)]});
export const saddle=surface((u,v)=>{const x=3*u-1.5,z=3*v-1.5;return [x,(x*x-z*z)/2,z]},16,16);
export function projectPlane(p:Vec3,n:Vec3,offset=0):Vec3{const d=n.reduce((s,v)=>s+v*v,0);if(!d)throw Error('Zero normal');const t=(p.reduce((s,v,i)=>s+v*n[i],0)-offset)/d;return p.map((v,i)=>v-t*n[i]) as Vec3}
