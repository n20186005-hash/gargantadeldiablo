import type { Locale } from '../i18n/config';

export const hornillosSlug = 'posta-de-hornillos';
export const hornillosPhoto = '/nearby/posta-de-hornillos.jpg';
export const hornillosPhotoSource = 'https://commons.wikimedia.org/wiki/File:Posta_de_los_Hornillos_-_museo.jpg';
export const hornillosMap = 'https://mapcarta.com/es/W298017385';
export const hornillosOfficial = 'https://cultura.jujuy.gob.ar/museos/';
export const hornillosHeritage = 'https://www.argentina.gob.ar/capital-humano/cultura/monumentos/museo-posta-de-hornillos';

interface HornillosCopy {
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
  hours: string;
  schedule: string;
  admission: string;
  free: string;
  approach: string;
  map: string;
  official: string;
  see: string;
  architecture: string;
  collection: string;
  heritage: string;
}

export const hornillosCopy: Record<Locale, HornillosCopy> = {
  es: {
    name: 'Museo Posta de Hornillos',
    title: 'Museo Posta de Hornillos en Maimará | Horarios y mapa',
    description: 'Visitá la antigua posta del Camino Real en Maimará. Consultá los horarios, la entrada gratuita y cómo ubicar el museo sobre la Ruta Nacional 9.',
    card: 'Conocé una antigua posta del Camino Real al sur de Maimará, con entrada gratuita.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'Al sur de Maimará, la Posta de Hornillos conserva un conjunto de adobe que servía para descansar, conseguir provisiones y cambiar caballos en el Camino Real. Más tarde funcionó como destacamento militar durante las guerras de la Independencia.',
    photoAlt: 'Edificios blancos con puertas verdes en el patio de la Posta de Hornillos',
    imageChange: 'imagen redimensionada',
    visit: 'Cómo organizar la visita',
    address: 'Dirección',
    hours: 'Horario habitual',
    schedule: 'De martes a domingo, de 09:00 a 18:00. Lunes cerrado.',
    admission: 'Entrada',
    free: 'Gratuita.',
    approach: 'Desde Tilcara, seguí la Ruta Nacional 9 hacia el sur. La posta queda después de Maimará, en dirección a Purmamarca. Si viajás en feriado, verificá el horario en la página de la Secretaría de Cultura de Jujuy.',
    map: 'Ubicar el museo en el mapa',
    official: 'Información de visita de la Secretaría de Cultura de Jujuy',
    see: 'Qué mirar en la posta',
    architecture: 'Fijate cómo los patios y las caballerizas organizan el conjunto. Los muros de adobe, las vigas de cardón y el piso de piedra muestran cómo se construía una posta en la Quebrada de Humahuaca.',
    collection: 'En las salas hay mobiliario de época, piezas de transporte colonial y objetos de la vida cotidiana en la quebrada. Los objetos vinculados a la Independencia ayudan a entender cómo se reutilizó la posta como destacamento.',
    heritage: 'Ficha del Lugar Histórico Nacional',
  },
  en: {
    name: 'Posta de Hornillos Museum',
    title: 'Posta de Hornillos Museum in Maimará | Hours and Map',
    description: 'Visit a former staging post on the Camino Real in Maimará. Find the museum’s opening hours, free admission details and location on National Route 9.',
    card: 'Visit a former Camino Real staging post south of Maimará. Admission is free.',
    home: 'Home',
    languages: 'Languages',
    intro: 'South of Maimará, the adobe buildings of Posta de Hornillos once gave travellers a place to rest, stock up and change horses on the Camino Real. The post later served as a military outpost during the wars of independence.',
    photoAlt: 'White buildings with green doors around the courtyard at Posta de Hornillos',
    imageChange: 'resized image',
    visit: 'Plan your visit',
    address: 'Address',
    hours: 'Regular opening hours',
    schedule: 'Tuesday to Sunday, 09:00–18:00. Closed on Mondays.',
    admission: 'Admission',
    free: 'Free.',
    approach: 'From Tilcara, follow National Route 9 south. The museum is beyond Maimará, in the direction of Purmamarca. For a public holiday visit, check the hours on the Jujuy Secretariat of Culture website.',
    map: 'Find the museum on the map',
    official: 'Visitor information from the Jujuy Secretariat of Culture',
    see: 'What to look for',
    architecture: 'Notice how the courtyards and stables shape the layout. The adobe walls, cardón cactus wood beams and stone paving show how a staging post was built in the Quebrada de Humahuaca.',
    collection: 'The galleries hold period furniture, objects related to colonial transport and items from everyday life in the valley. Artefacts from the independence era help explain the post’s later role as a military outpost.',
    heritage: 'National Historic Site listing',
  },
  zh: {
    name: '奥尔尼略斯驿站博物馆',
    title: '马伊马拉奥尔尼略斯驿站博物馆 | 开放时间与地图',
    description: '参观马伊马拉附近的奥尔尼略斯驿站博物馆，查看免费入馆、开放时间和 9 号国道上的馆址。',
    card: '探访马伊马拉以南的古道驿站，免费入馆。',
    home: '首页',
    languages: '语言',
    intro: '奥尔尼略斯驿站（Posta de Hornillos）位于马伊马拉以南。过去，沿皇家大道赶路的人会在这组土坯建筑里歇脚、补给、换马。独立战争期间，这里又成了军事据点。',
    photoAlt: '奥尔尼略斯驿站庭院旁的白墙建筑和绿色木门',
    imageChange: '图片已缩放',
    visit: '参观安排',
    address: '馆址',
    hours: '常规开放时间',
    schedule: '周二至周日 09:00–18:00，周一休馆。',
    admission: '门票',
    free: '免费入馆。',
    approach: '从蒂尔卡拉沿 9 号国道南行，经过马伊马拉后继续往普尔马马卡方向即可到达。节假日出行前，可查看胡胡伊省文化厅公布的开放时间。',
    map: '在地图上查看博物馆',
    official: '胡胡伊省文化厅参观信息',
    see: '在驿站看什么',
    architecture: '留意庭院与马厩的布局。土坯墙、用柱状仙人掌木材做的屋梁，以及石铺地面，都能看出乌马瓦卡山谷驿站的建造方式。',
    collection: '馆内陈列旧家具、殖民时期的交通用具和山谷居民的日常用品。独立战争时期的藏品也能帮助理解驿站后来为何成为军事据点。',
    heritage: '阿根廷国家历史遗址档案',
  },
  it: {
    name: 'Museo della Posta de Hornillos',
    title: 'Museo della Posta de Hornillos a Maimará | Orari e mappa',
    description: 'Visita l’antica stazione di posta del Camino Real a Maimará. Consulta orari, ingresso gratuito e posizione lungo la Ruta Nacional 9.',
    card: 'Visita un’antica stazione del Camino Real a sud di Maimará. L’ingresso è gratuito.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'A sud di Maimará, la Posta de Hornillos conserva gli edifici in adobe dove chi percorreva il Camino Real poteva riposarsi, fare provviste e cambiare cavalli. Durante le guerre d’indipendenza la posta divenne un avamposto militare.',
    photoAlt: 'Edifici bianchi con porte verdi sul cortile della Posta de Hornillos',
    imageChange: 'immagine ridimensionata',
    visit: 'Come organizzare la visita',
    address: 'Indirizzo',
    hours: 'Orari abituali',
    schedule: 'Da martedì a domenica, 09:00–18:00. Chiuso il lunedì.',
    admission: 'Ingresso',
    free: 'Gratuito.',
    approach: 'Da Tilcara, segui la Ruta Nacional 9 verso sud. Il museo si trova oltre Maimará, in direzione di Purmamarca. Per i giorni festivi, controlla gli orari sul sito della Segreteria della Cultura di Jujuy.',
    map: 'Trova il museo sulla mappa',
    official: 'Informazioni di visita della Segreteria della Cultura di Jujuy',
    see: 'Cosa osservare alla posta',
    architecture: 'Osserva come i cortili e le scuderie organizzano gli spazi. I muri in adobe, le travi di legno di cardón e la pavimentazione in pietra mostrano come si costruiva una stazione di posta nella Quebrada de Humahuaca.',
    collection: 'Nelle sale trovi arredi d’epoca, oggetti legati ai trasporti coloniali e testimonianze della vita quotidiana nella valle. I reperti delle guerre d’indipendenza aiutano a capire il successivo uso militare della posta.',
    heritage: 'Scheda del sito storico nazionale',
  },
};
