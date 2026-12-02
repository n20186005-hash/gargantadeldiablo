import type { Locale } from '../i18n/config';

export const terrySlug = 'museo-nacional-terry';
export const terryPhoto = '/nearby/museo-nacional-terry.jpg';
export const terryMap = 'https://www.google.com/maps/place/Museum+of+Painting+Jos%C3%A9+Terry/@-23.5770348,-65.3928074,787m/data=!3m2!1e3!4b1!4m6!3m5!1s0x9404cb42d1cf7409:0xeb5a1d0a80e9c39e!8m2!3d-23.5770348!4d-65.3928074!16s%2Fg%2F1tfwfl7k';
export const terryOfficial = 'https://museoterry.cultura.gob.ar/';
export const terryVisit = 'https://museoterry.cultura.gob.ar/info/visita/';
export const terryHistory = 'https://museoterry.cultura.gob.ar/info/museo/';
export const terryCollection = 'https://museoterry.cultura.gob.ar/coleccion/';
export const terryPhotoSource = 'https://commons.wikimedia.org/wiki/File:Fachada_Museo_Terry_en_Tilcara_febrero_2026.jpg';

interface TerryCopy {
  title: string;
  name: string;
  description: string;
  card: string;
  home: string;
  language: string;
  intro: string;
  photoAlt: string;
  photoCredit: string;
  visit: string;
  address: string;
  hours: string;
  schedule: string;
  map: string;
  official: string;
  tour: string;
  visitLink: string;
  see: string;
  collection: string;
  collectionLink: string;
  historyLink: string;
  route: string;
  routeText: string;
  archaeology: string;
}

