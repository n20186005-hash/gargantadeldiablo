import type { Locale } from '../i18n/config';

export const museumSlug = 'museo-arqueologico-eduardo-casanova';
export const museumPhoto = '/nearby/eduardo-casanova-museum.jpg';
export const museumMaps = 'https://www.google.com/maps/place/Museo+Arqueol%C3%B3gico+Eduardo+Casanova/@-23.5772089,-65.3936931,787m/data=!3m2!1e3!4b1!4m6!3m5!1s0x9404cb42c309a5cd:0xdb39d0268bbf02e9!8m2!3d-23.5772089!4d-65.3936931!16s%2Fg%2F1hc5cq77s';
export const museumOfficial = 'https://tilcara.filo.uba.ar/museo-arqueol%C3%B3gico-y-antropol%C3%B3gico-%E2%80%9Cdr-eduardo-casanova%E2%80%9D';
export const malkaExhibit = 'https://tilcara.filo.uba.ar/novedades/lo-so%C3%B1%C3%A9-me-avisaron';
export const photoSource = 'https://commons.wikimedia.org/wiki/File:Museo_Arqueol%C3%B3gico_Dr._Eduardo_Casanova_-_Tilcara,_Argentina.jpg';

interface MuseumCopy {
  name: string;
  title: string;
  description: string;
  card: string;
  home: string;
  language: string;
  intro: string;
  plan: string;
  address: string;
  map: string;
  photoAlt: string;
  credit: string;
  collection: string;
  collectionText: string;
  exhibit: string;
  exhibitText: string;
  itinerary: string;
  itineraryText: string;
  admission: string;
  museumSource: string;
  exhibitSource: string;
}

