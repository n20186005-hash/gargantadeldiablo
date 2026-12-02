import type { Locale } from '../i18n/config';

export const yavichicoSlug = 'pueblo-de-yavi-chico-jujuy';
export const yavichicoPhoto = '/nearby/pueblo-de-yavi-chico-jujuy.jpg';
export const yavichicoPhotoSource = 'https://commons.wikimedia.org/wiki/File:BIENVENIDOS_A_YAVI_CHICO.jpg';
export const yavichicoMap = 'https://mapcarta.com/es/20010246';
export const yavichicoNational = 'https://www.turismo.jujuy.gob.ar/contacto/';
export const yavichicoRoute = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf#page=140';
export const yavichicoWalk = 'https://culturayturismo.jujuy.gob.ar/2025/06/27/oficinas-turisticas-de-la-puna-recibieron-capacitacion-para-mejorar-la-atencion-al-visitante/';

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

export const yavichicoCommunity = 'https://www.turismo.jujuy.gob.ar/evento/feria-del-maiz-y-sus-derivados-yavi/';

export const yavichicoCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de Yavi Chico",
    title: "Yavi Chico, Jujuy | Pueblo y consulta de visitas guiadas",
    description: "Ubicá la comunidad de Yavi Chico, prepará una parada por sus calles públicas y averiguá cómo consultar por una visita guiada.",
    card: "Ubicá el pueblo de Yavi Chico y averiguá cómo consultar por una visita guiada.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "Yavi Chico es una comunidad del departamento Yavi, en la Puna jujeña. El cartel de bienvenida identifica el ingreso al poblado. Para una parada breve, recorré sus calles públicas y observá desde allí cómo se abre el valle entre las laderas.",
    photoAlt: "Cartel de bienvenida de la comunidad de Yavi Chico junto al camino, con el pueblo y el valle al fondo",
    photoNote: "18 de junio de 2022 · foto original",
    directions: "Cómo ubicar Yavi Chico",
    approach: "Buscá Yavi Chico, departamento Yavi, Jujuy, en el mapa. El poblado queda al norte de Yavi. Si pensás llegar en vehículo desde La Quiaca, confirmá con la oficina de turismo el acceso local para el día de tu visita.",
    map: "Abrir el mapa de Yavi Chico",
    faq: "Preguntas para preparar la parada",
    nearby: "Otra parada en el departamento Yavi",
    sources: "Fuentes para preparar la visita",
    routeSource: "Turismo de Jujuy · Circuito La Quiaca, Yavi y Yavi Chico",
    walkSource: "Turismo de Jujuy · Oficinas de información turística de la Puna",
    nationalSource: "Turismo de Jujuy · Canales oficiales de consulta",
    communitySource: "Turismo de Jujuy · Feria del Maíz de 2026",
    questions: [
      { question: "¿Qué punto del mapa corresponde al pueblo?", answer: "Elegí Yavi Chico. El punto de Yavi señala el poblado histórico al sur, y el punto «Museo Indígena» corresponde al museo comunitario." },
      { question: "¿Qué puedo ver en una parada corta en el pueblo?", answer: "El cartel de bienvenida ayuda a reconocer la llegada desde el camino. Desde las calles públicas se ven las casas bajas y las laderas del valle. Dejá libres los accesos a las viviendas y a los cultivos." },
      { question: "¿A quién consulto por una visita con guía local?", answer: "Preguntá a la oficina de turismo de Yavi o por los canales oficiales de Turismo de Jujuy si la comunidad recibe visitas en tu fecha. Pedí que te confirmen el punto de encuentro y qué espacios se pueden visitar." },
      { question: "¿Puedo contar con que el museo esté abierto?", answer: "El Museo Mama Antonia – Tata Porta es comunitario. Si querés entrar, confirmá su apertura y la modalidad de visita antes de salir. La parada por las calles del pueblo se puede planear por separado." },
      { question: "¿Dónde consulto por la Feria del Maíz?", answer: "El calendario provincial anunció la Feria del Maíz y sus Derivados en Yavi Chico para el 18 de julio de 2026. Reunía a productores y cocineros. Para otra edición, consultá el anuncio de tu año y verificá la sede." },
      { question: "¿Puedo usar el recorrido por el río para unir Yavi y Yavi Chico?", answer: "La guía provincial describe un recorrido histórico por el río. No hay confirmación actual de su transitabilidad. Consultá por un acceso habilitado antes de organizar el traslado entre los dos pueblos." },
    ],
  },
  en: {
    name: "Yavi Chico Village",
    title: "Yavi Chico, Jujuy | Village stop and local guide enquiries",
    description: "Find the community of Yavi Chico, plan a short stop on its public streets and learn how to enquire about a local guide.",
    card: "Find Yavi Chico and learn how to enquire about a local guide.",
    home: "Home",
    languages: "Languages",
    intro: "Yavi Chico is a community in the Yavi department of the Jujuy Puna. Its welcome sign marks the entrance to the village. For a short stop, follow the public streets and look out at the valley between the hills.",
    photoAlt: "Yavi Chico community welcome sign beside the road, with the village and valley behind it",
    photoNote: "18 June 2022 · original photograph",
    directions: "Finding Yavi Chico",
    approach: "Choose Yavi Chico in the Yavi department, Jujuy. It lies north of Yavi. If you plan to drive from La Quiaca, ask the tourist office about local access for the day of your visit.",
    map: "Open the Yavi Chico map",
    faq: "Planning your stop",
    nearby: "Another stop in the Yavi department",
    sources: "Sources for planning a visit",
    routeSource: "Jujuy Tourism · La Quiaca, Yavi and Yavi Chico circuit",
    walkSource: "Jujuy Tourism · Puna tourist information offices",
    nationalSource: "Jujuy Tourism · Official enquiry channels",
    communitySource: "Jujuy Tourism · 2026 Corn Fair",
    questions: [
      { question: "Which map pin marks the village?", answer: "Choose Yavi Chico. The Yavi pin marks the historic village to the south, and the “Museo Indígena” pin marks the community museum." },
      { question: "What can I see on a short stop in the village?", answer: "The welcome sign identifies the entrance from the road. From the public streets you can see low houses and the valley slopes. Keep entrances to homes and fields clear." },
      { question: "How can I enquire about a local guide?", answer: "Ask the Yavi tourist office or use Jujuy Tourism’s official contact channels to find out if the community is receiving visitors on your date. Confirm where to meet and which areas can be visited." },
      { question: "Can I count on the museum being open?", answer: "Museo Mama Antonia – Tata Porta is a community museum. If you want to go inside, confirm opening and how visits are arranged before setting out. A short stop on the village streets can be planned separately." },
      { question: "Where can I check details for the Corn Fair?", answer: "The provincial calendar announced the Feria del Maíz y sus Derivados in Yavi Chico for 18 July 2026, bringing together growers and cooks. Check the announcement for the year you travel and confirm the venue." },
      { question: "Can I take the river route between Yavi and Yavi Chico?", answer: "The provincial guide describes an older route along the river. Its present condition is unconfirmed. Check which access is open before arranging travel between the villages." },
    ],
  },
  zh: {
    name: "亚维奇科村",
    title: "胡胡伊省亚维奇科村｜公共街道与导览咨询",
    description: "找到亚维奇科村，在公共街道短暂停留，了解如何事先咨询当地导览。",
    card: "定位亚维奇科村，了解当地导览的咨询方式。",
    home: "首页",
    languages: "语言",
    intro: "亚维奇科是胡胡伊省普纳高原亚维县的一处社区。村口有写着村名的欢迎牌。短暂停留可在公共街道步行，从村里看两侧山坡之间的河谷。",
    photoAlt: "亚维奇科社区的路边欢迎牌，背景是村落和河谷",
    photoNote: "拍摄于 2022 年 6 月 18 日｜原照",
    directions: "怎么定位亚维奇科村",
    approach: "在地图上选择胡胡伊省亚维县的 Yavi Chico。村落在亚维以北。从拉基亚卡驾车前往前，可向旅游咨询处确认到访当天的进村道路。",
    map: "打开亚维奇科村地图",
    faq: "到访常见问题",
    nearby: "亚维县的另一站",
    sources: "到访资料来源",
    routeSource: "胡胡伊省旅游部门｜拉基亚卡、亚维与亚维奇科",
    walkSource: "胡胡伊省旅游部门｜普纳高原旅游咨询处",
    nationalSource: "胡胡伊省旅游部门｜官方咨询方式",
    communitySource: "胡胡伊省旅游部门｜2026 年玉米节",
    questions: [
      { question: "地图上哪个点是村落？", answer: "选择 Yavi Chico。Yavi 的地图点指向南边的历史村落，“Museo Indígena”的地图点标的是社区博物馆。" },
      { question: "短暂停留时可以从公共街道看到什么？", answer: "路旁的欢迎牌可用来辨认村口。沿公共街道能看到低矮房屋和河谷山坡。请留出民居和田地的出入口。" },
      { question: "想请当地导览，应该问谁？", answer: "先联系亚维旅游咨询处，或通过胡胡伊省旅游部门的官方渠道，询问社区在计划到访的日期是否接待。出发前确认集合地点和可参观范围。" },
      { question: "博物馆当天一定开放吗？", answer: "Mama Antonia – Tata Porta 是社区博物馆。若打算入内，出发前确认当天是否开放、参观如何安排。村内公共街道的短暂停留可单独规划。" },
      { question: "玉米节的消息在哪里查？", answer: "省方日历曾公布 2026 年 7 月 18 日在亚维奇科举行玉米及其制品节，由种植者和厨师参与。若想参加其他届次，请查出行当年的公告并确认场地。" },
      { question: "能沿河在亚维和亚维奇科之间步行吗？", answer: "省旅游指南记载了沿河的旧走法，目前通行情况未经确认。安排两村之间的交通前，先向当地核实可用的通道。" },
    ],
  },
  it: {
    name: "Borgo di Yavi Chico",
    title: "Yavi Chico, Jujuy | Sosta nel borgo e informazioni sulle guide locali",
    description: "Individua la comunità di Yavi Chico, organizza una breve sosta lungo le strade pubbliche e scopri come informarti sulle visite guidate.",
    card: "Individua il borgo di Yavi Chico e scopri come informarti sulle guide locali.",
    home: "Pagina iniziale",
    languages: "Lingue",
    intro: "Yavi Chico è una comunità della Puna di Jujuy, nel dipartimento di Yavi. Il cartello di benvenuto indica l’ingresso al borgo. Durante una breve sosta, dalle strade pubbliche puoi osservare la valle tra le colline.",
    photoAlt: "Cartello di benvenuto della comunità di Yavi Chico lungo la strada, con il borgo e la valle sullo sfondo",
    photoNote: "18 giugno 2022 · fotografia originale",
    directions: "Come individuare Yavi Chico",
    approach: "Cerca sulla mappa Yavi Chico, dipartimento di Yavi, Jujuy. Il borgo si trova a nord di Yavi. Se arrivi in auto da La Quiaca, verifica con l’ufficio turistico l’accesso locale per il giorno della visita.",
    map: "Apri la mappa di Yavi Chico",
    faq: "Come organizzare la sosta",
    nearby: "Un’altra tappa nel dipartimento di Yavi",
    sources: "Fonti per organizzare la visita",
    routeSource: "Turismo di Jujuy · Circuito La Quiaca, Yavi e Yavi Chico",
    walkSource: "Turismo di Jujuy · Uffici di informazione turistica della Puna",
    nationalSource: "Turismo di Jujuy · Canali ufficiali per informazioni",
    communitySource: "Turismo di Jujuy · Fiera del mais 2026",
    questions: [
      { question: "Quale punto della mappa indica il borgo?", answer: "Scegli Yavi Chico. Il punto di Yavi indica il borgo storico a sud. Il punto «Museo Indígena» indica il museo della comunità." },
      { question: "Cosa posso vedere durante una breve sosta nel borgo?", answer: "Il cartello di benvenuto aiuta a riconoscere l’ingresso. Dalle strade pubbliche puoi vedere le case basse e i versanti della valle. Lascia liberi gli ingressi alle abitazioni e ai campi." },
      { question: "A chi posso chiedere di una visita con una guida locale?", answer: "Chiedi all’ufficio turistico di Yavi o ai canali ufficiali di Turismo di Jujuy se la comunità riceve visitatori nella data scelta. Fatti confermare il punto di ritrovo e gli spazi visitabili." },
      { question: "Posso contare sull’apertura del museo?", answer: "Il Museo Mama Antonia – Tata Porta è un museo della comunità. Prima di partire, verifica se è aperto e come si organizza la visita. La sosta lungo le strade del borgo si può programmare separatamente." },
      { question: "Dove trovo informazioni sulla Fiera del mais?", answer: "Il calendario provinciale annunciava la Feria del Maíz y sus Derivados a Yavi Chico per il 18 luglio 2026, con produttori e cuochi. Per un’altra edizione, verifica l’annuncio dell’anno e il luogo." },
      { question: "Posso seguire il percorso lungo il fiume tra Yavi e Yavi Chico?", answer: "La guida provinciale descrive un vecchio percorso fluviale. Le condizioni attuali non sono confermate. Verifica quale accesso è aperto prima di organizzare il trasferimento tra i due borghi." },
    ],
  },
};
