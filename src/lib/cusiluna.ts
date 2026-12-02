import type { Locale } from '../i18n/config';

export const cusilunaSlug = 'valle-de-la-luna-cusi-cusi';
export const cusilunaPhoto = '/nearby/valle-de-la-luna-cusi-cusi.jpg';
export const cusilunaPhotoSource = 'https://www.argentina.gob.ar/sites/default/files/1_2_jujuy_puna_norte_cusi_cusi_valle_de_la_luna_canon_mk_iv_39-2_web.jpg';
export const cusilunaMap = 'https://www.google.com/maps/place/Mirador+Valle+de+la+Luna/@-22.3544369,-66.4689382,794m/data=!3m2!1e3!4b1!4m6!3m5!1s0x9403d7dc12d9395f:0x9836442837d9780f!8m2!3d-22.3544369!4d-66.4689382!16s%2Fg%2F11vdbz8wk9';
export const cusilunaValleyMap = 'https://mapcarta.com/es/W320510570';
export const cusilunaNationalTourism = 'https://www.argentina.gob.ar/viaja-por-argentina/que-hacer/viajar-al-valle-de-la-luna-jujeno';
export const cusilunaVisitArgentina = 'https://www.argentina.travel/actividades/valle-de-la-luna-de-cusi-cusi';
export const cusilunaRoadStatus = 'https://www.argentina.gob.ar/transporte/vialidad-nacional/estado-de-rutas';

interface ValleyCopy {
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
  valleyMap: string;
  faq: string;
  questions: { question: string; answer: string }[];
  nearby: string;
  sources: string;
  nationalTourismSource: string;
  visitArgentinaSource: string;
  roadStatusSource: string;
}

