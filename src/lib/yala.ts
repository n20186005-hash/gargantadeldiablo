import type { Locale } from '../i18n/config';

export const yalaSlug = 'parque-provincial-potrero-de-yala';
export const yalaPhoto = '/nearby/parque-provincial-potrero-de-yala.jpg';
export const yalaPhotoSource = 'https://commons.wikimedia.org/wiki/File:Lagunas_de_Yala,_1.jpg';
export const yalaMap = 'https://www.google.com/maps/place/Provincial+Potrero+de+Yala+Park/@-24.1081272,-65.4791045,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b12b8ab53016d:0xbdcf4c3d7f0ba52e!8m2!3d-24.1081272!4d-65.4791045!16s%2Fg%2F12dpwmc93';
export const yalaRules = 'https://boletinoficial.jujuy.gob.ar/?p=311079';
export const yalaProtocol = 'https://prensa.jujuy.gob.ar/parque-potrero-yala/protocolo-ingreso-al-parque-potrero-yala-n121187';
export const yalaRoads = 'https://vialidad.jujuy.gob.ar/';

interface YalaCopy {
  name: string;
  title: string;
  description: string;
  card: string;
  home: string;
  languages: string;
  intro: string;
  photoAlt: string;
  imageChange: string;
  directions: string;
  approach: string;
  map: string;
  roads: string;
  visit: string;
  hours: string;
  registration: string;
  protocol: string;
  rules: string;
  trails: string;
  limits: string;
}