export const museumCopy: Record<Locale, MuseumCopy> = {
  es: {
    name: 'Museo Arqueológico Eduardo Casanova',
    title: 'Museo Arqueológico Eduardo Casanova en Tilcara | Visita y mapa',
    description: 'Visitá el Museo Arqueológico Eduardo Casanova, frente a la plaza de Tilcara. Encontrá la entrada en el mapa y conocé las salas y la muestra del barrio Malka.',
    card: 'Ubicación y colecciones frente a la plaza de Tilcara.',
    home: 'Garganta del Diablo',
    language: 'Idiomas',
    intro: 'El Museo Arqueológico y Antropológico Dr. Eduardo Casanova funciona en una casona frente a la plaza principal de Tilcara. Sus salas, a cargo de la Universidad de Buenos Aires (UBA), reúnen materiales que ayudan a entender cómo se vivió en la Quebrada de Humahuaca a lo largo del tiempo.',
    plan: 'Cómo visitar el museo',
    address: 'Dirección',
    map: 'Abrir el museo en Google Maps',
    photoAlt: 'Fachada del Museo Arqueológico Eduardo Casanova en Tilcara',
    credit: 'Foto de archivo de la fachada, Claudio Elias · imagen reducida',
    collection: 'De las primeras aldeas al período inca',
    collectionText: 'Empezá por el recorrido sobre la Quebrada. Las piezas y sus cartelas ponen en contexto a los primeros grupos de cazadores y recolectores, la formación de aldeas y la incorporación de la región al mundo inca. La colección se nutre de excavaciones y trabajos de rescate arqueológico en el noroeste argentino.',
    exhibit: 'Los hallazgos del barrio Malka',
    exhibitText: 'Buscá la muestra «Lo soñé, me avisaron». La familia del barrio Malka y el equipo del Instituto Interdisciplinario Tilcara trabajaron juntos en el rescate de los hallazgos. Las cuentas de collar y los fragmentos de cerámica acercan esa historia al Tilcara de hoy.',
    itinerary: 'Una parada en el centro de Tilcara',
    itineraryText: 'Si estás en la plaza principal, cruzá a Belgrano 445 para llegar al museo. Podés empezar por las salas del centro y reservar otro tramo del día para el Pucará de Tilcara o para el sendero de la Garganta del Diablo. Cada visita tiene su propio acceso.',
    admission: 'Para consultar los horarios y las condiciones de ingreso, escribí al Centro Universitario Tilcara.',
    museumSource: 'Colecciones del museo · UBA',
    exhibitSource: 'Muestra «Lo soñé, me avisaron» · UBA',
  },
  en: {
    name: 'Eduardo Casanova Archaeological Museum',
    title: 'Eduardo Casanova Archaeological Museum, Tilcara | Visit and map',
    description: 'Find the Eduardo Casanova Archaeological Museum opposite Tilcara’s main square. Find the entrance on the map and see what the galleries reveal about the Quebrada.',
    card: 'A map and collection guide for the museum across from Tilcara’s main square.',
    home: 'Garganta del Diablo',
    language: 'Languages',
    intro: 'The Dr. Eduardo Casanova Archaeological and Anthropological Museum occupies an old house across from Tilcara’s main square. Run by the University of Buenos Aires (UBA), it brings together objects that tell the story of life in the Quebrada de Humahuaca over time.',
    plan: 'Visiting the museum',
    address: 'Address',
    map: 'Open the museum in Google Maps',
    photoAlt: 'Façade of the Eduardo Casanova Archaeological Museum in Tilcara',
    credit: 'Archival photograph of the façade by Claudio Elias · resized',
    collection: 'From early villages to the Inca period',
    collectionText: 'Start with the displays on the Quebrada. The objects and labels trace life from early hunter-gatherer groups through the formation of villages to the region’s incorporation into the Inca world. The collection draws on excavations and archaeological rescue work in northwestern Argentina.',
    exhibit: 'Finds from the Malka neighbourhood',
    exhibitText: 'Look for the exhibition “Lo soñé, me avisaron”. A family from Malka and researchers from the Interdisciplinary Institute of Tilcara worked together to recover the finds. Necklace beads and pottery fragments connect the story to a neighbourhood you can still find in the town.',
    itinerary: 'A stop in central Tilcara',
    itineraryText: 'From the main square, cross to Belgrano 445 for the museum. You can visit the galleries in town and set aside another part of the day for the Pucará de Tilcara or the Garganta del Diablo trail. Each visit has its own entrance.',
    admission: 'For visiting hours and admission, email the Centro Universitario Tilcara.',
    museumSource: 'Museum collections · UBA',
    exhibitSource: '“Lo soñé, me avisaron” exhibition · UBA',
  },
  zh: {
    name: '爱德华多·卡萨诺瓦考古博物馆',
    title: '蒂尔卡拉卡萨诺瓦考古博物馆｜参观与地图',
    description: '卡萨诺瓦考古博物馆位于蒂尔卡拉主广场对面。查看入口位置、乌马瓦卡峡谷馆藏与马尔卡街区展览。',
    card: '主广场对面的考古博物馆，查看地图与馆藏。',
    home: '魔鬼之喉',
    language: '语言',
    intro: '爱德华多·卡萨诺瓦考古与人类学博物馆设在蒂尔卡拉主广场对面的一栋老宅里，由布宜诺斯艾利斯大学（UBA）管理。馆内出土文物呈现了乌马瓦卡峡谷居民在不同时期的生活。',
    plan: '参观信息',
    address: '地址',
    map: '在 Google 地图中打开博物馆',
    photoAlt: '蒂尔卡拉爱德华多·卡萨诺瓦考古博物馆的外立面',
    credit: '馆舍外观历史照片，摄影 Claudio Elias · 图片已缩小',
    collection: '从早期村落到印加时期',
    collectionText: '可以先看乌马瓦卡峡谷的展区。顺着展品和说明牌，从早期狩猎采集群体看到村落的形成，再了解峡谷地区如何纳入印加版图。馆藏来自阿根廷西北部的考古发掘和文物抢救工作。',
    exhibit: '马尔卡街区的考古发现',
    exhibitText: '馆内还有名为《Lo soñé, me avisaron》的展览。蒂尔卡拉跨学科研究所与马尔卡街区一户当地家庭一起开展抢救工作。展出的串珠和陶片，来自今天仍有人居住的街区。',
    itinerary: '蒂尔卡拉镇中心的一站',
    itineraryText: '从主广场过街，到 Belgrano 445 号即是博物馆。逛完镇上的展厅，可以另留时间去蒂尔卡拉普卡拉遗址，或走魔鬼之喉步道。三处各有自己的入口。',
    admission: '开放时间与入馆安排可向蒂尔卡拉大学中心查询。',
    museumSource: '博物馆馆藏 · 布宜诺斯艾利斯大学',
    exhibitSource: '《Lo soñé, me avisaron》展览 · 布宜诺斯艾利斯大学',
  },
  it: {
    name: 'Museo archeologico Eduardo Casanova',
    title: 'Museo archeologico Eduardo Casanova a Tilcara | Visita e mappa',
    description: 'Il Museo archeologico Eduardo Casanova si trova davanti alla piazza principale di Tilcara. Trova l’ingresso sulla mappa e scopri i reperti della Quebrada.',
    card: 'Mappa e collezioni del museo di fronte alla piazza di Tilcara.',
    home: 'Garganta del Diablo',
    language: 'Lingue',
    intro: 'Il Museo archeologico e antropologico Dr. Eduardo Casanova occupa una casa storica di fronte alla piazza principale di Tilcara. Le sale, curate dall’Università di Buenos Aires (UBA), riuniscono reperti che raccontano come si viveva nella Quebrada de Humahuaca in epoche diverse.',
    plan: 'Visitare il museo',
    address: 'Indirizzo',
    map: 'Apri il museo su Google Maps',
    photoAlt: 'Facciata del Museo archeologico Eduardo Casanova a Tilcara',
    credit: 'Foto d’archivio della facciata di Claudio Elias · ridimensionata',
    collection: 'Dai primi villaggi al periodo inca',
    collectionText: 'Il percorso sulla Quebrada è un buon punto di partenza. Oggetti e didascalie raccontano i primi gruppi di cacciatori e raccoglitori, la nascita dei villaggi e l’integrazione della regione nel mondo inca. La collezione nasce da scavi e interventi di recupero archeologico nell’Argentina nordoccidentale.',
    exhibit: 'I ritrovamenti del quartiere Malka',
    exhibitText: 'Cerca la mostra «Lo soñé, me avisaron». Una famiglia del quartiere e i ricercatori dell’Istituto interdisciplinare di Tilcara hanno collaborato al recupero dei reperti. Perline di collana e frammenti di ceramica collegano il racconto a un quartiere della Tilcara di oggi.',
    itinerary: 'Una tappa nel centro di Tilcara',
    itineraryText: 'Dalla piazza principale attraversa la strada per raggiungere il museo in Belgrano 445. Puoi visitare le sale in paese e dedicare un altro momento al Pucará de Tilcara o al sentiero della Garganta del Diablo. Ogni tappa ha il proprio accesso.',
    admission: 'Per gli orari e le modalità di ingresso, scrivi al Centro Universitario Tilcara.',
    museumSource: 'Collezioni del museo · UBA',
    exhibitSource: 'Mostra «Lo soñé, me avisaron» · UBA',
  },
};
