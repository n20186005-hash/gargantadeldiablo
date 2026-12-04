import type { Locale } from '../i18n/config';

export const zaplateatro171Slug = 'cine-teatro-altos-hornos-zapla-palpala';
export const zaplateatro171Photo = '/nearby/cine-teatro-altos-hornos-zapla-palpala.jpg';
export const zaplateatro171PhotoSource = "https://commons.wikimedia.org/wiki/File:Cine_Teatro_Altos_Hornos_Zapla_1.jpg";
export const zaplateatro171Map = "https://mapcarta.com/es/W529538674";
export const zaplateatro171Route = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf#page=197";
export const zaplateatro171Province = "https://cinedelasalturas.com.ar/wp-content/uploads/2024/03/F2024_GuiaProgramacion.pdf#page=4";
export const zaplateatro171Operator = "https://www.turismo.jujuy.gob.ar/evento/";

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

export const zaplateatro171Copy: Record<Locale, ArtisanWalkCopy> = {
  es: {
    name: "Cine Teatro Altos Hornos Zapla de Palpalá",
    title: "Cine Teatro Altos Hornos Zapla: ubicación y visita en Palpalá",
    description: "Encontrá el cine teatro de Palpalá junto a la Plaza de la Cultura y prepará una visita al exterior o una salida a una función anunciada.",
    card: "Ubicá el cine teatro de Palpalá y reconocé el edificio desde la calle.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "El Cine Teatro Altos Hornos Zapla figura entre los puntos de interés de Palpalá en el manual provincial de turismo. Fue sede del Festival Internacional de Cine de las Alturas y también ha recibido conciertos. La Plaza de la Cultura sirve como referencia para ubicar la sala en la ciudad.",
    photoAlt: "Fachada del cine teatro con paneles verticales y galería cubierta, en una foto de 2012.",
    photoNote: "Foto histórica de 2012, en su tamaño y encuadre originales.",
    directions: "Cómo llegar y reconocer el edificio",
    approach: "Abrí el mapa del Cine Teatro Altos Hornos Zapla y verificá que el destino esté junto a la Plaza de la Cultura. El festival indicó avenida Río de la Plata como referencia. El mapa del predio también muestra Río Athuel. Si vas a una función, seguí el acceso que indique su convocatoria.",
    map: "Abrir el mapa del cine teatro",
    faq: "Preguntas frecuentes",
    nearby: "Otra parada al aire libre en Palpalá",
    nearbyName: "Plaza de las Aguas Danzantes",
    sources: "Fuentes de la guía",
    routeSource: "Turismo de Jujuy, manual de guías",
    provinceSource: "Cine de las Alturas, ficha histórica de la sede",
    operatorSource: "Turismo de Jujuy, agenda de eventos",
    questions: [
      { question: "¿Por qué veo dos calles en las referencias?", answer: "La guía del festival indica Río de la Plata y el mapa del predio muestra Río Athuel. Guiate por el nombre completo del cine teatro y la Plaza de la Cultura. El marcador ubica el predio." },
      { question: "¿Qué destino elijo si el mapa ofrece otros lugares con el nombre Zapla?", answer: "Buscá Cine Teatro Altos Hornos Zapla en Palpalá, junto a la Plaza de la Cultura. Para una función en el Cine Teatro Forestal, usá la sede de su propio aviso. La planta siderúrgica es otro destino." },
      { question: "¿Qué puedo reconocer en la foto de 2012?", answer: "Se ven una fachada de paneles verticales y una galería cubierta. La imagen sirve para leer la forma del edificio. Para el acceso de hoy, usá la señalización del lugar o la indicación del organizador." },
      { question: "¿Puedo acercarme si no hay una función anunciada?", answer: "Podés ubicar el edificio y verlo desde el espacio público cercano a la plaza. Si querés entrar a la sala, elegí primero una actividad confirmada allí." },
      { question: "¿Dónde verifico una función antes de viajar?", answer: "Consultá la agenda provincial para eventos anunciados y el aviso del organizador de la función. Confirmá la sede, el día y las condiciones de ingreso con el organizador." },
      { question: "¿Qué otra parada puedo sumar si me queda tiempo en Palpalá?", answer: "Usá la Plaza de la Cultura como referencia para el cine. Si querés agregar otro paseo al aire libre, abrí el mapa propio de la Plaza de las Aguas Danzantes y armá un segundo tramo." },
    ],
  },
  en: {
    name: "Altos Hornos Zapla Cinema and Theatre in Palpalá",
    title: "Altos Hornos Zapla Cinema and Theatre: map and visit",
    description: "Find the Palpalá venue by Plaza de la Cultura and plan a street-side stop or a visit for an announced event.",
    card: "Locate Palpalá’s cinema and theatre and recognize the building from the street.",
    home: "Home",
    languages: "Guide languages",
    intro: "Jujuy’s tourism guide lists Cine Teatro Altos Hornos Zapla as a place of interest in Palpalá. The venue has hosted the Cine de las Alturas film festival and concerts. Plaza de la Cultura is a useful landmark for finding it in the city.",
    photoAlt: "The theatre façade with vertical panels and a covered walkway in a 2012 photograph.",
    photoNote: "Historical photograph from 2012, shown at its original size and framing.",
    directions: "Finding and recognizing the building",
    approach: "Open the venue map and check that the destination is by Plaza de la Cultura. The film festival listed Avenida Río de la Plata, while the plot map also names Río Athuel. If you are attending a performance, follow the access directions in its announcement.",
    map: "Open the cinema and theatre map",
    faq: "Frequently asked questions",
    nearby: "Another outdoor stop in Palpalá",
    nearbyName: "Aguas Danzantes Square",
    sources: "Sources for this guide",
    routeSource: "Jujuy tourism, guide handbook",
    provinceSource: "Cine de las Alturas, archived venue listing",
    operatorSource: "Jujuy tourism, events calendar",
    questions: [
      { question: "Why do the sources show two different streets?", answer: "The festival guide lists Río de la Plata and the plot map names Río Athuel. Match the theatre’s full name and Plaza de la Cultura. The map marker identifies the site." },
      { question: "Which place should I choose when my map lists several places named Zapla?", answer: "Choose Cine Teatro Altos Hornos Zapla in Palpalá by Plaza de la Cultura. For a performance at Cine Teatro Forestal, follow that event’s own venue directions. The steelworks is a separate destination." },
      { question: "What can I recognize from the 2012 photo?", answer: "The photo shows the façade’s vertical panels and covered walkway. Use those details to understand the building’s shape, and check on-site signs or the organizer’s directions for current access." },
      { question: "Can I stop by without a performance planned?", answer: "You can locate the building and view its exterior from public space near the plaza. To go inside, first choose a confirmed event at this venue." },
      { question: "Where can I check an event before travelling?", answer: "Look at the provincial calendar for listed events and read the organizer’s notice for your performance. Confirm the venue, date and admission arrangements with that organizer." },
      { question: "What else can I stop at if I have time in Palpalá?", answer: "Use Plaza de la Cultura to orient yourself at the theatre. For a separate outdoor stop, follow the dedicated map in the Aguas Danzantes Square guide." },
    ],
  },
  zh: {
    name: "帕尔帕拉阿尔托斯奥尔诺斯萨普拉影剧院",
    title: "帕尔帕拉萨普拉影剧院地图与参观指南",
    description: "从文化广场一带定位帕尔帕拉萨普拉影剧院，并安排街面看建筑或参加已公布的活动。",
    card: "从文化广场一带辨认帕尔帕拉萨普拉影剧院。",
    home: "首页",
    languages: "本指南的语言版本",
    intro: "胡胡伊省旅游手册将阿尔托斯奥尔诺斯萨普拉影剧院列为帕尔帕拉的看点之一。这里曾是高地国际电影节的放映场地，也举办过音乐会。文化广场（Plaza de la Cultura）是寻找场馆时的参照。",
    photoAlt: "2012 年的影剧院外立面，可见竖向墙板和有顶走廊。",
    photoNote: "2012 年历史照片，保留原尺寸和原构图。",
    directions: "怎么到达并辨认建筑",
    approach: "打开影剧院专属地图，确认目的地在文化广场附近。电影节资料以拉普拉塔河大道（Río de la Plata）为参照，地块地图也标有 Río Athuel。专程看演出时，请按当场公告的入场指引走。",
    map: "打开影剧院地图",
    faq: "常见问题",
    nearby: "帕尔帕拉的另一处户外停留点",
    nearbyName: "帕尔帕拉水舞广场",
    sources: "资料来源",
    routeSource: "胡胡伊省旅游厅导游手册",
    provinceSource: "高地国际电影节历史场馆资料",
    operatorSource: "胡胡伊省旅游厅活动日历",
    questions: [
      { question: "为什么两个资料写的街名不同？", answer: "电影节资料写 Río de la Plata，地块地图写 Río Athuel。用影剧院全名和文化广场核对定位。地图标记指向场馆地块。" },
      { question: "导航出现几个叫 Zapla 的地点，应该选哪个？", answer: "选帕尔帕拉文化广场旁的 Cine Teatro Altos Hornos Zapla。若节目单写的是 Cine Teatro Forestal，就按该活动的场地指引走。钢厂是另一处目的地。" },
      { question: "2012 年的照片能帮我辨认什么？", answer: "可以看到竖向墙板和有顶走廊，适合用来了解建筑轮廓。当天的入口以现场标识或活动主办方指引为准。" },
      { question: "没有看到活动公告也可以去吗？", answer: "可以从文化广场一带的公共空间定位建筑、看外观。想进影剧院，应先找到已确认在这里举办的活动。" },
      { question: "出发前到哪里核实活动？", answer: "先查省旅游厅日历上的公开活动，再看所选场次的主办方公告。向主办方确认场馆、日期和入场方式。" },
      { question: "在帕尔帕拉有余裕还能去哪儿？", answer: "文化广场适合用来辨认影剧院。若想另加一处户外停留，可打开帕尔帕拉水舞广场的专属地图，另排一段行程。" },
    ],
  },
  it: {
    name: "Cinema Teatro Altos Hornos Zapla a Palpalá",
    title: "Cinema Teatro Altos Hornos Zapla: mappa e visita",
    description: "Trova il cinema teatro di Palpalá presso Plaza de la Cultura e organizza una sosta all’esterno o una visita per un evento annunciato.",
    card: "Individua il cinema teatro di Palpalá e riconosci l’edificio dalla strada.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Il manuale turistico della provincia indica il Cine Teatro Altos Hornos Zapla fra i luoghi di interesse di Palpalá. La sala ha ospitato il festival Cine de las Alturas e concerti. Plaza de la Cultura è un riferimento per orientarsi.",
    photoAlt: "Facciata del cinema teatro con pannelli verticali e portico in una foto del 2012.",
    photoNote: "Foto storica del 2012, con dimensioni e inquadratura originali.",
    directions: "Come arrivare e riconoscere l’edificio",
    approach: "Apri la mappa del cinema teatro e controlla che la destinazione sia accanto a Plaza de la Cultura. Il festival indica avenida Río de la Plata come riferimento. La mappa dell’area riporta anche Río Athuel. Per uno spettacolo, segui le indicazioni di accesso dell’annuncio.",
    map: "Apri la mappa del cinema teatro",
    faq: "Domande frequenti",
    nearby: "Un’altra sosta all’aperto a Palpalá",
    nearbyName: "Piazza delle Aguas Danzantes",
    sources: "Fonti della guida",
    routeSource: "Turismo di Jujuy, manuale per le guide",
    provinceSource: "Cine de las Alturas, scheda storica della sala",
    operatorSource: "Turismo di Jujuy, calendario degli eventi",
    questions: [
      { question: "Perché trovo due nomi di strade?", answer: "La guida del festival indica Río de la Plata e la mappa dell’area riporta Río Athuel. Cerca il nome completo del cinema teatro e Plaza de la Cultura. Il segnaposto indica l’area della sala." },
      { question: "Quale destinazione scelgo se la mappa ne mostra diverse con il nome Zapla?", answer: "Scegli Cine Teatro Altos Hornos Zapla a Palpalá, accanto a Plaza de la Cultura. Per uno spettacolo al Cine Teatro Forestal, segui le indicazioni del relativo evento. L’acciaieria è un’altra destinazione." },
      { question: "Che cosa posso riconoscere nella foto del 2012?", answer: "La foto mostra i pannelli verticali della facciata e il portico. Questi elementi aiutano a leggere la forma dell’edificio. Per l’accesso attuale, segui i cartelli sul posto o le indicazioni dell’organizzatore." },
      { question: "Posso passare se non è annunciato uno spettacolo?", answer: "Puoi individuare l’edificio e vederne l’esterno dallo spazio pubblico vicino alla piazza. Per entrare, scegli prima un evento confermato in questa sala." },
      { question: "Dove verifico un evento prima di partire?", answer: "Consulta il calendario provinciale per gli eventi annunciati e l’avviso dell’organizzatore dello spettacolo. Verifica con l’organizzatore la sede, la data e le modalità di ingresso." },
      { question: "Che altra tappa posso aggiungere a Palpalá?", answer: "Usa Plaza de la Cultura per orientarti presso il cinema teatro. Per una seconda sosta all’aperto, apri la mappa dedicata nella guida a Plaza de las Aguas Danzantes." },
    ],
  },
};
