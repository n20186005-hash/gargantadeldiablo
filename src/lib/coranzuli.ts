import type { Locale } from '../i18n/config';

export const coranzuliSlug = 'pueblo-de-coranzuli-jujuy';
export const coranzuliPhoto = '/nearby/pueblo-de-coranzuli-jujuy.jpg';
export const coranzuliPhotoSource = 'https://revistas.ubiobio.cl/index.php/AS/en/article/download/3174/3191/15162#page=5';
export const coranzuliMap = 'https://mapcarta.com/es/20066226';
export const coranzuliNational = 'https://hacienda.jujuy.gob.ar/recibimos-al-comisionado-municipal-de-coranzuli/';
export const coranzuliRoute = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf#page=159';
export const coranzuliWalk = 'https://www.scielo.cl/scielo.php?pid=S0718-34022020000300367&script=sci_arttext';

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

export const coranzuliCommunity = 'https://prensa.jujuy.gob.ar/semana-los-museos/semana-los-museos-30-espacios-culturales-entrada-libre-y-gratuita-n123712';

export const coranzuliCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de Coranzulí",
    title: "Coranzulí, Jujuy | Plaza y paseo por el pueblo",
    description: "Ubicá Coranzulí en la Ruta Nacional 40 y prepará una parada a pie en la plaza y las calles públicas del pueblo.",
    card: "Ubicá la plaza, la iglesia y la avenida principal de Coranzulí.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "Coranzulí es un pueblo de la Puna jujeña, en el departamento Susques. La plaza del sector norte y la iglesia frente a ella sirven para orientarse antes de caminar por las calles públicas hacia la avenida principal.",
    photoAlt: "Vista elevada de Coranzulí con plaza, iglesia, calles y cerros al fondo",
    photoNote: "Foto publicada en 2018, figura 2 extraída del artículo con su marca original",
    directions: "Cómo llegar a Coranzulí",
    approach: "Ubicá el pueblo de Coranzulí sobre la RN 40, al norte de Susques. Consultá el estado del tramo y del acceso local antes de salir.",
    map: "Abrir el mapa del pueblo",
    faq: "Preguntas para preparar la parada",
    nearby: "Otro pueblo de la Puna jujeña",
    sources: "Fuentes para preparar la visita",
    routeSource: "Turismo de Jujuy · Guía de la Puna",
    walkSource: "Revista de Geografía Norte Grande · Plano y trazado del pueblo",
    nationalSource: "Gobierno de Jujuy · Propuesta para la plaza y el mirador",
    communitySource: "Cultura de Jujuy · Actividades del museo en mayo de 2026",
    questions: [
      { question: "¿Qué punto elijo en el mapa?", answer: "Elegí el punto de la localidad de Coranzulí, en el departamento Susques. El río del mismo nombre y el complejo termal tienen ubicaciones distintas." },
      { question: "¿Dónde conviene empezar una parada corta?", answer: "Empezá en la plaza del sector norte. Desde allí podés ver el exterior de la iglesia de Nuestra Señora del Rosario y orientarte antes de seguir por las calles próximas." },
      { question: "¿Qué puedo observar al caminar hacia la avenida principal?", answer: "La avenida corre de norte a sur y ayuda a leer el crecimiento del pueblo hacia el sur. Mirá desde la calle cómo se alternan las construcciones bajas de tierra con otras de materiales más recientes." },
      { question: "¿Qué es el Centro Cultural y Museo Amalio R. Puca?", answer: "La comunidad rehabilitó una casa que había albergado la primera escuela del pueblo. La provincia anunció actividades allí en mayo de 2026. Si querés visitarlo por dentro, confirmá con el centro la atención para tu fecha." },
      { question: "¿Cómo preparo el viaje desde Susques?", answer: "Tomá como referencia el tramo de la Ruta Nacional 40 hacia el norte. Antes de partir, consultá a Vialidad por el estado del tramo y consultá en la comuna por el acceso desde la ruta al pueblo." },
      { question: "¿Puedo contar con el mirador o el lago en mi recorrido?", answer: "La provincia anunció una propuesta de mejora del acceso al mirador y de construcción de un lago artificial. Para una parada breve, planificá el paseo alrededor de la plaza y consultá con la comuna si el mirador tiene acceso habilitado." },
    ],
  },
  en: {
    name: "Coranzulí Village",
    title: "Coranzulí, Jujuy | Square and village walk",
    description: "Locate Coranzulí on National Route 40 and plan a short walk through the village square and surrounding public streets.",
    card: "Find Coranzulí’s square, church and main avenue.",
    home: "Home",
    languages: "Languages",
    intro: "Coranzulí is a village in the Susques department of Jujuy’s Puna. The square in the northern part of the village and the church facing it are landmarks for a walk along public streets toward the main avenue.",
    photoAlt: "Elevated view of Coranzulí showing its square, church, streets and hills",
    photoNote: "Photograph published in 2018, extracted from figure 2 with the original annotation",
    directions: "Getting to Coranzulí",
    approach: "Find Coranzulí village on National Route 40 north of Susques. Check conditions on the road and the local approach before setting out.",
    map: "Open the village map",
    faq: "Planning your stop",
    nearby: "Another village in Jujuy’s Puna",
    sources: "Sources for planning your visit",
    routeSource: "Jujuy Tourism · Puna guide",
    walkSource: "Revista de Geografía Norte Grande · Village map and layout",
    nationalSource: "Government of Jujuy · Square and lookout proposal",
    communitySource: "Jujuy Culture · Museum events in May 2026",
    questions: [
      { question: "Which pin should I use?", answer: "Choose the Coranzulí village pin in the Susques department. The river of the same name and the hot springs complex have separate locations." },
      { question: "Where should I start on a short stop?", answer: "Start at the square on the north side of the village. From there you can see the exterior of Our Lady of the Rosary Church and get your bearings for a walk along the nearby streets." },
      { question: "What can I look for on a walk toward the main avenue?", answer: "The main avenue runs north–south and helps explain how the village grew southward. From the street, look for low earthen buildings alongside structures made with newer materials." },
      { question: "What is the Amalio R. Puca Cultural Centre and Museum?", answer: "The community restored a house that once held the village’s first school. The province listed events there in May 2026. Ask the centre about access for your date if you want to go inside." },
      { question: "How should I plan the drive from Susques?", answer: "Use the northbound section of National Route 40 as your reference. Before leaving, check conditions on that section with the highway authority and ask the local council about the approach from the road into the village." },
      { question: "Can I include the lookout or the lake on my walk?", answer: "The province described a proposal to improve lookout access and build an artificial lake. For a short stop, plan around the square and ask the local council whether visitors can currently reach the lookout." },
    ],
  },
  zh: {
    name: "科兰苏利村",
    title: "胡胡伊科兰苏利村｜广场与村街步行",
    description: "在 40 号国道旁找到科兰苏利，从村广场出发，沿附近公共街道步行。",
    card: "找到科兰苏利的广场、教堂和主要街道。",
    home: "首页",
    languages: "语言",
    intro: "科兰苏利位于胡胡伊普纳高原的苏斯克斯县。村北的广场和对面的教堂适合作为步行地标，从这里可以沿公共街道走向主街。",
    photoAlt: "俯瞰科兰苏利村，可见广场、教堂、街巷和远处的山坡",
    photoNote: "照片刊于 2018 年，提取自论文图 2，保留原刊标记",
    directions: "怎么去科兰苏利",
    approach: "在苏斯克斯以北的 40 号国道旁选择科兰苏利村落点。出发前核对沿途路况和进村道路。",
    map: "打开村落地图",
    faq: "到访常见问题",
    nearby: "胡胡伊普纳高原的另一座村落",
    sources: "到访资料来源",
    routeSource: "胡胡伊旅游部门｜普纳指南",
    walkSource: "《Revista de Geografía Norte Grande》｜村落地图与街巷格局",
    nationalSource: "胡胡伊省政府｜广场和观景点改造提案",
    communitySource: "胡胡伊文化部门｜2026 年 5 月博物馆活动",
    questions: [
      { question: "地图上选哪个点？", answer: "选苏斯克斯县的科兰苏利村落点。同名河流和温泉综合区各有自己的位置。" },
      { question: "短暂停留从哪里开始？", answer: "从村北的广场走起。这里能看见玫瑰圣母教堂外观，也方便找准方向后沿附近街道步行。" },
      { question: "走向主街时可以观察什么？", answer: "主街呈南北走向，可以用来理解村落向南扩展的格局。从路边留意低矮的土墙建筑与使用较新材料的建筑如何并列。" },
      { question: "阿马利奥·R·普卡文化中心暨博物馆是什么？", answer: "当地社区修缮了一座曾是村里第一所学校的房屋。省里公布过 2026 年 5 月在此举行的活动。想进馆，请向文化中心确认到访当天能否入内。" },
      { question: "从苏斯克斯出发前要核对什么？", answer: "以向北的 40 号国道为参考。出发前向公路部门核对这一段的路况，再向村公所确认从国道进村的道路。" },
      { question: "步行可以安排观景点或人工湖吗？", answer: "省政府介绍的是改善观景点入口及修建人工湖的提案。短暂停留可先安排广场周边，想去观景点时，向村公所确认当天是否可达。" },
    ],
  },
  it: {
    name: "Borgo di Coranzulí",
    title: "Borgo di Coranzulí, Jujuy | Piazza e passeggiata",
    description: "Individua Coranzulí lungo la Ruta Nacional 40 e organizza una breve passeggiata tra la piazza e le vie pubbliche del borgo.",
    card: "Individua la piazza, la chiesa e il viale principale di Coranzulí.",
    home: "Home",
    languages: "Lingue",
    intro: "Coranzulí è un borgo della Puna di Jujuy, nel dipartimento di Susques. La piazza nel settore nord del borgo e la chiesa di fronte sono i riferimenti per una passeggiata lungo le strade pubbliche verso il viale principale.",
    photoAlt: "Veduta rialzata di Coranzulí con la piazza, la chiesa, le vie e i rilievi sullo sfondo",
    photoNote: "Fotografia pubblicata nel 2018, estratta dalla figura 2 con l’annotazione originale",
    directions: "Come arrivare a Coranzulí",
    approach: "Individua Coranzulí lungo la Ruta Nacional 40, a nord di Susques. Verifica le condizioni della strada e dell’accesso locale prima di partire.",
    map: "Apri la mappa del borgo",
    faq: "Domande per organizzare la sosta",
    nearby: "Un altro borgo della Puna di Jujuy",
    sources: "Fonti per organizzare la visita",
    routeSource: "Turismo di Jujuy · Guida della Puna",
    walkSource: "Revista de Geografía Norte Grande · Pianta e assetto del borgo",
    nationalSource: "Governo di Jujuy · Proposta per la piazza e il belvedere",
    communitySource: "Cultura di Jujuy · Attività del museo a maggio 2026",
    questions: [
      { question: "Quale punto devo scegliere sulla mappa?", answer: "Scegli il punto del borgo di Coranzulí, nel dipartimento di Susques. Il fiume omonimo e il complesso termale si trovano in punti distinti." },
      { question: "Da dove conviene partire per una sosta breve?", answer: "Parti dalla piazza nella parte nord del borgo. Da lì puoi vedere l’esterno della chiesa di Nostra Signora del Rosario e orientarti prima di percorrere le vie vicine." },
      { question: "Che cosa osservare lungo il percorso verso il viale principale?", answer: "Il viale corre da nord a sud e aiuta a leggere l’espansione del borgo verso sud. Dalla strada osserva gli edifici bassi in terra accanto a quelli realizzati con materiali più recenti." },
      { question: "Che cos’è il Centro culturale e museo Amalio R. Puca?", answer: "La comunità ha recuperato una casa che ospitava la prima scuola del borgo. La provincia vi ha annunciato attività a maggio 2026. Per entrare, chiedi al centro se accoglie visitatori il giorno della tua visita." },
      { question: "Come organizzo il viaggio da Susques?", answer: "Prendi come riferimento il tratto della Ruta Nacional 40 verso nord. Prima di partire chiedi all’ente stradale le condizioni del tratto e al comune quelle dell’accesso al borgo." },
      { question: "Posso includere il belvedere o il lago nella passeggiata?", answer: "La provincia ha presentato una proposta per migliorare l’accesso al belvedere e costruire un lago artificiale. Per una sosta breve, organizza il giro attorno alla piazza e chiedi al comune se il belvedere è raggiungibile." },
    ],
  },
};
