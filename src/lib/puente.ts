import type { Locale } from '../i18n/config';

export const puenteSlug = 'puente-natural-de-maimara';
export const puentePhoto = '/nearby/puente-natural-de-maimara.jpg';
export const puentePhotoSource = 'https://commons.wikimedia.org/wiki/File:Puente_Natural_-_Maimara.jpg';
export const puenteMap = 'https://www.google.com/maps/place/Puente+natural+Maimara/data=!4m7!3m6!1s0x941b34d7bbaa9f0d:0x52b0132759fd6f89!8m2!3d-23.6109414!4d-65.4208042!16s%2Fg%2F11d_74qjpk';
export const puenteOfficial = 'https://www.turismomaimara.com.ar/guias-y-excursiones';
export const puenteProvince = 'https://prensa.jujuy.gob.ar/verano/turismo-recomendaciones-veraniegas-disfrutar-la-naturaleza-jujuy-n122395';

interface PuenteCopy {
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
  visit: string;
  entry: string;
  official: string;
  safety: string;
  safetyText: string;
  province: string;
}

export const puenteCopy: Record<Locale, PuenteCopy> = {
  es: {
    name: 'Puente Natural de Maimará',
    title: 'Puente Natural de Maimará | Acceso y caminata',
    description: 'Ubicá el arco de roca del Puente Natural y consultá en Maimará cómo acceder por la quebrada del Cementerio y cuándo evitar el cauce.',
    card: 'Ubicá el arco de roca y consultá cómo organizar la caminata desde Maimará.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'El Puente Natural es un arco de roca en la quebrada del Cementerio, al oeste de la Ruta Nacional 9. Se llega a pie desde Maimará por un recorrido que en parte sigue el lecho de un arroyo.',
    photoAlt: 'Arco de roca del Puente Natural de Maimará sobre el terreno pedregoso de la quebrada',
    imageChange: 'imagen redimensionada',
    directions: 'Dónde empieza la caminata',
    approach: 'El circuito que publica Turismo Maimará parte de la Oficina de Informes Turísticos, sigue hacia el acceso norte del pueblo y vuelve por el mismo sendero. El punto del mapa ubica el arco. Para encontrar el inicio del sendero, pedí indicaciones en la oficina.',
    map: 'Ver el arco de roca en el mapa',
    visit: 'Antes de salir',
    entry: 'El circuito guiado que describe el municipio dura unas cuatro horas e incluye otras paradas. Consultá en la oficina de turismo el estado del sendero, si hay salidas con un guía habilitado y cuánto tiempo reservar para tu recorrido.',
    official: 'Excursiones y contacto de Turismo Maimará',
    safety: 'Lluvia y crecidas',
    safetyText: 'El sendero pasa por el cauce. Postergá la caminata si hay lluvia prevista en la zona o si el arroyo viene crecido. Llevá agua y calzado con buen agarre.',
    province: 'Recomendaciones de seguridad de Turismo de Jujuy',
  },
  en: {
    name: 'Maimará Natural Bridge',
    title: 'Maimará Natural Bridge | Trail Access and Safety',
    description: 'Locate Maimará’s natural rock arch, find out where the walk starts, and check when to stay out of the streambed.',
    card: 'Find the rock arch and plan the walk from Maimará.',
    home: 'Home',
    languages: 'Languages',
    intro: 'The Natural Bridge is a rock arch in the Quebrada del Cementerio, west of National Route 9. You reach it on foot from Maimará along a route that partly follows a streambed.',
    photoAlt: 'The natural rock arch near Maimará above stony ground in the ravine',
    imageChange: 'resized image',
    directions: 'Where the walk starts',
    approach: 'The route published by Maimará Tourism starts at the Tourist Information Office, heads towards the north entrance to town, and returns along the same trail. The map pin marks the arch. Ask at the office for directions to the trailhead.',
    map: 'Find the rock arch on the map',
    visit: 'Before you set out',
    entry: 'The town’s published guided itinerary takes about four hours and includes other stops. Ask the tourism office about current trail conditions, available outings with a licensed guide, and how much time to allow for your walk.',
    official: 'Maimará Tourism excursions and contact details',
    safety: 'Rain and rising water',
    safetyText: 'The trail follows the streambed. Postpone your walk if rain is forecast in the area or the stream is running high. Bring water and shoes with good grip.',
    province: 'Jujuy Tourism safety advice',
  },
  zh: {
    name: '迈马拉天然石桥',
    title: '迈马拉天然石桥 | 徒步入口、地图与安全',
    description: '查找迈马拉天然石桥的位置、徒步出发点，以及遇到降雨或溪水上涨时如何安排行程。',
    card: '查找天然岩拱的位置，了解如何从迈马拉出发徒步。',
    home: '首页',
    languages: '语言',
    intro: '迈马拉天然石桥（Puente Natural）是一座岩拱，位于 9 号国道以西的墓园峡谷（Quebrada del Cementerio）。从迈马拉镇步行前往，部分路段沿溪床行走。',
    photoAlt: '迈马拉峡谷碎石地面上方的天然岩拱',
    imageChange: '图片已缩放',
    directions: '徒步从哪里开始',
    approach: '迈马拉旅游部门公布的路线从游客咨询处出发，走向镇北入口，再沿原步道返回。地图标记指向岩拱。步道入口请向游客咨询处问清。',
    map: '在地图上查看岩拱位置',
    visit: '出发前确认',
    entry: '市镇公布的导览路线约四小时，包含其他停留点。出发前请向游客咨询处核对步道路况、是否有持证向导带队，以及你的行程需要预留多久。',
    official: '迈马拉官方徒步路线与联系方式',
    safety: '降雨与涨水',
    safetyText: '步道经过溪床。当地预报有雨或溪水已上涨时，请推迟徒步。带足饮水，穿防滑鞋。',
    province: '胡胡伊省旅游安全建议',
  },
  it: {
    name: 'Ponte naturale di Maimará',
    title: 'Ponte naturale di Maimará | Accesso e sentiero',
    description: 'Individua l’arco di roccia di Maimará, scopri da dove parte il sentiero e quando evitare il letto del torrente.',
    card: 'Trova l’arco di roccia e organizza la camminata da Maimará.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Il Ponte naturale è un arco di roccia nella Quebrada del Cementerio, a ovest della strada nazionale 9. Da Maimará si raggiunge a piedi lungo un percorso che segue in parte il letto di un torrente.',
    photoAlt: 'Arco di roccia del Ponte naturale di Maimará sopra il terreno sassoso della gola',
    imageChange: 'immagine ridimensionata',
    directions: 'Da dove parte la camminata',
    approach: 'L’itinerario pubblicato dall’ufficio turistico parte dal punto informazioni, prosegue verso l’ingresso nord di Maimará e torna lungo lo stesso sentiero. Il punto sulla mappa indica l’arco. Chiedi all’ufficio come raggiungere l’imbocco del sentiero.',
    map: 'Vedi l’arco di roccia sulla mappa',
    visit: 'Prima di partire',
    entry: 'Il circuito guidato descritto dal comune dura circa quattro ore e include altre tappe. Chiedi al punto informazioni quali sono le condizioni del sentiero, se ci sono uscite con una guida abilitata e quanto tempo prevedere.',
    official: 'Escursioni e contatti dell’ufficio turistico di Maimará',
    safety: 'Pioggia e piene',
    safetyText: 'Il sentiero passa nell’alveo. Rimanda la camminata se è prevista pioggia nella zona o se il torrente è in piena. Porta acqua e scarpe con una buona aderenza.',
    province: 'Indicazioni di sicurezza dell’ente turistico di Jujuy',
  },
};
