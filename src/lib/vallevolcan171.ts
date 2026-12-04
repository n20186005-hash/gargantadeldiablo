import type { Locale } from '../i18n/config';

export const vallevolcan171Slug = 'iglesia-virgen-del-valle-volcan';
export const vallevolcan171Photo = '/nearby/iglesia-virgen-del-valle-volcan.jpg';
export const vallevolcan171PhotoSource = "https://commons.wikimedia.org/wiki/File:Iglesia_Virgen_del_Valle,_Volcan,_Jujuy.jpg";
export const vallevolcan171Map = "https://maps.google.com/?cid=1437434357842206746";
export const vallevolcan171Route = "https://casadejujuy.jujuy.gob.ar/2020/07/24/serie-a-jujuy-siempre-se-vuelve-cap-8/";
export const vallevolcan171Province = "https://prensa.jujuy.gob.ar/tren-solar/gran-lanzamiento-pesebre-las-estaciones-del-tren-solar-n122284";
export const vallevolcan171Operator = "https://fi-repositorio.github.io/Volcan-Riesgo-GRD/";

interface ChurchCopy {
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

export const vallevolcan171Copy: Record<Locale, ChurchCopy> = {
  es: {
    name: "Iglesia Virgen del Valle de Volcán",
    title: "Iglesia Virgen del Valle en Volcán: visita desde la Plaza 3 de Abril",
    description: "Ubicá la iglesia de Volcán frente a la Plaza 3 de Abril y organizá una parada para ver su fachada y sus dos campanarios.",
    card: "Mirá los dos campanarios de la iglesia desde la Plaza 3 de Abril.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "La Iglesia Virgen del Valle está frente a la Plaza 3 de Abril, en el pueblo de Volcán. Su fachada blanca y sus dos campanarios enmarcan la entrada. Es un templo en uso y un punto de referencia de las celebraciones patronales del pueblo.",
    photoAlt: "Fachada blanca de la iglesia, con dos campanarios y escalones frente a la puerta.",
    photoNote: "Foto del 12 de junio de 2026, reducida de tamaño.",
    directions: "Cómo visitar la iglesia",
    approach: "Desde la RN 9, entrá al pueblo de Volcán y buscá la Plaza 3 de Abril. Podés ver la fachada desde el espacio público de la plaza y la calle. Para entrar o asistir a una celebración, consultá los horarios que anuncie la iglesia.",
    map: "Abrir el mapa de la iglesia",
    faq: "Preguntas frecuentes",
    nearby: "Otra parada en Volcán",
    nearbyName: "Estación del Tren Solar de Volcán",
    sources: "Fuentes de la guía",
    routeSource: "Paseo por Volcán, Casa de Jujuy",
    provinceSource: "Iglesia Virgen del Valle, Gobierno de Jujuy",
    operatorSource: "Mapa de equipamiento urbano de Volcán",
    questions: [
      { question: "¿Dónde queda la iglesia?", answer: "En Volcán, departamento de Tumbaya, frente a la Plaza 3 de Abril. El enlace del mapa lleva al templo." },
      { question: "¿Qué se puede ver desde afuera?", answer: "La fachada blanca, los dos campanarios y la imagen sobre la puerta se distinguen desde la plaza." },
      { question: "¿Hay horarios fijos para entrar?", answer: "La visita exterior se hace desde la plaza. Para entrar, confirmá con la iglesia los horarios de apertura o de culto." },
      { question: "¿Hay escalones en el acceso principal?", answer: "Sí, el frente tiene escalones. Si necesitás un acceso sin escalones para entrar, preguntá al personal de la iglesia." },
      { question: "¿Qué hago si hay misa o una procesión?", answer: "Dejá libre el acceso, mantené el silencio y consultá antes de fotografiar una ceremonia." },
      { question: "¿Puedo combinar la iglesia con la estación?", answer: "Sí. Son dos puntos distintos dentro de Volcán. Usá el mapa de la iglesia para llegar a la plaza y la guía de la estación para planificar el tramo del tren." },
    ],
  },
  en: {
    name: "Virgen del Valle Church in Volcán",
    title: "Virgen del Valle Church in Volcán: visiting from Plaza 3 de Abril",
    description: "Find the church opposite Plaza 3 de Abril in Volcán and plan a stop to see its white front and two bell towers.",
    card: "See the church’s twin bell towers from Plaza 3 de Abril.",
    home: "Home",
    languages: "Guide languages",
    intro: "Virgen del Valle Church stands opposite Plaza 3 de Abril in the village of Volcán. Two bell towers frame its white front. The church is in active use and is a landmark for the village’s patron saint celebrations.",
    photoAlt: "White church front, two bell towers and steps leading to the door.",
    photoNote: "Photo taken on June 12, 2026. Image resized.",
    directions: "Planning your visit",
    approach: "Leave RN 9 for the village of Volcán and find Plaza 3 de Abril. You can see the church front from the public square and street. For an indoor visit or a service, check the hours posted by the church.",
    map: "Open the church map",
    faq: "Frequently asked questions",
    nearby: "Another stop in Volcán",
    nearbyName: "Volcán Solar Train station",
    sources: "Guide sources",
    routeSource: "Volcán walking route, Casa de Jujuy",
    provinceSource: "Virgen del Valle Church, Jujuy government",
    operatorSource: "Map of public facilities in Volcán",
    questions: [
      { question: "Where is the church?", answer: "It is opposite Plaza 3 de Abril in Volcán, in the Tumbaya department. The map link marks the church." },
      { question: "What can I see from outside?", answer: "From the square you can see the white front, the twin bell towers and the figure above the doorway." },
      { question: "Are there set hours for going inside?", answer: "You can view the exterior from the square. Check the church’s posted opening or service times before planning to enter." },
      { question: "Are there steps at the main entrance?", answer: "Yes. If you need step-free access to the interior, ask the church staff about available access." },
      { question: "What if there is a service or procession?", answer: "Keep the entrance clear, speak quietly and ask before photographing a ceremony." },
      { question: "Can I pair this stop with the train station?", answer: "Yes. They are separate locations in Volcán. Use the church map to find the square and the station guide to plan the train portion of your trip." },
    ],
  },
  zh: {
    name: "沃尔坎山谷圣母教堂",
    title: "沃尔坎山谷圣母教堂｜从四月三日广场参观",
    description: "确认沃尔坎山谷圣母教堂的位置，从四月三日广场看白色正面和两座钟楼。",
    card: "从四月三日广场看山谷圣母教堂的双钟楼。",
    home: "首页",
    languages: "本指南的其他语言",
    intro: "山谷圣母教堂位于沃尔坎镇四月三日广场对面。白色正面两侧各有一座钟楼。教堂仍用于礼拜，也是镇上主保节庆的地标。",
    photoAlt: "教堂白色正面、两座钟楼及入口前的台阶。",
    photoNote: "拍摄于 2026 年 6 月 12 日，已缩小尺寸。",
    directions: "怎样参观",
    approach: "从 9 号国道进入沃尔坎镇后，找四月三日广场。站在公共广场或街道就能看教堂正面。如想进入或参加礼拜，先看教堂公布的时间。",
    map: "打开教堂地图",
    faq: "常见问题",
    nearby: "沃尔坎镇另一站",
    nearbyName: "沃尔坎太阳能列车站",
    sources: "资料来源",
    routeSource: "胡胡伊省驻外机构的沃尔坎步行游览介绍",
    provinceSource: "胡胡伊省政府的教堂活动资料",
    operatorSource: "沃尔坎公共设施地图",
    questions: [
      { question: "教堂在哪里？", answer: "在胡胡伊省通巴亚县沃尔坎镇，四月三日广场对面。地图链接标的是教堂。" },
      { question: "在外面能看到什么？", answer: "从广场可看到白色正面、成对的钟楼和门上方的造像。" },
      { question: "可以按固定时间进教堂吗？", answer: "看外观可从广场进行。想进门时，先确认教堂公布的开放或礼拜时间。" },
      { question: "正门有台阶吗？", answer: "有。如果需要无台阶进入室内，先向教堂工作人员确认可用入口。" },
      { question: "遇到弥撒或游行怎么办？", answer: "留出通道，保持安静。拍摄仪式前，先征得同意。" },
      { question: "可以和火车站一起安排吗？", answer: "可以，两处都在沃尔坎镇，各有位置。到教堂用这里的地图，搭车部分另看车站指南。" },
    ],
  },
  it: {
    name: "Chiesa della Virgen del Valle a Volcán",
    title: "Chiesa della Virgen del Valle a Volcán: visita da Plaza 3 de Abril",
    description: "Individua la chiesa di fronte a Plaza 3 de Abril e organizza una sosta per vedere la facciata bianca e i due campanili.",
    card: "Osserva i due campanili della chiesa da Plaza 3 de Abril.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "La chiesa della Virgen del Valle si trova di fronte a Plaza 3 de Abril, nel borgo di Volcán. Due campanili incorniciano la facciata bianca. La chiesa è in uso ed è un punto di riferimento per le feste patronali del paese.",
    photoAlt: "Facciata bianca della chiesa, due campanili e gradini davanti al portone.",
    photoNote: "Foto del 12 giugno 2026, ridotta di dimensioni.",
    directions: "Come visitare la chiesa",
    approach: "Dalla RN 9 entra nell’abitato di Volcán e cerca Plaza 3 de Abril. Puoi vedere la facciata dalla piazza pubblica e dalla strada. Per entrare o partecipare a una funzione, consulta gli orari pubblicati dalla chiesa.",
    map: "Apri la mappa della chiesa",
    faq: "Domande frequenti",
    nearby: "Un’altra tappa a Volcán",
    nearbyName: "Stazione del Treno Solare di Volcán",
    sources: "Fonti della guida",
    routeSource: "Passeggiata a Volcán, Casa de Jujuy",
    provinceSource: "Chiesa della Virgen del Valle, Governo di Jujuy",
    operatorSource: "Mappa dei servizi pubblici di Volcán",
    questions: [
      { question: "Dove si trova la chiesa?", answer: "A Volcán, nel dipartimento di Tumbaya, di fronte a Plaza 3 de Abril. Il collegamento alla mappa indica la chiesa." },
      { question: "Che cosa si vede dall’esterno?", answer: "Dalla piazza si distinguono la facciata bianca, i due campanili e la figura sopra il portone." },
      { question: "Ci sono orari fissi per entrare?", answer: "Puoi vedere l’esterno dalla piazza. Prima di entrare verifica gli orari di apertura o delle funzioni esposti dalla chiesa." },
      { question: "Ci sono gradini all’ingresso principale?", answer: "Sì. Se ti serve un ingresso senza gradini, verifica con il personale della chiesa quali accessi sono disponibili." },
      { question: "Come comportarsi durante una funzione o una processione?", answer: "Lascia libero il passaggio, parla a bassa voce e chiedi il permesso prima di fotografare una cerimonia." },
      { question: "Posso abbinare la visita alla stazione?", answer: "Sì. Sono due punti distinti a Volcán. Usa la mappa della chiesa per arrivare in piazza e la guida della stazione per organizzare il viaggio in treno." },
    ],
  },
};
