import type { Locale } from '../i18n/config';

export const santaanapuna171Slug = 'santa-ana-de-la-puna-jujuy';
export const santaanapuna171Photo = '/nearby/santa-ana-de-la-puna-jujuy.jpg';
export const santaanapuna171PhotoSource = "https://commons.wikimedia.org/wiki/File:Paisaje_de_Santa_Ana_de_la_Puna,_Coraz%C3%B3n_de_la_Puna.jpg";
export const santaanapuna171Map = "https://mapcarta.com/es/20018732";
export const santaanapuna171Route = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Catalogo-Internacional-Espanol-2023.pdf#page=15";
export const santaanapuna171Province = "https://culturayespiritualidadandina.com.ar/santa-ana-de-la-puna/";
export const santaanapuna171Operator = "https://quebradaypuna.com.ar/que-recorrer/";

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

export const santaanapuna171Copy: Record<Locale, VillageCopy> = {
  es: {
    name: "Santa Ana de la Puna",
    title: "Santa Ana de la Puna: caminatas con guía local en Cochinoca",
    description: "Ubicá Santa Ana de la Puna y consultá a la comunidad por las caminatas, el punto de encuentro y el estado del camino.",
    card: "Organizá una caminata con la comunidad de Santa Ana de la Puna.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "Santa Ana de la Puna es una comunidad del departamento de Cochinoca, cerca de Cerro Negro. Integra la red de turismo comunitario Espejos de Sal. Sus anfitriones ofrecen caminatas por el paisaje puneño y comparten la historia de las terrazas de cultivo de la zona.",
    photoAlt: "Paisaje de Santa Ana de la Puna, con rocas, vegetación y cerros.",
    photoNote: "Foto publicada el 9 de junio de 2026.",
    directions: "Cómo organizar la visita",
    approach: "La comunidad indica dos aproximaciones, por la RN 52 y la RP 75, o por la RP 11. Antes de salir, consultá con el guía cuál conviene usar y dónde se reúne el grupo. El mapa identifica la aldea.",
    map: "Abrir el mapa de Santa Ana de la Puna",
    faq: "Preguntas frecuentes",
    nearby: "Otra comunidad del circuito",
    nearbyName: "Barrancas",
    sources: "Fuentes de la guía",
    routeSource: "Catálogo de circuitos, Turismo de Jujuy",
    provinceSource: "Caminatas y contacto de la comunidad",
    operatorSource: "Asociación de Turismo Quebrada y Puna Jujeña",
    questions: [
      { question: "¿Es la misma Santa Ana del camino a Valle Colorado?", answer: "Esta aldea está en Cochinoca, cerca de Cerro Negro. Usá el nombre completo Santa Ana de la Puna al buscarla en el mapa." },
      { question: "¿Cómo coordino una caminata?", answer: "Usá el contacto publicado por la comunidad. Confirmá fecha, punto de encuentro y qué incluye la salida antes de viajar." },
      { question: "¿Cuánto tiempo lleva el recorrido más corto anunciado?", answer: "La comunidad publica un circuito de unos 3 a 4 horas ida y vuelta. Confirmá con el guía la dificultad y el tiempo que necesita tu grupo." },
      { question: "¿Qué camino conviene usar?", answer: "La comunidad señala accesos por las rutas provinciales 75 y 11. Preguntá cuál está en mejores condiciones para tu salida y qué vehículo conviene." },
      { question: "¿Puedo entrar a las terrazas antiguas por mi cuenta?", answer: "Consultá con el guía el recorrido habilitado y seguí sus indicaciones. Evitá pisar muros o mover piedras." },
      { question: "¿Qué llevo para una caminata en la Puna?", answer: "Agua, protección solar, abrigo y calzado firme. La aldea está a unos 3.530 m y conviene caminar a un ritmo cómodo." },
    ],
  },
  en: {
    name: "Santa Ana de la Puna",
    title: "Santa Ana de la Puna: community-guided walks in Cochinoca",
    description: "Locate Santa Ana de la Puna and ask the community about walks, the meeting point and road conditions.",
    card: "Arrange a community-guided walk in Santa Ana de la Puna.",
    home: "Home",
    languages: "Guide languages",
    intro: "Santa Ana de la Puna is a community in Cochinoca department, near Cerro Negro. It is part of the Espejos de Sal community tourism network. Local hosts lead walks through the highland landscape and share the history of the area’s agricultural terraces.",
    photoAlt: "Rocky ground, vegetation and hills in Santa Ana de la Puna.",
    photoNote: "Photo published on June 9, 2026.",
    directions: "Planning your visit",
    approach: "The community lists approaches via RN 52 and RP 75, or via RP 11. Ask your guide which road to take and where the group meets before setting out. The map locates the hamlet.",
    map: "Open the Santa Ana de la Puna map",
    faq: "Frequently asked questions",
    nearby: "Another community on the circuit",
    nearbyName: "Barrancas",
    sources: "Guide sources",
    routeSource: "Tourism circuit catalogue, Jujuy Tourism",
    provinceSource: "Community walks and contact details",
    operatorSource: "Quebrada and Puna tourism association",
    questions: [
      { question: "Is this the Santa Ana on the way to Valle Colorado?", answer: "This hamlet is in Cochinoca, near Cerro Negro. Search for the full name Santa Ana de la Puna when locating it on a map." },
      { question: "How do I arrange a walk?", answer: "Use the contact published by the community. Before travelling, confirm the date, meeting point and what the outing includes." },
      { question: "How long is the shortest advertised walk?", answer: "The community lists a walk of roughly 3 to 4 hours round trip. Confirm the difficulty and time needed for your group with the guide." },
      { question: "Which road should I take?", answer: "The community lists approaches via provincial roads 75 and 11. Ask which is in better condition for your visit and which vehicle is suitable." },
      { question: "Can I enter the old terraces on my own?", answer: "Ask the guide which route is open and follow their directions. Keep off walls and leave stones in place." },
      { question: "What should I bring for a Puna walk?", answer: "Bring water, sun protection, a warm layer and sturdy footwear. The hamlet is about 3,530 metres above sea level, so walk at a comfortable pace." },
    ],
  },
  zh: {
    name: "普纳高原圣安娜",
    title: "普纳高原圣安娜｜科奇诺卡社区向导徒步",
    description: "确认普纳高原圣安娜的位置，向社区了解徒步路线、会合点和进村路况。",
    card: "和普纳高原圣安娜的社区向导约徒步。",
    home: "首页",
    languages: "本指南的其他语言",
    intro: "普纳高原圣安娜位于科奇诺卡县，靠近塞罗内格罗。社区是 Espejos de Sal 社区旅游网络的一员。当地向导带访客走高原步道，介绍一带的古梯田。",
    photoAlt: "普纳高原圣安娜的岩石地面、植被和山坡。",
    photoNote: "照片发布于 2026 年 6 月 9 日。",
    directions: "怎样安排到访",
    approach: "社区列出两条进村路线，可走 52 号国道接 75 号省道，也可走 11 号省道。出发前向向导确认当天适合走哪一条，以及集合地点。地图标的是村落。",
    map: "打开普纳高原圣安娜地图",
    faq: "常见问题",
    nearby: "同一线路的另一社区",
    nearbyName: "巴兰卡斯",
    sources: "资料来源",
    routeSource: "胡胡伊省旅游线路目录",
    provinceSource: "社区徒步及联系资料",
    operatorSource: "克夫拉达与普纳地区旅游协会",
    questions: [
      { question: "这是通往科罗拉多谷的那个圣安娜吗？", answer: "这里是科奇诺卡县、塞罗内格罗附近的村落。查地图时请输入全名 Santa Ana de la Puna。" },
      { question: "怎样约徒步？", answer: "通过社区公布的联系方式咨询。出发前确认日期、集合点和行程包含的服务。" },
      { question: "公布的最短线路要走多久？", answer: "社区列出一条往返约 3 至 4 小时的线路。向向导确认难度，以及按同行者的速度需要多久。" },
      { question: "走哪条路进村？", answer: "社区资料列有 75 号和 11 号省道两种走法。出发前问清当天哪条路条件较好，以及适合的车辆。" },
      { question: "可以自己走进古梯田吗？", answer: "先向向导确认当天开放的线路，并沿指定路线走。请避开石墙，别搬动石块。" },
      { question: "高原徒步带什么？", answer: "带水、防晒用品、保暖衣物和抓地稳的鞋。村落海拔约 3,530 米，按自己舒服的速度走。" },
    ],
  },
  it: {
    name: "Santa Ana de la Puna",
    title: "Santa Ana de la Puna: escursioni con guide locali a Cochinoca",
    description: "Individua Santa Ana de la Puna e chiedi alla comunità informazioni sui percorsi, sul ritrovo e sullo stato delle strade.",
    card: "Organizza un’escursione con la comunità di Santa Ana de la Puna.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Santa Ana de la Puna è una comunità del dipartimento di Cochinoca, vicino a Cerro Negro. Fa parte della rete turistica comunitaria Espejos de Sal. Le guide locali accompagnano gli ospiti a piedi nel paesaggio della Puna e raccontano la storia dei terrazzamenti agricoli della zona.",
    photoAlt: "Terreno roccioso, vegetazione e colline a Santa Ana de la Puna.",
    photoNote: "Foto pubblicata il 9 giugno 2026.",
    directions: "Come organizzare la visita",
    approach: "La comunità indica due accessi, dalla RN 52 e dalla RP 75, oppure dalla RP 11. Prima di partire chiedi alla guida quale strada conviene prendere e dove si ritrova il gruppo. La mappa indica il villaggio.",
    map: "Apri la mappa di Santa Ana de la Puna",
    faq: "Domande frequenti",
    nearby: "Un’altra comunità del circuito",
    nearbyName: "Barrancas",
    sources: "Fonti della guida",
    routeSource: "Catalogo dei circuiti, Turismo di Jujuy",
    provinceSource: "Escursioni e contatti della comunità",
    operatorSource: "Associazione turistica Quebrada e Puna",
    questions: [
      { question: "È la stessa Santa Ana sulla strada per Valle Colorado?", answer: "Questa frazione si trova a Cochinoca, vicino a Cerro Negro. Cerca il nome completo Santa Ana de la Puna sulla mappa." },
      { question: "Come prenoto un’escursione?", answer: "Usa il contatto pubblicato dalla comunità. Prima di partire conferma data, ritrovo e servizi inclusi." },
      { question: "Quanto dura il percorso più breve pubblicato?", answer: "La comunità propone un itinerario di circa 3 o 4 ore fra andata e ritorno. Verifica con la guida la difficoltà e il tempo necessario per il gruppo." },
      { question: "Quale strada conviene prendere?", answer: "La comunità indica le provinciali 75 e 11. Chiedi quale sia in condizioni migliori per il viaggio e che veicolo sia adatto." },
      { question: "Posso entrare nei vecchi terrazzamenti per conto mio?", answer: "Chiedi alla guida quale percorso è aperto e segui le sue indicazioni. Evita di salire sui muri o spostare pietre." },
      { question: "Che cosa porto per camminare nella Puna?", answer: "Porta acqua, protezione solare, uno strato caldo e scarpe robuste. Il villaggio è a circa 3.530 metri, quindi cammina a un ritmo comodo." },
    ],
  },
};
