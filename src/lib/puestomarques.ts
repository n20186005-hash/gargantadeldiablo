import type { Locale } from '../i18n/config';

export const puestomarquesSlug = 'pueblo-puesto-del-marques-jujuy';
export const puestomarquesPhoto = '/nearby/pueblo-puesto-del-marques-jujuy.jpg';
export const puestomarquesPhotoSource = 'https://commons.wikimedia.org/wiki/File:Provincia_de_Jujuy_-_Departamento_Cochinoca_-_Estaci%C3%B3n_Puesto_del_Marqu%C3%A9s.jpg';
export const puestomarquesMap = 'https://mapcarta.com/es/20025784';
export const puestomarquesNational = 'https://www.produccion.jujuy.gob.ar/?p=2487';
export const puestomarquesRoute = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf#page=148';
export const puestomarquesWalk = 'https://prensa.jujuy.gob.ar/cultura/agenda-cultural-la-provincia-del-24-al-30-julio-n120305';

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

export const puestomarquesCommunity = 'https://culturayturismo.jujuy.gob.ar/2026/02/06/invitan-a-la-45a-edicion-del-festival-del-queso-la-doma-y-el-folclore-en-puesto-del-marques/';

export const puestomarquesCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de Puesto del Marqués",
    title: "Puesto del Marqués, Jujuy | Historia y paseo por el pueblo",
    description: "Ubicá el pueblo sobre la RN 9 al norte de Abra Pampa y prepará una parada que combina historia y calles de la Puna.",
    card: "Ubicá la iglesia y conocé la historia de Puesto del Marqués.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "Puesto del Marqués, en el departamento Cochinoca, reúne construcciones de adobe y lugares ligados a la historia de la Puna. Para una parada breve, tomá como referencia la iglesia de Copacabana y recorré las calles públicas cercanas.",
    photoAlt: "Galería con alero de madera de la antigua estación de Puesto del Marqués",
    photoNote: "Foto de archivo del 22 de julio de 2009 · archivo original",
    directions: "Cómo llegar a Puesto del Marqués",
    approach: "Desde Abra Pampa, seguí la RN 9 hacia el norte y usá el punto de Puesto del Marqués, Cochinoca. Una vez en el pueblo, ubicá la iglesia de Nuestra Señora de Copacabana en el mapa para orientarte a pie.",
    map: "Abrir el mapa del pueblo",
    faq: "Preguntas para preparar la parada",
    nearby: "Otra parada cerca de Abra Pampa",
    sources: "Fuentes para preparar la visita",
    routeSource: "Turismo de Jujuy · Historia del pueblo y reserva privada",
    walkSource: "Gobierno de Jujuy · Iglesia de Copacabana como punto de encuentro",
    nationalSource: "Gobierno de Jujuy · Inauguración del mercado local",
    communitySource: "Cultura de Jujuy · Festival del Queso de 2026",
    questions: [
      { question: "¿Qué punto elijo desde Abra Pampa?", answer: "Elegí Puesto del Marqués, departamento Cochinoca, sobre la RN 9. La Casa del Marqués queda en Yavi, otra localidad, y corresponde a un destino distinto." },
      { question: "¿Qué puedo ver durante una parada breve?", answer: "Usá la iglesia de Copacabana como referencia exterior y seguí por las calles públicas para observar construcciones de adobe. La imagen de la antigua estación del ferrocarril Belgrano es de 2009." },
      { question: "¿Por qué se conmemora el 14 de abril?", answer: "Ese día de 1815 hubo un combate de las guerras de Independencia en la localidad. La Ley 5870 de Jujuy fija la conmemoración y recuerda a los gauchos de Jujuy y Salta. Consultá la agenda local si buscás un acto." },
      { question: "¿Puedo contar con que el mercado esté abierto?", answer: "La provincia inauguró en 2022 un mercado de quesos, carnes y productos locales. Si el mercado es el motivo de tu parada, confirmá con la comuna los horarios y la disponibilidad para ese día." },
      { question: "¿Dónde consulto por el Festival del Queso?", answer: "La edición anunciada para el 7 y 8 de febrero de 2026 incluía música y degustaciones de quesos de vaca, cabra y oveja. Para otra edición, consultá el programa provincial del año de tu viaje." },
      { question: "¿La Reserva Queñoas de Mocaraite es parte del paseo por el pueblo?", answer: "La guía provincial identifica Mocaraite como reserva privada. Si te interesa, averiguá con la administración de la reserva si recibe visitas y cómo se autorizan. Para esta parada, quedate en las calles públicas del pueblo." },
    ],
  },
  en: {
    name: "Puesto del Marqués Village",
    title: "Puesto del Marqués, Jujuy | Village walk and local history",
    description: "Find the village on National Route 9 north of Abra Pampa and plan a short stop for local history and a walk on public streets.",
    card: "Find the church and learn about the history of Puesto del Marqués.",
    home: "Home",
    languages: "Languages",
    intro: "Puesto del Marqués, in the Cochinoca department, has adobe buildings and landmarks tied to the history of the Puna. For a short stop, use Copacabana Church as a landmark and explore the nearby public streets.",
    photoAlt: "Wooden canopy outside the former Puesto del Marqués railway station",
    photoNote: "Archive photograph, 22 July 2009 · original file",
    directions: "Getting to Puesto del Marqués",
    approach: "Follow National Route 9 north from Abra Pampa and use the Puesto del Marqués, Cochinoca village pin. Once in the village, find Nuestra Señora de Copacabana Church on the map to get your bearings on foot.",
    map: "Open the village map",
    faq: "Planning your stop",
    nearby: "Another stop near Abra Pampa",
    sources: "Sources for planning a visit",
    routeSource: "Jujuy Tourism · Village history and the private reserve",
    walkSource: "Government of Jujuy · Copacabana Church as a gathering point",
    nationalSource: "Government of Jujuy · Opening of the local market",
    communitySource: "Jujuy Culture · 2026 Cheese Festival",
    questions: [
      { question: "Which map pin should I use from Abra Pampa?", answer: "Choose Puesto del Marqués in the Cochinoca department, on National Route 9. The Marquis’s House is a separate destination in Yavi." },
      { question: "What can I see on a short stop?", answer: "Use Copacabana Church as an outdoor landmark and follow the public streets to see adobe buildings. The photo of the former Belgrano railway station dates from 2009." },
      { question: "Why is 14 April commemorated?", answer: "A battle in the Argentine Wars of Independence took place here on that day in 1815. Jujuy’s Law 5870 sets the commemoration and honours the gauchos of Jujuy and Salta. Check the local calendar if you want to attend a ceremony." },
      { question: "Can I count on the market being open?", answer: "The province opened a market for cheese, meat and other local products in 2022. If the market is your reason for stopping, check that day’s hours and availability with the local council." },
      { question: "Where can I find the Cheese Festival programme?", answer: "The edition announced for 7 and 8 February 2026 featured music and tastings of cow’s, goat’s and sheep’s cheeses. Check Jujuy’s programme for the year you plan to visit." },
      { question: "Is the Queñoas de Mocaraite reserve part of the village walk?", answer: "The provincial guide identifies Mocaraite as a private reserve. If you are interested, ask the reserve’s management whether it receives visitors and how permission works. Keep this village stop to public streets." },
    ],
  },
  zh: {
    name: "普埃斯托德尔马尔克斯村",
    title: "胡胡伊省普埃斯托德尔马尔克斯村｜历史与村内步行",
    description: "沿 9 号国道在阿夫拉潘帕以北定位这个村落，安排一段了解当地历史的公共街道步行。",
    card: "定位科帕卡巴纳教堂，了解村落历史。",
    home: "首页",
    languages: "语言",
    intro: "普埃斯托德尔马尔克斯位于科奇诺卡县，有土坯建筑和与普纳高原历史相关的地标。短暂停留可用科帕卡巴纳教堂定位，沿附近的公共街道步行。",
    photoAlt: "普埃斯托德尔马尔克斯旧车站外的木制廊檐",
    photoNote: "档案照片拍摄于 2009 年 7 月 22 日｜原档",
    directions: "怎么到普埃斯托德尔马尔克斯",
    approach: "从阿夫拉潘帕沿 9 号国道向北，在地图上选择科奇诺卡县的 Puesto del Marqués 村落点。进村后可在地图上找科帕卡巴纳圣母教堂，作为步行参照。",
    map: "打开村落地图",
    faq: "到访常见问题",
    nearby: "阿夫拉潘帕附近的另一站",
    sources: "到访资料来源",
    routeSource: "胡胡伊省旅游部门｜村落历史与私人保护区",
    walkSource: "胡胡伊省政府｜科帕卡巴纳教堂集会地点",
    nationalSource: "胡胡伊省政府｜当地市场启用公告",
    communitySource: "胡胡伊省文化部门｜2026 年奶酪节",
    questions: [
      { question: "从阿夫拉潘帕出发该选哪个地图点？", answer: "选择 9 号国道旁、科奇诺卡县的 Puesto del Marqués。侯爵故居在另一个村落亚维，需单独定位。" },
      { question: "短暂停留时能看些什么？", answer: "以科帕卡巴纳教堂外观为参照，沿公共街道看土坯建筑。页面所用的贝尔格拉诺铁路旧车站照片摄于 2009 年。" },
      { question: "为什么纪念 4 月 14 日？", answer: "1815 年这一天，独立战争的一场战斗发生在村里。胡胡伊省第 5870 号法设立纪念日，纪念胡胡伊和萨尔塔的高乔人。想参加纪念活动，先查当地日程。" },
      { question: "市场当天一定营业吗？", answer: "省方 2022 年启用了销售奶酪、肉类及其他本地产品的市场。如果专程为市场停留，先向村镇管理机构确认当天营业时间和供应情况。" },
      { question: "在哪里查奶酪节日程？", answer: "2026 年 2 月 7 日和 8 日公告的活动包括音乐表演，以及牛奶、山羊奶和绵羊奶制奶酪的品尝。其他届次请查出行当年的省方日程。" },
      { question: "莫卡赖特保护区属于村内步行范围吗？", answer: "省旅游指南将 Queñoas de Mocaraite 列为私人保护区。如有意到访，先向保护区管理方确认是否接待及许可方式。村内短暂停留可沿公共街道安排。" },
    ],
  },
  it: {
    name: "Borgo di Puesto del Marqués",
    title: "Puesto del Marqués, Jujuy | Passeggiata e storia locale",
    description: "Trova il borgo sulla Ruta Nacional 9 a nord di Abra Pampa e organizza una breve sosta tra storia e strade pubbliche.",
    card: "Individua la chiesa e scopri la storia di Puesto del Marqués.",
    home: "Pagina iniziale",
    languages: "Lingue",
    intro: "Puesto del Marqués, nel dipartimento di Cochinoca, conserva costruzioni in adobe e luoghi legati alla storia della Puna. Per una breve sosta, usa la chiesa di Copacabana come riferimento e percorri le strade pubbliche vicine.",
    photoAlt: "Pensilina in legno all’esterno della vecchia stazione ferroviaria di Puesto del Marqués",
    photoNote: "Foto d’archivio del 22 luglio 2009 · file originale",
    directions: "Come raggiungere Puesto del Marqués",
    approach: "Da Abra Pampa segui la Ruta Nacional 9 verso nord e usa il punto di Puesto del Marqués, Cochinoca. Una volta in paese, cerca sulla mappa la chiesa di Nuestra Señora de Copacabana per orientarti a piedi.",
    map: "Apri la mappa del borgo",
    faq: "Come organizzare la sosta",
    nearby: "Un’altra tappa vicino ad Abra Pampa",
    sources: "Fonti per organizzare la visita",
    routeSource: "Turismo di Jujuy · Storia del borgo e riserva privata",
    walkSource: "Governo di Jujuy · Chiesa di Copacabana come luogo di ritrovo",
    nationalSource: "Governo di Jujuy · Inaugurazione del mercato locale",
    communitySource: "Cultura di Jujuy · Festa del formaggio 2026",
    questions: [
      { question: "Quale punto scelgo partendo da Abra Pampa?", answer: "Scegli Puesto del Marqués, nel dipartimento di Cochinoca, sulla Ruta Nacional 9. La Casa del Marchese è un’altra destinazione e si trova a Yavi." },
      { question: "Che cosa posso vedere durante una breve sosta?", answer: "Usa la chiesa di Copacabana come riferimento esterno e segui le strade pubbliche per osservare le costruzioni in adobe. La fotografia della vecchia stazione della ferrovia Belgrano risale al 2009." },
      { question: "Perché si commemora il 14 aprile?", answer: "In quel giorno del 1815 qui si combatté uno scontro delle guerre d’indipendenza. La legge 5870 di Jujuy istituisce la commemorazione e ricorda i gauchos di Jujuy e Salta. Per assistere a una cerimonia, consulta il calendario locale." },
      { question: "Posso contare sull’apertura del mercato?", answer: "Nel 2022 la provincia ha inaugurato un mercato di formaggi, carni e altri prodotti locali. Se ti fermi per il mercato, verifica con il comune gli orari e la disponibilità per quel giorno." },
      { question: "Dove trovo il programma della Festa del formaggio?", answer: "L’edizione annunciata per il 7 e l’8 febbraio 2026 comprendeva musica e degustazioni di formaggi di mucca, capra e pecora. Per un’altra edizione, consulta il programma provinciale dell’anno in cui viaggi." },
      { question: "La riserva Queñoas de Mocaraite fa parte della passeggiata nel borgo?", answer: "La guida provinciale indica Mocaraite come riserva privata. Se ti interessa, chiedi al gestore se riceve visitatori e come ottenere il permesso. Per questa sosta, resta sulle strade pubbliche del borgo." },
    ],
  },
};
