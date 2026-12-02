import type { Locale } from '../i18n/config';

export const cieneguillasSlug = 'pueblo-de-cieneguillas-jujuy';
export const cieneguillasPhoto = '/nearby/pueblo-de-cieneguillas-jujuy.jpg';
export const cieneguillasPhotoSource = 'https://commons.wikimedia.org/wiki/File:Cieneguillas.jpg';
export const cieneguillasMap = 'https://mapcarta.com/es/20067862';
export const cieneguillasNational = 'https://culturayturismo.jujuy.gob.ar/2019/02/06/arte-publico-en-cieneguillas/';
export const cieneguillasRoute = 'https://www.argentina.gob.ar/parquesnacionales/region-noroeste/monumento-natural-laguna-de-los-pozuelos/horarios-como-llegar';
export const cieneguillasWalk = 'https://prensa.jujuy.gob.ar/cieneguillas/cieneguillas-honra-la-virgen-la-candelaria-n31139';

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
  questions: { question: string; answer: string }[];
  nearby: string;
  sources: string;
  nationalSource: string;
  communitySource: string;
  routeSource: string;
  walkSource: string;
}

export const cieneguillasCommunity = 'https://culturayturismo.jujuy.gob.ar/2026/01/29/cultura-en-7-dias-entre-el-fervor-de-la-candelaria-y-los-ablandes-de-carnaval/';

