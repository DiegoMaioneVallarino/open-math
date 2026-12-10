export type LessonId='derivative'|'integral'|'linked'|'algebra';
export type Lesson={id:LessonId;title:string;category:string;description:string;tags:string[];preview:'secant'|'area'|'linked'|'algebra'};
export const lessons:readonly Lesson[]=[
{id:'derivative',title:'De la secante a la tangente',category:'Derivación',description:'Descubre la pendiente instantánea acercando dos puntos sobre una curva.',tags:['límite','derivada','pendiente','parábola'],preview:'secant'},
{id:'integral',title:'La geometría de la integral',category:'Integración',description:'Delimita una región y refina sus sumas de Riemann.',tags:['área','integral','sumatoria','riemann'],preview:'area'},
{id:'linked',title:'La pendiente se convierte en función',category:'Correspondencias',description:'Explora una función y su derivada simultáneamente con cuatro familias matemáticas.',tags:['derivada','seno','exponencial','cúbica','parábola','funciones'],preview:'linked'},
{id:'algebra',title:'El equilibrio de una ecuación',category:'Álgebra',description:'Transforma ambos miembros mediante gestos.',tags:['ecuación','álgebra','lineal'],preview:'algebra'}];
const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function searchLessons(query:string,category:string='Todas'){const terms=normalize(query).trim().split(/\s+/).filter(Boolean);return lessons.filter(l=>(category==='Todas'||l.category===category)&&terms.every(t=>normalize([l.title,l.description,l.category,...l.tags].join(' ')).includes(t)));}