export const yalaCopy: Record<Locale, YalaCopy> = {
  es: {
    name: 'Parque Provincial Potrero de Yala',
    title: 'Parque Provincial Potrero de Yala | Acceso y horarios',
    description: 'Cómo llegar al Parque Provincial Potrero de Yala por la RP 4, dónde consultar la inscripción y qué reglas rigen las visitas a las lagunas.',
    card: 'Ubicá el acceso a las lagunas y consultá el horario y la inscripción.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'El Parque Provincial Potrero de Yala protege lagunas de montaña y bosque nativo de las yungas de Jujuy. Los sectores habilitados se pueden recorrer a pie según las indicaciones del parque.',
    photoAlt: 'Cerros boscosos cubiertos de nubes en el sector de las Lagunas de Yala',
    imageChange: 'imagen redimensionada',
    directions: 'Cómo llegar desde Yala',
    approach: 'Desde la Ruta Nacional 9, tomá la Ruta Provincial 4 a la altura de Yala. El camino de montaña sube hacia las lagunas. Antes de salir, verificá el estado de la RP 4, especialmente después de lluvias.',
    map: 'Ver la ubicación del parque en el mapa',
    roads: 'Dirección Provincial de Vialidad de Jujuy',
    visit: 'Horario e inscripción',
    hours: 'El horario habitual del área de uso público es de 9:00 a 18:00 todos los días, salvo disposiciones especiales.',
    registration: 'La inscripción de visitantes es obligatoria y algunas actividades requieren autorización. Antes de ir, consultá cómo inscribirte y qué sectores están habilitados con la Dirección de Protección de Biodiversidad y Áreas Protegidas (388 4249261).',
    protocol: 'Protocolo oficial de ingreso y contacto',
    rules: 'Reglamento provincial de uso público',
    trails: 'Senderos y lagunas',
    limits: 'Caminá solo por los senderos habilitados. Está prohibido bañarse, usar embarcaciones o practicar pesca deportiva en las lagunas. Para caminar, llevá agua y calzado con buen agarre.',
  },
  en: {
    name: 'Potrero de Yala Provincial Park',
    title: 'Potrero de Yala Provincial Park | Access and Hours',
    description: 'Find the RP 4 route to Potrero de Yala Provincial Park, check visitor registration and hours, and see which rules apply at the lagoons.',
    card: 'Find the road to the lagoons and check park hours and registration.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Potrero de Yala Provincial Park protects mountain lagoons and native Yungas forest in Jujuy. You can explore the areas open to visitors on foot by following park signs.',
    photoAlt: 'Clouds over forested hills in the Lagunas de Yala area',
    imageChange: 'resized image',
    directions: 'Getting there from Yala',
    approach: 'From National Route 9, take Provincial Route 4 near Yala. The mountain road climbs towards the lagoons. Check the condition of RP 4 before setting out, especially after rain.',
    map: 'Find the park on the map',
    roads: 'Jujuy Provincial Roads Authority',
    visit: 'Opening hours and registration',
    hours: 'The public-use area normally opens daily from 9 a.m. to 6 p.m., subject to special restrictions.',
    registration: 'Visitors must register, and some activities require permission. Before you go, ask the Biodiversity and Protected Areas Directorate (388 4249261) how to register and which areas are open.',
    protocol: 'Official entry protocol and contact details',
    rules: 'Provincial rules for visitors',
    trails: 'Trails and lagoons',
    limits: 'Stay on open trails. Swimming, boating and recreational fishing in the lagoons are prohibited. Bring water and shoes with good grip if you plan to walk.',
  },
  zh: {
    name: '波特雷罗德亚拉省立公园',
    title: '波特雷罗德亚拉省立公园 | 交通、开放时间与登记',
    description: '了解如何经 4 号省道前往亚拉湖区，查询波特雷罗德亚拉省立公园的开放时间、访客登记和游览规定。',
    card: '查找前往亚拉湖区的路线、开放时间和登记办法。',
    home: '首页',
    languages: '语言',
    intro: '波特雷罗德亚拉省立公园（Parque Provincial Potrero de Yala）保护着胡胡伊省的高山湖泊和原生云雾林。在公园开放的区域内，可以沿指示步行游览。',
    photoAlt: '亚拉湖区云雾笼罩的林间山坡',
    imageChange: '图片已缩放',
    directions: '从亚拉怎么走',
    approach: '沿 9 号国道行至亚拉附近，转入 4 号省道（RP 4）。通往湖区的是一段上坡山路。出发前请查 4 号省道路况，雨后尤其要留意。',
    map: '在地图上查看公园位置',
    roads: '胡胡伊省公路管理局',
    visit: '开放时间与登记',
    hours: '公园的公众游览区通常每天 9:00 至 18:00 开放，临时管制时以官方通知为准。',
    registration: '访客须登记，部分活动还需获批。出发前可向生物多样性与保护区管理部门（388 4249261）确认登记方式和开放区域。',
    protocol: '官方入园规定与联系方式',
    rules: '省政府公布的公园游览条例',
    trails: '步道与湖区',
    limits: '只走开放的步道。湖区禁止游泳、划船和垂钓。徒步时带上饮水，穿防滑鞋。',
  },
  it: {
    name: 'Parco provinciale Potrero de Yala',
    title: 'Parco provinciale Potrero de Yala | Accesso e orari',
    description: 'Come arrivare al parco Potrero de Yala lungo la RP 4, dove informarsi sulla registrazione e quali regole seguire presso le lagune.',
    card: 'Trova la strada per le lagune e consulta gli orari e le modalità di registrazione.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Il Parco provinciale Potrero de Yala tutela lagune di montagna e foreste native delle Yungas di Jujuy. Nelle aree aperte al pubblico si può camminare seguendo le indicazioni del parco.',
    photoAlt: 'Nuvole sopra i rilievi boscosi nella zona delle Lagunas de Yala',
    imageChange: 'immagine ridimensionata',
    directions: 'Come arrivare da Yala',
    approach: 'Dalla strada nazionale 9 prendi la strada provinciale 4 all’altezza di Yala. La strada di montagna sale verso le lagune. Prima di partire verifica le condizioni della RP 4, soprattutto dopo la pioggia.',
    map: 'Vedi il parco sulla mappa',
    roads: 'Direzione provinciale della viabilità di Jujuy',
    visit: 'Orari e registrazione',
    hours: 'L’area aperta ai visitatori è normalmente accessibile tutti i giorni dalle 9:00 alle 18:00, salvo disposizioni particolari.',
    registration: 'La registrazione dei visitatori è obbligatoria e alcune attività richiedono un’autorizzazione. Prima di partire, chiedi all’ufficio per la biodiversità e le aree protette (388 4249261) come registrarti e quali aree sono aperte.',
    protocol: 'Protocollo ufficiale di ingresso e contatti',
    rules: 'Regolamento provinciale per i visitatori',
    trails: 'Sentieri e lagune',
    limits: 'Percorri solo i sentieri aperti. Nelle lagune è vietato fare il bagno, usare imbarcazioni e praticare la pesca sportiva. Se vai a piedi, porta acqua e scarpe con una buona aderenza.',
  },
};
