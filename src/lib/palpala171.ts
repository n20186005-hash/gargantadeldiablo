import type { Locale } from '../i18n/config';

export const palpala171Slug = 'plaza-aguas-danzantes-palpala-jujuy';
export const palpala171Photo = '/nearby/plaza-aguas-danzantes-palpala-jujuy.jpg';
export const palpala171PhotoSource = "https://commons.wikimedia.org/wiki/File:Jujuy_ciudad_de_Palpal%C3%A1_Plaza_de_Aguas_danzantes.jpg";
export const palpala171Map = "https://www.google.com/maps?cid=13183552411405969438";
export const palpala171Route = "https://culturayturismo.jujuy.gob.ar/2026/10/15/cultura-en-siete-dias-la-manka-fiesta-teatro-y-musica-en-jujuy/";
export const palpala171Province = "https://boletinoficial.jujuy.gob.ar/?p=169960";
export const palpala171Operator = "https://mapcarta.com/es/W286356923";

interface ArtisanWalkCopy {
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

export const palpala171Copy: Record<Locale, ArtisanWalkCopy> = {
  es: {
    name: "Plaza de las Aguas Danzantes de Palpalá",
    title: "Plaza de las Aguas Danzantes de Palpalá: mapa y visita",
    description: "Ubicá el predio Aguas Danzantes en Palpalá, encontrá la Plaza del Ajedrez y consultá la agenda antes de ir por un espectáculo.",
    card: "Encontrá la fuente y las piezas gigantes de ajedrez en el acceso sur a Palpalá.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "El predio de las Aguas Danzantes es un espacio público al aire libre en el acceso sur de Palpalá. Junto a la fuente está la Plaza del Ajedrez, con un tablero en el piso y piezas de gran tamaño. El municipio reúne allí a feriantes y artistas en distintas fechas del año.",
    photoAlt: "Tablero de piso con un rey y una reina gigantes en la plaza contigua a la fuente de Aguas Danzantes.",
    photoNote: "Foto del 27 de enero de 2021, publicada en sus dimensiones originales.",
    directions: "Cómo llegar y preparar la visita",
    approach: "Usá el marcador de la fuente para llegar por avenida Mina 9 de Octubre, en el acceso desde la RN 66. Si llegás a la terminal de ómnibus de Palpalá, orientate con el mapa y cruzá la avenida por los pasos habilitados.",
    map: "Abrir el mapa de Aguas Danzantes",
    faq: "Preguntas frecuentes",
    nearby: "Otra visita en el Gran Jujuy",
    nearbyName: "Parque Lineal Xibi Xibi",
    sources: "Fuentes de la guía",
    routeSource: "Cultura de Jujuy: actividades públicas en el predio",
    provinceSource: "Boletín Oficial de Jujuy: ubicación del predio",
    operatorSource: "Mapcarta: Plaza del Ajedrez junto a la fuente",
    questions: [
      { question: "¿Dónde está la plaza de las Aguas Danzantes?", answer: "Está en el acceso sur a Palpalá, junto a la avenida Mina 9 de Octubre. El marcador del mapa lleva a la fuente del predio." },
      { question: "¿Se puede ver el espectáculo de la fuente cualquier día?", answer: "La fuente se ha incluido en programaciones especiales, y las fuentes consultadas no publican un horario diario. Confirmá fecha y hora con el municipio antes de viajar por el espectáculo." },
      { question: "¿Qué se puede ver si no hay un evento?", answer: "Podés pasar por la Plaza del Ajedrez, junto a la fuente, y ver el tablero del piso y las piezas gigantes desde el espacio público." },
      { question: "¿Cómo averiguo si habrá una feria o un recital?", answer: "Consultá la agenda provincial o los anuncios de la Municipalidad de Palpalá para tus fechas. Reconfirmá el lugar y la hora el día del evento." },
      { question: "¿Puedo llegar a pie desde la terminal de ómnibus?", answer: "La terminal de Palpalá queda cerca del predio. Mirá el trayecto peatonal en el mapa y usá los cruces habilitados en el acceso sur." },
      { question: "¿Cómo distingo la fuente del tablero en el mapa?", answer: "El primer enlace marca la fuente de Aguas Danzantes. La ficha de la Plaza del Ajedrez, en las fuentes, identifica el sector vecino que aparece en la foto." },
    ],
  },
  en: {
    name: "Palpalá Dancing Waters Square",
    title: "Palpalá Dancing Waters Square: map and visitor guide",
    description: "Find the Dancing Waters fountain and Chess Square in Palpalá, and check event dates before making a trip to see a show.",
    card: "Find the fountain and giant chess pieces at the southern entrance to Palpalá.",
    home: "Home",
    languages: "Guide languages",
    intro: "Dancing Waters is an outdoor public space at the southern entrance to Palpalá. Beside the fountain, Chess Square has a board laid into the ground and oversized pieces. The municipality uses the grounds for markets and performances on selected dates.",
    photoAlt: "Ground-level chessboard and giant king and queen beside the Dancing Waters fountain.",
    photoNote: "Photographed on 27 January 2021 and shown at its original dimensions.",
    directions: "Getting there and planning a visit",
    approach: "Use the fountain pin to find the site off Avenida Mina 9 de Octubre, near the RN 66 approach. If you arrive at Palpalá’s bus terminal, check the walking route and use designated crossings.",
    map: "Open the Dancing Waters map",
    faq: "Frequently asked questions",
    nearby: "Another stop in Greater Jujuy",
    nearbyName: "Xibi Xibi Linear Park",
    sources: "Guide sources",
    routeSource: "Jujuy Culture: public events at Dancing Waters",
    provinceSource: "Jujuy Official Gazette: location of the site",
    operatorSource: "Mapcarta: Chess Square next to the fountain",
    questions: [
      { question: "Where is Dancing Waters Square?", answer: "It is at the southern entrance to Palpalá, beside Avenida Mina 9 de Octubre. The map pin marks the fountain." },
      { question: "Can I see the fountain show any day?", answer: "The fountain has featured in special programmes, and the sources do not list a daily schedule. Check the date and time with the municipality before making a trip for the show." },
      { question: "What can I see when there is no event?", answer: "Walk over to Chess Square next to the fountain. You can see the board set into the ground and the giant pieces from the public space." },
      { question: "How can I find out about markets or concerts?", answer: "Check the provincial calendar or Palpalá municipality’s notices for your travel dates. Confirm the time and location again on the day." },
      { question: "Can I walk from the bus terminal?", answer: "Palpalá’s bus terminal is near the site. Check the walking route and use the designated crossings at the southern approach." },
      { question: "How can I tell the fountain and chessboard apart on the map?", answer: "The main map link marks the Dancing Waters fountain. The Chess Square link in the sources marks the neighbouring area shown in the photo." },
    ],
  },
  zh: {
    name: "帕尔帕拉舞动喷泉广场",
    title: "帕尔帕拉舞动喷泉广场｜地图与到访指南",
    description: "查找帕尔帕拉舞动喷泉和国际象棋广场的位置，了解如何从南入口前往，以及去看演出前怎样查活动安排。",
    card: "从帕尔帕拉南入口找到喷泉和巨型国际象棋棋子。",
    home: "首页",
    languages: "本指南语言",
    intro: "舞动喷泉广场是帕尔帕拉南入口的一处户外公共场地。喷泉旁是国际象棋广场，地面铺有棋盘，立着巨型棋子。市镇会在不同日期于这里举办市集和演出。",
    photoAlt: "舞动喷泉旁的地面棋盘，两侧是巨型的国王和王后棋子。",
    photoNote: "实拍于 2021 年 1 月 27 日，按原图尺寸发布。",
    directions: "怎样到达和安排到访",
    approach: "从 RN 66 南入口经 Mina 9 de Octubre 大道进入帕尔帕拉，用喷泉地图标记定位。若从帕尔帕拉客运站步行，先查看路线，并通过指定过街点穿过大道。",
    map: "打开舞动喷泉地图",
    faq: "常见问题",
    nearby: "大胡胡伊的另一处停留点",
    nearbyName: "希比希比线性公园",
    sources: "资料来源",
    routeSource: "胡胡伊省文化旅游厅的场地公开活动记录",
    provinceSource: "胡胡伊省政府公报的场地位置",
    operatorSource: "Mapcarta 的喷泉旁国际象棋广场定位",
    questions: [
      { question: "舞动喷泉广场在哪里？", answer: "在帕尔帕拉南入口，紧邻 Mina 9 de Octubre 大道。主地图标记的是场地内的喷泉。" },
      { question: "每天都能看到喷泉表演吗？", answer: "喷泉曾列入特别活动安排，已查资料未提供每日固定场次。专程去看表演前，请向帕尔帕拉市镇确认日期和时间。" },
      { question: "没有活动时可以看什么？", answer: "可到喷泉旁的国际象棋广场，从公共区域看地面棋盘和巨型棋子。" },
      { question: "怎样查询市集或演出？", answer: "按到访日期查省级活动日历或帕尔帕拉市镇公告，当天再确认地点和时间。" },
      { question: "可以从客运站走过去吗？", answer: "帕尔帕拉客运站离场地很近。先在地图上确认步行路线，通过南入口道路时请走指定过街点。" },
      { question: "地图上怎样区分喷泉和棋盘？", answer: "主地图链接定位舞动喷泉。资料来源中的国际象棋广场地图标的是相邻区域，也就是照片中的位置。" },
    ],
  },
  it: {
    name: "Piazza delle Acque Danzanti di Palpalá",
    title: "Acque Danzanti di Palpalá: mappa e visita",
    description: "Individua la fontana e la Piazza degli Scacchi di Palpalá e verifica le date prima di partire per uno spettacolo.",
    card: "Trova la fontana e i pezzi degli scacchi giganti all'ingresso sud di Palpalá.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Le Acque Danzanti sono uno spazio pubblico all'aperto all'ingresso sud di Palpalá. Accanto alla fontana si trova la Piazza degli Scacchi, con una scacchiera a terra e pezzi giganti. Il Comune usa l'area per mercatini e spettacoli in date selezionate.",
    photoAlt: "Scacchiera a terra e pezzi giganti di re e regina accanto alla fontana delle Acque Danzanti.",
    photoNote: "Foto del 27 gennaio 2021, pubblicata nelle dimensioni originali.",
    directions: "Come arrivare e organizzare la visita",
    approach: "Usa il punto della fontana sulla mappa per raggiungere l'area da Avenida Mina 9 de Octubre, all'accesso dalla RN 66. Se arrivi alla stazione degli autobus di Palpalá, controlla il percorso a piedi e usa gli attraversamenti segnalati.",
    map: "Apri la mappa delle Acque Danzanti",
    faq: "Domande frequenti",
    nearby: "Un'altra sosta nella Grande Jujuy",
    nearbyName: "Parco lineare Xibi Xibi",
    sources: "Fonti della guida",
    routeSource: "Cultura di Jujuy: eventi pubblici alle Acque Danzanti",
    provinceSource: "Bollettino ufficiale di Jujuy: posizione dell'area",
    operatorSource: "Mapcarta: Piazza degli Scacchi accanto alla fontana",
    questions: [
      { question: "Dove si trova la piazza delle Acque Danzanti?", answer: "È all'ingresso sud di Palpalá, accanto ad Avenida Mina 9 de Octubre. Il punto sulla mappa indica la fontana." },
      { question: "Lo spettacolo della fontana si vede tutti i giorni?", answer: "La fontana compare in programmi speciali e le fonti non riportano un orario quotidiano. Prima di partire apposta, verifica data e ora con il Comune." },
      { question: "Cosa posso vedere quando non ci sono eventi?", answer: "Passa dalla Piazza degli Scacchi accanto alla fontana. Da questo spazio pubblico puoi vedere la scacchiera a terra e i pezzi giganti." },
      { question: "Come faccio a sapere se c'è un mercatino o un concerto?", answer: "Controlla il calendario provinciale e gli avvisi del Comune di Palpalá per le date del viaggio. Ricontrolla orario e luogo il giorno stesso." },
      { question: "Posso arrivare a piedi dalla stazione degli autobus?", answer: "La stazione degli autobus di Palpalá è vicina. Controlla il percorso pedonale e usa gli attraversamenti segnalati all'accesso sud." },
      { question: "Come distinguo la fontana dalla scacchiera sulla mappa?", answer: "Il collegamento principale indica la fontana delle Acque Danzanti. La scheda della Piazza degli Scacchi nelle fonti identifica l'area adiacente visibile nella foto." },
    ],
  },
};
