// Preguntas y escalas de la encuesta de calibración LAUGH — compartido entre index.html y admin.html
export const SCALE_LABELS = {1:'Totalmente en desacuerdo',2:'En desacuerdo',3:'Ni de acuerdo ni en desacuerdo',4:'De acuerdo',5:'Totalmente de acuerdo'};

export const SELF_SECTIONS = [
  {title:'1 · Cultura Laugh', subtitle:'Cuánto representás la cultura de la empresa en tu día a día.', items:[
    {id:'c1', text:'Colaboro con otros equipos más allá de mi propia área.'},
    {id:'c2', text:'Propongo mejoras y me hago cargo de llevarlas adelante.'},
    {id:'c3', text:'Pienso en los objetivos de la empresa antes que en los de mi área.'},
  ]},
  {title:'2 · Compromiso y Cumplimiento', subtitle:'Tu confiabilidad profesional.', items:[
    {id:'k1', text:'Cumplo con los compromisos que asumo, en tiempo y forma.'},
    {id:'k2', text:'Respeto las políticas de la compañía (presencialidad, puntualidad, organización de vacaciones).'},
    {id:'k3', text:'Aviso con anticipación cuando un compromiso puede desviarse.'},
  ]},
  {title:'3 · Eficiencia e Impacto', subtitle:'Los resultados concretos de tu trabajo.', items:[
    {id:'e1', text:'La calidad de mi trabajo requiere poca revisión de otros.'},
    {id:'e2', text:'Resuelvo los problemas de mi rol sin esperar que me digan cómo.'},
    {id:'e3', text:'Busco constantemente formas de hacer mejor mi trabajo (mejora continua).'},
  ]},
  {title:'4 · Metodología y Herramientas', subtitle:'Tu forma de trabajar dentro del sistema Laugh.', items:[
    {id:'m1', text:'Uso las herramientas de la compañía (Notion, ClickUp, Slack, Drive, CRM) de forma consistente.'},
    {id:'m2', text:'Documento mis procesos y mantengo la información actualizada.'},
    {id:'m3', text:'Hago seguimiento de mis tareas y llego preparado/a a las reuniones.'},
  ]},
];
export const SELF_OPEN = [
  {id:'logro', label:'¿Cuál fue tu principal logro del período?'},
  {id:'mejora', label:'¿Qué te gustaría mejorar o desarrollar el próximo período?'},
];
export const JEFE_ITEMS = [
  {id:'j1', text:'Me da feedback claro y frecuente sobre mi desempeño.'},
  {id:'j2', text:'Define expectativas y prioridades claras para mi trabajo.'},
  {id:'j3', text:'Está disponible cuando lo/la necesito.'},
  {id:'j4', text:'Reconoce el buen trabajo del equipo.'},
  {id:'j5', text:'Me ayuda a desarrollarme profesionalmente.'},
  {id:'j6', text:'Confío en su criterio para tomar decisiones.'},
  {id:'j7', text:'Promueve la colaboración dentro del equipo.'},
  {id:'j8', text:'Vive y transmite la cultura Laugh.'},
];
export const JEFE_OPEN = [
  {id:'seguir', label:'¿Qué debería SEGUIR haciendo tu jefe directo?'},
  {id:'mejorar', label:'¿Qué debería MEJORAR tu jefe directo?'},
];
export const PEER_ITEMS = [
  {id:'p1', text:'Colabora activamente conmigo y con el resto del equipo.'},
  {id:'p2', text:'Cumple con lo que se compromete, en tiempo y forma.'},
  {id:'p3', text:'La calidad de su trabajo es confiable.'},
  {id:'p4', text:'Se apoya en la cultura y las herramientas de Laugh para trabajar.'},
];
export const PEER_OPEN = [
  {id:'valor', label:'¿Qué valorás de trabajar con esta persona?'},
  {id:'sugerencia', label:'¿Qué le sugerirías para mejorar?'},
];

export const DOWN_SECTIONS = [
  {title:'1 · Cultura Laugh', subtitle:'Cuánto representa la cultura de la empresa en su día a día.', items:[
    {id:'c1', text:'Colabora con otros equipos más allá de su propia área.'},
    {id:'c2', text:'Propone mejoras y se hace cargo de llevarlas adelante.'},
    {id:'c3', text:'Prioriza los objetivos de la empresa antes que los de su área.'},
  ]},
  {title:'2 · Compromiso y Cumplimiento', subtitle:'Su confiabilidad profesional.', items:[
    {id:'k1', text:'Cumple con los compromisos que asume, en tiempo y forma.'},
    {id:'k2', text:'Respeta las políticas de la compañía (presencialidad, puntualidad, organización de vacaciones).'},
    {id:'k3', text:'Avisa con anticipación cuando un compromiso puede desviarse.'},
  ]},
  {title:'3 · Eficiencia e Impacto', subtitle:'Los resultados concretos de su trabajo.', items:[
    {id:'e1', text:'La calidad de su trabajo requiere poca revisión de otros.'},
    {id:'e2', text:'Resuelve los problemas de su rol sin esperar que le digan cómo.'},
    {id:'e3', text:'Busca constantemente formas de hacer mejor su trabajo (mejora continua).'},
  ]},
  {title:'4 · Metodología y Herramientas', subtitle:'Su forma de trabajar dentro del sistema Laugh.', items:[
    {id:'m1', text:'Usa las herramientas de la compañía (Notion, ClickUp, Slack, Drive, CRM) de forma consistente.'},
    {id:'m2', text:'Documenta sus procesos y mantiene la información actualizada.'},
    {id:'m3', text:'Hace seguimiento de sus tareas y llega preparado/a a las reuniones.'},
  ]},
];
export const DOWN_OPEN = [
  {id:'fortaleza', label:'¿Cuál fue su principal fortaleza este período?'},
  {id:'desarrollo', label:'¿Qué debería desarrollar o mejorar el próximo período?'},
];

export function esc(s){ return (s||'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
export function avg(nums){ return nums.length ? (nums.reduce((a,b)=>a+b,0)/nums.length) : null; }
