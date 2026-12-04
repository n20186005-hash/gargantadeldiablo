import type { Locale } from '../i18n/config';

export const palca171Slug = 'pueblo-de-palca-de-aparzo-jujuy';
export const palca171Photo = '/nearby/pueblo-de-palca-de-aparzo-jujuy.jpg';
export const palca171PhotoSource = "https://commons.wikimedia.org/wiki/File:Esquinas_panoramica._Palca_de_Aparzo,_Dpto._Humahuaca,_Prov._de_Jujuy,_Argentina.jpg";
export const palca171Map = "https://mapcarta.com/es/20030308";
export const palca171Route = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Catalogo-TRC-Rutas-73-y-83.pdf#page=112";
export const palca171Province = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Catalogo-TRC-Rutas-73-y-83.pdf#page=108";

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
  sources: string;
  routeSource: string;
  provinceSource: string;
  questions: { question: string; answer: string }[];
}

export const palca171Copy: Record<Locale, StationCopy> = {
  es: {
    name: "Palca de Aparzo",
    title: "Palca de Aparzo y el circuito comunitario El Molino",
    description: "Cómo llegar a Palca de Aparzo desde Humahuaca y reservar la caminata guiada desde el salón comunitario hasta el antiguo molino.",
    card: "Planifica una visita a Palca de Aparzo y su molino con anfitriones de la comunidad.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "Palca de Aparzo se encuentra en la confluencia de los ríos Aparzo y Varas. La comunidad ofrece una caminata hasta un antiguo molino hidráulico, con paradas para conocer las plantas locales y escuchar historias sobre la molienda.",
    photoAlt: "Cruce de caminos de tierra entre casas y montañas en Palca de Aparzo.",
    photoNote: "Panorámica de febrero de 2020.",
    directions: "Cómo llegar y organizar la visita",
    approach: "Desde Humahuaca, sigue la RP 73 por el Abra de Cianzo. El camino es de tierra y asciende con curvas pronunciadas. El marcador corresponde al pueblo. Confirma con tu anfitrión el punto de encuentro, el estado de la ruta y la disponibilidad antes de salir.",
    map: "Abrir el mapa de Palca de Aparzo",
    faq: "Preguntas frecuentes",
    nearby: "Otra visita por los valles de altura",
    sources: "Fuentes de la guía",
    routeSource: "Acceso por la RP 73, Secretaría de Turismo de Jujuy",
    provinceSource: "Circuito comunitario y reservas, Secretaría de Turismo de Jujuy",
    questions: [
      { question: "¿Dónde comienza la caminata al molino?", answer: "El circuito publicado sale del salón comunitario y baja al río Aparzo. Acuerda el punto de encuentro con el anfitrión al reservar." },
      { question: "¿Cuánto se camina y cuánto tarda?", answer: "El catálogo provincial indica unos 8 km en 4 horas. Parte del trayecto va por el lecho del río, en terreno irregular y a más de 3.500 m de altitud." },
      { question: "¿Hay que reservar con antelación?", answer: "Sí. El catálogo indica reservar por WhatsApp con los anfitriones, como máximo hasta las 22:00 del día anterior. Consulta disponibilidad y tarifa antes de salir." },
      { question: "¿Qué pasa si llueve?", answer: "Las lluvias son más frecuentes de diciembre a marzo. Como el recorrido pasa por el cauce y la RP 73 es de tierra, confirma con el anfitrión si se puede hacer la caminata y llegar por la ruta." },
      { question: "¿Dónde conviene conseguir efectivo y descargar el mapa?", answer: "Hazlo en Humahuaca antes de tomar la RP 73. El catálogo advierte que los prestadores tienen conectividad limitada y que se debe llevar efectivo." },
      { question: "¿Qué llevo para el recorrido?", answer: "Lleva agua, protección solar, sombrero y calzado con agarre para el lecho del río. Pregunta al anfitrión qué equipo aporta." },
    ],
  },
  en: {
    name: "Palca de Aparzo",
    title: "Palca de Aparzo and the El Molino community walk",
    description: "Plan the drive from Humahuaca to Palca de Aparzo and book the guided walk from the community hall to the old watermill.",
    card: "Visit Palca de Aparzo and walk to the old watermill with a local host.",
    home: "Home",
    languages: "Guide languages",
    intro: "Palca de Aparzo sits where the Aparzo and Varas rivers meet. A community-hosted walk follows the riverbed to a historic watermill, with stops to learn about local plants and hear stories about milling.",
    photoAlt: "Dirt-road junction between houses and mountains in Palca de Aparzo.",
    photoNote: "Panorama taken in February 2020.",
    directions: "Getting there and arranging a visit",
    approach: "From Humahuaca, follow RP 73 over Abra de Cianzo. The unpaved road climbs steeply and winds through the mountains. The map marks the village. Confirm the meeting point, road conditions and availability with your host before setting out.",
    map: "Open the map of Palca de Aparzo",
    faq: "Frequently asked questions",
    nearby: "Another stop in the high valleys",
    sources: "Visitor sources",
    routeSource: "RP 73 access, Jujuy Tourism Secretariat",
    provinceSource: "Community walk and reservations, Jujuy Tourism Secretariat",
    questions: [
      { question: "Where does the mill walk begin?", answer: "The published route starts at the community hall and descends toward the Aparzo River. Confirm where to meet when you book with your host." },
      { question: "How long is the walk?", answer: "The provincial catalogue gives about 8 km and four hours. Part of the walk follows an uneven riverbed at over 3,500 m." },
      { question: "Should I book in advance?", answer: "Yes. The provincial catalogue asks visitors to book with community hosts on WhatsApp by 10 pm the previous day. Confirm availability and the price before leaving." },
      { question: "Can I do the walk during the rainy season?", answer: "Rain is more common from December through March. Ask the host whether the riverbed is passable and the unpaved access road is open before setting off." },
      { question: "Where should I get cash and download a map?", answer: "Do both in Humahuaca before taking RP 73. The provincial catalogue advises bringing cash and warns of limited connectivity at local providers." },
      { question: "What should I bring?", answer: "Bring water, sun protection, a hat and shoes with good grip for the riverbed. Ask your host what gear is provided." },
    ],
  },
  zh: {
    name: "帕尔卡德阿帕尔索",
    title: "帕尔卡德阿帕尔索村与社区水磨坊徒步",
    description: "从乌马瓦卡经 73 号省道前往帕尔卡德阿帕尔索，了解如何预约由社区向导带领的水磨坊徒步。",
    card: "到访帕尔卡德阿帕尔索村，跟随社区向导步行至旧水磨坊。",
    home: "首页",
    languages: "本指南的其他语言",
    intro: "帕尔卡德阿帕尔索位于阿帕尔索河与瓦拉斯河交汇处。社区向导沿河床带访客走到旧水磨坊，途中介绍当地植物与磨坊的使用历史。",
    photoAlt: "帕尔卡德阿帕尔索村的土路交叉口、民居和远处山峦。",
    photoNote: "摄于 2020 年 2 月的全景。",
    directions: "交通与参观安排",
    approach: "从乌马瓦卡走 73 号省道，经锡安索山口抵达。沿途是坡陡弯多的土路。地图标的是村庄，出发前请向社区向导确认会合地点、路况与是否有名额。",
    map: "打开帕尔卡德阿帕尔索地图",
    faq: "常见问题",
    nearby: "高山河谷的另一处去处",
    sources: "参观资料",
    routeSource: "73 号省道到达方式，胡胡伊省旅游部门",
    provinceSource: "社区徒步与预约，胡胡伊省旅游部门",
    questions: [
      { question: "水磨坊徒步从哪里出发？", answer: "省旅游目录的起点是社区活动厅，随后下到阿帕尔索河。预约时请向向导确认当天的会合点。" },
      { question: "全程多远，要走多久？", answer: "省旅游目录给出的参考是约 8 公里、4 小时。部分路段沿不平整的河床行走，海拔超过 3500 米。" },
      { question: "需要提前预约吗？", answer: "需要。省旅游目录建议通过 WhatsApp 联系社区向导，最晚在前一天晚上 10 点前预约。出发前请确认名额和费用。" },
      { question: "雨季还能走吗？", answer: "12 月至次年 3 月降雨较多。线路经过河床，进村的省道也是土路。出发前请向向导确认能否通行及当天是否成行。" },
      { question: "在哪里准备现金和离线地图？", answer: "建议在乌马瓦卡上 73 号省道前准备好。省旅游目录提醒，当地服务点网络有限，需备现金。" },
      { question: "徒步需要带什么？", answer: "带水、防晒用品、帽子和适合走河床的防滑鞋。预订时可问向导会提供哪些装备。" },
    ],
  },
  it: {
    name: "Palca de Aparzo",
    title: "Palca de Aparzo e il percorso comunitario El Molino",
    description: "Come arrivare a Palca de Aparzo da Humahuaca e prenotare la camminata guidata dalla sala comunitaria al vecchio mulino.",
    card: "Visita Palca de Aparzo e raggiungi il vecchio mulino con una guida della comunità.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Palca de Aparzo sorge alla confluenza dei fiumi Aparzo e Varas. La comunità propone una camminata lungo il letto del fiume fino a un vecchio mulino ad acqua, con soste dedicate alle piante locali e alla storia della macinazione.",
    photoAlt: "Incrocio di strade sterrate tra case e montagne a Palca de Aparzo.",
    photoNote: "Panorama del febbraio 2020.",
    directions: "Come arrivare e organizzare la visita",
    approach: "Da Humahuaca segui la RP 73 attraverso il passo di Cianzo. La strada sterrata sale con pendenze marcate e molte curve. La mappa indica il paese. Prima di partire conferma con la guida il ritrovo, le condizioni della strada e la disponibilità.",
    map: "Apri la mappa di Palca de Aparzo",
    faq: "Domande frequenti",
    nearby: "Un’altra tappa nelle valli d’altura",
    sources: "Fonti per la visita",
    routeSource: "Accesso dalla RP 73, Segreteria del Turismo di Jujuy",
    provinceSource: "Percorso comunitario e prenotazioni, Segreteria del Turismo di Jujuy",
    questions: [
      { question: "Da dove parte la camminata al mulino?", answer: "Il percorso pubblicato parte dalla sala comunitaria e scende verso il fiume Aparzo. Conferma il punto di ritrovo con la guida al momento della prenotazione." },
      { question: "Quanto è lungo il percorso?", answer: "Il catalogo provinciale indica circa 8 km in quattro ore. Parte del percorso segue il letto irregolare del fiume a oltre 3.500 m di quota." },
      { question: "Bisogna prenotare in anticipo?", answer: "Sì. Il catalogo provinciale indica di prenotare via WhatsApp con gli accompagnatori della comunità entro le 22 del giorno precedente. Conferma disponibilità e prezzo prima di partire." },
      { question: "Si può andare nella stagione delle piogge?", answer: "Le piogge sono più frequenti da dicembre a marzo. Prima di partire chiedi alla guida se si possono percorrere il letto del fiume e la strada sterrata." },
      { question: "Dove conviene procurarsi contanti e scaricare la mappa?", answer: "Fallo a Humahuaca prima di prendere la RP 73. Il catalogo segnala connessione limitata presso gli operatori locali e raccomanda di portare contanti." },
      { question: "Cosa porto per la camminata?", answer: "Porta acqua, protezione solare, cappello e scarpe con buona aderenza per il letto del fiume. Chiedi alla guida quale attrezzatura è inclusa." },
    ],
  },
};