export const terryCopy: Record<Locale, TerryCopy> = {
  es: {
    title: 'Museo Nacional Terry en Tilcara | Horarios, mapa y qué ver',
    name: 'Museo Nacional Terry',
    description: 'Visitá la casa museo de José Antonio Terry y Amalia Amoedo, frente a la plaza de Tilcara. Horarios, mapa y qué mirar en la colección.',
    card: 'Pinturas, muebles y archivos en la antigua casa de Terry, frente a la plaza de Tilcara.',
    home: 'Garganta del Diablo',
    language: 'Idiomas',
    intro: 'El Museo Nacional Terry ocupa la antigua casa de José Antonio Terry y Amalia Amoedo, frente a la plaza central de Tilcara. En sus salas, las pinturas muestran rostros y escenas de la Quebrada de Humahuaca de principios del siglo XX. La casa abrió al público como museo en 1966.',
    photoAlt: 'Fachada del Museo Nacional Terry en Rivadavia 352, con dos faroles junto a la puerta',
    photoCredit: 'Foto de la fachada: 1985Idea, Wikimedia Commons · imagen reducida',
    visit: 'Cómo visitar el museo',
    address: 'Dirección',
    hours: 'Horario habitual',
    schedule: 'Martes a viernes, 9:00–19:00. Sábados, 9:00–20:00. Domingos, 12:00–20:00. Lunes cerrado.',
    map: 'Abrir el museo en Google Maps',
    official: 'Ver horarios en el sitio del museo',
    tour: 'Para organizar una visita grupal, escribí al museo. También podés consultar por una visita en inglés.',
    visitLink: 'Visitas guiadas y contacto',
    see: 'Qué mirar en las salas',
    collection: 'Empezá por las pinturas de José Antonio Terry. Fijate cómo retrata a la gente y qué detalles deja en las escenas cotidianas. Después, buscá el mobiliario, las fotos y los documentos que acompañan las obras. El acervo incluye pinturas y dibujos de sus hermanas Leonor y Sotera.',
    collectionLink: 'Explorar la colección del museo',
    historyLink: 'Conocer la historia de la casa museo',
    route: 'Una vuelta por la plaza de Tilcara',
    routeText: 'Desde la plaza central, salí a la calle Rivadavia y buscá la puerta del 352, entre dos faroles. Después de ver las salas, podés seguir a pie hasta Belgrano 445, donde está el museo arqueológico de la UBA.',
    archaeology: 'Visitar el Museo Arqueológico Eduardo Casanova',
  },
  en: {
    title: 'Terry National Museum in Tilcara | Hours, map and what to see',
    name: 'Terry National Museum',
    description: 'Visit the former home of José Antonio Terry and Amalia Amoedo across from Tilcara’s main square. Find museum hours, directions and collection highlights.',
    card: 'Paintings, furnishings and archives in Terry’s former home across from Tilcara’s main square.',
    home: 'Garganta del Diablo',
    language: 'Languages',
    intro: 'Museo Nacional Terry occupies the former home of José Antonio Terry and Amalia Amoedo, across from Tilcara’s main square. Its paintings record faces and scenes from everyday life in the Quebrada de Humahuaca in the early twentieth century. The house opened as a museum in 1966.',
    photoAlt: 'Terry National Museum façade at 352 Rivadavia, with a lantern on either side of the door',
    photoCredit: 'Façade photograph by 1985Idea, Wikimedia Commons · resized',
    visit: 'Visiting the museum',
    address: 'Address',
    hours: 'Regular hours',
    schedule: 'Tuesday to Friday, 9 am–7 pm. Saturday, 9 am–8 pm. Sunday, noon–8 pm. Closed Monday.',
    map: 'Open the museum in Google Maps',
    official: 'Check hours on the museum website',
    tour: 'Email the museum to arrange a group tour or ask about an English-language visit.',
    visitLink: 'Guided tours and contact details',
    see: 'What to look for in the galleries',
    collection: 'Start with José Antonio Terry’s paintings and look closely at the people and the details of everyday life. Then look for the furniture, photographs and documents that accompany the art. The collection also includes paintings and drawings by his sisters Leonor and Sotera.',
    collectionLink: 'Explore the museum collection',
    historyLink: 'Read about the history of the house museum',
    route: 'A walk around Tilcara’s main square',
    routeText: 'From the main square, head to Rivadavia and look for the doorway at number 352 between two lanterns. After the galleries, you can continue on foot to Belgrano 445, home of the university’s archaeology museum.',
    archaeology: 'Visit the Eduardo Casanova Archaeological Museum',
  },
  zh: {
    title: '蒂尔卡拉特里国家博物馆｜开放时间、地图与馆藏',
    name: '特里国家博物馆',
    description: '特里国家博物馆位于蒂尔卡拉主广场对面，是何塞·安东尼奥·特里和阿玛莉亚·阿莫埃多的故居。查看开放时间、地图和馆藏看点。',
    card: '主广场对面的特里故居，馆藏包括绘画、家具和档案。',
    home: '魔鬼之喉',
    language: '语言',
    intro: '特里国家博物馆设在何塞·安东尼奥·特里和阿玛莉亚·阿莫埃多的故居，就在蒂尔卡拉主广场对面。画作留下了二十世纪初乌马瓦卡峡谷居民的面孔与生活场景。故居于 1966 年作为博物馆向公众开放。',
    photoAlt: '里瓦达维亚街 352 号的特里国家博物馆正面，门两侧各有一盏灯',
    photoCredit: '馆舍外观摄影：1985Idea，维基共享资源 · 图片已缩小',
    visit: '参观信息',
    address: '地址',
    hours: '常规开放时间',
    schedule: '周二至周五 9:00–19:00，周六 9:00–20:00，周日 12:00–20:00，周一闭馆。',
    map: '在 Google 地图中打开博物馆',
    official: '在博物馆官网查看开放时间',
    tour: '团体导览可发邮件联系馆方，也可询问英语导览。',
    visitLink: '导览与联系方式',
    see: '展厅里看什么',
    collection: '可以先看何塞·安东尼奥·特里的画作，留意人物肖像和日常生活场景里的细节。再看看与绘画一同展出的家具、照片和文献。馆藏也包括特里姐妹莱奥诺尔和索特拉的绘画和素描。',
    collectionLink: '查看博物馆馆藏',
    historyLink: '了解故居博物馆的历史',
    route: '沿蒂尔卡拉主广场走一圈',
    routeText: '从主广场走到 Rivadavia 街，找两盏灯之间的 352 号门。看完展厅，还可以步行到 Belgrano 445 号，参观布宜诺斯艾利斯大学的考古博物馆。',
    archaeology: '参观爱德华多·卡萨诺瓦考古博物馆',
  },
  it: {
    title: 'Museo nazionale Terry a Tilcara | Orari, mappa e cosa vedere',
    name: 'Museo nazionale Terry',
    description: 'Visita la casa museo di José Antonio Terry e Amalia Amoedo davanti alla piazza di Tilcara. Scopri gli orari, la mappa e la collezione.',
    card: 'Dipinti, arredi e documenti nella casa di Terry, davanti alla piazza principale di Tilcara.',
    home: 'Garganta del Diablo',
    language: 'Lingue',
    intro: 'Il Museo Nacional Terry ha sede nell’antica casa di José Antonio Terry e Amalia Amoedo, di fronte alla piazza principale di Tilcara. I dipinti raccontano i volti e la vita quotidiana della Quebrada de Humahuaca all’inizio del Novecento. La casa è aperta al pubblico come museo dal 1966.',
    photoAlt: 'Facciata del Museo nazionale Terry in Rivadavia 352, con due lanterne ai lati della porta',
    photoCredit: 'Foto della facciata di 1985Idea, Wikimedia Commons · ridimensionata',
    visit: 'Visitare il museo',
    address: 'Indirizzo',
    hours: 'Orari consueti',
    schedule: 'Da martedì a venerdì, 9:00–19:00. Sabato, 9:00–20:00. Domenica, 12:00–20:00. Chiuso il lunedì.',
    map: 'Apri il museo su Google Maps',
    official: 'Controlla gli orari sul sito del museo',
    tour: 'Scrivi al museo per organizzare una visita di gruppo o per chiedere una visita in inglese.',
    visitLink: 'Visite guidate e contatti',
    see: 'Cosa osservare nelle sale',
    collection: 'Comincia dai dipinti di José Antonio Terry e osserva i volti e i dettagli delle scene quotidiane. Cerca poi gli arredi, le fotografie e i documenti esposti accanto alle opere. La collezione comprende anche dipinti e disegni delle sorelle Leonor e Sotera.',
    collectionLink: 'Esplora la collezione del museo',
    historyLink: 'Scopri la storia della casa museo',
    route: 'Una passeggiata intorno alla piazza di Tilcara',
    routeText: 'Dalla piazza principale raggiungi calle Rivadavia e cerca la porta del civico 352, fra due lanterne. Dopo la visita, puoi proseguire a piedi fino a Belgrano 445, dove si trova il museo archeologico dell’università.',
    archaeology: 'Visita il Museo archeologico Eduardo Casanova',
  },
};
