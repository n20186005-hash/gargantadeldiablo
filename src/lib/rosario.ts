import type { Locale } from '../i18n/config';

export const rosarioSlug = 'iglesia-del-rosario-tilcara';
export const rosarioPhoto = '/nearby/iglesia-del-rosario-tilcara.jpg';
export const rosarioPhotoSource = 'https://commons.wikimedia.org/wiki/File:Iglesia_nuestra_se%C3%B1ora_del_Rosario_en_Tilcara_2021.jpg';
export const rosarioMap = 'https://www.google.com/maps/search/?api=1&query=Iglesia+Nuestra+Se%C3%B1ora+del+Rosario+de+Tilcara';
export const rosarioDiocese = 'https://www.obispadodejujuy.org.ar/parroquias';
export const rosarioHeritage = 'https://www.argentina.gob.ar/capital-humano/cultura/monumentos/iglesia-de-nuestra-senora-del-rosario-y-san-francisco';

interface RosarioCopy {
  name: string;
  title: string;
  description: string;
  card: string;
  home: string;
  languages: string;
  intro: string;
  photoAlt: string;
  imageChange: string;
  visit: string;
  address: string;
  approach: string;
  parish: string;
  map: string;
  official: string;
  see: string;
  architecture: string;
  heritage: string;
  nearby: string;
  nearbyLink: string;
}

