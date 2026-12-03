import type { Locale } from '../i18n/config';

export const catuaSlug = 'pueblo-de-catua-jujuy';
export const catuaPhoto = '/nearby/pueblo-de-catua-jujuy.jpg';
export const catuaPhotoSource = 'https://commons.wikimedia.org/wiki/File:Almac%C3%A9n_El_Sin_Rival,_Cat%C3%BAa,_Jujuy,_Argentina_-_panoramio.jpg';
export const catuaMap = 'https://mapcarta.com/es/20070168';
export const catuaSetting = 'https://prensa.jujuy.gob.ar/hacienda/el-ministro-hacienda-participo-las-fiestas-patronales-catua-n124458';
export const catuaRoute = 'https://prensa.jujuy.gob.ar/trabajo/programa-promocion-la-mineria-pequena-escala-canteras-n105183';
export const catuaHistory = 'https://www.jbic.go.jp/en/business-areas/environment/projects/image/000012943.pdf#page=175';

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
  settingSource: string;
  visitorInfoSource: string;
  routeSource: string;
  historySource: string;
}

export const catuaVisitorInfo = 'https://www.turismo.jujuy.gob.ar/contacto/';

export const catuaCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de Catua",
    title: "Catua, Jujuy | Plaza Divino Niño y calles del pueblo",
    description: "Ubicá Catua en el departamento Susques y prepará una parada por la Plaza Divino Niño y las calles públicas del pueblo.",
    card: "Encontrá la Plaza Divino Niño y prepará una vuelta corta por las calles públicas de Catua.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "Catua es un pueblo del sur del departamento Susques, en la Puna de Jujuy. La Plaza Divino Niño es un punto de partida para una vuelta corta por las calles públicas. En el pueblo se pueden observar ejemplos del uso local de toba, una roca que la provincia documentó en la plaza, la iglesia, los frentes y las veredas.",
    photoAlt: "Fachada del antiguo almacén El Sin Rival en Catua, con su cartel sobre la puerta",
    photoNote: "Foto de archivo del frente del almacén, publicada en 2011 y reproducida sin cambios",
    directions: "Dónde queda y cómo preparar la llegada",
    approach: "En el mapa elegí Catua, departamento Susques, Jujuy. Si llegás desde la RN 52, consultá por el tramo local hasta el pueblo antes de salir. Acordá la vuelta con tu transporte y hacé el recorrido a pie por las calles públicas.",
    map: "Abrir el mapa del pueblo",
    faq: "Preguntas para preparar la parada",
    nearby: "Otro pueblo del departamento Susques",
    sources: "Fuentes para preparar la visita",
    routeSource: "Gobierno de Jujuy · Uso local de la toba",
    historySource: "Informe de campo · Plaza Divino Niño y paseo peatonal",
    settingSource: "Gobierno de Jujuy · Fiestas patronales de julio de 2026",
    visitorInfoSource: "Turismo de Jujuy · Oficinas de información",
    questions: [
      { question: "¿Qué punto del mapa tengo que elegir?", answer: "Seleccioná Catua, en el departamento Susques de Jujuy. El marcador indica el pueblo. Si querés empezar por la plaza, buscá Plaza Divino Niño al llegar al casco." },
      { question: "¿Qué referencias ayudan a reconocer la plaza?", answer: "El relevamiento de campo identifica la Plaza Divino Niño por su perímetro cercado, los juegos y una escultura que representa a un trabajador minero. El mismo informe distingue un paseo peatonal para recreación." },
      { question: "¿Dónde puedo ver la toba en el pueblo?", answer: "El Gobierno de Jujuy registró su uso en la plaza, la iglesia y otros frentes y veredas. Podés observar estos elementos desde la vía pública durante un paseo por el casco." },
      { question: "¿Qué conviene verificar antes de salir de la RN 52?", answer: "Preguntá a Vialidad por el estado del tramo entre la RN 52 y Catua. El Gobierno provincial registró interrupciones en el acceso por tormentas en enero de 2026. Acordá el regreso si viajás con un conductor." },
      { question: "¿Cómo confirmo una actividad en el pueblo?", answer: "La provincia documentó la fiesta de la Virgen del Carmen en julio de 2026. Para una próxima visita, buscá el anuncio de ese año o consultá en Turismo de Jujuy por la fecha, el lugar y las condiciones de ingreso." },
      { question: "¿Qué lugar muestra la foto de archivo?", answer: "Muestra el frente del almacén El Sin Rival. El nombre está en el cartel de la fachada. Es una imagen de la arquitectura del pueblo publicada en 2011. Para la parada actual, tomá la plaza como referencia." },
    ],
  },
  en: {
    name: "Catua Village",
    title: "Catua, Jujuy | Plaza Divino Niño and village streets",
    description: "Find Catua in Susques Department and plan a stop at Plaza Divino Niño and the village's public streets.",
    card: "Find Plaza Divino Niño and plan a short walk on Catua's public streets.",
    home: "Home",
    languages: "Languages",
    intro: "Catua is a village in southern Susques Department, in Jujuy's Puna. Plaza Divino Niño is a starting point for a short walk on public streets. You can see examples of the local use of tuff, a stone the province documented in the square, church, façades and sidewalks.",
    photoAlt: "Façade of the old El Sin Rival store in Catua, with its sign above the door",
    photoNote: "Archival photograph of the storefront, published in 2011 and reproduced unchanged",
    directions: "Find the village and plan your approach",
    approach: "Choose Catua in Susques Department, Jujuy. If you are coming from RN 52, check the condition of the local section to the village before leaving. Arrange the return with your driver and explore the centre on public streets.",
    map: "Open the village map",
    faq: "Questions to plan your stop",
    nearby: "Another village in Susques Department",
    sources: "Sources for planning your visit",
    routeSource: "Jujuy Government · Local use of tuff",
    historySource: "Field survey · Plaza Divino Niño and pedestrian promenade",
    settingSource: "Jujuy Government · Patronal festival in July 2026",
    visitorInfoSource: "Jujuy Tourism · Visitor information offices",
    questions: [
      { question: "Which point should I select on the map?", answer: "Select Catua in Susques Department, Jujuy. The marker identifies the village. If you want to start at the square, look for Plaza Divino Niño once you reach the centre." },
      { question: "How can I recognize the square?", answer: "A field survey describes Plaza Divino Niño as enclosed, with play equipment and a statue of a mine worker. The same survey identifies a separate promenade for recreation." },
      { question: "Where can I see tuff in the village?", answer: "The Jujuy government records its use in the square, the church and other façades and sidewalks. Look for it from public streets while walking around the village centre." },
      { question: "What should I check before leaving RN 52?", answer: "Ask the provincial road authority about conditions between RN 52 and Catua. The provincial government reported storm-related access disruptions in January 2026. If you have hired a driver, arrange the return in advance." },
      { question: "How can I confirm a village event?", answer: "The province documented a festival for Our Lady of Mount Carmel in July 2026. For a future visit, check that year's announcement or ask Jujuy Tourism for the date, venue and entry arrangements." },
      { question: "What does the archival photograph show?", answer: "It shows the El Sin Rival storefront, with its name on the sign. The photograph illustrates the village's architecture and was published in 2011. Use the square as your landmark when you visit." },
    ],
  },
  zh: {
    name: "卡图阿村",
    title: "胡胡伊卡图阿村｜圣婴广场与村内公共街道",
    description: "在胡胡伊省苏斯克斯县找到卡图阿村，从圣婴广场出发，沿公共街道短走一圈。",
    card: "找到卡图阿村的圣婴广场，沿附近公共街道走一圈。",
    home: "首页",
    languages: "语言",
    intro: "卡图阿村位于胡胡伊省苏斯克斯县南部的普纳高原。可以从圣婴广场出发，沿周边公共街道走一小段。省方资料记录了当地凝灰岩在广场、教堂、外墙和人行道上的用途。",
    photoAlt: "卡图阿村 El Sin Rival 旧店的外墙与门上招牌",
    photoNote: "店面档案照，2011 年上传，原样刊载",
    directions: "找到村落和前往路线",
    approach: "在地图上选择胡胡伊省苏斯克斯县的 Catua。从 52 号国道过来时，出发前先核实通村路段的状况。和司机约好返程，抵达后可沿公共街道步行。",
    map: "打开村落地图",
    faq: "出发前常见问题",
    nearby: "苏斯克斯县的另一座村落",
    sources: "参观信息来源",
    routeSource: "胡胡伊省政府 · 当地凝灰岩的用途",
    historySource: "实地调查 · 圣婴广场和步道",
    settingSource: "胡胡伊省政府 · 2026 年 7 月守护圣人庆典",
    visitorInfoSource: "胡胡伊省旅游部门 · 游客咨询办公室",
    questions: [
      { question: "地图上该选哪个点？", answer: "选择胡胡伊省苏斯克斯县的 Catua。图钉表示村落。抵达村中心后，可找圣婴广场，西语名称为 Plaza Divino Niño。" },
      { question: "如何辨认圣婴广场？", answer: "实地调查记录，广场有围栏、儿童游乐设施和一座矿工雕塑。调查还记载了另一处供休闲活动使用的步道。" },
      { question: "村里哪里能看到凝灰岩？", answer: "省方记录了它在广场、教堂、其他沿街立面和人行道上的用途。走村中心公共街道时，可以留意这些地方。" },
      { question: "离开 52 号国道前要确认什么？", answer: "向省公路部门核实 52 号国道至卡图阿村的路况。省方曾于 2026 年 1 月记录暴雨影响通村道路。如果约车，提前确认返程。" },
      { question: "怎样确认村里的活动？", answer: "省方记录了 2026 年 7 月的卡门圣母庆典。计划参加以后的活动时，可查当年公告，或向省旅游部门确认日期、地点和入场安排。" },
      { question: "档案照拍的是哪里？", answer: "照片拍的是 El Sin Rival 旧店沿街外墙，招牌上可见店名。这张 2011 年上传的照片用于介绍村落建筑。到访时可用圣婴广场定位。" },
    ],
  },
  it: {
    name: "Borgo di Catua",
    title: "Catua, Jujuy | Plaza Divino Niño e vie del borgo",
    description: "Individua Catua nel dipartimento di Susques e organizza una sosta a Plaza Divino Niño e nelle vie pubbliche.",
    card: "Trova Plaza Divino Niño e organizza un giro a piedi lungo le vie pubbliche di Catua.",
    home: "Home",
    languages: "Lingue",
    intro: "Catua è un borgo della Puna di Jujuy, nel sud del dipartimento di Susques. Plaza Divino Niño è un punto di partenza per una passeggiata breve lungo le vie pubbliche. Nel borgo si possono osservare esempi dell'uso locale del tufo, documentato dalla provincia nella piazza, nella chiesa, nelle facciate e nei marciapiedi.",
    photoAlt: "Facciata della vecchia bottega El Sin Rival a Catua, con l'insegna sopra la porta",
    photoNote: "Foto d'archivio della facciata, pubblicata nel 2011 e riprodotta senza modifiche",
    directions: "Dove si trova e come organizzare l'arrivo",
    approach: "Scegli Catua nel dipartimento di Susques, Jujuy. Se arrivi dalla RN 52, verifica le condizioni del tratto locale prima di partire. Concorda il ritorno con chi ti accompagna e visita il centro lungo le vie pubbliche.",
    map: "Apri la mappa del borgo",
    faq: "Domande per organizzare la sosta",
    nearby: "Un altro borgo del dipartimento di Susques",
    sources: "Fonti per preparare la visita",
    routeSource: "Governo di Jujuy · Uso locale del tufo",
    historySource: "Indagine sul campo · Plaza Divino Niño e passeggiata pedonale",
    settingSource: "Governo di Jujuy · Festa patronale di luglio 2026",
    visitorInfoSource: "Turismo di Jujuy · Uffici d'informazione",
    questions: [
      { question: "Quale punto devo scegliere sulla mappa?", answer: "Seleziona Catua, nel dipartimento di Susques della provincia di Jujuy. Il punto indica il borgo. Una volta in centro, cerca Plaza Divino Niño per iniziare il giro." },
      { question: "Come riconosco la piazza?", answer: "Un'indagine sul campo descrive Plaza Divino Niño con recinzione, giochi e una scultura che raffigura un minatore. Lo stesso rapporto indica una passeggiata pedonale separata, usata per lo svago." },
      { question: "Dove posso osservare il tufo nel borgo?", answer: "Il governo di Jujuy ne documenta l'uso nella piazza, nella chiesa e in altre facciate e marciapiedi. Puoi cercarlo dalle vie pubbliche durante un giro del centro." },
      { question: "Che cosa verifico prima di lasciare la RN 52?", answer: "Chiedi all'ente stradale provinciale come si presenta il tratto tra la RN 52 e Catua. Nel gennaio 2026 la provincia segnalò difficoltà di accesso a causa delle tempeste. Se viaggi con un autista, organizza in anticipo il ritorno." },
      { question: "Come posso confermare un evento nel borgo?", answer: "La provincia ha documentato la festa della Madonna del Carmine nel luglio 2026. Per una visita futura, consulta l'annuncio dell'anno o chiedi a Turismo di Jujuy data, luogo e modalità di accesso." },
      { question: "Che cosa mostra la foto d'archivio?", answer: "Mostra la facciata della bottega El Sin Rival, riconoscibile dall'insegna. Pubblicata nel 2011, illustra l'architettura del borgo. Per orientarti durante la visita, usa la piazza come riferimento." },
    ],
  },
};
