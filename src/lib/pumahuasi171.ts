import type { Locale } from '../i18n/config';

export const pumahuasi171Slug = 'pueblo-de-pumahuasi-jujuy';
export const pumahuasi171Photo = '/nearby/pueblo-de-pumahuasi-jujuy.jpg';
export const pumahuasi171PhotoSource = "https://commons.wikimedia.org/wiki/File:Provincia_de_Jujuy_-_Departamento_Yavi_-_Estaci%C3%B3n_Pumahuasi.jpg";
export const pumahuasi171Map = "https://mapcarta.com/es/20025698";
export const pumahuasi171Route = "https://prensa.jujuy.gob.ar/pumahuasi-honro-su-patrono-san-jose-y-celebro-los-112-anos-su-fundacion-n114495";
export const pumahuasi171Province = "https://laquiacanoticias.ar/index.php/2026/03/19/pumahuasi-celebra-114-anos-de-historia-y-fe-con-sus-fiestas-patronales-en-honor-a-san-jose/";
export const pumahuasi171Operator = "https://redferroviaria.ar/estacion/pumahuasi/";

interface VillageCopy {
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

export const pumahuasi171Copy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de Pumahuasi",
    title: "Pumahuasi: plaza central y memoria ferroviaria en Jujuy",
    description: "Ubicá el pueblo de Pumahuasi sobre la RN 9 y prepará una parada en la plaza central o una visita durante la fiesta de San José.",
    card: "Pará en la plaza central de Pumahuasi, sobre la RN 9.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "Pumahuasi es un pueblo de la Puna jujeña, en el departamento de Yavi y al sur de La Quiaca. La plaza central es el punto de reunión que señaló la provincia para la fiesta de San José. La antigua estación del Ferrocarril General Belgrano forma parte de la historia del pueblo.",
    photoAlt: "Imagen histórica de la antigua estación de Pumahuasi, con su galería de madera.",
    photoNote: "Foto del 22 de julio de 2009.",
    directions: "Cómo hacer la parada",
    approach: "Ubicá el pueblo desde la RN 9 y usá la plaza central como referencia para un recorrido corto por las calles públicas. Si viajás por la fiesta patronal, consultá el programa de la comisión municipal para ese año. La foto muestra el antiguo edificio ferroviario en 2009.",
    map: "Abrir el mapa de Pumahuasi",
    faq: "Preguntas frecuentes",
    nearby: "Otra parada por la RN 9",
    nearbyName: "Antigua estación de La Quiaca",
    sources: "Fuentes de la guía",
    routeSource: "Fiesta de San José, Gobierno de Jujuy",
    provinceSource: "Celebración patronal de 2026",
    operatorSource: "Ficha histórica de la estación",
    questions: [
      { question: "¿Dónde está Pumahuasi?", answer: "En el departamento de Yavi, sobre la RN 9 al sur de La Quiaca. El mapa identifica el pueblo." },
      { question: "¿Dónde puedo empezar un paseo corto?", answer: "Tomá la plaza central como punto de partida y recorré las calles públicas del entorno." },
      { question: "¿Cuándo se celebra a San José?", answer: "La fiesta patronal se celebra en marzo. Consultá a la comisión municipal por el programa del año antes de viajar." },
      { question: "¿La foto indica que la estación se puede visitar por dentro?", answer: "La foto es histórica. Consultá localmente si hay acceso permitido y quedate en el espacio público si el predio está cerrado." },
      { question: "¿Hay un tren de pasajeros para llegar?", answer: "Organizá la llegada por carretera. La antigua estación corresponde a un ramal histórico, así que no la uses como punto de embarque." },
      { question: "¿Qué conviene llevar para una parada a esta altura?", answer: "Agua, abrigo y protección solar. Pumahuasi está a unos 3.560 m y conviene caminar despacio." },
    ],
  },
  en: {
    name: "Pumahuasi village",
    title: "Pumahuasi: the main square and railway history in Jujuy",
    description: "Find Pumahuasi on RN 9 and plan a stop at the main square or a visit during the San José festival.",
    card: "Stop at Pumahuasi’s main square off RN 9.",
    home: "Home",
    languages: "Guide languages",
    intro: "Pumahuasi is a village in the Jujuy Puna, in Yavi department south of La Quiaca. The province identified the main square as a gathering place for the San José festival. The former General Belgrano Railway station is part of the village’s history.",
    photoAlt: "Historic photograph of the old Pumahuasi station and its wooden veranda.",
    photoNote: "Photo taken on July 22, 2009.",
    directions: "Planning a stop",
    approach: "Find the village from RN 9 and use the main square as your starting point for a short walk on public streets. For the patron saint festival, check the municipal commission’s programme for that year. The photograph shows the former railway building in 2009.",
    map: "Open the Pumahuasi village map",
    faq: "Frequently asked questions",
    nearby: "Another stop off RN 9",
    nearbyName: "Former La Quiaca station",
    sources: "Guide sources",
    routeSource: "San José festival, Jujuy government",
    provinceSource: "2026 patron saint festival",
    operatorSource: "Historic station record",
    questions: [
      { question: "Where is Pumahuasi?", answer: "It is in Yavi department, off RN 9 south of La Quiaca. The map marks the village." },
      { question: "Where can I start a short walk?", answer: "Start at the main square and follow the surrounding public streets." },
      { question: "When is the San José festival?", answer: "The patron saint festival takes place in March. Check the municipal commission’s programme for that year before travelling." },
      { question: "Can I go inside the station shown in the photograph?", answer: "The photograph is historical. Ask locally whether entry is permitted and stay in public space if the site is closed." },
      { question: "Can I arrive by passenger train?", answer: "Plan to arrive by road. The former station served a historic branch, so do not use it as a boarding point." },
      { question: "What should I bring for a stop at this elevation?", answer: "Bring water, a warm layer and sun protection. Pumahuasi is about 3,560 metres above sea level, so take the walk slowly." },
    ],
  },
  zh: {
    name: "普马瓦西村",
    title: "普马瓦西村｜胡胡伊省的中心广场与铁路旧迹",
    description: "确认普马瓦西村在 9 号国道旁的位置，安排中心广场短停，或按当年日程参加圣何塞节庆。",
    card: "在 9 号国道旁的普马瓦西村中心广场短停。",
    home: "首页",
    languages: "本指南的其他语言",
    intro: "普马瓦西村位于胡胡伊省普纳高原，在亚维县、拉基亚卡以南。省文化部门曾把中心广场列为圣何塞节庆的会场。原贝尔格拉诺铁路车站是村里的历史地标。",
    photoAlt: "普马瓦西旧车站与木廊的历史照片。",
    photoNote: "拍摄于 2009 年 7 月 22 日。",
    directions: "怎样安排短停",
    approach: "从 9 号国道找到村落，以中心广场为起点，沿周边公共街道走一小段。若专程参加主保节庆，先查村镇委员会当年的日程。图中是 2009 年的旧站建筑。",
    map: "打开普马瓦西村地图",
    faq: "常见问题",
    nearby: "9 号国道沿线另一站",
    nearbyName: "拉基亚卡旧火车站",
    sources: "资料来源",
    routeSource: "胡胡伊省政府的圣何塞节庆资料",
    provinceSource: "2026 年主保节庆报道",
    operatorSource: "车站历史资料",
    questions: [
      { question: "普马瓦西村在哪里？", answer: "在亚维县拉基亚卡以南，靠近 9 号国道。地图标的是村落。" },
      { question: "短途步行从哪里开始？", answer: "从中心广场出发，沿周边公共街道走。" },
      { question: "圣何塞节庆在什么时候？", answer: "主保节庆在三月。专程到访前，先向村镇委员会核实当年安排。" },
      { question: "照片里的车站可以进去吗？", answer: "这是历史照片。能否进入须向当地确认。若场地关闭，请留在公共区域。" },
      { question: "可以搭客运火车到村里吗？", answer: "请按公路安排行程。照片里是历史支线车站，别把它当成现役乘车点。" },
      { question: "高原短停要带什么？", answer: "带水、保暖衣物和防晒用品。村落海拔约 3,560 米，可以放慢步行速度。" },
    ],
  },
  it: {
    name: "Borgo di Pumahuasi",
    title: "Pumahuasi: piazza centrale e storia ferroviaria a Jujuy",
    description: "Individua Pumahuasi lungo la RN 9 e organizza una sosta in piazza o una visita per la festa di San José.",
    card: "Fai una sosta nella piazza centrale di Pumahuasi lungo la RN 9.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Pumahuasi è un borgo della Puna di Jujuy, nel dipartimento di Yavi a sud di La Quiaca. La provincia ha indicato la piazza centrale come luogo di ritrovo per la festa di San José. La vecchia stazione della ferrovia General Belgrano fa parte della storia del borgo.",
    photoAlt: "Foto storica della vecchia stazione di Pumahuasi con la veranda di legno.",
    photoNote: "Foto del 22 luglio 2009.",
    directions: "Come organizzare la sosta",
    approach: "Raggiungi il borgo dalla RN 9 e usa la piazza centrale come punto di partenza per una breve passeggiata lungo le vie pubbliche. Per la festa patronale consulta il programma dell’anno presso la commissione comunale. La foto mostra il vecchio edificio ferroviario nel 2009.",
    map: "Apri la mappa di Pumahuasi",
    faq: "Domande frequenti",
    nearby: "Un’altra sosta lungo la RN 9",
    nearbyName: "Vecchia stazione di La Quiaca",
    sources: "Fonti della guida",
    routeSource: "Festa di San José, Governo di Jujuy",
    provinceSource: "Festa patronale del 2026",
    operatorSource: "Scheda storica della stazione",
    questions: [
      { question: "Dove si trova Pumahuasi?", answer: "Nel dipartimento di Yavi, lungo la RN 9 a sud di La Quiaca. La mappa indica il borgo." },
      { question: "Da dove inizio una breve passeggiata?", answer: "Parti dalla piazza centrale e prosegui lungo le vie pubbliche circostanti." },
      { question: "Quando si celebra San José?", answer: "La festa patronale si tiene a marzo. Prima di partire verifica il programma dell’anno con la commissione comunale." },
      { question: "Posso entrare nella stazione della foto?", answer: "La foto è storica. Chiedi sul posto se l’accesso è consentito e resta nello spazio pubblico se l’area è chiusa." },
      { question: "Si arriva con un treno passeggeri?", answer: "Organizza l’arrivo su strada. La vecchia stazione faceva parte di una linea storica, quindi non usarla come punto d’imbarco." },
      { question: "Che cosa porto per una sosta a questa quota?", answer: "Porta acqua, abiti caldi e protezione solare. Pumahuasi è a circa 3.560 metri e conviene camminare piano." },
    ],
  },
};
