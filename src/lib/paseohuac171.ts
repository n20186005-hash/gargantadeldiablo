import type { Locale } from '../i18n/config';

export const paseohuac171Slug = 'paseo-de-los-artesanos-huacalera';
export const paseohuac171Photo = '/nearby/paseo-de-los-artesanos-huacalera.jpg';
export const paseohuac171PhotoSource = "https://commons.wikimedia.org/wiki/File:Iglesia_de_Huacalera_y_Paseo_de_Artesanos_Huacalera-Jujuy-Argentina.jpg";
export const paseohuac171Map = "https://www.google.com/maps?cid=14058573340890539765";
export const paseohuac171Route = "https://www.turismo.jujuy.gob.ar/evento/chayada-de-puestos-artesanales-huacalera/";
export const paseohuac171Province = "https://eltribunodejujuy.com/municipios/2026-11-13-4-57-0-comuna-de-huacalera-recibio-la-placa-del-premio-fed";
export const paseohuac171Operator = "https://eltribunodejujuy.com/informacion-general/2026-11-26-0-0-0-reabren-la-historica-capilla-de-huacalera";

interface ArtisanWalkCopy {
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

export const paseohuac171Copy: Record<Locale, ArtisanWalkCopy> = {
  es: {
    name: "Paseo de los Artesanos de Huacalera",
    title: "Paseo de los Artesanos de Huacalera: ubicación y visita",
    description: "Encontrá los puestos artesanales junto al atrio de Huacalera, consultá qué días hay actividad y ubicá el paseo desde la RN 9.",
    card: "Ubicá los puestos junto al atrio y consultá cuándo encontrar a las artesanas.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "El Paseo de los Artesanos de Huacalera reúne puestos al aire libre al costado de la explanada de la capilla de la Inmaculada Concepción. La comuna habilitó el espacio para que artesanas y artesanos locales puedan mostrar y vender sus trabajos.",
    photoAlt: "Puestos blancos del Paseo de los Artesanos a la derecha de la explanada arbolada, con la capilla al fondo.",
    photoNote: "Foto del 30 de mayo de 2026, redimensionada.",
    directions: "Cómo llegar y preparar la visita",
    approach: "Desde la RN 9, usá el marcador del paseo en Huacalera y buscá los puestos junto a la explanada de la capilla. Si viajás especialmente para comprar o ver una muestra, consultá antes la agenda provincial o a Turismo de Huacalera.",
    map: "Abrir el mapa del Paseo de los Artesanos",
    faq: "Preguntas frecuentes",
    nearby: "Otro destino en la quebrada",
    nearbyName: "Cerro Pollera de la Coya",
    sources: "Fuentes de la guía",
    routeSource: "Turismo de Jujuy: Chayada de Puestos Artesanales",
    provinceSource: "El Tribuno de Jujuy: habilitación del Paseo",
    operatorSource: "El Tribuno de Jujuy: ubicación junto a la capilla",
    questions: [
      { question: "¿Dónde están los puestos en Huacalera?", answer: "Están al costado de la explanada de la capilla de la Inmaculada Concepción. El mapa marca el paseo con un pin propio." },
      { question: "¿Qué horario tienen los puestos?", answer: "Las fuentes consultadas confirman el paseo y sus actividades, pero no publican un horario general de los puestos. Consultá a Turismo de Huacalera si la visita depende de encontrarlos abiertos." },
      { question: "¿Qué artesanías puedo encontrar?", answer: "La agenda provincial documenta muestras de arte textil regional. La oferta de cada puesto puede variar, así que preguntá allí por las piezas y sus materiales." },
      { question: "¿Hay que entrar a la capilla para visitar el paseo?", answer: "Los puestos están al aire libre junto al atrio. Podés acercarte desde la explanada y organizar por separado cualquier visita al interior de la capilla." },
      { question: "¿Cómo me entero de una muestra o de la chayada?", answer: "Revisá la agenda cultural provincial o los anuncios de la comuna para las fechas de tu viaje. Las actividades especiales tienen su propia programación." },
      { question: "¿Dónde conviene bajarse si llego en un traslado?", answer: "Pedí la parada en el Paseo de los Artesanos de Huacalera, junto a la capilla. Compartí el marcador del paseo para que quede claro el punto de encuentro." },
    ],
  },
  en: {
    name: "Huacalera Artisan Walk",
    title: "Huacalera Artisan Walk: where it is and how to visit",
    description: "Find the artisan stalls beside Huacalera’s chapel forecourt and learn how to check for events and plan a stop off RN 9.",
    card: "Find the stalls beside the forecourt and check when local artisans will be there.",
    home: "Home",
    languages: "Guide languages",
    intro: "The Huacalera Artisan Walk is a row of outdoor stalls beside the forecourt of the Immaculate Conception Chapel. The municipality opened the space so local artisans could show and sell their work.",
    photoAlt: "White stalls along the right side of the tree-lined Artisan Walk, with the chapel in the background.",
    photoNote: "Photographed on 30 May 2026 and resized.",
    directions: "Getting there and planning a visit",
    approach: "From RN 9, use the Huacalera Artisan Walk pin and look for the stalls beside the chapel forecourt. If you are making a special trip to shop or see a display, check the provincial calendar or ask Huacalera’s tourism office beforehand.",
    map: "Open the Artisan Walk map",
    faq: "Frequently asked questions",
    nearby: "Another stop in the Humahuaca Valley",
    nearbyName: "Cerro Pollera de la Coya",
    sources: "Guide sources",
    routeSource: "Jujuy Tourism: artisan stall chayada",
    provinceSource: "El Tribuno de Jujuy: opening of the Artisan Walk",
    operatorSource: "El Tribuno de Jujuy: location beside the chapel",
    questions: [
      { question: "Where are the stalls in Huacalera?", answer: "They are beside the forecourt of the Immaculate Conception Chapel. The map pin identifies the Artisan Walk itself." },
      { question: "When are the stalls open?", answer: "The sources confirm the stalls and events, but give no standing hours for the stalls. Ask Huacalera’s tourism office if your trip depends on finding them open." },
      { question: "What crafts might I find?", answer: "The provincial calendar records events showcasing regional textiles. Stock varies by stall, so ask the artisan about individual pieces and materials." },
      { question: "Do I have to enter the chapel to visit the stalls?", answer: "The stalls are outside beside the forecourt. You can approach on foot from the forecourt and plan any visit inside the chapel separately." },
      { question: "How can I find out about a display or chayada?", answer: "Check the provincial events calendar or the municipality’s announcements for your travel dates. Special events have their own programme." },
      { question: "What drop-off point should I give my driver?", answer: "Ask for Huacalera’s Artisan Walk next to the chapel. Share the dedicated map pin so your driver can identify the meeting point." },
    ],
  },
  zh: {
    name: "瓦卡莱拉手工艺人步道",
    title: "瓦卡莱拉手工艺人步道｜摊位位置与到访方式",
    description: "查找瓦卡莱拉教堂前庭旁的手工艺摊位，了解如何从 RN 9 到达，以及到访前怎样确认摊位和活动。",
    card: "查找教堂前庭旁的手工艺摊位，了解怎样确认出摊。",
    home: "首页",
    languages: "本指南语言",
    intro: "瓦卡莱拉手工艺人步道位于圣母无原罪教堂前庭一侧，设有面向室外的摊位。市镇启用这片区域，让当地手工艺人展示和销售自己的作品。",
    photoAlt: "树荫步道右侧是白色手工艺摊位，尽头可见教堂。",
    photoNote: "实拍于 2026 年 5 月 30 日，刊用图已调整尺寸。",
    directions: "怎样到达和安排到访",
    approach: "从 RN 9 进入瓦卡莱拉后，用步道的地图标记定位，到教堂前庭旁找摊位。若专程购物或看展，出发前先查省旅游活动日历，或向瓦卡莱拉旅游部门确认。",
    map: "打开手工艺人步道地图",
    faq: "常见问题",
    nearby: "山谷里的另一处停留点",
    nearbyName: "波列拉德拉科亚山",
    sources: "资料来源",
    routeSource: "胡胡伊省旅游厅的手工艺摊位庆典公告",
    provinceSource: "胡胡伊《论坛报》的步道启用报道",
    operatorSource: "胡胡伊《论坛报》的步道位置报道",
    questions: [
      { question: "摊位在瓦卡莱拉哪里？", answer: "摊位就在圣母无原罪教堂前庭旁。地图标记指向手工艺人步道本身。" },
      { question: "摊位什么时候开？", answer: "已查资料确认这里有摊位和相关活动，但未公布统一营业时段。若专程前往，请先向瓦卡莱拉旅游部门确认。" },
      { question: "现场能看到什么手工艺品？", answer: "省旅游活动日历记录过地方纺织工艺展示。各摊位当日作品可能不同，可以现场询问用料和做法。" },
      { question: "看摊位需要进入教堂吗？", answer: "摊位在前庭旁的室外区域，从前庭可步行到达。若也想入内参观教堂，可单独安排。" },
      { question: "怎样查展览或摊位庆典？", answer: "按到访日期查询省级活动日历或市镇公告。展览、庆典等特别活动以当期安排为准。" },
      { question: "包车或接送时在哪里下车？", answer: "告诉司机目的地是瓦卡莱拉教堂旁的手工艺人步道，并把步道专属地图标记发给司机，方便确认上下车地点。" },
    ],
  },
  it: {
    name: "Passeggiata degli artigiani di Huacalera",
    title: "Passeggiata degli artigiani di Huacalera: come visitarla",
    description: "Trova i banchi artigiani accanto al sagrato di Huacalera e scopri come verificare gli eventi e fare una sosta dalla RN 9.",
    card: "Trova i banchi accanto al sagrato e informati sulla presenza degli artigiani.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "La Passeggiata degli artigiani di Huacalera raccoglie banchi all'aperto accanto al sagrato della cappella dell'Immacolata Concezione. Il Comune ha aperto questo spazio per permettere agli artigiani locali di esporre e vendere i loro lavori.",
    photoAlt: "Banchi bianchi della Passeggiata degli artigiani sulla destra del viale alberato, con la cappella sullo sfondo.",
    photoNote: "Foto del 30 maggio 2026, ridimensionata.",
    directions: "Come arrivare e organizzare la visita",
    approach: "Dalla RN 9 segui il punto indicato sulla mappa di Huacalera e cerca i banchi accanto al sagrato. Se fai il viaggio apposta per acquistare o vedere una mostra, consulta l'agenda provinciale o chiedi prima all'ufficio turistico di Huacalera.",
    map: "Apri la mappa della Passeggiata degli artigiani",
    faq: "Domande frequenti",
    nearby: "Un'altra sosta nella valle di Humahuaca",
    nearbyName: "Cerro Pollera de la Coya",
    sources: "Fonti della guida",
    routeSource: "Turismo di Jujuy: chayada dei banchi artigiani",
    provinceSource: "El Tribuno de Jujuy: apertura della Passeggiata",
    operatorSource: "El Tribuno de Jujuy: posizione accanto alla cappella",
    questions: [
      { question: "Dove sono i banchi a Huacalera?", answer: "Si trovano accanto al sagrato della cappella dell'Immacolata Concezione. Il punto sulla mappa indica la Passeggiata degli artigiani." },
      { question: "Quando sono aperti i banchi?", answer: "Le fonti confermano i banchi e le attività, ma non pubblicano un orario generale dei banchi. Chiedi all'ufficio turistico di Huacalera se viaggi apposta per trovarli aperti." },
      { question: "Quali prodotti artigianali posso trovare?", answer: "L'agenda provinciale documenta mostre di tessuti regionali. L'offerta varia da banco a banco: chiedi a chi espone informazioni sui pezzi e sui materiali." },
      { question: "Devo entrare in cappella per vedere i banchi?", answer: "I banchi si trovano all'aperto accanto al sagrato. Puoi raggiungerli a piedi dal sagrato e organizzare a parte l'eventuale visita all'interno della cappella." },
      { question: "Come posso sapere se è prevista una mostra o una chayada?", answer: "Controlla l'agenda provinciale e gli avvisi del Comune per le date del viaggio. Le attività speciali seguono il loro programma." },
      { question: "Dove conviene farsi lasciare da chi guida?", answer: "Chiedi di fermarti alla Passeggiata degli artigiani di Huacalera, accanto alla cappella. Invia il punto sulla mappa per indicare con precisione la sosta." },
    ],
  },
};
