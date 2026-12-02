import type { Locale } from '../i18n/config';

export const yavivillageSlug = 'pueblo-de-yavi-jujuy';
export const yavivillagePhoto = '/nearby/pueblo-de-yavi-jujuy.jpg';
export const yavivillagePhotoSource = 'https://commons.wikimedia.org/wiki/File:216.Yavi_(9).JPG';
export const yavivillageMap = 'https://www.google.com/maps/place/Yavi/@-22.132052,-65.4617724,1591m/data=!3m2!1e3!4b1!4m6!3m5!1s0x94069f7014eab605:0x44e577de493ccc28!8m2!3d-22.1304778!4d-65.4617054!16s%2Fm%2F0bwg6c_';
export const yavivillageNational = 'https://www.argentina.gob.ar/jefatura/turismo/best-tourism-villages-argentina/yavi-jujuy';
export const yavivillageRoute = 'https://www.argentina.gob.ar/capital-humano/cultura/monumentos/poblado-de-yavi';
export const yavivillageWalk = 'https://prensa.jujuy.gob.ar/semana-santa/semana-santa-jujuy-revive-la-tradicion-las-doctrinas-yavi-n123123';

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

export const yavivillageCommunity = 'https://prensa.jujuy.gob.ar/cultura-siete-dias/cultura-siete-dias-musica-teatro-festivales-y-tradiciones-jujuy-n125957';

