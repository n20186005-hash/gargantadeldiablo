import type { Locale } from '../i18n/config';

export const quiacaestacionSlug = 'vieja-estacion-la-quiaca';
export const quiacaestacionPhoto = '/nearby/vieja-estacion-la-quiaca.jpg';
export const quiacaestacionPhotoSource = "https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_La_Quiaca.jpg";
export const quiacaestacionMap = "https://mapcarta.com/es/W1036345354";
export const quiacaestacionRoute = "https://laquiaca.gob.ar/el-paseo-del-poeta-quedo-oficialmente-inaugurado-la-gestion-de-dante-velazquez-recupera-la-memoria-e-historia-de-la-quiaca/";
export const quiacaestacionProvince = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf#page=141";
export const quiacaestacionTrain = "https://prensa.jujuy.gob.ar/tren-solar/tren-solar-jujuy-prepara-un-2027-nuevas-experiencias-n125811";
export const quiacaestacionContact = "https://laquiaca.gob.ar/contacts/";

interface StationCopy {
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
  sources: string;
  routeSource: string;
  provinceSource: string;
  trainSource: string;
  contactSource: string;
  questions: { question: string; answer: string }[];
}

export const quiacaestacionCopy: Record<Locale, StationCopy> = {
  es: {
    name: "Antigua estación de La Quiaca",
    title: "Antigua estación de La Quiaca y Paseo de los Poetas",
    description: "Ubica la antigua estación ferroviaria y el Paseo de los Poetas en La Quiaca. Qué ver, cómo llegar a pie y cómo consultar por el acceso al edificio.",
    card: "Recorre el Paseo de los Poetas en el antiguo predio ferroviario de La Quiaca.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "La antigua estación queda al este de la Plaza Centenario, en el centro de La Quiaca. En octubre de 2026 el municipio inauguró el Paseo de los Poetas en el predio ferroviario. El recorrido reúne la memoria de la estación con carteles sobre escritores y poetas de La Quiaca y de la Puna.",
    photoAlt: "Andén y edificio de piedra de la antigua estación, junto al cartel amarillo y negro de La Quiaca.",
    photoNote: "Vista histórica del andén y el edificio en octubre de 2008, antes de la apertura del paseo.",
    directions: "Cómo llegar y qué recorrer",
    approach: "Desde la Plaza Centenario, camina hacia el este hasta el antiguo predio ferroviario. El mapa marca el edificio de la estación. Sigue la señalización del Paseo de los Poetas en las áreas públicas. Si quieres entrar al edificio o ver alguna pieza en particular, consulta con la Municipalidad antes de ir.",
    map: "Abrir el mapa de la antigua estación",
    faq: "Preguntas frecuentes",
    nearby: "Otro lugar para visitar en La Quiaca",
    sources: "Fuentes de la guía",
    routeSource: "Inauguración del paseo, Municipalidad de La Quiaca",
    provinceSource: "Manual provincial de guías, capítulo sobre La Quiaca",
    trainSource: "Recorrido del Tren Solar, Gobierno de Jujuy",
    contactSource: "Contacto de la Municipalidad de La Quiaca",
    questions: [
      { question: "¿Dónde queda la antigua estación?", answer: "Está en el centro de La Quiaca, aproximadamente a 100 metros al este de la Plaza Centenario. En el mapa, el marcador dice Estación La Quiaca." },
      { question: "¿Qué se puede ver en el Paseo de los Poetas?", answer: "El paseo recorre el antiguo predio ferroviario y cuenta con carteles sobre la vida y la obra de escritores y poetas de La Quiaca y la Puna. La foto de 2008 muestra cómo era el andén antes de la recuperación." },
      { question: "¿Puedo entrar al edificio de la estación?", answer: "La inauguración municipal confirma el paseo patrimonial para visitantes. Si tu visita depende de entrar al edificio, confirma la apertura y el horario para ese día con la Municipalidad." },
      { question: "¿De qué época es la estación y qué piezas se recuperaron?", answer: "El primer tren llegó en 1907. El municipio informó de la recuperación del reloj, la campana y bancos antiguos. Consulta dónde se exhiben antes de planificar la visita alrededor de una pieza concreta." },
      { question: "¿Salen trenes de pasajeros desde aquí?", answer: "La antigua estación de La Quiaca se visita por su patrimonio. Para viajar en el Tren Solar de la Quebrada, consulta el recorrido oficial entre Volcán y Tilcara." },
      { question: "¿El paseo es lo mismo que el Complejo Cultural Manka Fiesta?", answer: "El Paseo de los Poetas está en el predio de la ex estación. El nuevo Complejo Cultural tiene programación y accesos propios. Para un espectáculo o la feria, consulta el lugar indicado en el anuncio municipal." },
    ],
  },
  en: {
    name: "La Quiaca Old Railway Station",
    title: "La Quiaca Old Railway Station and Poets’ Walk",
    description: "Find La Quiaca’s former railway station and the Poets’ Walk. See what is on the public route and how to check access to the station building.",
    card: "Explore the Poets’ Walk on the grounds of La Quiaca’s former railway station.",
    home: "Home",
    languages: "Guide languages",
    intro: "La Quiaca’s former railway station stands east of Plaza Centenario in the town centre. In October 2026 the municipality opened the Paseo de los Poetas on the old railway grounds. The walk brings together the station’s history and signs introducing writers and poets from La Quiaca and the Puna.",
    photoAlt: "Platform and stone station building next to La Quiaca’s yellow-and-black station sign.",
    photoNote: "Archival view of the platform and building in October 2008, before the walk opened.",
    directions: "Finding and visiting the old station",
    approach: "Walk east from Plaza Centenario to the former railway grounds. The map pin marks the station building. Follow the Poets’ Walk signs in the public areas. Contact the municipality before going if you want to enter the building or see a particular railway object.",
    map: "Open the old station map",
    faq: "Frequently asked questions",
    nearby: "Another place to visit in La Quiaca",
    sources: "Sources for this guide",
    routeSource: "Walk inauguration, Municipality of La Quiaca",
    provinceSource: "Jujuy guide manual, La Quiaca section",
    trainSource: "Solar Train route, Jujuy provincial government",
    contactSource: "Contact the Municipality of La Quiaca",
    questions: [
      { question: "Where is the old railway station?", answer: "It is in central La Quiaca, about 100 metres east of Plaza Centenario. The pin is labelled Estación La Quiaca." },
      { question: "What can I see on the Poets’ Walk?", answer: "The walk crosses the former railway grounds and has signs about the lives and work of writers and poets from La Quiaca and the Puna. The 2008 photo shows the platform before the site was redeveloped." },
      { question: "Can I go inside the station building?", answer: "The municipality’s opening announcement covers the heritage walk for visitors. If you want to go inside, ask the municipality about access and hours for your chosen date." },
      { question: "When did the railway arrive and what was recovered?", answer: "The first train reached La Quiaca in 1907. The municipality reported the recovery of the old clock, bell and benches. Check where they are displayed if you want to see a specific object." },
      { question: "Can I catch a passenger train here?", answer: "La Quiaca’s old station is a heritage stop. For a ride on the Quebrada Solar Train, check the official route between Volcán and Tilcara." },
      { question: "Is the walk the same as the Manka Fiesta Cultural Complex?", answer: "The Poets’ Walk is on the former station grounds. The new cultural complex has its own programme and entrances. For a performance or the fair, check the venue in the municipal announcement." },
    ],
  },
  zh: {
    name: "拉基亚卡旧火车站",
    title: "拉基亚卡旧火车站与诗人步道｜位置与参观",
    description: "查找拉基亚卡旧火车站和诗人步道，了解户外可看的内容、怎么步行到达，以及如何向市府确认站房开放。",
    card: "在拉基亚卡旧铁路场地沿诗人步道了解铁路与普纳文学。",
    home: "首页",
    languages: "指南语言",
    intro: "拉基亚卡旧火车站位于市中心的百年广场东侧。市政府于 2026 年 10 月在旧铁路场地开放诗人步道（Paseo de los Poetas）。沿途解说牌介绍拉基亚卡和普纳高原的作家、诗人，也保留了旧站的铁路记忆。",
    photoAlt: "拉基亚卡旧站的站台、石砌站房和黄黑站牌。",
    photoNote: "2008 年 10 月拍摄的站台和站房，早于诗人步道开放。",
    directions: "怎么走与参观范围",
    approach: "从百年广场向东步行至旧铁路场地。地图标的是旧站房，进场后沿公共区域内的诗人步道指示牌走。如果专程想进站房或看某件铁路旧物，建议先向市政府确认。",
    map: "打开旧火车站地图",
    faq: "常见问题",
    nearby: "拉基亚卡另一处可访地点",
    sources: "资料来源",
    routeSource: "拉基亚卡市政府的步道开放公告",
    provinceSource: "胡胡伊省导游手册的拉基亚卡章节",
    trainSource: "胡胡伊省政府公布的太阳能列车线路",
    contactSource: "拉基亚卡市政府联系方式",
    questions: [
      { question: "旧火车站在哪里？", answer: "旧站位于拉基亚卡市中心，距百年广场向东约 100 米。地图标注为 Estación La Quiaca。" },
      { question: "诗人步道能看到什么？", answer: "步道穿过旧铁路场地，解说牌介绍拉基亚卡及普纳高原的作家和诗人生平与作品。本页的 2008 年照片可用来了解整修前的站台。" },
      { question: "可以进入旧站房吗？", answer: "市政府确认开放的是这条供访客游览的文化步道。想进站房时，请先向市政府确认计划到访当天是否开放及具体时段。" },
      { question: "铁路何时通到这里，哪些旧物已找回？", answer: "第一班列车于 1907 年抵达。市政府公布找回了旧站钟、铜铃和长椅。若想看某件旧物，出发前可先确认它的展示位置。" },
      { question: "这里还有客运列车吗？", answer: "拉基亚卡旧站供参观铁路遗迹。若要搭乘克夫拉达太阳能列车，请查 Volcán 至 Tilcara 的现行线路。" },
      { question: "诗人步道和 Manka Fiesta 文化中心是同一处吗？", answer: "诗人步道设在旧站址，新文化中心有自己的活动和入口。要去看演出或逛节庆集市，请以市政府当次公告的活动场地为准。" },
    ],
  },
  it: {
    name: "Vecchia stazione di La Quiaca",
    title: "Vecchia stazione di La Quiaca e Passeggiata dei Poeti",
    description: "Trova la vecchia stazione di La Quiaca e il Paseo de los Poetas. Scopri cosa vedere all’aperto e come verificare l’accesso all’edificio.",
    card: "Visita il Paseo de los Poetas nell’area dell’antica stazione di La Quiaca.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "La vecchia stazione ferroviaria si trova a est di Plaza Centenario, nel centro di La Quiaca. Nell’ottobre 2026 il comune ha inaugurato il Paseo de los Poetas nell’area ferroviaria. Il percorso unisce la memoria della stazione a pannelli dedicati a scrittori e poeti di La Quiaca e della Puna.",
    photoAlt: "Banchina, edificio in pietra e insegna ferroviaria gialla e nera con il nome La Quiaca.",
    photoNote: "Veduta storica della banchina e dell’edificio nell’ottobre 2008, prima dell’apertura della passeggiata.",
    directions: "Come arrivare e cosa visitare",
    approach: "Da Plaza Centenario prosegui a piedi verso est fino all’ex area ferroviaria. Il segnaposto indica l’edificio della stazione. Segui la segnaletica del Paseo de los Poetas nelle aree pubbliche. Per entrare nell’edificio o vedere un cimelio particolare, chiedi prima al comune.",
    map: "Apri la mappa della vecchia stazione",
    faq: "Domande frequenti",
    nearby: "Un altro luogo da visitare a La Quiaca",
    sources: "Fonti della guida",
    routeSource: "Inaugurazione della passeggiata, Comune di La Quiaca",
    provinceSource: "Manuale provinciale per le guide, sezione su La Quiaca",
    trainSource: "Percorso del Treno Solare, Provincia di Jujuy",
    contactSource: "Contatti del Comune di La Quiaca",
    questions: [
      { question: "Dove si trova la vecchia stazione?", answer: "È nel centro di La Quiaca, circa 100 metri a est di Plaza Centenario. Sulla mappa è indicata come Estación La Quiaca." },
      { question: "Cosa si vede lungo il Paseo de los Poetas?", answer: "La passeggiata attraversa l’ex area ferroviaria. I pannelli raccontano la vita e le opere di scrittori e poeti di La Quiaca e della Puna. La foto del 2008 mostra la banchina prima della riqualificazione." },
      { question: "Si può entrare nell’edificio della stazione?", answer: "Il comune ha inaugurato il percorso storico per i visitatori. Se vuoi entrare nell’edificio, chiedi al comune di confermare l’accesso e gli orari per il giorno scelto." },
      { question: "Quando arrivò il treno e quali oggetti sono stati recuperati?", answer: "Il primo treno arrivò nel 1907. Il comune ha annunciato il recupero dell’orologio, della campana e delle vecchie panche. Se vuoi vedere un oggetto in particolare, verifica dove è esposto." },
      { question: "Da qui partono treni passeggeri?", answer: "La vecchia stazione è una tappa di interesse storico. Per viaggiare sul Treno Solare della Quebrada, consulta il percorso ufficiale tra Volcán e Tilcara." },
      { question: "La passeggiata coincide con il Complesso culturale Manka Fiesta?", answer: "Il Paseo de los Poetas si trova nell’ex area ferroviaria. Il nuovo complesso culturale ha un programma e accessi propri. Per uno spettacolo o la fiera, controlla il luogo indicato nell’avviso del comune." },
    ],
  },
};
