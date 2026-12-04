import type { Locale } from '../i18n/config';

export const alto171Slug = 'pueblo-de-alto-calilegua-jujuy';
export const alto171Photo = '/nearby/pueblo-de-alto-calilegua-jujuy.jpg';
export const alto171PhotoSource = "https://commons.wikimedia.org/wiki/File:Alto_calilegua_wikiprout.jpg";
export const alto171Map = "https://mapcarta.com/es/37425938";
export const alto171Route = "https://www.turismo.jujuy.gob.ar/san-francisco-valle-grande/";
export const alto171Province = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf#page=255";
export const alto171Operator = "https://armandochuichuy.com.ar/expedicion/trekking-alto-calilegua/";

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

export const alto171Copy: Record<Locale, StationCopy> = {
  es: {
    name: "Alto Calilegua",
    title: "Alto Calilegua a pie desde San Francisco",
    description: "Organiza el trekking desde San Francisco al poblado de Alto Calilegua. Consulta el desnivel, la vuelta y cómo coordinar una noche con guía.",
    card: "Organiza el trekking por las Yungas hasta Alto Calilegua.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "Alto Calilegua es un poblado de montaña del departamento Valle Grande. Se llega a pie desde San Francisco por las Yungas. La primera subida al abra de Duraznillo es pronunciada, y después el sendero continúa hasta la meseta donde está el poblado.",
    photoAlt: "Casa y muros de piedra en Alto Calilegua.",
    photoNote: "Fotografía del 12 de julio de 2012.",
    directions: "Cómo organizar el trekking",
    approach: "Coordina la salida y el regreso con un guía desde San Francisco, sobre la RP 83. El mapa del poblado sirve para ubicar el destino. Consulta la variante de sendero y el punto de partida exacto con tu guía, y organiza la noche antes de salir.",
    map: "Ubicar el poblado de Alto Calilegua",
    faq: "Preguntas frecuentes",
    nearby: "Otra visita en las Yungas",
    nearbyName: "Parque Nacional Calilegua",
    sources: "Fuentes de la guía",
    routeSource: "San Francisco y sus excursiones, Turismo de Jujuy",
    provinceSource: "Sendero de Duraznillo y Alto Calilegua, manual provincial",
    operatorSource: "Itinerario y reserva con guía",
    questions: [
      { question: "¿Puedo llegar al poblado en auto?", answer: "El acceso turístico desde San Francisco sigue un camino de herradura. Usa el vehículo para llegar a San Francisco y confirma con el guía dónde empieza la caminata." },
      { question: "¿Cuánto tiempo debo prever para la ida?", answer: "El plan de manejo del parque estima unas seis horas; un itinerario guiado publicado prevé siete. El tiempo depende de la variante, la pendiente y el ritmo del grupo." },
      { question: "¿Qué dificultad tiene la subida?", answer: "El manual provincial describe una subida fuerte hasta el abra de Duraznillo. Pregunta al guía por el desnivel y la distancia del tramo que propone y valora si tienes experiencia para una jornada larga." },
      { question: "¿Cómo organizo la noche y el regreso?", answer: "Acuerda con el guía dónde dormir, qué incluye la salida y cuándo volverás a San Francisco. Confirma alojamiento y comidas antes de partir." },
      { question: "¿Qué llevo en la mochila?", answer: "Lleva agua, comida para la marcha, calzado de trekking y capas para lluvia y frío. Pregunta qué equipo y peso de equipaje admite tu salida." },
      { question: "¿Tengo que subir al Cerro Amarillo?", answer: "La llegada al poblado es una etapa. El Cerro Amarillo es un ascenso adicional que figura en algunas salidas de varios días; consulta si se ajusta a tu experiencia y al pronóstico." },
    ],
  },
  en: {
    name: "Alto Calilegua",
    title: "Hiking to Alto Calilegua from San Francisco",
    description: "Plan the trek from San Francisco to the village of Alto Calilegua. Check the climb, the return and how to arrange an overnight stay with a guide.",
    card: "Plan a Yungas trek to the village of Alto Calilegua.",
    home: "Home",
    languages: "Guide languages",
    intro: "Alto Calilegua is a mountain village in the Valle Grande district. The foot trail from San Francisco passes through the Yungas. It climbs steeply to Duraznillo Pass before continuing to the plateau where the village stands.",
    photoAlt: "House and stone walls in Alto Calilegua.",
    photoNote: "Photographed on July 12, 2012.",
    directions: "Planning the trek",
    approach: "Arrange the departure and return with a guide from San Francisco on RP 83. The village map locates the destination. Confirm the trail option and exact starting point with your guide, and arrange your overnight stay before setting out.",
    map: "Find the village of Alto Calilegua",
    faq: "Frequently asked questions",
    nearby: "Another visit in the Yungas",
    nearbyName: "Calilegua National Park",
    sources: "Visitor sources",
    routeSource: "San Francisco and local excursions, Jujuy Tourism",
    provinceSource: "Duraznillo and Alto Calilegua trail, provincial guide",
    operatorSource: "Guided itinerary and booking",
    questions: [
      { question: "Can I drive to the village?", answer: "The visitor route from San Francisco follows a mule trail. Drive as far as San Francisco and ask your guide where the walk starts." },
      { question: "How long should I allow for the walk in?", answer: "The national park’s management plan estimates about six hours. A published guided itinerary allows seven. Timing varies with the trail option, slope and pace of the group." },
      { question: "How difficult is the climb?", answer: "The provincial guide describes a steep ascent to Duraznillo Pass. Ask about the elevation gain and distance on your guide’s route and whether it suits your experience on long hikes." },
      { question: "How do I arrange the night and the return?", answer: "Agree on where to sleep, what the trip includes and when you will get back to San Francisco. Confirm accommodation and meals before leaving." },
      { question: "What should I pack?", answer: "Bring water, trail food, hiking shoes and layers for rain and cold. Ask your guide what equipment is provided and how much luggage the trip allows." },
      { question: "Do I have to climb Cerro Amarillo?", answer: "The village is one stage. Cerro Amarillo is an additional climb on some multi-day trips. Ask whether it suits your experience and the forecast." },
    ],
  },
  zh: {
    name: "上卡利莱瓜",
    title: "从圣弗朗西斯科徒步到上卡利莱瓜",
    description: "从圣弗朗西斯科徒步穿越云加斯，到上卡利莱瓜。了解上坡难度、住宿与返程如何安排。",
    card: "安排穿越云加斯、徒步前往上卡利莱瓜村的行程。",
    home: "首页",
    languages: "本指南的其他语言",
    intro: "上卡利莱瓜是大河谷县的山村，从圣弗朗西斯科沿山道穿越云加斯可达。线路先陡升至杜拉斯尼略山口，再走到村庄所在的高地。",
    photoAlt: "上卡利莱瓜村的房屋和石墙。",
    photoNote: "摄于 2012 年 7 月 12 日。",
    directions: "如何安排徒步",
    approach: "在 83 号省道沿线的圣弗朗西斯科与向导确认出发及返程。地图用于定位村庄。出发前问清所走线路和确切起点，并安排好过夜。",
    map: "查看上卡利莱瓜村地图",
    faq: "常见问题",
    nearby: "云加斯的另一处去处",
    nearbyName: "卡利莱瓜国家公园",
    sources: "参观资料",
    routeSource: "圣弗朗西斯科与当地游览项目，胡胡伊省旅游部门",
    provinceSource: "杜拉斯尼略与上卡利莱瓜步道，省旅游手册",
    operatorSource: "向导行程与预约",
    questions: [
      { question: "能开车到村里吗？", answer: "从圣弗朗西斯科出发的游客线路沿骡马山道行走。可先乘车到圣弗朗西斯科，再向向导确认步行起点。" },
      { question: "去程要预留多久？", answer: "国家公园管理计划估计约 6 小时，公开的向导行程安排约 7 小时。实际用时随线路、坡度和队伍速度变化。" },
      { question: "上坡有多难？", answer: "省旅游手册指出，通往杜拉斯尼略山口的路坡度较大。预约时问清具体线路的爬升和距离，并判断自己能否完成长时间徒步。" },
      { question: "如何安排过夜和返程？", answer: "提前和向导商定住宿地点、费用包含项目及返回圣弗朗西斯科的时间，出发前确认住宿与餐食。" },
      { question: "背包里要带什么？", answer: "带水、路餐、徒步鞋和防雨保暖衣物。向向导确认会提供哪些装备，以及行李重量限制。" },
      { question: "必须登黄山 Cerro Amarillo 吗？", answer: "村庄是行程的一站。部分多日线路另安排登黄山，请向向导确认难度是否适合自己，以及天气是否允许。" },
    ],
  },
  it: {
    name: "Alto Calilegua",
    title: "A piedi da San Francisco ad Alto Calilegua",
    description: "Organizza il trekking da San Francisco al villaggio di Alto Calilegua. Verifica salita, ritorno e pernottamento con una guida.",
    card: "Organizza un trekking attraverso le Yungas fino ad Alto Calilegua.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Alto Calilegua è un villaggio di montagna del dipartimento di Valle Grande. Da San Francisco la mulattiera attraversa le Yungas, sale ripida al passo di Duraznillo e continua verso l’altopiano del villaggio.",
    photoAlt: "Casa e muri in pietra ad Alto Calilegua.",
    photoNote: "Foto del 12 luglio 2012.",
    directions: "Come organizzare il trekking",
    approach: "Concorda partenza e ritorno con una guida da San Francisco, lungo la RP 83. La mappa individua il villaggio. Conferma la variante del sentiero e il punto di partenza con la guida e organizza il pernottamento prima di partire.",
    map: "Individua il villaggio di Alto Calilegua",
    faq: "Domande frequenti",
    nearby: "Un’altra visita nelle Yungas",
    nearbyName: "Parco nazionale Calilegua",
    sources: "Fonti per la visita",
    routeSource: "San Francisco ed escursioni, Turismo di Jujuy",
    provinceSource: "Sentiero di Duraznillo e Alto Calilegua, guida provinciale",
    operatorSource: "Itinerario e prenotazione con guida",
    questions: [
      { question: "Posso arrivare al villaggio in auto?", answer: "L’accesso turistico da San Francisco segue una mulattiera. Usa il veicolo fino a San Francisco e chiedi alla guida dove inizia il tratto a piedi." },
      { question: "Quanto tempo serve per l’andata?", answer: "Il piano di gestione del parco stima circa sei ore. Un itinerario guidato pubblicato ne prevede sette. Il tempo varia con la variante, la pendenza e il ritmo del gruppo." },
      { question: "Quanto è difficile la salita?", answer: "La guida provinciale segnala una salita ripida fino al passo di Duraznillo. Chiedi alla guida il dislivello e la distanza del percorso proposto e valuta la tua esperienza nelle camminate lunghe." },
      { question: "Come organizzo la notte e il ritorno?", answer: "Concorda con la guida dove dormire, cosa è incluso e quando tornerai a San Francisco. Conferma alloggio e pasti prima della partenza." },
      { question: "Cosa metto nello zaino?", answer: "Porta acqua, cibo, scarpe da trekking e strati per pioggia e freddo. Chiedi quale attrezzatura è fornita e qual è il peso consentito per il bagaglio." },
      { question: "Devo salire sul Cerro Amarillo?", answer: "Il villaggio è una tappa. Alcune escursioni di più giorni aggiungono la salita al Cerro Amarillo. Chiedi se è adatta alla tua esperienza e al meteo." },
    ],
  },
};