export const yavivillageCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de Yavi",
    title: "Pueblo de Yavi, Jujuy | Paseo a pie por el casco histórico",
    description: "Llegá desde La Quiaca por la RP 5 y recorré a pie el casco histórico de Yavi.",
    card: "Prepará un paseo por las calles históricas de Yavi.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "En Yavi, las calles anchas y las casas de adobe se abren hacia el paisaje seco de la Puna. La plaza cercana al río y las fachadas de la capilla y de la Casa del Marqués ayudan a orientarse en un paseo por el pueblo.",
    photoAlt: "Calle principal de Yavi entre casas bajas de adobe, con cerros al fondo",
    photoNote: "Foto del 28 de enero de 2007, redimensionada",
    directions: "Cómo llegar al pueblo de Yavi",
    approach: "Desde La Quiaca, seguí la RP 5 hacia el este unos 16 km. En el mapa, elegí el punto de la localidad de Yavi. Una vez en el pueblo, buscá la plaza junto al atrio de la capilla para empezar a pie.",
    map: "Abrir el mapa del pueblo de Yavi",
    faq: "Preguntas para preparar el paseo",
    nearby: "Otra parada en La Quiaca",
    sources: "Fuentes para preparar el paseo",
    routeSource: "Patrimonio de Argentina · Poblado histórico y acceso por la RP 5",
    walkSource: "Gobierno de Jujuy · Procesiones de Semana Santa en Yavi",
    nationalSource: "Turismo de Argentina · Qué ver a pie en Yavi",
    communitySource: "Gobierno de Jujuy · Agenda cultural de Yavi",
    questions: [
      { question: "¿Desde dónde conviene empezar a caminar?", answer: "Empezá en la plaza junto al atrio de la capilla. Usá la capilla y la Casa del Marqués como referencias y seguí por las calles públicas del casco histórico." },
      { question: "¿Qué detalles de las casas puedo mirar desde la calle?", answer: "Buscá paredes de adobe y techos tradicionales de caña, barro y paja. La ficha patrimonial explica que las fachadas dan a la calle y los patios quedan dentro de las casas." },
      { question: "¿Dónde se aprecia el paisaje del río?", answer: "El centro histórico se formó cerca del río. Desde las calles públicas de ese sector, buscá el contraste entre los sauces de la ribera y las laderas secas." },
      { question: "¿Qué pongo en el mapa para llegar desde La Quiaca?", answer: "Elegí Yavi como localidad de Jujuy y seguí la RP 5 hacia el este. El punto de Yavi Chico corresponde a otro poblado y el marcador de la Casa del Marqués señala solo ese edificio." },
      { question: "¿Qué cambia en las calles durante Semana Santa?", answer: "En 2026, la provincia anunció procesiones de las Doctrinas por el pueblo. Si viajás durante Semana Santa, revisá la agenda de tu año y dejá espacio a los participantes al caminar." },
      { question: "¿Cómo preparo un paseo corto a esta altura?", answer: "La localidad está a unos 3.500 metros. Llevá agua, hacé un primer tramo corto en el casco histórico y dejá tiempo para pausas antes de seguir." },
    ],
  },
  en: {
    name: "Yavi Village",
    title: "Yavi Village, Jujuy | A walk through the historic centre",
    description: "Reach Yavi from La Quiaca via Provincial Route 5 and explore the historic village on foot.",
    card: "Plan a walk through the historic streets of Yavi.",
    home: "Home",
    languages: "Languages",
    intro: "In Yavi, broad streets and adobe homes open onto the dry Puna landscape. The square near the river and the façades of the chapel and the Marquis’s House are landmarks for a walk around the village.",
    photoAlt: "Yavi’s main street lined with low adobe houses, with hills in the background",
    photoNote: "Photographed on 28 January 2007, resized",
    directions: "Getting to Yavi village",
    approach: "From La Quiaca, follow Provincial Route 5 east for about 16 kilometres. Choose the Yavi locality pin. Once in the village, look for the square by the chapel forecourt to begin your walk.",
    map: "Open the Yavi village map",
    faq: "Planning your walk",
    nearby: "Another stop in La Quiaca",
    sources: "Sources for planning a walk",
    routeSource: "Argentina heritage register · Historic village and Route 5",
    walkSource: "Government of Jujuy · Holy Week processions in Yavi",
    nationalSource: "Argentina tourism office · What to see on foot in Yavi",
    communitySource: "Government of Jujuy · Yavi cultural calendar",
    questions: [
      { question: "Where should I start walking?", answer: "Begin at the square by the chapel forecourt. Use the chapel and the Marquis’s House as landmarks, then follow public streets through the historic centre." },
      { question: "What details can I see from the street?", answer: "Look for adobe walls and traditional roofs made with reeds, mud and straw. The heritage register describes houses that face the street, with their courtyards inside." },
      { question: "Where can I see the river landscape?", answer: "The historic centre grew near the river. Look from public streets in that part of the village for the contrast between the willow trees by the river and the dry hillsides." },
      { question: "What should I enter in the map from La Quiaca?", answer: "Choose the locality of Yavi in Jujuy and follow Provincial Route 5 east. Yavi Chico is a different village, and the Marquis’s House pin marks a single building." },
      { question: "What happens in the streets during Holy Week?", answer: "In 2026, Jujuy announced the Doctrinas processions through the village. If you plan to visit during Holy Week, check that year’s calendar and give the procession room as you walk." },
      { question: "How should I plan a short walk at this altitude?", answer: "The village is about 3,500 metres above sea level. Bring water, start with a short stretch in the historic centre and leave time for breaks before walking farther." },
    ],
  },
  zh: {
    name: "亚维村",
    title: "胡胡伊省亚维村｜历史村落步行指南",
    description: "从拉基亚卡沿 5 号省道前往亚维，步行认识村落的土坯建筑和河谷风景。",
    card: "规划亚维历史村落的街道步行路线。",
    home: "首页",
    languages: "语言",
    intro: "亚维村的宽街和土坯房面向普纳高原的干燥山坡。河边广场、礼拜堂和侯爵故居的外立面，可以作为村内步行的参照。",
    photoAlt: "亚维主街两侧的低矮土坯房，远处可见山岭",
    photoNote: "拍摄于 2007 年 1 月 28 日，已缩放",
    directions: "怎么到亚维村",
    approach: "从拉基亚卡沿 5 号省道向东约 16 公里。地图选择胡胡伊省的亚维村落点。进村后，可找到礼拜堂前庭旁的广场，从那里开始步行。",
    map: "打开亚维村地图",
    faq: "步行常见问题",
    nearby: "拉基亚卡的另一站",
    sources: "步行资料来源",
    routeSource: "阿根廷国家遗产登记｜历史村落及 5 号省道",
    walkSource: "胡胡伊省政府｜亚维圣周巡游",
    nationalSource: "阿根廷国家旅游部门｜亚维步行所见",
    communitySource: "胡胡伊省政府｜亚维文化日程",
    questions: [
      { question: "从哪里开始走？", answer: "从礼拜堂前庭旁的广场出发。以礼拜堂和侯爵故居的外观为参照，沿历史村落的公共街道散步。" },
      { question: "从街上能看哪些建筑细节？", answer: "留意土坯墙和用芦苇、泥与茅草做成的传统屋顶。国家遗产资料记载，这里的住宅正面朝街，庭院在房屋内侧。" },
      { question: "哪里能看到河谷风景？", answer: "历史村落在河边发展起来。在靠河的公共街道上，可留意河岸柳树和干燥山坡的对比。" },
      { question: "从拉基亚卡出发时地图该选哪个点？", answer: "选择胡胡伊省的亚维村落点，沿 5 号省道向东。Yavi Chico 是另一处村落，侯爵故居的点只标那座建筑。" },
      { question: "圣周期间街道有什么变化？", answer: "胡胡伊省公布的 2026 年圣周活动包括 Doctrinas 巡游。如果在圣周到访，先确认当年日程，步行时给巡游队伍留出空间。" },
      { question: "在这个海拔怎样安排短程步行？", answer: "亚维海拔约 3,500 米。带水，先走历史村落里的一小段，留出休息时间，再决定是否继续。" },
    ],
  },
  it: {
    name: "Borgo di Yavi",
    title: "Borgo di Yavi, Jujuy | Passeggiata nel centro storico",
    description: "Raggiungi Yavi da La Quiaca lungo la Ruta Provincial 5 e visita a piedi il centro storico.",
    card: "Organizza una passeggiata per le strade storiche di Yavi.",
    home: "Pagina iniziale",
    languages: "Lingue",
    intro: "A Yavi, le strade larghe e le case in adobe si aprono sul paesaggio arido della Puna. La piazza vicino al fiume e le facciate della cappella e della Casa del Marchese sono punti di riferimento lungo la passeggiata.",
    photoAlt: "La strada principale di Yavi tra basse case in adobe, con le colline sullo sfondo",
    photoNote: "Foto del 28 gennaio 2007, ridimensionata",
    directions: "Come arrivare al borgo di Yavi",
    approach: "Da La Quiaca segui la Ruta Provincial 5 verso est per circa 16 km. Scegli il punto della località di Yavi sulla mappa. Una volta in paese, cerca la piazza accanto al sagrato della cappella per iniziare la passeggiata.",
    map: "Apri la mappa del borgo di Yavi",
    faq: "Come organizzare la passeggiata",
    nearby: "Un’altra tappa a La Quiaca",
    sources: "Fonti per organizzare la passeggiata",
    routeSource: "Registro argentino del patrimonio · Borgo storico e Ruta 5",
    walkSource: "Governo di Jujuy · Processioni della Settimana Santa a Yavi",
    nationalSource: "Turismo argentino · Che cosa vedere a piedi a Yavi",
    communitySource: "Governo di Jujuy · Agenda culturale di Yavi",
    questions: [
      { question: "Da dove conviene iniziare la passeggiata?", answer: "Parti dalla piazza accanto al sagrato. Prendi come riferimenti la cappella e la Casa del Marchese, poi segui le strade pubbliche del centro storico." },
      { question: "Quali dettagli delle case si vedono dalla strada?", answer: "Osserva i muri in adobe e i tetti tradizionali di canne, fango e paglia. Il registro del patrimonio descrive case affacciate sulla strada con cortili all’interno." },
      { question: "Dove si può osservare il paesaggio del fiume?", answer: "Il centro storico è sorto vicino al fiume. Nelle strade pubbliche di quella zona puoi osservare il contrasto tra i salici sulla riva e i pendii aridi." },
      { question: "Che cosa devo cercare sulla mappa partendo da La Quiaca?", answer: "Seleziona la località di Yavi nella provincia di Jujuy e segui la Ruta Provincial 5 verso est. Yavi Chico è un altro paese e il punto della Casa del Marchese indica soltanto quell’edificio." },
      { question: "Che cosa cambia nelle strade durante la Settimana Santa?", answer: "Nel 2026 la provincia ha annunciato le processioni delle Doctrinas attraverso il paese. Se visiti Yavi durante la Settimana Santa, verifica il programma dell’anno e lascia spazio al corteo." },
      { question: "Come preparo una breve passeggiata a questa quota?", answer: "Il paese si trova a circa 3.500 metri di altitudine. Porta acqua, comincia con un tratto breve nel centro storico e prevedi delle pause prima di proseguire." },
    ],
  },
};
