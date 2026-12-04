import type { Locale } from '../i18n/config';

export const inmigrantes171Slug = 'plaza-de-los-inmigrantes-jujuy';
export const inmigrantes171Photo = '/nearby/plaza-de-los-inmigrantes-jujuy.jpg';
export const inmigrantes171PhotoSource = "https://commons.wikimedia.org/wiki/File:Participantes_sindicales_en_la_Plaza_de_Los_Inmigrantes_en_el_37_Encuentro_Plurinacional_de_Mujeres_LTTBINB_-_2024_-_Jujuy_-_Argentina.jpg";
export const inmigrantes171Map = "https://www.google.com/maps?cid=6550434610235470203";
export const inmigrantes171Route = "https://www.sansalvadordejujuy.gob.ar/jujuy-celebro-el-dia-del-inmigrante-con-un-emotivo-encuentro-de-colectividades/";
export const inmigrantes171Province = "https://www.sansalvadordejujuy.gob.ar/mangacon-jujuy-recibio-la-declaracion-de-interes-municipal-en-una-jornada-de-halloween/";
export const inmigrantes171Operator = "https://mapcarta.com/es/W437656945";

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

export const inmigrantes171Copy: Record<Locale, ArtisanWalkCopy> = {
  es: {
    name: "Plaza de los Inmigrantes de Jujuy",
    title: "Plaza de los Inmigrantes: anfiteatro y visita en San Salvador de Jujuy",
    description: "Ubicá la Plaza de los Inmigrantes en Bajo Gorriti, encontrá su anfiteatro al aire libre y consultá la agenda municipal antes de ir a un evento.",
    card: "Ubicá la plaza y su anfiteatro al aire libre en el barrio Bajo Gorriti.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "La Plaza de los Inmigrantes es un espacio público del barrio Bajo Gorriti de San Salvador de Jujuy. En su anfiteatro al aire libre se realizan actividades culturales. La plaza también recibe encuentros de colectividades en el marco del Día del Inmigrante.",
    photoAlt: "Gradas y arcos de ladrillo del anfiteatro de la plaza durante un encuentro público en octubre de 2024.",
    photoNote: "Foto del 12 de octubre de 2024, redimensionada.",
    directions: "Cómo llegar y organizar la visita",
    approach: "Usá el punto de la plaza sobre Juana Manuela Gorriti. Si vas a una actividad, consultá el aviso del municipio para saber en qué sector se realiza y si hay un ingreso indicado para ese día.",
    map: "Abrir el mapa de la Plaza de los Inmigrantes",
    faq: "Preguntas frecuentes",
    nearby: "Otro paseo en San Salvador de Jujuy",
    nearbyName: "Parque Lineal Xibi Xibi",
    sources: "Fuentes de la guía",
    routeSource: "Municipalidad: encuentro de colectividades de 2026",
    provinceSource: "Municipalidad: jornada cultural en la plaza de 2026",
    operatorSource: "Mapcarta: ubicación del anfiteatro",
    questions: [
      { question: "¿En qué barrio está la Plaza de los Inmigrantes?", answer: "Está en Bajo Gorriti, en San Salvador de Jujuy. El marcador principal lleva a la plaza sobre Juana Manuela Gorriti." },
      { question: "¿Dónde queda el anfiteatro?", answer: "Está dentro de la plaza. Buscá las gradas y la hilera de arcos de ladrillo. La ficha de Mapcarta marca ese sector." },
      { question: "¿Se puede hacer una visita sin que haya un evento?", answer: "Sí, podés hacer una parada breve en el espacio público exterior para ver la plaza y las gradas. Si hay un montaje o cierre temporal, seguí la señalización del lugar." },
      { question: "¿Cuándo se conmemora el Día del Inmigrante?", answer: "Se conmemora el 4 de septiembre. El municipio documentó un encuentro de colectividades en la plaza en 2026. Consultá la fecha y el programa del año de tu visita." },
      { question: "¿Cómo confirmo la entrada a un espectáculo concreto?", answer: "Revisá el anuncio municipal o del organizador para confirmar la hora, el punto de acceso y las condiciones de entrada de esa actividad." },
      { question: "¿Puedo combinar la plaza con el Parque Lineal Xibi Xibi?", answer: "Sí, son dos paradas cercanas. Usá el mapa de cada lugar para armar tu recorrido y elegí los cruces peatonales señalizados entre ambos." },
    ],
  },
  en: {
    name: "Jujuy Immigrants’ Square",
    title: "Immigrants’ Square and amphitheatre in San Salvador de Jujuy",
    description: "Find Immigrants’ Square in Bajo Gorriti, locate its outdoor amphitheatre and check municipal notices before travelling to an event.",
    card: "Find the square and its outdoor amphitheatre in the Bajo Gorriti neighbourhood.",
    home: "Home",
    languages: "Guide languages",
    intro: "Immigrants’ Square is a public space in the Bajo Gorriti neighbourhood of San Salvador de Jujuy. Cultural events take place in its outdoor amphitheatre. The square also hosts gatherings of immigrant communities around Immigrant Day.",
    photoAlt: "Brick arches and stepped seating in the square’s amphitheatre during a public gathering in October 2024.",
    photoNote: "Photographed on 12 October 2024 and resized.",
    directions: "Getting there and planning a visit",
    approach: "Use the square’s map pin on Juana Manuela Gorriti. If you are attending an event, check the city notice to find the part of the square in use and any designated entrance for the day.",
    map: "Open the Immigrants’ Square map",
    faq: "Frequently asked questions",
    nearby: "Another walk in San Salvador de Jujuy",
    nearbyName: "Xibi Xibi Linear Park",
    sources: "Guide sources",
    routeSource: "Municipality: 2026 gathering of immigrant communities",
    provinceSource: "Municipality: 2026 cultural event in the square",
    operatorSource: "Mapcarta: amphitheatre location",
    questions: [
      { question: "Which neighbourhood is Immigrants’ Square in?", answer: "It is in Bajo Gorriti in San Salvador de Jujuy. The main map pin marks the square on Juana Manuela Gorriti." },
      { question: "Where is the amphitheatre?", answer: "It is inside the square. Look for the stepped seating and row of brick arches. The Mapcarta entry pinpoints this part of the square." },
      { question: "Can I visit when there is no event?", answer: "Yes. Make a short outdoor stop to see the square and amphitheatre seating. Follow signs if there is an event setup or a temporary closure." },
      { question: "When is Immigrant Day observed?", answer: "It is observed on 4 September. The municipality documented a gathering of immigrant communities in the square in 2026. Check the date and programme for the year of your visit." },
      { question: "How can I confirm admission to a particular show?", answer: "Check the city or organiser’s announcement for that event’s time, entrance location and admission arrangements." },
      { question: "Can I combine the square with Xibi Xibi Linear Park?", answer: "Yes, the two stops are close to each other. Use each destination’s map to plan your walk and follow marked pedestrian crossings between them." },
    ],
  },
  zh: {
    name: "胡胡伊移民广场",
    title: "胡胡伊移民广场｜露天剧场与到访指南",
    description: "查找圣萨尔瓦多-德胡胡伊下戈里蒂街区的移民广场和露天剧场，参加活动前核对市政府公告。",
    card: "查找下戈里蒂街区的移民广场及露天剧场。",
    home: "首页",
    languages: "本指南语言",
    intro: "移民广场是圣萨尔瓦多-德胡胡伊下戈里蒂街区的一处公共空间。广场的露天剧场会举办文化活动，移民日相关的社群聚会也曾在这里举行。",
    photoAlt: "2024 年 10 月一场公开聚会中的广场露天剧场，可见阶梯看台和砖拱。",
    photoNote: "实拍于 2024 年 10 月 12 日，刊用图已调整尺寸。",
    directions: "怎样到达和安排到访",
    approach: "用地图标记定位胡安娜·曼努埃拉·戈里蒂街旁的广场。若计划参加活动，先查看市政府公告，确认当天使用的场地区域和指定入口。",
    map: "打开移民广场地图",
    faq: "常见问题",
    nearby: "圣萨尔瓦多-德胡胡伊的另一处散步地点",
    nearbyName: "希比希比线性公园",
    sources: "资料来源",
    routeSource: "市政府 2026 年移民社群聚会记录",
    provinceSource: "市政府 2026 年广场文化活动记录",
    operatorSource: "Mapcarta 的露天剧场定位",
    questions: [
      { question: "移民广场在哪个街区？", answer: "在圣萨尔瓦多-德胡胡伊的下戈里蒂街区。主地图标记指向胡安娜·曼努埃拉·戈里蒂街旁的广场。" },
      { question: "露天剧场在广场哪里？", answer: "剧场在广场内，可以找阶梯看台和成排砖拱。Mapcarta 链接单独标出了这个区域。" },
      { question: "没有活动时也能到访吗？", answer: "可以在户外公共区域短暂停留，看看广场和阶梯看台。遇到活动布置或临时封闭时，请按现场标识通行。" },
      { question: "移民日是哪一天？", answer: "移民日是 9 月 4 日。市政府记录了 2026 年在广场举办的移民社群聚会，到访时请查询当年活动日期和节目。" },
      { question: "怎样确认某场演出能否入场？", answer: "查市政府或主办方的该场活动公告，确认开场时间、入口位置和入场条件。" },
      { question: "可以把广场和希比希比线性公园安排在同一次散步吗？", answer: "可以，两处相距不远。分别用各自的地图规划步行，途中走标示的人行过街点。" },
    ],
  },
  it: {
    name: "Piazza degli Immigrati di Jujuy",
    title: "Piazza degli Immigrati e anfiteatro a San Salvador de Jujuy",
    description: "Individua la Piazza degli Immigrati a Bajo Gorriti e il suo anfiteatro. Prima di un evento, controlla gli avvisi comunali.",
    card: "Trova la piazza e il suo anfiteatro all'aperto nel quartiere Bajo Gorriti.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "La Piazza degli Immigrati è uno spazio pubblico del quartiere Bajo Gorriti di San Salvador de Jujuy. Il suo anfiteatro all'aperto ospita attività culturali. Nella piazza si svolgono anche incontri delle comunità immigrate in occasione della Giornata dell'Immigrato.",
    photoAlt: "Gradinate e archi in mattoni dell'anfiteatro della piazza durante un incontro pubblico nell'ottobre 2024.",
    photoNote: "Foto del 12 ottobre 2024, ridimensionata.",
    directions: "Come arrivare e organizzare la visita",
    approach: "Usa il punto della piazza su Juana Manuela Gorriti. Se vai a un evento, controlla l'avviso del Comune per sapere quale settore ospita l'attività e se è previsto un ingresso specifico.",
    map: "Apri la mappa della Piazza degli Immigrati",
    faq: "Domande frequenti",
    nearby: "Un'altra passeggiata a San Salvador de Jujuy",
    nearbyName: "Parco lineare Xibi Xibi",
    sources: "Fonti della guida",
    routeSource: "Comune: incontro delle comunità immigrate del 2026",
    provinceSource: "Comune: evento culturale in piazza del 2026",
    operatorSource: "Mapcarta: posizione dell'anfiteatro",
    questions: [
      { question: "In quale quartiere si trova la Piazza degli Immigrati?", answer: "È a Bajo Gorriti, a San Salvador de Jujuy. Il punto principale sulla mappa indica la piazza su Juana Manuela Gorriti." },
      { question: "Dove si trova l'anfiteatro?", answer: "È all'interno della piazza. Cerca le gradinate e la fila di archi in mattoni. La scheda di Mapcarta indica questo settore." },
      { question: "Posso fare una visita quando non ci sono eventi?", answer: "Sì. Puoi fare una breve sosta all'aperto per vedere la piazza e le gradinate. Segui i cartelli in caso di allestimenti o chiusure temporanee." },
      { question: "Quando si celebra la Giornata dell'Immigrato?", answer: "Si celebra il 4 settembre. Il Comune ha documentato un incontro delle comunità immigrate in piazza nel 2026. Verifica data e programma per l'anno della visita." },
      { question: "Come verifico l'accesso a uno spettacolo specifico?", answer: "Consulta l'avviso del Comune o dell'organizzatore per l'orario, il punto di ingresso e le condizioni di accesso di quell'evento." },
      { question: "Posso abbinare la piazza al Parco lineare Xibi Xibi?", answer: "Sì, sono due tappe vicine. Usa la mappa di ciascun luogo per organizzare la passeggiata e segui gli attraversamenti pedonali indicati." },
    ],
  },
};
