export const events = [
 {id:'function',time:0,label:'Función',intent:'Observa la curva que define la función.'},
 {id:'points',time:800,label:'Puntos',intent:'P y Q pertenecen a la misma función.'},
 {id:'secant',time:1600,label:'Secante',intent:'La recta une P y Q; su pendiente es el cociente incremental.'},
 {id:'approach',time:3200,label:'Aproximación',intent:'Q se aproxima a P y los incrementos disminuyen.'},
 {id:'tangent',time:6000,label:'Tangente',intent:'La pendiente límite es la derivada; el cociente en P = Q no está definido.'},
] as const;
export function eventAt(time:number){return [...events].reverse().find(e=>e.time<=time)??events[0]}
