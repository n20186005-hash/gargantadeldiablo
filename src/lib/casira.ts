import type { Locale } from '../i18n/config';

export const casiraSlug = 'pueblo-alfarero-de-casira-jujuy';
export const casiraPhoto = '/nearby/pueblo-alfarero-de-casira-jujuy.jpg';
export const casiraPhotoSource = 'https://sedici.unlp.edu.ar/bitstream/handle/10915/162960/Documento_completo.pdf-PDFA.pdf?isAllowed=y&sequence=1#page=60';
export const casiraMap = 'https://mapcarta.com/es/37425720';
export const casiraNational = 'https://sedici.unlp.edu.ar/handle/10915/181819';
export const casiraRoute = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_PUNA_v5.pdf#page=116';
export const casiraWalk = 'https://prensa.jujuy.gob.ar/jujuy-digital-sampem/casira-coyahuayma-y-nueva-pirquita-se-suman-la-revolucion-las-comunicaciones-n58535';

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

export const casiraCommunity = 'https://prensa.jujuy.gob.ar/actividades/anunciaron-las-actividades-del-iv-festival-la-olla-casira-n122328';

export const casiraCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo alfarero de Casira",
    title: "Casira, Jujuy | Pueblo alfarero y paseo público",
    description: "Ubicá Casira del lado argentino, prepará una parada en su plaza y conocé la tradición alfarera del pueblo.",
    card: "Ubicá la plaza de Casira y conocé su tradición alfarera.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "Casira es un pueblo del departamento Santa Catalina, en la Puna jujeña, donde la alfarería se transmite entre generaciones. La plaza central y las calles públicas sirven para una parada breve. La agenda provincial permite consultar cuándo hay actividades abiertas al público.",
    photoAlt: "Calle de tierra de Casira entre casas de adobe, con un árbol y las lomas de la Puna al fondo",
    photoNote: "Marzo de 2021 · foto extraída de la página 60 del ensayo",
    directions: "Cómo llegar a Casira",
    approach: "Desde La Quiaca, tomá la RN 40 hacia el oeste y buscá el desvío hacia el norte que indica la guía provincial. Elegí Casira, Jujuy, Argentina en el mapa y usá la plaza central como referencia al llegar.",
    map: "Abrir el mapa del pueblo",
    faq: "Preguntas para preparar la parada",
    nearby: "Otra parada en el departamento Santa Catalina",
    sources: "Fuentes para preparar la visita",
    routeSource: "Turismo de Jujuy · Casira y el desvío desde la RN 40",
    walkSource: "Gobierno de Jujuy · Plaza central de Casira",
    nationalSource: "Universidad Nacional de La Plata · Piezas y técnicas de alfarería",
    communitySource: "Gobierno de Jujuy · Programa del Festival de la Olla de 2026",
    questions: [
      { question: "¿Qué punto elijo en el mapa?", answer: "Elegí Casira, en el departamento Santa Catalina de Jujuy. El mapa muestra otras localidades de nombre parecido del lado boliviano. El paseo se hace en el pueblo argentino." },
      { question: "¿Dónde empiezo una caminata breve?", answer: "Empezá en la plaza central y seguí por las calles públicas próximas. Las fachadas de adobe ayudan a reconocer el paisaje del pueblo; miralas desde la calle." },
      { question: "¿Qué piezas son típicas de Casira?", answer: "Además de ollas de barro, la tradición incluye tinajas y cuencos. El ensayo de Paltrinieri registra también jarras, fuentes y figuras de animales." },
      { question: "¿Qué puedo aprender si se anuncia una demostración?", answer: "Fijate si el programa incluye modelado o pulido. Son pasos distintos: con el primero se levanta la forma de la pieza y con el segundo se trabaja la superficie antes de la cocción." },
      { question: "¿Cuándo puedo ir al Festival de la Olla?", answer: "La provincia anunció la cuarta edición para el 17 de enero de 2026, con demostraciones, concursos y exhibición de piezas. Consultá la agenda de Jujuy para la fecha y las actividades de tu año." },
      { question: "¿Puedo visitar un taller familiar un día cualquiera?", answer: "Muchos talleres forman parte de las viviendas. Para ver trabajar a un alfarero, buscá una actividad abierta anunciada por la comunidad o acordá la visita de antemano. Para una parada espontánea, quedate en la plaza y las calles públicas." },
    ],
  },
  en: {
    name: "Casira Pottery Village",
    title: "Casira, Jujuy | Pottery village and short public walk",
    description: "Find Casira on the Argentine side, plan a stop at its central square and learn about the village’s pottery tradition.",
    card: "Find Casira’s central square and learn about its pottery tradition.",
    home: "Home",
    languages: "Languages",
    intro: "Casira is a village in the Santa Catalina department of the Jujuy Puna, where pottery skills pass from one generation to the next. The square and public streets make for a short stop. Check Jujuy’s calendar for activities open to visitors.",
    photoAlt: "Unpaved street between adobe houses in Casira, with a tree and Puna hills in the distance",
    photoNote: "March 2021 · photograph extracted from page 60 of the essay",
    directions: "Getting to Casira",
    approach: "From La Quiaca, take National Route 40 west and look for the northbound turn-off shown in the provincial guide. Choose Casira, Jujuy, Argentina on the map and use the central square to get your bearings.",
    map: "Open the village map",
    faq: "Planning your stop",
    nearby: "Another stop in the Santa Catalina department",
    sources: "Sources for planning a visit",
    routeSource: "Jujuy Tourism · Casira and the turn-off from Route 40",
    walkSource: "Government of Jujuy · Casira’s central square",
    nationalSource: "National University of La Plata · Pottery forms and techniques",
    communitySource: "Government of Jujuy · 2026 Festival de la Olla programme",
    questions: [
      { question: "Which map pin should I use?", answer: "Choose Casira in Jujuy’s Santa Catalina department. The map also shows places with similar names on the Bolivian side. The walk described here stays in the Argentine village." },
      { question: "Where should I start a short walk?", answer: "Start at the central square and follow the nearby public streets. Look at the adobe façades from the street to get a sense of the village." },
      { question: "What kinds of pottery is Casira known for?", answer: "Alongside clay cooking pots, local potters make large jars and bowls. Paltrinieri’s photo essay also records pitchers, serving dishes and animal figures." },
      { question: "What can I learn at an advertised demonstration?", answer: "Look for shaping or polishing in the programme. Shaping gives the vessel its form, while polishing works the surface before firing." },
      { question: "When can I attend the Festival de la Olla?", answer: "Jujuy announced its fourth edition for 17 January 2026, with demonstrations, contests and pottery displays. Check the provincial calendar for the dates and activities in your travel year." },
      { question: "Can I visit a family workshop on an ordinary day?", answer: "Many workshops are part of private homes. To see a potter at work, look for a public activity announced by the community or arrange a visit in advance. For an unplanned stop, stick to the square and public streets." },
    ],
  },
  zh: {
    name: "卡西拉陶艺村",
    title: "胡胡伊省卡西拉｜陶艺村与公共街道步行",
    description: "定位阿根廷一侧的卡西拉，从中心广场短途步行，了解当地陶艺传统。",
    card: "在卡西拉中心广场短暂停留，了解村里的陶艺传统。",
    home: "首页",
    languages: "语言",
    intro: "卡西拉位于胡胡伊省圣卡塔利娜县的普纳高原，制陶技艺在村里代代相传。短暂停留可从中心广场走到邻近的公共街道。向游客开放的活动可查胡胡伊省日历。",
    photoAlt: "卡西拉土坯房之间的土路，远处可见树木和普纳高原的低丘",
    photoNote: "2021 年 3 月｜照片取自摄影集第 60 页",
    directions: "怎么到卡西拉",
    approach: "从拉基亚卡沿 40 号国道向西，留意省旅游指南标出的向北岔路。地图上选阿根廷胡胡伊省的 Casira，抵达后以中心广场定位。",
    map: "打开村落地图",
    faq: "到访常见问题",
    nearby: "圣卡塔利娜县的另一站",
    sources: "参观资料来源",
    routeSource: "胡胡伊省旅游部门｜卡西拉与 40 号国道岔路",
    walkSource: "胡胡伊省政府｜卡西拉中心广场",
    nationalSource: "拉普拉塔国立大学｜陶器类型与技艺",
    communitySource: "胡胡伊省政府｜2026 年陶锅节活动",
    questions: [
      { question: "地图上该选哪个点？", answer: "选择胡胡伊省圣卡塔利娜县的 Casira。玻利维亚一侧也有名称相近的聚落。这里的步行范围在阿根廷村内。" },
      { question: "短程步行从哪里开始？", answer: "从中心广场出发，沿附近的公共街道走。从街上可以看到村里的土坯建筑外墙。" },
      { question: "卡西拉有哪些典型陶器？", answer: "除了陶锅，也有大陶罐和陶碗。Paltrinieri 的摄影集还记录了陶壶、盛菜的陶盘和动物造型。" },
      { question: "如果有公开演示，可以留意哪些工序？", answer: "看活动日程有没有成形或抛光。成形是把泥塑成器皿，抛光是在烧制前处理器物表面。" },
      { question: "什么时候可以参加陶锅节？", answer: "省方公告将第四届陶锅节定在 2026 年 1 月 17 日，项目包括陶艺演示、竞赛和展出。安排出行时请查当年的省方日程。" },
      { question: "平日能参观家庭作坊吗？", answer: "许多作坊设在民宅内。想看制作过程，可找社区公布的公开活动，或事先约好。临时到访时，可在广场和公共街道停留。" },
    ],
  },
  it: {
    name: "Borgo della ceramica di Casira",
    title: "Casira, Jujuy | Borgo della ceramica e passeggiata",
    description: "Individua Casira sul lato argentino, organizza una sosta in piazza e scopri la tradizione della ceramica locale.",
    card: "Trova la piazza di Casira e scopri la sua tradizione della ceramica.",
    home: "Pagina iniziale",
    languages: "Lingue",
    intro: "Casira è un borgo della Puna di Jujuy, nel dipartimento di Santa Catalina, dove la lavorazione dell’argilla si tramanda di generazione in generazione. La piazza e le strade pubbliche sono adatte a una breve sosta. Il calendario di Jujuy indica le attività aperte ai visitatori.",
    photoAlt: "Strada sterrata tra case in adobe a Casira, con un albero e le colline della Puna sullo sfondo",
    photoNote: "Marzo 2021 · fotografia estratta da pagina 60 del saggio",
    directions: "Come arrivare a Casira",
    approach: "Da La Quiaca segui la Ruta Nacional 40 verso ovest e cerca il bivio verso nord indicato dalla guida provinciale. Seleziona Casira, Jujuy, Argentina sulla mappa e usa la piazza centrale per orientarti all’arrivo.",
    map: "Apri la mappa del borgo",
    faq: "Come organizzare la sosta",
    nearby: "Un’altra tappa nel dipartimento di Santa Catalina",
    sources: "Fonti per organizzare la visita",
    routeSource: "Turismo di Jujuy · Casira e il bivio dalla Ruta 40",
    walkSource: "Governo di Jujuy · Piazza centrale di Casira",
    nationalSource: "Università Nazionale di La Plata · Forme e tecniche della ceramica",
    communitySource: "Governo di Jujuy · Programma del Festival de la Olla 2026",
    questions: [
      { question: "Quale punto devo scegliere sulla mappa?", answer: "Scegli Casira nel dipartimento di Santa Catalina, in provincia di Jujuy. La mappa mostra località con nomi simili anche in Bolivia. La passeggiata si svolge nel borgo argentino." },
      { question: "Da dove parto per una breve passeggiata?", answer: "Parti dalla piazza centrale e percorri le strade pubbliche vicine. Osserva dalla strada le facciate in adobe che caratterizzano il borgo." },
      { question: "Quali ceramiche sono tipiche di Casira?", answer: "Oltre alle pentole in terracotta, la tradizione comprende grandi giare e ciotole. Il saggio fotografico di Paltrinieri documenta anche brocche, piatti da portata e figure di animali." },
      { question: "Cosa posso osservare durante una dimostrazione annunciata?", answer: "Cerca nel programma la modellatura o la levigatura. La modellatura dà forma al recipiente, mentre la levigatura lavora la superficie prima della cottura." },
      { question: "Quando posso partecipare al Festival de la Olla?", answer: "Jujuy ha annunciato la quarta edizione per il 17 gennaio 2026 con dimostrazioni, concorsi ed esposizioni. Consulta il calendario provinciale per date e attività dell’anno in cui viaggi." },
      { question: "Posso visitare una bottega di famiglia in un giorno qualsiasi?", answer: "Molte botteghe fanno parte di abitazioni private. Per vedere un ceramista al lavoro, cerca un’attività pubblica annunciata dalla comunità o concorda una visita. Per una sosta improvvisata, resta in piazza e sulle strade pubbliche." },
    ],
  },
};