export const cieneguillasCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de Cieneguillas",
    title: "Cieneguillas, Jujuy | Plaza y paseo por el pueblo",
    description: "Llegá desde La Quiaca por la RN 40 y prepará una parada a pie en la plaza de Cieneguillas, en la Puna jujeña.",
    card: "Ubicá la plaza central y prepará una parada en Cieneguillas.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "Cieneguillas es un pueblo de la Puna en el departamento Santa Catalina. La plaza central y las calles públicas cercanas dan un punto de partida para una parada corta entre La Quiaca y el desvío hacia los Pozuelos.",
    photoAlt: "Cartel de bienvenida de Cieneguillas con el paisaje abierto de la Puna al fondo",
    photoNote: "Foto del 28 de mayo de 2026, redimensionada",
    directions: "Cómo llegar a Cieneguillas",
    approach: "Desde La Quiaca, seguí la RN 40 hacia el oeste. En el mapa, elegí la localidad de Cieneguillas, departamento Santa Catalina. Una vez en el pueblo, buscá la plaza central y usá la esquina de Independencia y 25 de Mayo como otra referencia.",
    map: "Abrir el mapa del pueblo",
    faq: "Preguntas para preparar la parada",
    nearby: "Otra parada en la Puna",
    sources: "Fuentes para preparar la visita",
    routeSource: "Parques Nacionales · RN 40 y acceso separado a Los Pozuelos",
    walkSource: "Gobierno de Jujuy · Plaza central y fiestas patronales",
    nationalSource: "Turismo de Jujuy · Mural de la entrada al pueblo",
    communitySource: "Cultura y Turismo de Jujuy · Agenda de la Candelaria de 2026",
    questions: [
      { question: "¿Qué Cieneguillas pongo en el mapa?", answer: "Elegí Cieneguillas, departamento Santa Catalina, al oeste de La Quiaca. El paraje homónimo de Maimará queda en la Quebrada de Humahuaca." },
      { question: "¿Dónde empiezo un paseo corto?", answer: "Buscá la plaza central y recorré las calles públicas cercanas. La Municipalidad, en Independencia y 25 de Mayo, sirve como referencia adicional." },
      { question: "¿Qué obra de arte se instaló a la entrada?", answer: "En 2019 se instaló «Cieneguillas, sueños de alas y trabajo» de Diego Tarcaya, un mural de cemento coloreado sobre la identidad y el trabajo local. Su estado actual no está confirmado." },
      { question: "¿Dónde consulto la fiesta de la Candelaria?", answer: "La agenda cultural de Jujuy anunció para el 2 de febrero de 2026 danzas de cuartos y actos protocolares. Consultá el programa del año de tu viaje para saber qué se hará y dónde." },
      { question: "¿Puedo entrar a la iglesia de la Candelaria?", answer: "La provincia documenta celebraciones religiosas en el pueblo. Para una visita fuera de fiesta, usá la iglesia como referencia exterior y confirmá en el pueblo si abre." },
      { question: "¿Cómo distingo la parada en el pueblo del acceso a la laguna?", answer: "El punto del pueblo lleva a Cieneguillas. Para la laguna, Parques Nacionales indica seguir al sur por la RP 87 hasta la RP 7 y continuar a la Seccional Río Cincel. Consultá los avisos del área protegida para esa visita aparte." },
    ],
  },
  en: {
    name: "Cieneguillas Village",
    title: "Cieneguillas, Jujuy | Village square and short walk",
    description: "Follow National Route 40 from La Quiaca and plan a short walk around the central square of Cieneguillas in the Jujuy Puna.",
    card: "Find the central square and plan a short stop in Cieneguillas.",
    home: "Home",
    languages: "Languages",
    intro: "Cieneguillas is a Puna village in the Santa Catalina department. The central square and surrounding public streets are a starting point for a short stop between La Quiaca and the turn-off towards Los Pozuelos.",
    photoAlt: "Cieneguillas welcome sign with open Puna landscape behind it",
    photoNote: "Photographed 28 May 2026, resized",
    directions: "Getting to Cieneguillas",
    approach: "From La Quiaca, follow National Route 40 west. Choose the Cieneguillas village pin in the Santa Catalina department. Once there, look for the central square and use the corner of Independencia and 25 de Mayo as another landmark.",
    map: "Open the village map",
    faq: "Planning your stop",
    nearby: "Another stop in the Puna",
    sources: "Sources for planning a visit",
    routeSource: "Argentina National Parks · Route 40 and separate access to Los Pozuelos",
    walkSource: "Government of Jujuy · Central square and patron saint festivities",
    nationalSource: "Jujuy Tourism · Mural at the village entrance",
    communitySource: "Jujuy Culture and Tourism · 2026 Candelaria programme",
    questions: [
      { question: "Which Cieneguillas should I choose on the map?", answer: "Choose Cieneguillas in the Santa Catalina department, west of La Quiaca. The settlement of the same name near Maimará is in the Quebrada de Humahuaca." },
      { question: "Where should I start a short walk?", answer: "Start at the central square and follow the surrounding public streets. The municipal building at Independencia and 25 de Mayo is another landmark." },
      { question: "What artwork was installed at the village entrance?", answer: "In 2019 Diego Tarcaya installed Cieneguillas, sueños de alas y trabajo, a coloured cement mural about local identity and work. Its current condition has yet to be confirmed." },
      { question: "Where can I check the Candelaria festivities?", answer: "Jujuy’s cultural calendar listed traditional dances and civic ceremonies for 2 February 2026. Check the calendar for your travel year for the programme and venues." },
      { question: "Can I visit the Candelaria church inside?", answer: "The province records religious celebrations in the village. Outside festival dates, use the church as an outdoor landmark and ask locally about opening." },
      { question: "How do I distinguish the village stop from the lake entrance?", answer: "The village pin takes you to Cieneguillas. To reach the lake, National Parks directs visitors south on Provincial Route 87 to Route 7, then on to the Río Cincel ranger station. Check the protected area’s notices for that separate visit." },
    ],
  },
  zh: {
    name: "西耶内吉利亚斯村",
    title: "胡胡伊省西耶内吉利亚斯村｜中心广场与短程步行",
    description: "从拉基亚卡沿 40 号国道前往西耶内吉利亚斯，在普纳高原村落的中心广场一带步行。",
    card: "找到中心广场，安排在西耶内吉利亚斯村短暂停留。",
    home: "首页",
    languages: "语言",
    intro: "西耶内吉利亚斯是胡胡伊省圣卡塔利娜县的普纳村落。从拉基亚卡往波苏埃洛斯湖方向走，可以在这里短暂停留，沿中心广场和邻近的公共街道步行。",
    photoAlt: "西耶内吉利亚斯村口的欢迎牌，远处是开阔的普纳高原",
    photoNote: "拍摄于 2026 年 5 月 28 日，已缩放",
    directions: "怎么到西耶内吉利亚斯村",
    approach: "从拉基亚卡沿 40 号国道向西。地图上选择圣卡塔利娜县的 Cieneguillas 村落点。进村后找中心广场，也可用 Independencia 街和 25 de Mayo 街的交叉口定位。",
    map: "打开村落地图",
    faq: "停留常见问题",
    nearby: "普纳高原的另一站",
    sources: "参观资料来源",
    routeSource: "阿根廷国家公园管理局｜40 号国道与波苏埃洛斯湖入口",
    walkSource: "胡胡伊省政府｜中心广场与主保节",
    nationalSource: "胡胡伊省旅游部门｜村口壁画",
    communitySource: "胡胡伊省文化旅游厅｜2026 年圣烛节活动",
    questions: [
      { question: "地图上该选哪个 Cieneguillas？", answer: "选拉基亚卡以西、圣卡塔利娜县的 Cieneguillas。迈马拉附近的同名聚落在乌马瓦卡峡谷。" },
      { question: "短程步行从哪里开始？", answer: "从中心广场出发，沿邻近的公共街道走。Independencia 街与 25 de Mayo 街交叉口的市政办公楼也可作为参照。" },
      { question: "村口安装过什么公共艺术作品？", answer: "2019 年，Diego Tarcaya 在村口创作了彩色水泥壁画《Cieneguillas, sueños de alas y trabajo》，主题是当地人的身份和劳作。壁画的现况尚未确认。" },
      { question: "去哪里查圣烛节活动？", answer: "胡胡伊省文化日历曾公布 2026 年 2 月 2 日的传统舞蹈及仪式。请查出行当年的日程，确认活动内容和场地。" },
      { question: "可以进入圣烛节教堂参观吗？", answer: "省方资料记载了村里的宗教庆典。若在节庆之外到访，可把教堂外观作为参照，并在当地确认是否开放。" },
      { question: "村落停留和湖区入口怎么区分？", answer: "村落地图点指向 Cieneguillas。去湖区时，国家公园管理局指引经 87 号省道向南接 7 号省道，再到 Río Cincel 护林站。另行查看保护区的参观公告。" },
    ],
  },
  it: {
    name: "Borgo di Cieneguillas",
    title: "Cieneguillas, Jujuy | Piazza e passeggiata nel borgo",
    description: "Segui la Ruta Nacional 40 da La Quiaca e organizza una breve passeggiata nella piazza centrale di Cieneguillas, nella Puna.",
    card: "Trova la piazza centrale e prepara una breve sosta a Cieneguillas.",
    home: "Pagina iniziale",
    languages: "Lingue",
    intro: "Cieneguillas è un borgo della Puna nel dipartimento di Santa Catalina. La piazza centrale e le strade pubbliche vicine sono il punto di partenza per una breve sosta tra La Quiaca e il bivio verso Los Pozuelos.",
    photoAlt: "Cartello di benvenuto di Cieneguillas con il paesaggio aperto della Puna sullo sfondo",
    photoNote: "Foto del 28 maggio 2026, ridimensionata",
    directions: "Come arrivare a Cieneguillas",
    approach: "Da La Quiaca segui la Ruta Nacional 40 verso ovest. Scegli sulla mappa la località di Cieneguillas nel dipartimento di Santa Catalina. Una volta in paese, cerca la piazza centrale e usa l’incrocio tra Independencia e 25 de Mayo come altro riferimento.",
    map: "Apri la mappa del borgo",
    faq: "Come organizzare la sosta",
    nearby: "Un’altra tappa nella Puna",
    sources: "Fonti per organizzare la visita",
    routeSource: "Parchi nazionali argentini · Ruta 40 e accesso a Los Pozuelos",
    walkSource: "Governo di Jujuy · Piazza centrale e festa patronale",
    nationalSource: "Turismo di Jujuy · Murale all’ingresso del borgo",
    communitySource: "Cultura e Turismo di Jujuy · Programma della Candelaria 2026",
    questions: [
      { question: "Quale Cieneguillas devo scegliere sulla mappa?", answer: "Scegli Cieneguillas nel dipartimento di Santa Catalina, a ovest di La Quiaca. La località omonima vicino a Maimará si trova nella Quebrada de Humahuaca." },
      { question: "Da dove parto per una breve passeggiata?", answer: "Parti dalla piazza centrale e percorri le strade pubbliche vicine. Il municipio all’incrocio tra Independencia e 25 de Mayo è un altro riferimento." },
      { question: "Quale opera è stata realizzata all’ingresso del borgo?", answer: "Nel 2019 Diego Tarcaya ha realizzato Cieneguillas, sueños de alas y trabajo, un murale in cemento colorato dedicato all’identità e al lavoro della comunità. Il suo stato attuale resta da verificare." },
      { question: "Dove trovo il programma della Candelaria?", answer: "Il calendario culturale di Jujuy annunciava danze tradizionali e cerimonie per il 2 febbraio 2026. Consulta il programma dell’anno in cui viaggi per conoscere luoghi e attività." },
      { question: "Si può entrare nella chiesa della Candelaria?", answer: "La provincia documenta celebrazioni religiose nel borgo. Fuori dai giorni di festa, usa la chiesa come riferimento esterno e informati in paese sull’apertura." },
      { question: "Come distinguo il borgo dall’accesso alla laguna?", answer: "Il punto del borgo conduce a Cieneguillas. Per la laguna, l’ente dei parchi nazionali indica di proseguire verso sud sulla Ruta Provincial 87 fino alla 7 e poi alla stazione dei guardaparco di Río Cincel. Verifica gli avvisi del parco per quella visita." },
    ],
  },
};
