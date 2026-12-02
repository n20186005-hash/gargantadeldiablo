import type { Locale } from '../i18n/config';

export const stabarbaraSlug = 'capilla-santa-barbara-san-salvador-de-jujuy';
export const stabarbaraPhoto = '/nearby/capilla-santa-barbara-san-salvador-de-jujuy.jpg';
export const stabarbaraPhotoSource = 'https://www.argentina.gob.ar/sites/default/files/capillastabarbaracnm.jpg';
export const stabarbaraMap = 'https://www.google.com/maps/place/Iglesia+Santa+Barbara/@-24.1865408,-65.3069741,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b0f40e4bc8975:0x918deb5810580ffb!8m2!3d-24.1865408!4d-65.3069741!16s%2Fg%2F1vgx1vm1';
export const stabarbaraHeritage = 'https://www.argentina.gob.ar/capital-humano/cultura/monumentos/capilla-de-santa-barbara';
export const stabarbaraRestoration = 'https://prensa.jujuy.gob.ar/arquitectura/arquitectura-finalizaron-obras-restauracion-la-historica-capilla-santa-barbara-n118864';
export const stabarbaraEvent = 'https://www.turismo.jujuy.gob.ar/evento/noche-de-los-museos-en-la-capilla-santa-barbara-capital/';

interface ChapelCopy {
  name: string;
  title: string;
  description: string;
  card: string;
  home: string;
  languages: string;
  intro: string;
  photoAlt: string;
  directions: string;
  approach: string;
  map: string;
  faq: string;
  questions: { question: string; answer: string }[];
  nearby: string;
  sources: string;
  heritageSource: string;
  restorationSource: string;
  eventSource: string;
}

