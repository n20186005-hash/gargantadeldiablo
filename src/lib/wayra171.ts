import type { Locale } from '../i18n/config';

export const wayra171Slug = 'cuevas-del-wayra-tilcara';
export const wayra171Photo = '/nearby/cuevas-del-wayra-tilcara.jpg';
export const wayra171PhotoSource = "https://commons.wikimedia.org/wiki/File:Entrada_de_las_cuevas_del_huaira.jpg";
export const wayra171Map = "https://es.wikiloc.com/rutas-senderismo/cuevas-de-wayra-y-aguirre-tilcara-85919854";
export const wayra171Route = "https://quebradaypuna.com.ar/que-recorrer/";
export const wayra171Province = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_QUEBRADA_v5.pdf#page=120";
export const wayra171Operator = "https://turismonativo.com/producto/cuevas-del-waira/";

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

export const wayra171Copy: Record<Locale, StationCopy> = {
  es: {
    name: "Cuevas del Wayra",
    title: "Cuevas del Wayra en Tilcara con guía local",
    description: "Organiza la caminata guiada a las Cuevas del Wayra desde Tilcara. Consulta el punto de encuentro, la dificultad y qué llevar.",
    card: "Organiza la caminata guiada a las cuevas de Tilcara.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "Al oeste de Tilcara, dos cuevas se abren en la ladera. Una comunica con la otra cara del cerro, hacia la quebrada de Huichaira. La visita se organiza con guía local en territorio de la comunidad Cueva del Inca.",
    photoAlt: "Visitante en un paso estrecho entre las paredes rocosas de la cueva.",
    photoNote: "Fotografía del 12 de junio de 2026.",
    directions: "Cómo organizar la visita",
    approach: "Consulta en la oficina de turismo de Tilcara para coordinar un guía y confirmar el punto de encuentro. La caminata sale del lado oeste de la RN 9, hacia la quebrada de Sarahuaico. Usa el mapa para ubicar las cuevas y sigue el itinerario que indique tu guía.",
    map: "Ver el mapa del recorrido a las cuevas",
    faq: "Preguntas frecuentes",
    nearby: "Otra visita en Tilcara",
    nearbyName: "Pucará de Tilcara",
    sources: "Fuentes de la guía",
    routeSource: "Orientación para visitantes, Asociación de Turismo Quebrada y Puna Jujeña",
    provinceSource: "Cuevas y acceso a pie, manual de Turismo de Jujuy",
    operatorSource: "Excursión guiada, Turismo Nativo",
    questions: [
      { question: "¿Hay que contratar guía?", answer: "Sí. La asociación turística indica que la visita se hace con guía local por tratarse de tierras comunitarias. Consulta en Turismo de Tilcara antes de salir." },
      { question: "¿Cuánto tiempo reservo?", answer: "Calcula alrededor de medio día. El manual provincial estima unas cuatro horas ida y vuelta. Confirma con el guía el tiempo para el itinerario de tu grupo." },
      { question: "¿Es una caminata fácil?", answer: "Hay subidas y pasos estrechos. Si tienes vértigo, claustrofobia o dificultad para caminar en terreno irregular, explica la situación al guía antes de reservar." },
      { question: "¿Qué se ve en las dos cuevas?", answer: "Una comunica con la ladera opuesta y permite ver hacia Huichaira. La otra queda a oscuras y no tiene salida al otro lado." },
      { question: "¿Qué debo llevar?", answer: "Lleva agua, calzado con agarre y protección solar. Pregunta si la salida incluye casco y qué iluminación recomienda el guía para el tramo oscuro." },
      { question: "¿Qué debo confirmar antes de pagar?", answer: "Consulta la tarifa total, si incluye el ingreso comunitario y cómo reprogramar si cambian las condiciones del sendero." },
    ],
  },
  en: {
    name: "Wayra Caves",
    title: "Wayra Caves in Tilcara with a local guide",
    description: "Plan a guided hike to the Wayra Caves near Tilcara. Check where to meet, how demanding the trail is and what to bring.",
    card: "Plan a guided hike to the caves near Tilcara.",
    home: "Home",
    languages: "Guide languages",
    intro: "Two caves open in a hillside west of Tilcara. One leads through to the opposite slope, facing the Huichaira ravine. Arrange the visit with a local guide on land managed by the Cueva del Inca community.",
    photoAlt: "Visitor in a narrow passage between the cave’s rock walls.",
    photoNote: "Photographed on June 12, 2026.",
    directions: "Arranging a visit",
    approach: "Ask Tilcara’s tourist office about a local guide and confirm where to meet. The walk starts west of RN 9 toward the Sarahuaico ravine. Use the map to locate the caves and follow the route agreed with your guide.",
    map: "Open the map of the cave walk",
    faq: "Frequently asked questions",
    nearby: "Another stop in Tilcara",
    nearbyName: "Pucará de Tilcara",
    sources: "Visitor sources",
    routeSource: "Visitor information, Quebrada and Puna Tourism Association",
    provinceSource: "The caves and walking access, Jujuy Tourism guide",
    operatorSource: "Guided excursion, Turismo Nativo",
    questions: [
      { question: "Do I need a guide?", answer: "Yes. The regional tourism association says the caves are on community land and visits require a local guide. Contact Tilcara’s tourist office before setting out." },
      { question: "How much time should I allow?", answer: "Allow roughly half a day. The provincial guide estimates four hours for the return walk. Ask your guide about the route and timing for your group." },
      { question: "Is the hike easy?", answer: "Expect climbs and tight passages. Tell the guide before booking if you have vertigo or claustrophobia, or find uneven ground difficult." },
      { question: "What can I see in the two caves?", answer: "One opens onto the opposite slope with views toward Huichaira. The other is dark inside and has no exit on the far side." },
      { question: "What should I bring?", answer: "Bring water, shoes with grip and sun protection. Ask whether a helmet is included and what lighting your guide recommends for the dark section." },
      { question: "What should I confirm before paying?", answer: "Ask for the total price, whether it includes community admission and how to reschedule if trail conditions change." },
    ],
  },
  zh: {
    name: "瓦伊拉洞穴",
    title: "蒂尔卡拉瓦伊拉洞穴向导徒步",
    description: "从蒂尔卡拉预约当地向导前往瓦伊拉洞穴，了解集合方式、线路难度和所需装备。",
    card: "预约当地向导，徒步参观蒂尔卡拉西侧的瓦伊拉洞穴。",
    home: "首页",
    languages: "本指南的其他语言",
    intro: "蒂尔卡拉西侧的山坡上有两座洞穴。其中一座贯通到山的另一侧，面向惠查伊拉峡谷。洞穴位于 Cueva del Inca 社区的土地上，参观由当地向导带领。",
    photoAlt: "一位访客身处洞内狭窄的岩石通道。",
    photoNote: "摄于 2026 年 6 月 12 日。",
    directions: "如何安排参观",
    approach: "先向蒂尔卡拉旅游咨询处联系当地向导，并确认集合点。徒步从 9 号国道西侧朝 Sarahuaico 峡谷方向出发。地图可用于定位洞穴，实际路线请听从向导安排。",
    map: "打开洞穴徒步路线图",
    faq: "常见问题",
    nearby: "蒂尔卡拉的另一处去处",
    nearbyName: "蒂尔卡拉古堡",
    sources: "参观资料",
    routeSource: "参观指引，克夫拉达与普纳旅游协会",
    provinceSource: "洞穴与步行路线，胡胡伊省旅游手册",
    operatorSource: "向导徒步，Turismo Nativo",
    questions: [
      { question: "需要请向导吗？", answer: "需要。地区旅游协会说明，洞穴位于社区土地，参观须由当地向导带领。出发前请向蒂尔卡拉旅游咨询处查询。" },
      { question: "要预留多久？", answer: "建议预留半天。省旅游手册估计徒步往返约 4 小时，实际线路和用时请向带队向导确认。" },
      { question: "徒步难度如何？", answer: "途中有上坡和狭窄通道。如果恐高、有幽闭恐惧，或在不平地面行走有困难，请在预约时告诉向导。" },
      { question: "两座洞穴各有什么可看？", answer: "一座贯通到山坡另一侧，可朝惠查伊拉方向眺望。另一座内部昏暗，尽头没有出口。" },
      { question: "徒步需要带什么？", answer: "带水、防滑鞋和防晒用品。提前确认行程是否提供头盔，以及暗处需要哪种照明。" },
      { question: "付款前要确认什么？", answer: "问清总价是否包含社区入场费用，以及步道条件变化时如何改期。" },
    ],
  },
  it: {
    name: "Grotte del Wayra",
    title: "Grotte del Wayra a Tilcara con guida locale",
    description: "Organizza la camminata guidata alle Grotte del Wayra. Verifica punto d’incontro, difficoltà e attrezzatura.",
    card: "Organizza una camminata guidata alle grotte vicino a Tilcara.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Due grotte si aprono sul pendio a ovest di Tilcara. Una sbuca sul versante opposto, verso la gola di Huichaira. La visita si organizza con una guida locale sul territorio della comunità Cueva del Inca.",
    photoAlt: "Una visitatrice in un passaggio stretto tra le pareti rocciose della grotta.",
    photoNote: "Foto del 12 giugno 2026.",
    directions: "Come organizzare la visita",
    approach: "Chiedi all’ufficio turistico di Tilcara come contattare una guida e conferma il ritrovo. La camminata inizia a ovest della RN 9 e si dirige verso la gola di Sarahuaico. Usa la mappa per localizzare le grotte e segui il percorso indicato dalla guida.",
    map: "Apri la mappa del percorso alle grotte",
    faq: "Domande frequenti",
    nearby: "Un’altra tappa a Tilcara",
    nearbyName: "Pucará de Tilcara",
    sources: "Fonti per la visita",
    routeSource: "Indicazioni per visitatori, Associazione del Turismo di Quebrada e Puna",
    provinceSource: "Grotte e accesso a piedi, manuale del Turismo di Jujuy",
    operatorSource: "Escursione guidata, Turismo Nativo",
    questions: [
      { question: "Serve una guida?", answer: "Sì. L’associazione turistica locale indica che le grotte si trovano su terreni comunitari e che la visita richiede una guida locale. Chiedi all’ufficio turistico di Tilcara prima di partire." },
      { question: "Quanto tempo devo prevedere?", answer: "Calcola circa mezza giornata. Il manuale provinciale stima quattro ore a piedi tra andata e ritorno. Verifica itinerario e durata per il tuo gruppo con la guida." },
      { question: "La camminata è facile?", answer: "Ci sono salite e passaggi stretti. Prima di prenotare segnala alla guida eventuali vertigini, claustrofobia o difficoltà su terreno irregolare." },
      { question: "Cosa si vede nelle due grotte?", answer: "Una sbuca sul versante opposto con vista verso Huichaira. L’altra è buia e non ha un’uscita sul lato opposto." },
      { question: "Cosa porto con me?", answer: "Porta acqua, scarpe con buona aderenza e protezione solare. Chiedi se è incluso il casco e quale luce consiglia la guida per il tratto buio." },
      { question: "Cosa devo confermare prima di pagare?", answer: "Chiedi il prezzo complessivo, se include l’ingresso comunitario e come spostare la visita se cambiano le condizioni del sentiero." },
    ],
  },
};
