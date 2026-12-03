import type { Locale } from '../i18n/config';

export const susquesvillageSlug = 'pueblo-de-susques-jujuy';
export const susquesvillagePhoto = '/nearby/pueblo-de-susques-jujuy.jpg';
export const susquesvillagePhotoSource = 'https://commons.wikimedia.org/wiki/File:Pueblo_de_Susques.jpg';
export const susquesvillageMap = 'https://mapcarta.com/es/20015464';
export const susquesvillageNational = 'https://www.publicacionescientificas.fadu.uba.ar/index.php/anales/es/article/download/66/103/270#page=15';
export const susquesvillageRoute = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_PUNA_v5.pdf#page=127';
export const susquesvillageWalk = 'https://prensa.jujuy.gob.ar/lafuerzadeltrabajo/susques-culminaron-las-obras-complejo-deportivo-y-infraestructura-urbana-n73467';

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

export const susquesvillageCommunity = 'https://prensa.jujuy.gob.ar/jujuy/jujuy-suma-un-centro-observatorio-impulsar-el-astroturismo-n121174';

export const susquesvillageCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de Susques",
    title: "Susques, Jujuy | Plaza y paseo por el pueblo",
    description: "Ubicá el pueblo de Susques y prepará una parada a pie en la plaza central, la avenida San Martín y las calles públicas cercanas.",
    card: "Encontrá la plaza central, la avenida San Martín y el mojón de entrada.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "Susques es un pueblo de la Puna jujeña y la cabecera del departamento del mismo nombre. Para conocer el casco a pie, empezá en la plaza central y usá las avenidas San Martín y Jujuy para orientarte entre las laderas y el fondo del valle.",
    photoAlt: "Vista de los techos, las calles y las laderas que rodean el pueblo de Susques",
    photoNote: "Foto de archivo del 2 de febrero de 2020, publicada sin cambios",
    directions: "Cómo llegar al pueblo de Susques",
    approach: "Desde Purmamarca, la Ruta Nacional 52 es la referencia hacia Susques. Elegí el punto de la localidad antes de viajar y consultá el estado del tramo y del acceso al casco.",
    map: "Abrir el mapa del pueblo",
    faq: "Preguntas para preparar la parada",
    nearby: "Otro pueblo del departamento Susques",
    sources: "Fuentes para preparar la visita",
    routeSource: "Turismo de Jujuy · Guía de la Puna y mojón de entrada",
    walkSource: "Gobierno de Jujuy · Obras en la plaza y las calles de Susques",
    nationalSource: "Universidad de Buenos Aires · Plano del pueblo y sus avenidas",
    communitySource: "Gobierno de Jujuy · Centro de Observación Astronómica",
    questions: [
      { question: "¿Qué punto marco en el mapa?", answer: "Buscá la localidad de Susques en Jujuy. Es la cabecera del departamento homónimo. El marcador de la iglesia de Nuestra Señora de Belén identifica un edificio del casco y el del observatorio corresponde a otra parada." },
      { question: "¿Dónde empiezo si tengo poco tiempo?", answer: "Empezá en la plaza central. La provincia documentó mejoras en veredas y mobiliario. Desde allí podés hacer una vuelta corta por las calles públicas próximas y usar la silueta de la iglesia como referencia exterior." },
      { question: "¿Cómo me oriento entre las avenidas San Martín y Jujuy?", answer: "El estudio de la forma urbana identifica San Martín como el eje histórico de norte a sur y la avenida Jujuy como el eje de este a oeste. Ubicá las dos en el plano para entender cómo se extendió el pueblo." },
      { question: "¿Qué señala el mojón del acceso al pueblo?", answer: "La guía provincial lo ubica al comienzo de la calle principal y documenta su instalación en 1991. Registró también vasijas de barro y piedras que acompañaban el mojón. Sirve como referencia del acceso al casco." },
      { question: "¿Qué ruta tomo como referencia desde Purmamarca?", answer: "Usá la RN 52 por la Cuesta de Lipán en dirección a Susques. Antes de salir, consultá a Vialidad por el tramo que vas a recorrer y verificá con la autoridad local el acceso al pueblo." },
      { question: "¿El observatorio queda dentro del paseo por el centro?", answer: "El Centro de Observación Astronómica está fuera del casco. Si querés sumar una actividad de observación, consultá por separado con la administración local por fechas, cupos y acceso." },
    ],
  },
  en: {
    name: "Susques Village",
    title: "Susques, Jujuy | Square and village walk",
    description: "Find Susques village and plan a short walk around the main square, Avenida San Martín and nearby public streets.",
    card: "Find the main square, Avenida San Martín and the village entrance marker.",
    home: "Home",
    languages: "Languages",
    intro: "Susques is a village in Jujuy’s Puna and the seat of the department of the same name. Start at the main square and use Avenida San Martín and Avenida Jujuy to get your bearings on foot between the hillsides and the valley floor.",
    photoAlt: "View of the rooftops, streets and slopes around Susques village",
    photoNote: "Archive photograph taken on 2 February 2020, published unchanged",
    directions: "Getting to Susques village",
    approach: "National Route 52 is the approach from Purmamarca. Select the village pin before you travel and check conditions on the route and the local approach.",
    map: "Open the village map",
    faq: "Planning your stop",
    nearby: "Another village in the Susques department",
    sources: "Sources for planning your visit",
    routeSource: "Jujuy Tourism · Puna guide and village entrance marker",
    walkSource: "Government of Jujuy · Improvements to the square and streets",
    nationalSource: "University of Buenos Aires · Village plan and avenues",
    communitySource: "Government of Jujuy · Astronomical Observation Centre",
    questions: [
      { question: "Which pin should I use?", answer: "Choose the village of Susques in Jujuy, the seat of the district with the same name. The Our Lady of Bethlehem Church marker identifies a building in the centre, and the observatory pin is a separate stop." },
      { question: "Where should I start if I’m short on time?", answer: "Start at the main square. The province documented improvements to its pavements and street furniture. Take a short loop on the nearby public streets and use the church silhouette as a landmark." },
      { question: "How do I get my bearings between Avenida San Martín and Avenida Jujuy?", answer: "Research on the village layout identifies Avenida San Martín as the historic north–south axis and Avenida Jujuy as the east–west axis. Find both on the plan to see how the village expanded." },
      { question: "What does the marker at the village entrance indicate?", answer: "The provincial guide places it at the start of the main street and dates its installation to 1991. The guide also records clay pots and stones that accompanied the marker. It is a landmark for finding the approach into town." },
      { question: "Which road should I use as a reference from Purmamarca?", answer: "Use National Route 52 via Cuesta de Lipán toward Susques. Before setting out, check your section with the highway authority and ask the local authority about access into the village." },
      { question: "Is the observatory part of the walk around the centre?", answer: "The Astronomical Observation Centre is outside the built-up area. If you want to add a stargazing session, ask the local authority separately about dates, availability and access." },
    ],
  },
  zh: {
    name: "苏斯克斯村",
    title: "胡胡伊苏斯克斯村｜中心广场与村街步行",
    description: "了解苏斯克斯村的中心广场、圣马丁大道和周围的公共街道，安排一次短途步行。",
    card: "找到中心广场、圣马丁大道和村口纪念标。",
    home: "首页",
    languages: "语言",
    intro: "苏斯克斯是胡胡伊普纳高原上的村落，也是同名县的行政中心。步行可从中心广场出发，用圣马丁大道和胡胡伊大道辨别山坡与谷底之间的方向。",
    photoAlt: "从高处俯瞰苏斯克斯村的屋顶、街道及周围山坡",
    photoNote: "2020 年 2 月 2 日拍摄的档案照片，按原档刊载",
    directions: "怎么去苏斯克斯村",
    approach: "从普尔马马尔卡出发，以 52 号国道为参考。导航选择苏斯克斯村落点，并提前核对沿途路况和进村道路。",
    map: "打开村落地图",
    faq: "到访常见问题",
    nearby: "苏斯克斯县的另一座村落",
    sources: "到访资料来源",
    routeSource: "胡胡伊旅游部门｜普纳指南与村口纪念标",
    walkSource: "胡胡伊省政府｜广场与村街工程",
    nationalSource: "布宜诺斯艾利斯大学｜村落平面图与两条大道",
    communitySource: "胡胡伊省政府｜天文观测中心",
    questions: [
      { question: "地图上选哪个点？", answer: "选胡胡伊省的苏斯克斯村落点。这里是同名县的行政中心。伯利恒圣母教堂点标示村内一座建筑，天文观测中心则是另一个停留点。" },
      { question: "短暂停留从哪里走起？", answer: "从中心广场出发。省政府曾记录广场步道和公共设施的改善工程。可以沿周边公共街道走一小圈，用教堂的外观辨认方向。" },
      { question: "怎么看圣马丁大道和胡胡伊大道的方向？", answer: "村落格局研究把圣马丁大道标为历史上的南北轴线，胡胡伊大道为东西轴线。对照平面图上的两条路，可以看出村落如何扩展。" },
      { question: "村口纪念标有什么用？", answer: "省旅游指南把它标在主街起点，记载它建于 1991 年，旁边设过陶罐和石块。找进村方向时，可把纪念标作为参照。" },
      { question: "从普尔马马尔卡开车，以哪条路为参考？", answer: "从普尔马马尔卡向苏斯克斯方向，经利潘坡的 52 号国道。出发前向公路部门核对该路段，再向当地管理部门确认如何进村。" },
      { question: "步行逛村中心时能顺路到天文观测中心吗？", answer: "天文观测中心在村落建成区以外。若想加上观星活动，请另外向当地管理部门核对日期、名额和进入方式。" },
    ],
  },
  it: {
    name: "Borgo di Susques",
    title: "Borgo di Susques, Jujuy | Piazza e passeggiata",
    description: "Individua il borgo di Susques e organizza una breve passeggiata tra la piazza centrale, Avenida San Martín e le vie pubbliche vicine.",
    card: "Individua la piazza, Avenida San Martín e il cippo all’ingresso.",
    home: "Home",
    languages: "Lingue",
    intro: "Susques è un borgo della Puna di Jujuy e il capoluogo del dipartimento omonimo. Per conoscere il centro a piedi, parti dalla piazza centrale e usa Avenida San Martín e Avenida Jujuy per orientarti tra i pendii e il fondovalle.",
    photoAlt: "Veduta dei tetti, delle vie e dei pendii intorno al borgo di Susques",
    photoNote: "Fotografia d’archivio scattata il 2 febbraio 2020, pubblicata senza modifiche",
    directions: "Come arrivare al borgo di Susques",
    approach: "Da Purmamarca la Ruta Nacional 52 è il riferimento verso Susques. Seleziona il punto del borgo e verifica le condizioni della strada e dell’accesso locale prima di partire.",
    map: "Apri la mappa del borgo",
    faq: "Domande per organizzare la sosta",
    nearby: "Un altro borgo del dipartimento di Susques",
    sources: "Fonti per organizzare la visita",
    routeSource: "Turismo di Jujuy · Guida della Puna e cippo d’ingresso",
    walkSource: "Governo di Jujuy · Lavori nella piazza e nelle vie di Susques",
    nationalSource: "Università di Buenos Aires · Pianta del borgo e viali",
    communitySource: "Governo di Jujuy · Centro di osservazione astronomica",
    questions: [
      { question: "Quale punto devo scegliere sulla mappa?", answer: "Scegli Susques, il borgo di Jujuy capoluogo del dipartimento omonimo. Il segnaposto della chiesa di Nostra Signora di Betlemme indica un edificio del centro. L’osservatorio è una tappa a parte." },
      { question: "Da dove comincio se ho poco tempo?", answer: "Parti dalla piazza centrale. La provincia ha documentato lavori ai marciapiedi e agli arredi della piazza. Da lì puoi fare un breve giro nelle vie pubbliche vicine e usare la sagoma della chiesa per orientarti." },
      { question: "Come mi oriento tra Avenida San Martín e Avenida Jujuy?", answer: "Lo studio sulla pianta del borgo indica Avenida San Martín come asse storico nord–sud e Avenida Jujuy come asse est–ovest. Cercali entrambi sulla pianta per capire come si è esteso il borgo." },
      { question: "Che cosa indica il cippo all’ingresso del borgo?", answer: "La guida provinciale lo colloca all’inizio della via principale e ne data la posa al 1991. La guida documenta anche i vasi di terracotta e le pietre che accompagnavano il cippo. È un riferimento per individuare l’ingresso al centro." },
      { question: "Quale strada prendo come riferimento da Purmamarca?", answer: "Prendi come riferimento la Ruta Nacional 52 passando per la Cuesta de Lipán in direzione di Susques. Prima di partire, verifica il tratto con l’ente stradale e chiedi all’amministrazione locale dell’accesso al borgo." },
      { question: "L’osservatorio fa parte della passeggiata in centro?", answer: "Il Centro di osservazione astronomica è fuori dall’abitato. Per aggiungere una sessione di osservazione, chiedi separatamente all’amministrazione locale date, disponibilità e modalità d’accesso." },
    ],
  },
};