export const stabarbaraCopy: Record<Locale, ChapelCopy> = {
  es: {
    name: 'Capilla Santa Bárbara',
    title: 'Capilla Santa Bárbara en San Salvador de Jujuy: visita a pie',
    description: 'Ubicá la Capilla Santa Bárbara en el centro de Jujuy, reconocé los detalles de su fachada y averiguá cuándo podés entrar.',
    card: 'Visitá a pie el exterior de la capilla histórica, en Lamadrid y San Martín.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'En el centro de San Salvador de Jujuy, la Capilla Santa Bárbara conserva una nave de adobe y una entrada resguardada por el alero de tejas. Es Monumento Histórico Nacional desde 1941 y una parada breve para ver arquitectura colonial desde la calle.',
    photoAlt: 'Fachada de la Capilla Santa Bárbara con alero de tejas, campanario y rejas sobre la vereda',
    directions: 'Cómo llegar a la capilla',
    approach: 'Buscá la esquina de General Lamadrid y General San Martín. El mapa marca Gral. Lamadrid 216, en San Salvador de Jujuy. La fachada se distingue desde la vereda pública.',
    map: 'Abrir el mapa de la capilla',
    faq: 'Preguntas para preparar la visita',
    questions: [
      { question: '¿Dónde empiezo si llego caminando?', answer: 'Llegá por la calle San Martín hasta General Lamadrid. Desde la esquina se ven la capilla y el edificio contiguo; seguí por la vereda de Lamadrid para ver la entrada protegida por el alero.' },
      { question: '¿Puedo entrar en un día cualquiera?', answer: 'El Ministerio provincial anunció una apertura al público para la Noche de los Museos del 27 de noviembre de 2026. Para entrar otro día, consultá la agenda oficial o preguntá al Instituto Santa Bárbara. Si no confirmás una apertura, planificá la visita exterior.' },
      { question: '¿Qué detalles puedo ver desde la vereda?', answer: 'Buscá el alero de tejas que protege la puerta, la nave baja y la torre lateral de base cuadrada. La cúpula pequeña remata el campanario, que el inventario nacional sitúa en el siglo XIX.' },
      { question: '¿Qué se restauró en la capilla?', answer: 'En 2025 la provincia informó que había concluido la restauración de la puerta principal y de las molduras exteriores, además de los trabajos en techos y desagües. La puerta recuperó un tono identificado en las capas de pintura.' },
      { question: '¿Qué hay dentro si coincide con una apertura?', answer: 'En la nave se conservan pinturas altoperuanas, entre ellas obras de una serie sobre la vida de la Virgen María que también está representada en la Catedral de Jujuy. Seguí las indicaciones del personal durante la visita.' },
      { question: '¿Es la misma capilla que aparece en Humahuaca?', answer: 'En Humahuaca se visita la antigua torre del cerro Santa Bárbara. Para esta capilla colonial usá el punto de General Lamadrid 216, en San Salvador de Jujuy.' },
    ],
    nearby: 'Otra parada a pie en el centro',
    sources: 'Fuentes para la visita',
    heritageSource: 'Patrimonio nacional: arquitectura e historia de la capilla',
    restorationSource: 'Gobierno de Jujuy: restauración de 2025',
    eventSource: 'Turismo Jujuy: apertura especial del 27 de noviembre de 2026',
  },
  en: {
    name: 'Santa Bárbara Chapel',
    title: 'Santa Bárbara Chapel in San Salvador de Jujuy: a walking visit',
    description: 'Find Santa Bárbara Chapel in central San Salvador de Jujuy, pick out details on the exterior and check when you can go inside.',
    card: 'Walk to the historic chapel exterior at Lamadrid and San Martín.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Santa Bárbara Chapel in central San Salvador de Jujuy has an adobe nave and a tiled overhang sheltering the entrance. A National Historic Monument since 1941, it makes a short stop for a street-side look at colonial architecture.',
    photoAlt: 'Santa Bárbara Chapel exterior with a tiled overhang, bell tower and railings beside the pavement',
    directions: 'Getting to the chapel',
    approach: 'Head to the corner of General Lamadrid and General San Martín. The map pin is at Gral. Lamadrid 216 in San Salvador de Jujuy. You can see the façade from the public pavement.',
    map: 'Open the chapel map',
    faq: 'Planning your visit',
    questions: [
      { question: 'Where should I start on foot?', answer: 'Follow San Martín to General Lamadrid. You can see the chapel and the adjoining building from the corner. Continue along the Lamadrid pavement for a view of the sheltered entrance.' },
      { question: 'Can I go inside on an ordinary day?', answer: 'The provincial ministry advertised a public opening for Museum Night on 27 November 2026. For another date, check the official programme or ask Instituto Santa Bárbara. Plan a street-side visit if you cannot confirm an opening.' },
      { question: 'What should I look for from the street?', answer: 'Look for the tiled overhang above the door, the low nave and the square-based side tower. A small dome tops the bell tower, which the national heritage inventory dates to the nineteenth century.' },
      { question: 'What did the restoration change?', answer: 'In 2025 the province reported work on the main door and exterior mouldings, as well as on the roof and drainage. The door was returned to a shade identified in its layers of paint.' },
      { question: 'What can I see if the chapel is open?', answer: 'The nave holds paintings from Upper Peru, including works from a series on the life of the Virgin Mary also represented in Jujuy Cathedral. Follow the instructions given by staff during the visit.' },
      { question: 'Is this the same place as Santa Bárbara in Humahuaca?', answer: 'Humahuaca has the old tower on Santa Bárbara Hill. For this colonial chapel, use the pin at General Lamadrid 216 in San Salvador de Jujuy.' },
    ],
    nearby: 'Another stop on foot in the city centre',
    sources: 'Visitor sources',
    heritageSource: 'National heritage inventory: chapel architecture and history',
    restorationSource: 'Government of Jujuy: 2025 restoration',
    eventSource: 'Jujuy tourism: special opening on 27 November 2026',
  },
  zh: {
    name: '圣芭芭拉礼拜堂',
    title: '圣萨尔瓦多－德胡胡伊圣芭芭拉礼拜堂｜步行参观',
    description: '查看胡胡伊市中心圣芭芭拉礼拜堂的地图、从街边能看见的建筑细节，以及如何确认入内参观。',
    card: '步行到拉马德里德街与圣马丁街交口，欣赏历史礼拜堂的外观。',
    home: '首页',
    languages: '语言',
    intro: '圣芭芭拉礼拜堂位于圣萨尔瓦多－德胡胡伊市中心。土坯砌成的中殿和遮护入口的瓦檐从街边就能看见。这座礼拜堂于 1941 年列为阿根廷国家历史古迹，适合在市中心步行时短停。',
    photoAlt: '圣芭芭拉礼拜堂外观，可见瓦檐、钟楼和人行道旁的栏杆',
    directions: '怎么走到礼拜堂',
    approach: '前往拉马德里德将军街与圣马丁将军街交口。地图点位是圣萨尔瓦多－德胡胡伊的 Gral. Lamadrid 216，从公共人行道可看到正面。',
    map: '打开礼拜堂地图',
    faq: '参观常见问题',
    questions: [
      { question: '步行从哪里开始看？', answer: '沿圣马丁街走到拉马德里德街口。站在街角能看到礼拜堂和相邻建筑，再沿拉马德里德街的人行道走几步，可以看清瓦檐下的入口。' },
      { question: '平日可以入内吗？', answer: '省文化与旅游部门曾公告，这里在 2026 年 11 月 27 日博物馆之夜对公众开放。其他日期请先查官方活动日历，或向圣芭芭拉学院确认。未确认开放时，可把这一站安排为外观参观。' },
      { question: '在街上能看清哪些细节？', answer: '可以留意大门上方的瓦檐、低矮的中殿和方形基座的侧塔。国家文物名录把带小圆顶的钟楼断代为 19 世纪。' },
      { question: '最近一次修缮修了哪些部分？', answer: '省政府于 2025 年公布完工，工程包括修复正门和外部线脚，以及整修屋顶和排水。正门恢复了从旧漆层中辨认出的一种颜色。' },
      { question: '遇到开放时，里面可以看什么？', answer: '中殿保存有来自上秘鲁地区的画作，其中描绘圣母生平的部分作品与胡胡伊主教座堂所藏作品属于同一组画。入内请遵循现场人员指引。' },
      { question: '这是胡马瓦卡的圣芭芭拉旧塔吗？', answer: '胡马瓦卡的旧塔位于圣芭芭拉山丘。要看这里的殖民时期礼拜堂，请导航到圣萨尔瓦多－德胡胡伊的 General Lamadrid 216。' },
    ],
    nearby: '市中心另一处步行可达的地点',
    sources: '参观信息来源',
    heritageSource: '国家文物名录｜礼拜堂的建筑和历史',
    restorationSource: '胡胡伊省政府｜2025 年修缮工程',
    eventSource: '胡胡伊旅游部门｜2026 年 11 月 27 日特别开放',
  },
  it: {
    name: 'Cappella di Santa Bárbara',
    title: 'Cappella di Santa Bárbara a San Salvador de Jujuy: visita a piedi',
    description: 'Trova la Cappella di Santa Bárbara nel centro di Jujuy, osserva la facciata dalla strada e verifica quando è possibile entrare.',
    card: 'Raggiungi a piedi la cappella storica all’incrocio tra Lamadrid e San Martín.',
    home: 'Pagina iniziale',
    languages: 'Lingue',
    intro: 'La Cappella di Santa Bárbara, nel centro di San Salvador de Jujuy, conserva una navata in adobe e una tettoia di tegole che ripara l’ingresso. Monumento storico nazionale dal 1941, è una breve tappa per osservare l’architettura coloniale dalla strada.',
    photoAlt: 'Facciata della Cappella di Santa Bárbara con tettoia di tegole, campanile e cancellata lungo il marciapiede',
    directions: 'Come raggiungere la cappella',
    approach: 'Raggiungi l’incrocio tra General Lamadrid e General San Martín. Il punto sulla mappa indica Gral. Lamadrid 216, a San Salvador de Jujuy. La facciata si vede dal marciapiede pubblico.',
    map: 'Apri la mappa della cappella',
    faq: 'Come organizzare la visita',
    questions: [
      { question: 'Da dove comincio se arrivo a piedi?', answer: 'Segui via San Martín fino a General Lamadrid. Dall’angolo si vedono la cappella e l’edificio adiacente. Prosegui sul marciapiede di Lamadrid per vedere l’ingresso riparato dalla tettoia.' },
      { question: 'Si può entrare in un giorno qualsiasi?', answer: 'Il ministero provinciale ha annunciato un’apertura al pubblico per la Notte dei musei del 27 novembre 2026. Per altre date, consulta il programma ufficiale o chiedi all’Instituto Santa Bárbara. Se l’apertura non è confermata, programma una visita esterna.' },
      { question: 'Quali dettagli si vedono dalla strada?', answer: 'Osserva la tettoia sopra la porta, la navata bassa e la torre laterale a base quadrata. Una piccola cupola corona il campanile, datato al XIX secolo nell’inventario del patrimonio nazionale.' },
      { question: 'Quali parti sono state restaurate?', answer: 'Nel 2025 la provincia ha annunciato la fine dei lavori sulla porta principale, sulle modanature esterne, sul tetto e sugli scarichi. Alla porta è stata restituita una tonalità riconosciuta negli strati di vernice.' },
      { question: 'Che cosa posso vedere se la cappella è aperta?', answer: 'La navata custodisce dipinti dell’Alto Perù. Alcuni appartengono a un ciclo sulla vita della Vergine Maria presente anche nella cattedrale di Jujuy. Segui le indicazioni del personale durante la visita.' },
      { question: 'È lo stesso luogo di Santa Bárbara a Humahuaca?', answer: 'A Humahuaca c’è l’antica torre sul colle di Santa Bárbara. Per questa cappella coloniale usa il punto di General Lamadrid 216 a San Salvador de Jujuy.' },
    ],
    nearby: 'Un’altra tappa a piedi nel centro',
    sources: 'Fonti per la visita',
    heritageSource: 'Patrimonio nazionale: architettura e storia della cappella',
    restorationSource: 'Governo di Jujuy: restauro del 2025',
    eventSource: 'Turismo Jujuy: apertura speciale del 27 novembre 2026',
  },
};