export const rosarioCopy: Record<Locale, RosarioCopy> = {
  es: {
    name: 'Iglesia Nuestra Señora del Rosario de Tilcara',
    title: 'Iglesia del Rosario en Tilcara | Cómo llegar y qué ver',
    description: 'Ubicá la iglesia Nuestra Señora del Rosario en Tilcara. Descubrí su fachada de dos torres y consultá al Obispado para organizar una visita al interior.',
    card: 'Descubrí la iglesia de dos torres que da a una pequeña plaza cerca del centro.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La iglesia Nuestra Señora del Rosario y San Francisco se alza junto a una plazoleta cerca de la plaza principal de Tilcara. Sus dos torres blancas se recortan contra los cerros de la Quebrada de Humahuaca.',
    photoAlt: 'Fachada de la iglesia del Rosario de Tilcara, con dos torres y el muro de piedra del atrio',
    imageChange: 'imagen redimensionada',
    visit: 'Cómo organizar la visita',
    address: 'Ubicación',
    approach: 'Desde la plaza principal, buscá la esquina de Alverro y Lavalle. Desde la calle podés ver las dos torres, el atrio y la plazoleta que rodea la iglesia.',
    parish: 'La parroquia celebra misa y el Obispado publica los horarios y el contacto de secretaría. Si querés entrar para conocer el interior, consultá con la parroquia antes de ir.',
    map: 'Ver la iglesia en el mapa',
    official: 'Misas y contacto en el Obispado de Jujuy',
    see: 'Qué mirar en la fachada',
    architecture: 'Mirá cómo se elevan las cúpulas sobre bases octogonales. Entre las torres, la balaustrada oculta desde el frente la pendiente del techo de tejas. La construcción adquirió su fisonomía principal en el siglo XIX.',
    heritage: 'Ficha del Monumento Histórico Nacional',
    nearby: 'Otra visita cerca de la plaza principal',
    nearbyLink: 'Museo Arqueológico Dr. Eduardo Casanova',
  },
  en: {
    name: 'Our Lady of the Rosary Church, Tilcara',
    title: 'Our Lady of the Rosary Church in Tilcara | Map and What to See',
    description: 'Find Tilcara’s Our Lady of the Rosary Church, see what to look for on its twin-towered façade, and check parish contacts before an interior visit.',
    card: 'See the twin-towered church beside a small square near central Tilcara.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Our Lady of the Rosary and Saint Francis Church stands by a small square near Tilcara’s main plaza. Its two white towers rise against the hills of the Quebrada de Humahuaca.',
    photoAlt: 'The façade of Tilcara’s Rosary Church with twin towers and the stone wall around its forecourt',
    imageChange: 'resized image',
    visit: 'Plan your visit',
    address: 'Location',
    approach: 'From the main plaza, head for the corner of Alverro and Lavalle. You can see the two towers, the forecourt and the small square from the street.',
    parish: 'The church is an active parish. The Diocese of Jujuy lists Mass times and parish office contact details. Contact the parish in advance if you plan to see the interior.',
    map: 'Find the church on the map',
    official: 'Mass times and contacts from the Diocese of Jujuy',
    see: 'What to look for on the façade',
    architecture: 'Look at how the cupolas rise from octagonal bases. Between the towers, the balustrade hides the slope of the tiled roof when viewed from the front. The church took on much of its present form in the nineteenth century.',
    heritage: 'National Historic Monument listing',
    nearby: 'Another stop near the main plaza',
    nearbyLink: 'Dr. Eduardo Casanova Archaeological Museum',
  },
  zh: {
    name: '蒂尔卡拉玫瑰圣母堂',
    title: '蒂尔卡拉玫瑰圣母堂 | 地图与建筑看点',
    description: '查看蒂尔卡拉玫瑰圣母堂的位置和双塔立面。想参观教堂内部，可先查询胡胡伊教区公布的堂区联系方式。',
    card: '从蒂尔卡拉主广场步行去看小广场旁的白色双塔教堂。',
    home: '首页',
    languages: '语言',
    intro: '蒂尔卡拉玫瑰圣母堂（Iglesia Nuestra Señora del Rosario y San Francisco）坐落在主广场附近的一座小广场旁。两座白塔背靠乌马瓦卡山谷的山坡。',
    photoAlt: '蒂尔卡拉玫瑰圣母堂的双塔立面和前庭石墙',
    imageChange: '图片已缩放',
    visit: '参观安排',
    address: '位置',
    approach: '从镇上的主广场走到 Alverro 街与 Lavalle 街的交会处。站在街上就能看到双塔、教堂前庭和旁边的小广场。',
    parish: '教堂仍有弥撒。胡胡伊教区公布了弥撒时间和堂区办公室的联络方式。想看内部，可以出发前向堂区确认。',
    map: '在地图上查看教堂',
    official: '胡胡伊教区的弥撒时间与堂区联系方式',
    see: '立面看点',
    architecture: '抬头看两座塔上八角形的基座和小圆顶。双塔之间的栏杆从正面挡住了倾斜的瓦顶。教堂如今的主要外观形成于 19 世纪。',
    heritage: '阿根廷国家历史古迹档案',
    nearby: '主广场附近的另一处参观点',
    nearbyLink: '爱德华多·卡萨诺瓦考古博物馆',
  },
  it: {
    name: 'Chiesa di Nostra Signora del Rosario di Tilcara',
    title: 'Chiesa del Rosario a Tilcara | Mappa e cosa vedere',
    description: 'Scopri la chiesa del Rosario di Tilcara, le due torri della facciata e come contattare la parrocchia per una visita all’interno.',
    card: 'Scopri la chiesa dalle due torri accanto a una piazzetta del centro di Tilcara.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'La chiesa di Nostra Signora del Rosario e San Francesco si affaccia su una piazzetta vicino alla piazza principale di Tilcara. Le due torri bianche si stagliano sui rilievi della Quebrada de Humahuaca.',
    photoAlt: 'Facciata della chiesa del Rosario di Tilcara, con due torri e il muro in pietra del sagrato',
    imageChange: 'immagine ridimensionata',
    visit: 'Come organizzare la visita',
    address: 'Posizione',
    approach: 'Dalla piazza principale raggiungi l’incrocio tra Alverro e Lavalle. Dalla strada si vedono le due torri, il sagrato e la piazzetta.',
    parish: 'La chiesa è una parrocchia attiva. La diocesi di Jujuy pubblica gli orari delle messe e i contatti della segreteria. Se vuoi visitare l’interno, contatta la parrocchia prima di andare.',
    map: 'Vedi la chiesa sulla mappa',
    official: 'Orari delle messe e contatti della diocesi di Jujuy',
    see: 'Cosa osservare sulla facciata',
    architecture: 'Osserva le cupolette che poggiano su basi ottagonali. Guardando la facciata, la balaustra fra le torri nasconde la pendenza del tetto in tegole. La chiesa ha assunto gran parte della forma attuale nell’Ottocento.',
    heritage: 'Scheda del monumento storico nazionale',
    nearby: 'Un’altra tappa vicino alla piazza principale',
    nearbyLink: 'Museo archeologico Dr. Eduardo Casanova',
  },
};