export const cusilunaCopy: Record<Locale, ValleyCopy> = {
  es: {
    name: 'Valle de la Luna de Cusi Cusi',
    title: 'Valle de la Luna de Cusi Cusi, Jujuy: mirador y caminatas',
    description: 'Ubicá el mirador del Valle de la Luna jujeño y prepará una caminata con guía local en la Puna.',
    card: 'Encontrá el mirador junto a la RN 40 y organizá una caminata en el Valle de la Luna jujeño.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'En el Valle de la Luna de Cusi Cusi, también llamado Valle de Marte, la erosión dejó al descubierto laderas rojas y franjas claras. Desde el borde del valle se ven los farallones y las quebradas de este paisaje de la Puna jujeña.',
    photoAlt: 'Farallones rojizos y laderas con franjas claras en el Valle de la Luna de Cusi Cusi',
    photoNote: 'Foto de enero de 2021, redimensionada',
    directions: 'Cómo llegar al mirador',
    approach: 'El valle queda junto a la RN 40, unos 5 km al sudeste del pueblo de Cusi Cusi. Para una primera visita, usá el marcador del mirador. El segundo mapa muestra la ubicación del valle.',
    map: 'Abrir el mapa del mirador',
    valleyMap: 'Ver la ubicación del valle',
    faq: 'Preguntas para organizar la visita',
    questions: [
      { question: '¿Valle de la Luna y Valle de Marte son dos destinos?', answer: 'Son dos nombres de esta misma formación cerca de Cusi Cusi. Al buscarla, agregá “Cusi Cusi, Jujuy” para distinguirla de otros sitios llamados Valle de la Luna.' },
      { question: '¿Qué puedo ver en una parada breve?', answer: 'Desde el mirador se distinguen farallones rojizos, domos y capas claras esculpidas por la erosión. Podés fotografiar las formas desde el borde habilitado.' },
      { question: '¿Cómo organizo una caminata dentro del valle?', answer: 'Consultá con un guía local de Cusi Cusi qué sendero está habilitado, dónde empezar y cuánto tiempo requiere el regreso. El marcador del mirador sirve para orientarte antes de acordar la bajada.' },
      { question: '¿Qué llevo para caminar a esa altura?', answer: 'Visit Argentina sitúa el valle a unos 3.770 m y recomienda abrigo, protección solar y calzado adecuado. Llevá agua, sombrero y lentes de sol. Para una visita breve podés empezar por el mirador.' },
      { question: '¿Puedo organizar la visita sin auto?', answer: 'Visit Argentina indica que hay transporte público desde La Quiaca y Abra Pampa hacia Cusi Cusi. Consultá el servicio y el regreso para tu fecha. Acordá aparte cómo llegar del pueblo al mirador.' },
      { question: '¿Qué confirmo antes de salir por la RN 40?', answer: 'Consultá el estado de la ruta y de los accesos a Cusi Cusi. Si vas a caminar, preguntá al guía por el estado del sendero y acordá si harás solo el mirador o también el descenso.' },
    ],
    nearby: 'Otra parada si salís desde La Quiaca',
    sources: 'Fuentes para la visita',
    nationalTourismSource: 'Argentina.gob.ar: Valle de la Luna jujeño',
    visitArgentinaSource: 'Visit Argentina: acceso y preparación',
    roadStatusSource: 'Vialidad Nacional: estado de rutas',
  },
  en: {
    name: 'Moon Valley in Cusi Cusi',
    title: 'Moon Valley in Cusi Cusi, Jujuy: viewpoint and walks',
    description: 'Find the Moon Valley viewpoint in Jujuy and plan a walk with a local guide in the Puna highlands.',
    card: 'Find the viewpoint by National Route 40 and plan a walk in Jujuy’s Moon Valley.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Erosion has exposed red slopes and pale bands at Moon Valley in Cusi Cusi, also called Mars Valley. From the rim you can see the cliffs and gullies of this landscape in Jujuy’s Puna highlands.',
    photoAlt: 'Red cliffs and pale bands of rock in Moon Valley near Cusi Cusi',
    photoNote: 'Photographed in January 2021, resized',
    directions: 'Getting to the viewpoint',
    approach: 'The valley lies by National Route 40, about 5 km southeast of the village of Cusi Cusi. For a first visit, use the viewpoint pin. The second map locates the valley.',
    map: 'Open the viewpoint on the map',
    valleyMap: 'See where the valley lies',
    faq: 'Planning your visit',
    questions: [
      { question: 'Are Moon Valley and Mars Valley two different places?', answer: 'Both names refer to the same formation near Cusi Cusi. Include “Cusi Cusi, Jujuy” in your search to distinguish it from other places named Moon Valley.' },
      { question: 'What can I see during a short stop?', answer: 'The viewpoint overlooks red cliffs, rounded formations and pale layers shaped by erosion. You can photograph them from the designated viewing area.' },
      { question: 'How do I arrange a walk into the valley?', answer: 'Ask a local guide in Cusi Cusi which path is available, where to start and how much time to allow for the return. Use the viewpoint pin to get oriented before arranging the descent.' },
      { question: 'What should I bring for walking at this altitude?', answer: 'Visit Argentina places the valley at about 3,770 metres and recommends warm layers, sun protection and suitable footwear. Take water, a hat and sunglasses. For a short visit, start at the viewpoint.' },
      { question: 'Can I make the trip without a car?', answer: 'Visit Argentina lists public transport to Cusi Cusi from La Quiaca and Abra Pampa. Check the service and return for your travel date. Arrange the onward ride from the village to the viewpoint separately.' },
      { question: 'What should I check before driving Route 40?', answer: 'Check road conditions and the approaches to Cusi Cusi. If you plan to walk, ask your guide about trail conditions and agree on a viewpoint visit or a descent.' },
    ],
    nearby: 'Another stop if you travel from La Quiaca',
    sources: 'Visitor sources',
    nationalTourismSource: 'Argentina.gob.ar: Moon Valley in Jujuy',
    visitArgentinaSource: 'Visit Argentina: getting there and what to bring',
    roadStatusSource: 'National road authority: road status',
  },
  zh: {
    name: '库西库西月亮谷',
    title: '胡胡伊库西库西月亮谷｜观景点和徒步',
    description: '查找胡胡伊省库西库西月亮谷的观景点，了解当地向导、下谷徒步和返程安排。',
    card: '找到 40 号国道旁的月亮谷观景点，规划普纳高原的徒步。',
    home: '首页',
    languages: '语言',
    intro: '库西库西月亮谷（Valle de la Luna）也叫火星谷（Valle de Marte）。侵蚀露出了红色山壁和浅色岩层。站在谷缘可以看到普纳高原上由岩壁、沟壑和圆丘构成的地貌。',
    photoAlt: '库西库西月亮谷的红色峭壁和浅色条带状岩层',
    photoNote: '拍摄于 2021 年 1 月，已缩放',
    directions: '如何抵达观景点',
    approach: '月亮谷位于库西库西村东南约 5 公里，靠近 40 号国道。首次到访可先按观景点标记导航。第二张地图标出谷地的位置。',
    map: '打开观景点地图',
    valleyMap: '查看谷地位置',
    faq: '到访常见问题',
    questions: [
      { question: '月亮谷和火星谷是两处景点吗？', answer: '这两个名字都指库西库西附近的同一处地貌。搜索时加上 Cusi Cusi 和省名 Jujuy，便于与其他同名峡谷区分。' },
      { question: '短暂停留可以看到什么？', answer: '在观景点能看到红色峭壁、圆丘和浅色岩层，都是侵蚀留下的地貌。可以在开放的观景区域拍摄。' },
      { question: '如何安排下谷徒步？', answer: '向库西库西的当地向导询问可走的步道、出发点和返程所需时间。观景点的地图标记可用来定位，具体下谷路线请和向导确认。' },
      { question: '在这个海拔徒步要带什么？', answer: '阿根廷国家旅游推广机构将谷地海拔标为约 3770 米，建议带保暖衣物、防晒用品和合适的徒步鞋。也请带饮水、帽子和太阳镜。短停可以从观景点开始。' },
      { question: '没有车怎么安排？', answer: 'Visit Argentina 列出从拉基亚卡和阿布拉潘帕前往库西库西的公共交通。请按出行日期核对去程和返程，并另行安排从村里到观景点的接驳。' },
      { question: '走 40 号国道前要确认什么？', answer: '查询 40 号国道路况和到库西库西的接驳道路。若计划徒步，请向向导确认当天的步道状况，再决定只去观景点还是下谷。' },
    ],
    nearby: '从拉基亚卡出发可顺访的一处景点',
    sources: '到访信息来源',
    nationalTourismSource: '阿根廷政府的胡胡伊月亮谷介绍',
    visitArgentinaSource: 'Visit Argentina 的交通和行前说明',
    roadStatusSource: '阿根廷国家公路局路况查询',
  },
  it: {
    name: 'Valle della Luna di Cusi Cusi',
    title: 'Valle della Luna di Cusi Cusi, Jujuy: belvedere e passeggiate',
    description: 'Trova il belvedere della Valle della Luna a Jujuy e organizza una passeggiata nella Puna con una guida locale.',
    card: 'Trova il belvedere vicino alla strada nazionale 40 e organizza una passeggiata nella Valle della Luna.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Nella Valle della Luna di Cusi Cusi, detta anche Valle di Marte, l’erosione ha messo a nudo pendii rossi e strati chiari. Dal bordo della valle si vedono le pareti rocciose e gli anfratti di questo paesaggio della Puna di Jujuy.',
    photoAlt: 'Pareti rossastre e strati di roccia chiara nella Valle della Luna di Cusi Cusi',
    photoNote: 'Foto di gennaio 2021, ridimensionata',
    directions: 'Come raggiungere il belvedere',
    approach: 'La valle si trova vicino alla strada nazionale 40, a circa 5 km a sud-est del paese di Cusi Cusi. Per una prima visita, usa il segnaposto del belvedere. La seconda mappa indica la posizione della valle.',
    map: 'Apri il belvedere sulla mappa',
    valleyMap: 'Vedi dove si trova la valle',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Valle della Luna e Valle di Marte sono due posti diversi?', answer: 'Entrambi i nomi indicano la stessa formazione vicino a Cusi Cusi. Aggiungi “Cusi Cusi, Jujuy” per distinguerla da altri luoghi conosciuti come Valle della Luna.' },
      { question: 'Che cosa posso vedere durante una sosta breve?', answer: 'Dal belvedere si distinguono pareti rosse, rilievi arrotondati e strati chiari modellati dall’erosione. Puoi fotografarli dall’area panoramica segnalata.' },
      { question: 'Come organizzo una camminata nella valle?', answer: 'Chiedi a una guida locale di Cusi Cusi quale sentiero si può percorrere, dove iniziare e quanto tempo serve per il ritorno. Il segnaposto del belvedere ti aiuta a orientarti prima di concordare la discesa.' },
      { question: 'Che cosa porto per camminare a questa quota?', answer: 'Visit Argentina indica una quota di circa 3.770 metri e consiglia abiti caldi, protezione solare e calzature adatte. Porta acqua, cappello e occhiali da sole. Per una visita breve, inizia dal belvedere.' },
      { question: 'Posso organizzare la visita senza auto?', answer: 'Visit Argentina segnala mezzi pubblici da La Quiaca e Abra Pampa a Cusi Cusi. Verifica andata e ritorno per il giorno del viaggio. Organizza a parte il tragitto dal paese al belvedere.' },
      { question: 'Che cosa verifico prima di partire sulla statale 40?', answer: 'Controlla le condizioni della statale 40 e delle strade di accesso a Cusi Cusi. Se vuoi camminare, chiedi alla guida com’è il sentiero e concorda se fermarti al belvedere o scendere nella valle.' },
    ],
    nearby: 'Un’altra tappa se parti da La Quiaca',
    sources: 'Fonti per la visita',
    nationalTourismSource: 'Argentina.gob.ar: la Valle della Luna di Jujuy',
    visitArgentinaSource: 'Visit Argentina: come arrivare e cosa portare',
    roadStatusSource: 'Vialidad Nacional: condizioni delle strade',
  },
};
