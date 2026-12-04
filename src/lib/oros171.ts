import type { Locale } from '../i18n/config';

export const oros171Slug = 'canadon-de-oros-jujuy';
export const oros171Photo = '/nearby/canadon-de-oros-jujuy.jpg';
export const oros171PhotoSource = "https://commons.wikimedia.org/wiki/File:Ca%C3%B1ad%C3%B3n_de_Oros.JPG";
export const oros171Map = "https://es.wikiloc.com/rutas-coche/cunadon-san-juan-y-oros-hasta-rio-grande-de-paico-243144728";
export const oros171Route = "https://www.argentina.gob.ar/transporte/vialidad-nacional/estado-de-rutas";
export const oros171Province = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf#page=152";
export const oros171Operator = "https://vialidad.jujuy.gob.ar/";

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

export const oros171Copy: Record<Locale, StationCopy> = {
  es: {
    name: "Cañadón de Oros",
    title: "Cañadón de Oros por la Ruta Nacional 40",
    description: "Ubica el tramo de la RN 40 por el lecho del río entre San Juan de Oros y Paicone. Consulta el estado de la ruta antes de viajar.",
    card: "Planifica el paso de la RN 40 por el Cañadón de Oros.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "El Cañadón de Oros es un tramo escénico de la RN 40 en la Puna jujeña. La ruta sigue el lecho del río entre farallones cerca de San Juan de Oros, en dirección a Paicone. Las crecidas pueden interrumpir por completo el paso.",
    photoAlt: "Tramo de la RN 40 junto al agua y los farallones del Cañadón de Oros.",
    photoNote: "Foto del 12 de junio de 2010, reducida de tamaño.",
    directions: "Cómo planificar el paso",
    approach: "Ubica San Juan de Oros y Paicone antes de salir. La traza grabada permite reconocer el tramo del cauce. Antes de entrar, confirma con Vialidad o con las autoridades locales si todo el tramo está habilitado y qué vehículo corresponde. Si hay crecida, cierre o dudas sobre el paso, pospón el cruce.",
    map: "Ver el trazado del Cañadón de Oros",
    faq: "Preguntas frecuentes",
    nearby: "Otra visita en la Puna",
    nearbyName: "Cieneguillas",
    sources: "Fuentes de la guía",
    routeSource: "Estado de rutas nacionales, Vialidad Nacional",
    provinceSource: "Cañadón del Oro, manual de Turismo de Jujuy",
    operatorSource: "Partes viales de Jujuy",
    questions: [
      { question: "¿Dónde está el cañadón?", answer: "En la RN 40, cerca de San Juan de Oros, en dirección a Paicone. El manual provincial describe unos 11 km de ruta sobre el lecho del río." },
      { question: "¿Está asfaltado el tramo?", answer: "La traza va por el cauce. Confirma el estado del terreno y la clase de vehículo autorizada para ese día antes de incluir el paso en tu itinerario." },
      { question: "¿Puedo usar la traza del mapa como confirmación de paso?", answer: "La traza muestra por dónde se hizo un recorrido anterior. Para saber si está habilitado hoy, consulta el último parte vial para El Cañadón y Paicone." },
      { question: "¿Qué hago si llueve en la zona?", answer: "Si está lloviendo en la zona, pospón el cruce por el lecho del río, aunque el agua aún no haya subido y no haya alertas. Antes de reprogramar el viaje, consulta el estado oficial más reciente de la RN 40 entre El Cañadón y Paicone." },
      { question: "¿Cómo preparo el trayecto?", answer: "Descarga el mapa antes de salir, confirma el combustible y el regreso, y deja tiempo de luz para volver si el tramo está cerrado." },
      { question: "¿Hay un mirador con estacionamiento?", answer: "El manual describe un tramo escénico de la ruta. No indica un estacionamiento habilitado dentro del cauce. Consulta por un lugar permitido para detenerte antes de entrar." },
    ],
  },
  en: {
    name: "Cañadón de Oros",
    title: "Cañadón de Oros on National Route 40",
    description: "Find the riverbed section of RN 40 between San Juan de Oros and Paicone. Check road conditions before traveling.",
    card: "Plan for the RN 40 crossing through Cañadón de Oros.",
    home: "Home",
    languages: "Guide languages",
    intro: "Cañadón de Oros is a scenic stretch of RN 40 in Jujuy’s Puna. The road follows the riverbed past cliffs near San Juan de Oros toward Paicone. Rising water can cut off the crossing entirely.",
    photoAlt: "RN 40 beside water and rock walls in Cañadón de Oros.",
    photoNote: "Photographed on June 12, 2010. Resized.",
    directions: "Planning the crossing",
    approach: "Locate San Juan de Oros and Paicone before you leave. The recorded route helps identify the riverbed section. Before entering, confirm with the road authority or local officials that the whole section is open and which vehicle is appropriate. Postpone the crossing if water is rising, the road is closed or conditions are unclear.",
    map: "Open the Cañadón de Oros route map",
    faq: "Frequently asked questions",
    nearby: "Another stop in the Puna",
    nearbyName: "Cieneguillas",
    sources: "Visitor sources",
    routeSource: "National road conditions, Vialidad Nacional",
    provinceSource: "Cañadón del Oro, Jujuy Tourism guide",
    operatorSource: "Jujuy road reports",
    questions: [
      { question: "Where is the gorge?", answer: "On RN 40 near San Juan de Oros, in the direction of Paicone. The provincial guide describes about 11 km of road along the riverbed." },
      { question: "Is this section paved?", answer: "The road runs along the riverbed. Before planning to cross, check the current surface and which vehicles are allowed that day." },
      { question: "Does the route map confirm that I can cross today?", answer: "It records a previous journey. Check the latest road report for El Cañadón and Paicone to confirm current access." },
      { question: "What should I do if it rains in the area?", answer: "If it is raining in the area, postpone crossing the riverbed, even if the water has yet to rise and no warning is in effect. Before rescheduling, check the latest official road report for RN 40 between El Cañadón and Paicone." },
      { question: "How should I prepare for the drive?", answer: "Download an offline map, check fuel and your return plan, and allow enough daylight to turn back if the road is closed." },
      { question: "Is there a viewpoint with parking?", answer: "The provincial manual describes a scenic stretch of road and gives no designated parking in the riverbed. Ask where you can stop before entering." },
    ],
  },
  zh: {
    name: "奥罗斯峡谷",
    title: "40 号国道奥罗斯峡谷河床路段",
    description: "定位圣胡安德奥罗斯至派科内方向的 40 号国道河床路段，并在出发前核实通行情况。",
    card: "查阅 40 号国道穿越奥罗斯峡谷的路线和通行信息。",
    home: "首页",
    languages: "本指南的其他语言",
    intro: "奥罗斯峡谷是胡胡伊省普纳高原的一段风景公路。40 号国道在圣胡安德奥罗斯附近朝派科内方向沿河床行进，两侧可见岩壁。涨水时道路可能完全中断。",
    photoAlt: "奥罗斯峡谷中紧邻流水和岩壁的 40 号国道。",
    photoNote: "摄于 2010 年 6 月 12 日，已缩小尺寸。",
    directions: "如何安排通行",
    approach: "先在地图上定位圣胡安德奥罗斯和派科内。实走轨迹可帮助识别河床路段。进入前向公路部门或当地管理方核实全段是否开放、可使用什么车辆。遇到涨水、封路或路况无法确认时，推迟穿越。",
    map: "打开奥罗斯峡谷路线图",
    faq: "常见问题",
    nearby: "普纳高原的另一处去处",
    nearbyName: "谢内吉亚斯",
    sources: "参观资料",
    routeSource: "国家公路局路况",
    provinceSource: "胡胡伊省旅游手册的峡谷条目",
    operatorSource: "胡胡伊省公路局路况",
    questions: [
      { question: "峡谷在哪里？", answer: "在 40 号国道上，从圣胡安德奥罗斯附近朝派科内方向。省旅游手册记载约 11 公里公路沿河床行进。" },
      { question: "这段路铺了沥青吗？", answer: "道路沿河床走。出发前要确认当前路面及当天允许通行的车型。" },
      { question: "轨迹地图能确认今天能过吗？", answer: "轨迹记录的是以往的行程。当天能否通行，应查 El Cañadón 到 Paicone 的最新路况。" },
      { question: "附近下雨怎么办？", answer: "当地正在下雨时，就推迟穿越河床，即使还没看到水位上涨，也没收到警报。另择时间前，先查 40 号国道 El Cañadón 至 Paicone 段的最新官方路况。" },
      { question: "出发前怎么准备？", answer: "提前下载离线地图，确认燃油与返程安排，并预留足够的白天时间，以便遇到封路时折返。" },
      { question: "有观景台停车场吗？", answer: "省旅游手册介绍的是风景路段，未标出河床内的指定停车处。进入前可向当地询问允许停靠的位置。" },
    ],
  },
  it: {
    name: "Cañadón de Oros",
    title: "Cañadón de Oros lungo la Ruta Nacional 40",
    description: "Individua il tratto della RN 40 nel letto del fiume tra San Juan de Oros e Paicone. Controlla la viabilità prima di partire.",
    card: "Organizza il passaggio della RN 40 attraverso il Cañadón de Oros.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Il Cañadón de Oros è un tratto panoramico della RN 40 nella Puna di Jujuy. Nei pressi di San Juan de Oros la strada segue il letto del fiume tra pareti rocciose in direzione di Paicone. Le piene possono interrompere del tutto il passaggio.",
    photoAlt: "Tratto della RN 40 tra l’acqua e le pareti rocciose del Cañadón de Oros.",
    photoNote: "Foto del 12 giugno 2010, ridimensionata.",
    directions: "Come organizzare il passaggio",
    approach: "Individua San Juan de Oros e Paicone prima di partire. La traccia registrata aiuta a riconoscere il tratto nel letto del fiume. Prima di entrare, verifica con le autorità se il tratto è aperto per intero e quale veicolo è adatto. Rimanda il passaggio se l’acqua sale, la strada è chiusa o la situazione è incerta.",
    map: "Apri la mappa del Cañadón de Oros",
    faq: "Domande frequenti",
    nearby: "Un’altra tappa nella Puna",
    nearbyName: "Cieneguillas",
    sources: "Fonti per la visita",
    routeSource: "Viabilità nazionale, Vialidad Nacional",
    provinceSource: "Cañadón del Oro, guida del Turismo di Jujuy",
    operatorSource: "Bollettini stradali di Jujuy",
    questions: [
      { question: "Dov’è il canyon?", answer: "Sulla RN 40, vicino a San Juan de Oros in direzione di Paicone. La guida provinciale descrive circa 11 km di strada nel letto del fiume." },
      { question: "Il tratto è asfaltato?", answer: "La strada segue il letto del fiume. Prima di pianificare il passaggio, verifica le condizioni del fondo e quali veicoli sono ammessi quel giorno." },
      { question: "La traccia conferma che oggi si può passare?", answer: "La traccia documenta un percorso precedente. Controlla l’ultimo bollettino per il tratto tra El Cañadón e Paicone." },
      { question: "Cosa faccio se piove in zona?", answer: "Se sta piovendo in zona, rimanda l’attraversamento del letto del fiume, anche se l’acqua non è ancora salita e non ci sono allerte. Prima di riprogrammare il viaggio, consulta il bollettino ufficiale più recente per la RN 40 tra El Cañadón e Paicone." },
      { question: "Come mi preparo al viaggio?", answer: "Scarica la mappa offline, verifica carburante e rientro e tieni abbastanza ore di luce per tornare indietro se trovi la strada chiusa." },
      { question: "C’è un belvedere con parcheggio?", answer: "La guida provinciale descrive il tratto panoramico e non indica un parcheggio nel letto del fiume. Informati prima di entrare su dove sia consentito fermarsi." },
    ],
  },
};
