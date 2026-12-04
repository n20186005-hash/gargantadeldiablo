import type { Locale } from '../i18n/config';

export const abra171Slug = 'mirador-abra-de-potrerillos-jujuy';
export const abra171Photo = '/nearby/mirador-abra-de-potrerillos-jujuy.jpg';
export const abra171PhotoSource = "https://commons.wikimedia.org/wiki/File:National_Route_52,_Argentina_-_Altitude_4170m.jpg";
export const abra171Map = "https://mapcarta.com/es/N2795046332";
export const abra171Route = "https://www.argentina.gob.ar/node/385084";
export const abra171Province = "https://eltribunodejujuy.com/informacion-general/2026-10-8-17-58-0-la-cuesta-de-lipan-entre-las-rutas-mas-recomendadas-del-pais";
export const abra171Operator = "https://vialidad.jujuy.gob.ar/";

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

export const abra171Copy: Record<Locale, VillageCopy> = {
  es: {
    name: "Abra de Potrerillos",
    title: "Abra de Potrerillos: mirador a 4.170 m en la RN 52",
    description: "Ubicá el Abra de Potrerillos en Jujuy y prepará una parada en el punto más alto de la Cuesta de Lipán entre Purmamarca y Salinas Grandes.",
    card: "Ubicá el monolito de 4.170 m en el Abra de Potrerillos, sobre la RN 52.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "El Abra de Potrerillos es el paso de montaña de 4.170 m que marca el punto más alto de la Cuesta de Lipán. Está sobre la RN 52 entre Purmamarca y Salinas Grandes. El monolito de piedra junto a la ruta señala la altitud del paso.",
    photoAlt: "Monolito de piedra con la inscripción Jujuy, altura 4.170 metros, en el Abra de Potrerillos.",
    photoNote: "Foto del 16 de noviembre de 2018, redimensionada.",
    directions: "Cómo llegar y dónde parar",
    approach: "Desde Purmamarca, seguí la RN 52 hacia Salinas Grandes y usá el pin del abra como referencia. Detenete solo donde la señalización lo permita y el vehículo pueda quedar completamente fuera de la calzada.",
    map: "Abrir el mapa del Abra de Potrerillos",
    faq: "Preguntas frecuentes",
    nearby: "Otra parada en Purmamarca",
    nearbyName: "Estación del Tren Solar de Purmamarca",
    sources: "Fuentes de la guía",
    routeSource: "Vialidad Nacional: señalización de la ruta escénica",
    provinceSource: "El Tribuno de Jujuy: parada en el abra, octubre de 2026",
    operatorSource: "Vialidad de Jujuy: información vial",
    questions: [
      { question: "¿En qué punto de la Cuesta de Lipán está el abra?", answer: "Está en la parte más alta de la RN 52 entre Purmamarca y Salinas Grandes. El monolito de 4.170 m ayuda a reconocer el punto." },
      { question: "¿Dónde puedo bajar para sacar una foto?", answer: "Usá un sector habilitado de parada. Si está lleno o la visibilidad es mala, seguí viaje hasta otro lugar seguro." },
      { question: "¿Necesito hacer senderismo para llegar?", answer: "La ruta pasa por el abra. Podés hacer una parada breve junto a la ruta donde esté permitido, sin planificar una caminata." },
      { question: "¿Cómo compruebo las condiciones de acceso?", answer: "Consultá los avisos viales para la RN 52 antes de salir y respetá la señalización que encuentres. Con niebla o hielo, reconsiderá la parada." },
      { question: "¿Qué conviene llevar para una parada a 4.170 m?", answer: "Llevá agua, abrigo y protección solar. Para una primera parada en altura, mantené el paseo corto y caminá despacio." },
      { question: "¿Dónde conviene planificar el descanso y los suministros?", answer: "Planificá agua, combustible y descansos antes de subir desde Purmamarca. Reservá la parada del abra para ver el monolito y el paisaje." },
    ],
  },
  en: {
    name: "Abra de Potrerillos",
    title: "Abra de Potrerillos: a 4,170 m lookout on RN 52",
    description: "Find Abra de Potrerillos in Jujuy and plan a brief stop at the highest point of Cuesta de Lipán between Purmamarca and Salinas Grandes.",
    card: "Find the 4,170 m stone marker at Abra de Potrerillos on RN 52.",
    home: "Home",
    languages: "Guide languages",
    intro: "Abra de Potrerillos is the 4,170 m mountain pass at the highest point of Cuesta de Lipán. It lies on RN 52 between Purmamarca and Salinas Grandes. A stone marker beside the road records the elevation of the pass.",
    photoAlt: "Stone marker reading Jujuy and 4,170 metres at Abra de Potrerillos.",
    photoNote: "Photographed on 16 November 2018 and resized.",
    directions: "Getting there and making a stop",
    approach: "Follow RN 52 from Purmamarca toward Salinas Grandes and use the map pin to identify the pass. Stop where signs permit it and you can move the entire vehicle clear of the roadway.",
    map: "Open the Abra de Potrerillos map",
    faq: "Frequently asked questions",
    nearby: "Another stop in Purmamarca",
    nearbyName: "Purmamarca Solar Train station",
    sources: "Guide sources",
    routeSource: "National Highways: signs on the scenic route",
    provinceSource: "El Tribuno de Jujuy: stopping at the pass, October 2026",
    operatorSource: "Jujuy road authority: road conditions",
    questions: [
      { question: "Where is the pass on Cuesta de Lipán?", answer: "It is the highest point of RN 52 between Purmamarca and Salinas Grandes. Look for the stone marker with the 4,170 m inscription." },
      { question: "Where can I get out for a photo?", answer: "Use a designated stopping area. If it is full or visibility is poor, drive on until you reach another safe place." },
      { question: "Do I need to hike to reach the pass?", answer: "The road crosses the pass. You can plan a short roadside stop where signs allow it without adding a hike to your trip." },
      { question: "How can I check access conditions?", answer: "Check RN 52 road notices before departure and follow signs on the ground. Reconsider stopping if there is fog or ice." },
      { question: "What should I bring for a stop at 4,170 m?", answer: "Bring water, warm layers and sun protection. Keep your first stop at altitude short and walk slowly." },
      { question: "Where should I plan breaks and supplies?", answer: "Plan water, fuel and rest breaks before the climb out of Purmamarca. Use the pass stop to see the stone marker and the landscape." },
    ],
  },
  zh: {
    name: "波特雷里略斯山口",
    title: "波特雷里略斯山口｜胡胡伊 RN 52 海拔 4170 米观景点",
    description: "查找普尔马马尔卡与大盐湖之间的波特雷里略斯山口，了解 RN 52 停车拍照和出发前查路况的方法。",
    card: "在 RN 52 找到波特雷里略斯山口的 4170 米海拔碑。",
    home: "首页",
    languages: "本指南语言",
    intro: "波特雷里略斯山口位于胡胡伊省，从普尔马马尔卡沿 RN 52 去大盐湖时经过这里。山口是利潘山路的最高点，路旁的石碑标示海拔 4170 米。",
    photoAlt: "波特雷里略斯山口刻有胡胡伊和海拔 4170 米的石碑。",
    photoNote: "实拍于 2018 年 11 月 16 日，刊用图已调整尺寸。",
    directions: "怎样到达和停车",
    approach: "从普尔马马尔卡沿 RN 52 朝大盐湖方向行驶，可用地图定位山口。请在标志允许停车、整辆车能完全离开行车道的地方停靠。",
    map: "打开波特雷里略斯山口地图",
    faq: "常见问题",
    nearby: "普尔马马尔卡的另一处停留点",
    nearbyName: "普尔马马尔卡太阳能列车站",
    sources: "资料来源",
    routeSource: "阿根廷国家公路局的景观公路标志说明",
    provinceSource: "胡胡伊《论坛报》2026 年 10 月山口停留报道",
    operatorSource: "胡胡伊公路局路况信息",
    questions: [
      { question: "山口在利潘山路的哪一段？", answer: "山口位于普尔马马尔卡与大盐湖之间 RN 52 的最高处，可用 4170 米海拔碑辨认。" },
      { question: "哪里可以下车拍照？", answer: "请使用指定停靠区。停靠区已满或能见度较差时，继续开到下一个安全地点。" },
      { question: "到山口需要徒步吗？", answer: "RN 52 直接穿过山口。可以在标志允许的地方短暂停留，无需另外安排徒步。" },
      { question: "出发前怎么查通行情况？", answer: "先查看 RN 52 的道路公告，途中以现场标志为准。遇到雾或结冰时，重新评估是否停靠。" },
      { question: "到海拔 4170 米短暂停留要带什么？", answer: "带水、保暖衣物和防晒用品。初到高处时，缩短停留时间，放慢步速。" },
      { question: "在哪里安排补给和休息？", answer: "从普尔马马尔卡上山前安排好饮水、燃油和休息。山口适合短暂停留看石碑和山景。" },
    ],
  },
  it: {
    name: "Passo di Potrerillos",
    title: "Passo di Potrerillos: belvedere a 4.170 m sulla RN 52",
    description: "Individua il passo di Potrerillos nel Jujuy e organizza una sosta in cima alla Cuesta de Lipán tra Purmamarca e Salinas Grandes.",
    card: "Trova il cippo dei 4.170 m al passo di Potrerillos, lungo la RN 52.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Il passo di Potrerillos, a 4.170 m, è il punto più alto della Cuesta de Lipán. Si trova sulla RN 52 tra Purmamarca e Salinas Grandes. Un cippo in pietra al margine della strada indica la quota del valico.",
    photoAlt: "Cippo in pietra con la scritta Jujuy e la quota di 4.170 metri al passo di Potrerillos.",
    photoNote: "Foto del 16 novembre 2018, ridimensionata.",
    directions: "Come arrivare e dove fermarsi",
    approach: "Da Purmamarca segui la RN 52 verso Salinas Grandes e usa il punto sulla mappa per individuare il valico. Fermati solo dove la segnaletica lo consente e puoi lasciare l'intero veicolo fuori dalla carreggiata.",
    map: "Apri la mappa del passo di Potrerillos",
    faq: "Domande frequenti",
    nearby: "Un'altra sosta a Purmamarca",
    nearbyName: "Stazione del Treno Solare di Purmamarca",
    sources: "Fonti della guida",
    routeSource: "Vialidad Nacional: segnaletica della strada panoramica",
    provinceSource: "El Tribuno de Jujuy: sosta al passo, ottobre 2026",
    operatorSource: "Vialidad de Jujuy: condizioni stradali",
    questions: [
      { question: "Dove si trova il passo lungo la Cuesta de Lipán?", answer: "È il punto più alto della RN 52 tra Purmamarca e Salinas Grandes. Lo riconosci dal cippo dei 4.170 m." },
      { question: "Dove posso scendere per fare una foto?", answer: "Usa un'area di sosta indicata. Se è piena o la visibilità è scarsa, prosegui fino a un altro punto sicuro." },
      { question: "Serve fare un'escursione a piedi per raggiungere il passo?", answer: "La strada attraversa il passo. Si può fare una breve sosta dove consentito senza pianificare un'escursione." },
      { question: "Come controllo le condizioni di accesso?", answer: "Controlla gli avvisi sulla RN 52 prima di partire e segui la segnaletica locale. In caso di nebbia o ghiaccio, rivaluta la sosta." },
      { question: "Cosa portare per una sosta a 4.170 m?", answer: "Porta acqua, indumenti caldi e protezione solare. Se è la tua prima sosta in quota, fermati poco e cammina lentamente." },
      { question: "Dove conviene organizzare rifornimenti e riposo?", answer: "Organizza acqua, carburante e pause prima di salire da Purmamarca. Al valico prevedi una breve sosta per vedere il cippo e il panorama." },
    ],
  },
};
