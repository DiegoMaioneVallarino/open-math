import {clamp} from '../core/scene';
export type Camera={x:number;y:number;scale:number};
export const initialCamera:Camera={x:0,y:0,scale:85};
export function zoom(c:Camera,k:number,px:number,py:number):Camera{const scale=clamp(c.scale*k,15,600),r=scale/c.scale;return {scale,x:px-(px-c.x)*r,y:py-(py-c.y)*r}}
