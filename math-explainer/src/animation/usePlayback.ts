import {useEffect,useRef,useState} from 'react';
import {duration,sample} from './timeline';
import type {Scene} from '../core/scene';
export function usePlayback(setScene:(s:Scene)=>void){
 const base=useRef<Scene|null>(null), time=useRef(0), frame=useRef(0), running=useRef(false);
 const [position,setPosition]=useState(0),[playing,setPlaying]=useState(false),[engaged,setEngaged]=useState(false);
 function pause(){running.current=false;cancelAnimationFrame(frame.current);setPlaying(false)}
 function seek(t:number){if(!base.current)return;time.current=Math.max(0,Math.min(duration,t));setPosition(time.current);setScene(sample(base.current,time.current).scene)}
 function detach(){pause();base.current=null;time.current=0;setPosition(0);setEngaged(false)}
 function prepare(s:Scene){if(!base.current){base.current=s.q===s.x?{...s,q:s.x>18?s.x-1.6:s.x+1.6}:s;setEngaged(true);seek(0)}}
 function toggle(s:Scene){if(running.current){pause();return}prepare(s);if(time.current>=duration)seek(0);running.current=true;setPlaying(true);let last=performance.now();const tick=(now:number)=>{if(!running.current)return;seek(time.current+Math.max(0,now-last));last=now;if(time.current>=duration)pause();else frame.current=requestAnimationFrame(tick)};frame.current=requestAnimationFrame(tick)}
 function scrub(s:Scene,t:number){pause();prepare(s);seek(t)}
 useEffect(()=>()=>{running.current=false;cancelAnimationFrame(frame.current)},[]);
 const visual=engaged&&base.current?sample(base.current,position):null;
 return {playing,position,engaged,toggle,scrub,detach,pause,visual};
}
