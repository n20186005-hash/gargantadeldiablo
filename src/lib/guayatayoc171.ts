import type { Locale } from '../i18n/config';

export const guayatayoc171Slug = 'laguna-de-guayatayoc-jujuy';
export const guayatayoc171Photo = '/nearby/laguna-de-guayatayoc-jujuy.jpg';
export const guayatayoc171PhotoSource = "https://commons.wikimedia.org/wiki/File:ORILLA_DE_LA_LAGUNA_DE_GUAYATAYOC-_RINCONADILLAS.jpg";
export const guayatayoc171Map = "https://mapcarta.com/es/20054612";
export const guayatayoc171Route = "https://www.argentina.gob.ar/node/434485";
export const guayatayoc171Province = "https://quebradaypuna.com.ar/que-recorrer/";
export const guayatayoc171Operator = "https://kbadeargentina.org/aica/IBA111";

interface LagoonCopy {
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

export const guayatayoc171Copy: Record<Locale, LagoonCopy> = {
  es: {
    name: "Laguna de Guayatayoc",
    title: "Laguna de Guayatayoc desde San Francisco de Alfarcito",
    description: "Planificá una salida de observación de aves con anfitriones de Alfarcito y ubicá la laguna antes de recorrer la Puna de Jujuy.",
    card: "Conocé la laguna altoandina con una salida de observación de aves desde Alfarcito.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "La laguna de Guayatayoc es un cuerpo de agua salada de la Puna jujeña, al norte de las Salinas Grandes. El nivel fluctúa y la orilla cambia. El turismo comunitario de San Francisco de Alfarcito incluye salidas para observar las aves de la laguna.",
    photoAlt: "Orilla de la laguna, con agua quieta que refleja los cerros.",
    photoNote: "Foto del 21 de enero de 2026. Orientación corregida y tamaño reducido.",
    directions: "Cómo organizar la visita",
    approach: "Tomá San Francisco de Alfarcito como punto de partida para consultar por la salida comunitaria. La asociación turística regional sitúa la laguna a unos 7 km del pueblo. Acordá con los anfitriones el lugar de encuentro y la orilla que se puede visitar ese día. El mapa ubica el cuerpo de agua.",
    map: "Abrir el mapa de la laguna",
    faq: "Preguntas frecuentes",
    nearby: "Punto de partida",
    nearbyName: "San Francisco de Alfarcito",
    sources: "Fuentes de la guía",
    routeSource: "Turismo comunitario, Argentina.gob.ar",
    provinceSource: "Asociación de Turismo Quebrada y Puna Jujeña",
    operatorSource: "Ficha de la laguna, Aves Argentinas",
    questions: [
      { question: "¿Dónde se organiza la salida?", answer: "En San Francisco de Alfarcito. Consultá por la salida de observación de aves y confirmá dónde encontrarte con los anfitriones antes de salir del pueblo." },
      { question: "¿La laguna y las Salinas Grandes son la misma parada?", answer: "Son dos lugares de la misma cuenca. La laguna queda al norte y se visita por el paisaje de la orilla y las aves." },
      { question: "¿El punto del mapa marca el acceso?", answer: "El punto identifica la laguna. La orilla útil y el acceso para ese día se acuerdan localmente." },
      { question: "¿Qué aves puedo encontrar?", answer: "En la laguna se registran aves acuáticas de la Puna, incluidos flamencos. El nivel de agua y la época influyen en lo que puedas ver. Llevá binoculares y observá a distancia." },
      { question: "¿Y si la orilla está seca o embarrada?", answer: "El nivel es variable y el terreno de acceso cambia. Confirmá el estado del camino de tierra y la posibilidad de acercarte con los anfitriones antes de emprender el recorrido." },
      { question: "¿Qué conviene llevar?", answer: "Agua, protección solar y abrigo para el viento. La laguna está a unos 3.400 m de altura. Reservá tiempo para caminar a tu ritmo." },
    ],
  },
  en: {
    name: "Laguna de Guayatayoc",
    title: "Laguna de Guayatayoc from San Francisco de Alfarcito",
    description: "Plan a birdwatching outing with hosts in Alfarcito and locate this seasonal salt lake in the Jujuy Puna.",
    card: "Plan a birdwatching outing to this highland lake from Alfarcito.",
    home: "Home",
    languages: "Guide languages",
    intro: "Laguna de Guayatayoc is a salt lake in the Jujuy Puna, north of Salinas Grandes. Water levels fluctuate and the shoreline changes. The community tourism offer in San Francisco de Alfarcito includes birdwatching outings to the lake.",
    photoAlt: "Hills reflected in still water at the edge of the lake.",
    photoNote: "Photo taken January 21, 2026. Orientation corrected and image resized.",
    directions: "Planning your visit",
    approach: "Start in San Francisco de Alfarcito and ask about the community outing. The regional tourism association places the lake about 7 km from the village. Confirm the meeting point and which part of the shore you can visit with your hosts. The map locates the lake itself.",
    map: "Open the lake map",
    faq: "Frequently asked questions",
    nearby: "Where to start",
    nearbyName: "San Francisco de Alfarcito",
    sources: "Guide sources",
    routeSource: "Community tourism, Argentina.gob.ar",
    provinceSource: "Quebrada and Puna tourism association",
    operatorSource: "Lake profile, Aves Argentinas",
    questions: [
      { question: "Where do I arrange the outing?", answer: "Ask in San Francisco de Alfarcito about a birdwatching outing and confirm where to meet your hosts before leaving the village." },
      { question: "Is this the same stop as Salinas Grandes?", answer: "They are separate places in one basin. Head north to Guayatayoc for its shoreline and birdlife." },
      { question: "Does the map pin mark the entrance?", answer: "The pin identifies the lake. Ask locally which approach and part of the shore are suitable that day." },
      { question: "What birds might I see?", answer: "Highland waterbirds, including flamingos, have been recorded here. Sightings vary with water levels and the season. Take binoculars and watch from a distance." },
      { question: "What if the shore is dry or muddy?", answer: "Water levels and ground conditions change. Ask your hosts about the dirt road and how close you can get before setting out." },
      { question: "What should I bring?", answer: "Bring water, sun protection and a layer for the wind. The lake sits at about 3,400 metres, so allow time to walk at your own pace." },
    ],
  },
  zh: {
    name: "瓜亚塔约克盐湖",
    title: "瓜亚塔约克盐湖｜从圣弗朗西斯科德阿尔法西托出发",
    description: "从阿尔法西托了解社区观鸟行程，确认瓜亚塔约克盐湖的位置、湖岸条件和会合方式。",
    card: "从阿尔法西托安排高原盐湖观鸟行程。",
    home: "首页",
    languages: "本指南的其他语言",
    intro: "瓜亚塔约克盐湖位于胡胡伊省普纳高原，在萨利纳斯格兰德斯大盐原以北。湖面随水位涨落，岸线也会变化。圣弗朗西斯科德阿尔法西托的社区旅游项目包含盐湖观鸟。",
    photoAlt: "静水倒映山丘的瓜亚塔约克湖岸。",
    photoNote: "拍摄于 2026 年 1 月 21 日。已校正方向并缩小尺寸。",
    directions: "怎样安排到访",
    approach: "以圣弗朗西斯科德阿尔法西托为出发地，咨询社区的观鸟行程。地区旅游协会资料显示，盐湖距村子约 7 公里。先和当地接待方确认会合地点及当天可到的湖岸。地图标的是湖体位置。",
    map: "打开盐湖地图",
    faq: "常见问题",
    nearby: "行程出发地",
    nearbyName: "圣弗朗西斯科德阿尔法西托",
    sources: "资料来源",
    routeSource: "阿根廷政府社区旅游资料",
    provinceSource: "克夫拉达与普纳地区旅游协会",
    operatorSource: "阿根廷鸟类协会湖区资料",
    questions: [
      { question: "在哪里安排观鸟行程？", answer: "在圣弗朗西斯科德阿尔法西托咨询社区观鸟，离村前和接待方确认会合地点。" },
      { question: "这里和萨利纳斯格兰德斯大盐原是同一站吗？", answer: "两地同属一个盆地，但游览地点不同。瓜亚塔约克盐湖在北侧，适合看湖岸景观和鸟类。" },
      { question: "地图标记是湖岸入口吗？", answer: "标记用于辨认湖体。当天走哪条路、能到哪段湖岸，要向当地接待方确认。" },
      { question: "有哪些鸟可以看？", answer: "湖区记录过火烈鸟等高原水鸟。能见到什么取决于季节和水位，可以带双筒望远镜，在远处观察。" },
      { question: "遇到湖床干涸或湖岸泥泞怎么办？", answer: "湖水和路况会变。出发前先问接待方土路是否可走、当天能接近到哪里。" },
      { question: "应当准备什么？", answer: "带水、防晒用品和防风衣。湖区海拔约 3,400 米，给自己留出按舒适速度步行的时间。" },
    ],
  },
  it: {
    name: "Laguna de Guayatayoc",
    title: "Laguna de Guayatayoc da San Francisco de Alfarcito",
    description: "Organizza un’uscita di osservazione degli uccelli con gli abitanti di Alfarcito e individua il lago salato della Puna di Jujuy.",
    card: "Organizza un’uscita di osservazione degli uccelli da Alfarcito.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "La Laguna de Guayatayoc è un lago salato della Puna di Jujuy, a nord delle Salinas Grandes. Il livello dell’acqua varia e la riva cambia. Le attività di turismo comunitario a San Francisco de Alfarcito includono uscite per osservare gli uccelli alla laguna.",
    photoAlt: "Colline riflesse nell’acqua ferma lungo la riva della laguna.",
    photoNote: "Foto del 21 gennaio 2026, con orientamento corretto e dimensioni ridotte.",
    directions: "Come organizzare la visita",
    approach: "Parti da San Francisco de Alfarcito e informati sull’uscita comunitaria. Secondo l’associazione turistica regionale la laguna dista circa 7 km dal paese. Concorda con gli ospitanti il punto d’incontro e quale tratto della riva è raggiungibile quel giorno. La mappa individua lo specchio d’acqua.",
    map: "Apri la mappa della laguna",
    faq: "Domande frequenti",
    nearby: "Punto di partenza",
    nearbyName: "San Francisco de Alfarcito",
    sources: "Fonti della guida",
    routeSource: "Turismo comunitario, Argentina.gob.ar",
    provinceSource: "Associazione turistica Quebrada e Puna",
    operatorSource: "Scheda della laguna, Aves Argentinas",
    questions: [
      { question: "Dove si organizza l’uscita?", answer: "A San Francisco de Alfarcito. Chiedi dell’uscita per osservare gli uccelli e verifica il punto d’incontro prima di lasciare il paese." },
      { question: "È la stessa tappa delle Salinas Grandes?", answer: "Sono due destinazioni nello stesso bacino. La laguna si trova a nord e si visita per il paesaggio della riva e gli uccelli." },
      { question: "Il punto sulla mappa indica l’accesso?", answer: "Il punto identifica la laguna. Per sapere da dove arrivare e quale riva raggiungere, chiedi agli ospitanti." },
      { question: "Quali uccelli potrei vedere?", answer: "Qui sono stati osservati uccelli acquatici d’alta quota, tra cui i fenicotteri. Gli avvistamenti variano con il livello dell’acqua e la stagione. Usa il binocolo e osserva a distanza." },
      { question: "E se la riva è asciutta o fangosa?", answer: "Il livello dell’acqua e il terreno cambiano. Verifica con gli ospitanti la percorribilità della strada sterrata e fin dove puoi arrivare." },
      { question: "Che cosa conviene portare?", answer: "Acqua, protezione solare e una giacca per il vento. La laguna è a circa 3.400 metri di quota. Prevedi il tempo per camminare al tuo ritmo." },
    ],
  },
};
