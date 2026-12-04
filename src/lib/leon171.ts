import type { Locale } from '../i18n/config';

export const leon171Slug = 'mirador-de-leon-jujuy';
export const leon171Photo = '/nearby/mirador-de-leon-jujuy.jpg';
export const leon171PhotoSource = "https://commons.wikimedia.org/wiki/File:98-Mirador_Lozano_Quebrada_de_Humahuaca.jpg";
export const leon171Map = "https://mapcarta.com/es/N2619641594";
export const leon171Route = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf#page=100";
export const leon171Province = "https://www.argentina.gob.ar/transporte/vialidad-nacional/estado-de-rutas";
export const leon171Operator = "https://www.somosjujuy.com.ar/jujuy/artesanos-leon-esperan-repunte-turistico-piden-mejoras-urgentes-parador-n112638/amp";

interface StationCopy {
  name: string;
  title: string;
  description: string;
  card: string;
  home: string;
  languages: string;
  intro: string;
  photoAlt: string;
  photoNote: string;
  directions: string;
  approach: string;
  map: string;
  faq: string;
  nearby: string;
  nearbyName: string;
  sources: string;
  routeSource: string;
  provinceSource: string;
  operatorSource: string;
  questions: { question: string; answer: string }[];
}

export const leon171Copy: Record<Locale, StationCopy> = {
  es: {
    name: "Mirador de León",
    title: "Mirador de León en la Ruta Nacional 9",
    description: "Ubica el Mirador de León junto al puente hacia Tiraxi. Organiza una parada para ver el Río Grande y el valle antes de seguir hacia la Quebrada.",
    card: "Haz una parada para ver el Río Grande desde el Mirador de León.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "El Mirador de León está junto a la RN 9, a la altura del puente hacia Tiraxi. El manual de turismo de Jujuy lo sitúa a unos 25 km de San Salvador de Jujuy. Desde el morro se aprecia el cauce amplio del Río Grande y el paisaje entre Lozano y León.",
    photoAlt: "Escalones de piedra, baranda y valle del Río Grande desde el mirador.",
    photoNote: "Foto del 20 de octubre de 2021, reducida de tamaño.",
    directions: "Cómo llegar al mirador",
    approach: "Desde San Salvador de Jujuy, sigue la RN 9 hacia el norte y busca la referencia del puente hacia Tiraxi. El mapa ubica el mirador. Si llegas en auto, usa solo el acceso habilitado para salir de la ruta y sigue la señalización del lugar.",
    map: "Abrir el mapa del Mirador de León",
    faq: "Preguntas frecuentes",
    nearby: "Otra parada por la RN 9",
    nearbyName: "Cuesta de Bárcena",
    sources: "Fuentes de la guía",
    routeSource: "Descripción del mirador, Turismo de Jujuy",
    provinceSource: "Estado de rutas nacionales, Vialidad Nacional",
    operatorSource: "Información del parador y sus artesanos",
    questions: [
      { question: "¿Dónde queda el Mirador de León?", answer: "Sobre la RN 9, unos 25 km al norte de San Salvador de Jujuy según el manual provincial. El puente hacia Tiraxi es la referencia." },
      { question: "¿Qué se ve desde el mirador?", answer: "El cauce del Río Grande, la zona de Lozano y León y las laderas hacia Volcán se distinguen cuando hay buena visibilidad." },
      { question: "¿Hay que caminar mucho?", answer: "Es una parada de ruta. El acceso histórico al punto elevado tiene escalones de piedra. Si necesitas evitar escaleras, verifica la situación en el lugar antes de subir." },
      { question: "¿Puedo contar con baños o con puestos abiertos?", answer: "El parador cuenta con artesanos, pero los horarios y servicios pueden variar. Si necesitas baños o una comida, prevé otra parada en caso de que no estén disponibles." },
      { question: "¿Cómo hago la parada en auto?", answer: "Sigue el acceso señalizado si está habilitado. Si no puedes salir de la calzada con seguridad o hay obras, continúa y consulta el parte vial antes de intentarlo de nuevo." },
      { question: "¿Qué hago si hay niebla o el acceso está cerrado?", answer: "Continúa viaje y deja el mirador para otro momento. Con buena visibilidad, mantente en el recorrido autorizado y respeta las barreras del borde." },
    ],
  },
  en: {
    name: "Mirador de León",
    title: "Mirador de León on National Route 9",
    description: "Find Mirador de León by the bridge toward Tiraxi. Plan a stop for views of the Río Grande and valley on the way into the Quebrada.",
    card: "Stop for a view of the Río Grande from Mirador de León.",
    home: "Home",
    languages: "Guide languages",
    intro: "Mirador de León sits by RN 9 and the bridge toward Tiraxi. The Jujuy tourism guide places it about 25 km from San Salvador de Jujuy. The hillside looks out over the broad Río Grande riverbed and the landscape between Lozano and León.",
    photoAlt: "Stone steps, railing and the Río Grande valley from the viewpoint.",
    photoNote: "Photographed on October 20, 2021. Resized.",
    directions: "Getting to the viewpoint",
    approach: "From San Salvador de Jujuy, head north on RN 9 and look for the bridge toward Tiraxi. The map locates the viewpoint. If driving, leave the highway only at the designated access and follow the signs on site.",
    map: "Open the Mirador de León map",
    faq: "Frequently asked questions",
    nearby: "Another stop along RN 9",
    nearbyName: "Cuesta de Bárcena",
    sources: "Visitor sources",
    routeSource: "Viewpoint description, Jujuy Tourism",
    provinceSource: "National road conditions, Vialidad Nacional",
    operatorSource: "Information about the roadside stop and its artisans",
    questions: [
      { question: "Where is Mirador de León?", answer: "It is on RN 9 about 25 km north of San Salvador de Jujuy according to the provincial guide. Look for the bridge toward Tiraxi." },
      { question: "What can I see from the viewpoint?", answer: "On a clear day, you can see the Río Grande riverbed, the Lozano and León area and the slopes toward Volcán." },
      { question: "Is there a long walk?", answer: "It is a roadside stop. The historic approach to the upper viewing area has stone steps. If you need to avoid stairs, check conditions on site before going up." },
      { question: "Can I count on restrooms or open stalls?", answer: "Local artisans work at the stop, but hours and services can vary. Plan another stop if you are relying on restrooms or a meal." },
      { question: "How do I stop by car?", answer: "Use the signposted access if it is open. If you cannot leave the traffic lane safely or there are roadworks, continue and check the road report before trying again." },
      { question: "What if it is foggy or access is closed?", answer: "Continue your journey and visit another time. In clear weather, stay on the permitted path and respect the barriers at the edge." },
    ],
  },
  zh: {
    name: "莱昂观景台",
    title: "9 号国道莱昂观景台",
    description: "找到通往蒂拉西的桥旁的莱昂观景台，在继续前往克夫拉达峡谷前安排一段格兰德河观景停留。",
    card: "在莱昂观景台停留，远看格兰德河。",
    home: "首页",
    languages: "本指南的其他语言",
    intro: "莱昂观景台在 9 号国道旁，靠近通往蒂拉西的桥。胡胡伊省旅游手册标注这里距圣萨尔瓦多-德胡胡伊约 25 公里。山坡上可俯瞰宽阔的格兰德河床，以及洛萨诺与莱昂之间的河谷。",
    photoAlt: "观景台的石阶、栏杆和格兰德河谷。",
    photoNote: "摄于 2021 年 10 月 20 日，已缩小尺寸。",
    directions: "如何到达观景台",
    approach: "从圣萨尔瓦多-德胡胡伊沿 9 号国道向北，以通往蒂拉西的桥为地标。地图标的是观景台。自驾时仅从开放的入口驶离国道，遵守现场标志。",
    map: "打开莱昂观景台地图",
    faq: "常见问题",
    nearby: "9 号国道沿途的另一处去处",
    nearbyName: "巴尔塞纳山路",
    sources: "参观资料",
    routeSource: "观景台介绍，胡胡伊省旅游部门",
    provinceSource: "国道路况，阿根廷国家公路局",
    operatorSource: "停靠区与当地手工艺摊位资料",
    questions: [
      { question: "莱昂观景台在哪里？", answer: "在 9 号国道上。省旅游手册标注距圣萨尔瓦多-德胡胡伊以北约 25 公里，可用通往蒂拉西的桥作地标。" },
      { question: "能看到什么？", answer: "能见度好时，可以看到格兰德河床、洛萨诺和莱昂一带，以及朝沃尔坎方向的山坡。" },
      { question: "要走很远吗？", answer: "这是公路沿线的停靠点，通往较高观景处的旧路有石阶。如果需要避开台阶，请先确认现场条件再上坡。" },
      { question: "有厕所或营业的摊位吗？", answer: "停靠区有当地手工艺摊位，营业时间和服务可能变化。如需用餐或使用厕所，请预留下一站。" },
      { question: "开车怎么停靠？", answer: "入口开放时按标志驶离公路。如果前方施工或无法安全驶离车道，就继续行驶，查清路况再决定是否返回。" },
      { question: "有雾或入口封闭怎么办？", answer: "继续行程，改日再来。能见度好时也请沿允许通行的路线走，遵守边缘的防护栏和警示。" },
    ],
  },
  it: {
    name: "Mirador de León",
    title: "Mirador de León sulla Ruta Nacional 9",
    description: "Individua il Mirador de León presso il ponte per Tiraxi e organizza una sosta per vedere il Río Grande e la valle.",
    card: "Fai una sosta al Mirador de León per vedere il Río Grande.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Il Mirador de León si trova lungo la RN 9, presso il ponte per Tiraxi. La guida turistica di Jujuy lo colloca a circa 25 km da San Salvador de Jujuy. Dal pendio si vede l’ampio letto del Río Grande tra Lozano e León.",
    photoAlt: "Gradini in pietra, ringhiera e valle del Río Grande dal belvedere.",
    photoNote: "Foto del 20 ottobre 2021, ridimensionata.",
    directions: "Come arrivare al belvedere",
    approach: "Da San Salvador de Jujuy, segui la RN 9 verso nord e cerca il ponte per Tiraxi. La mappa indica il belvedere. Se viaggi in auto, lascia la strada soltanto all’accesso consentito e segui la segnaletica sul posto.",
    map: "Apri la mappa del Mirador de León",
    faq: "Domande frequenti",
    nearby: "Un’altra tappa lungo la RN 9",
    nearbyName: "Cuesta de Bárcena",
    sources: "Fonti per la visita",
    routeSource: "Descrizione del belvedere, Turismo di Jujuy",
    provinceSource: "Viabilità nazionale, Vialidad Nacional",
    operatorSource: "Informazioni sull’area di sosta e gli artigiani",
    questions: [
      { question: "Dove si trova il Mirador de León?", answer: "Sulla RN 9, circa 25 km a nord di San Salvador de Jujuy secondo la guida provinciale. Il riferimento è il ponte per Tiraxi." },
      { question: "Cosa si vede dal belvedere?", answer: "Con buona visibilità si distinguono il letto del Río Grande, la zona tra Lozano e León e i pendii verso Volcán." },
      { question: "Bisogna camminare molto?", answer: "È una sosta lungo la strada. L’accesso storico alla zona panoramica più alta ha gradini in pietra. Se devi evitare le scale, verifica la situazione sul posto." },
      { question: "Posso contare su bagni o bancarelle aperte?", answer: "Nell’area di sosta lavorano artigiani locali, ma orari e servizi possono variare. Prevedi un’altra tappa se ti servono un bagno o un pasto." },
      { question: "Come mi fermo in auto?", answer: "Usa l’accesso segnalato se è aperto. Se ci sono lavori o non puoi lasciare la carreggiata in sicurezza, prosegui e consulta il bollettino stradale." },
      { question: "Cosa faccio in caso di nebbia o accesso chiuso?", answer: "Prosegui e rimanda la visita. Con buona visibilità, resta sul percorso consentito e rispetta le barriere sul bordo." },
    ],
  },
};
