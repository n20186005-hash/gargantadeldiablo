import type { Locale } from '../i18n/config';

export const stationSlug = 'estacion-tren-solar-tilcara';
export const stationPhoto = '/nearby/estacion-tren-solar-tilcara.jpg';
export const stationPhotoSource = 'https://commons.wikimedia.org/wiki/File:Tilcara_vista_de_la_estaci%C3%B3n_de_Tren_solar,_febrero_2026.jpg';
export const stationMap = 'https://www.google.com/maps/place/Estaci%C3%B3n+de+Tren+Antigua+Tilcara/data=!4m7!3m6!1s0x9404cb1aa21b95b7:0x374c490ff00ec15!8m2!3d-23.5736269!4d-65.399397!16s%2Fg%2F11smmp542n';
export const stationTickets = 'https://prensa.jujuy.gob.ar/tren-solar/el-tren-solar-la-quebrada-informa-canales-oficiales-venta-y-alerta-sitios-fraudulentos-n123245';
export const stationOperator = 'https://trensolar.com.ar/';
export const stationRoute = 'https://prensa.jujuy.gob.ar/tren-solar/de-tilcara-maimara-una-nueva-forma-vivir-el-tren-solar-n125899';

interface StationCopy {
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
  location: string;
  approach: string;
  map: string;
  tickets: string;
  booking: string;
  official: string;
  fare: string;
  route: string;
  routeText: string;
  routeSource: string;
  nearby: string;
  nearbyLink: string;
}

export const stationCopy: Record<Locale, StationCopy> = {
  es: {
    name: 'Estación Tilcara del Tren Solar',
    title: 'Estación Tilcara del Tren Solar | Embarque, mapa y pasajes',
    description: 'Ubicá la estación del Tren Solar en Tilcara. Consultá dónde embarcar y cómo verificar los horarios, los pasajes y la vuelta desde Maimará.',
    card: 'Ubicá la estación del Tren Solar y consultá las salidas desde Tilcara.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La estación de Tilcara es una de las paradas del Tren Solar de la Quebrada. Desde aquí podés tomar el servicio turístico que conecta localidades de la Quebrada de Humahuaca.',
    photoAlt: 'Vías del Tren Solar junto a la estación de Tilcara, con los cerros al fondo',
    imageChange: 'imagen redimensionada',
    visit: 'Dónde embarcar',
    location: 'Estación Tilcara, Tilcara, Jujuy',
    approach: 'Si tu pasaje indica salida desde Tilcara, guiáte por el punto de la estación ferroviaria, que figura como «Estación de Tren Antigua Tilcara» en el mapa. Al llegar, seguí las indicaciones de embarque.',
    map: 'Ver el punto de embarque en el mapa',
    tickets: 'Horarios y pasajes',
    booking: 'Consultá las salidas para tu fecha en el sitio del operador o en la boletería de Tilcara. Antes de comprar, revisá la estación de salida, la tarifa y el tramo de regreso si necesitás volver a Tilcara.',
    official: 'Sitio del Tren Solar de la Quebrada',
    fare: 'Canales oficiales de venta',
    route: 'El recorrido hacia Maimará',
    routeText: 'La provincia anunció un recorrido de ida y vuelta entre Tilcara y Maimará. Si querés bajarte para recorrer el pueblo, revisá la duración de la parada y la hora de regreso en la salida que elijas.',
    routeSource: 'Anuncio provincial del recorrido Tilcara–Maimará',
    nearby: 'Otra visita en Tilcara',
    nearbyLink: 'Pucará de Tilcara',
  },
  en: {
    name: 'Tilcara Solar Train Station',
    title: 'Tilcara Solar Train Station | Boarding, Map and Tickets',
    description: 'Find the Solar Train station in Tilcara and check where to board, how to look up tickets, and what to confirm for the return from Maimará.',
    card: 'Find the Solar Train boarding point and check departures from Tilcara.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Tilcara station is a stop on the Tren Solar de la Quebrada, a tourist railway linking towns in the Quebrada de Humahuaca.',
    photoAlt: 'Solar Train tracks by Tilcara station with hills in the background',
    imageChange: 'resized image',
    visit: 'Where to board',
    location: 'Tilcara Station, Tilcara, Jujuy',
    approach: 'If your ticket lists Tilcara as the departure station, use the railway station pin labelled “Estación de Tren Antigua Tilcara” on the map. Follow the boarding signs when you arrive.',
    map: 'Find the boarding point on the map',
    tickets: 'Timetables and tickets',
    booking: 'Check departures for your travel date with the operator or at the Tilcara ticket office. Before buying, confirm the departure station, fare and return leg if you need to come back to Tilcara.',
    official: 'Tren Solar de la Quebrada website',
    fare: 'Official ticket sales channels',
    route: 'The trip to Maimará',
    routeText: 'The province announced a round trip between Tilcara and Maimará. If you plan to get off and explore, check how long your chosen service stops there and when it returns.',
    routeSource: 'Provincial announcement for the Tilcara–Maimará route',
    nearby: 'Another stop in Tilcara',
    nearbyLink: 'Pucará de Tilcara',
  },
  zh: {
    name: '蒂尔卡拉太阳能列车站',
    title: '蒂尔卡拉太阳能列车站 | 上车地点、地图与车票',
    description: '查看蒂尔卡拉太阳能列车站的位置、官方购票入口，以及前往马伊马拉时怎样核对返程。',
    card: '找到太阳能列车的上车点，查询从蒂尔卡拉出发的班次。',
    home: '首页',
    languages: '语言',
    intro: '蒂尔卡拉站是乌马瓦卡山谷太阳能观光列车（Tren Solar de la Quebrada）的停靠站之一。这条观光铁路串联了山谷里的多座小镇。',
    photoAlt: '蒂尔卡拉太阳能列车站旁的铁轨，远处可见山坡',
    imageChange: '图片已缩放',
    visit: '在哪里上车',
    location: '蒂尔卡拉火车站，蒂尔卡拉，胡胡伊省',
    approach: '如果车票写明从蒂尔卡拉出发，请前往地图上标作「Estación de Tren Antigua Tilcara」的火车站。到站后按站内指引前往乘车处。',
    map: '在地图上查看乘车点',
    tickets: '班次与车票',
    booking: '可向运营方或蒂尔卡拉站售票处查询所选日期的班次。购票前核对出发站和票价。如需回到蒂尔卡拉，也查清返程安排。',
    official: '太阳能列车运营方网站',
    fare: '官方售票渠道',
    route: '前往马伊马拉',
    routeText: '胡胡伊省公布了蒂尔卡拉至马伊马拉的往返线路。如果打算在马伊马拉下车逛一逛，先核对所选班次的停留时间和返程时间。',
    routeSource: '胡胡伊省的蒂尔卡拉—马伊马拉线路公告',
    nearby: '蒂尔卡拉的另一处参观点',
    nearbyLink: '蒂尔卡拉普卡拉遗址',
  },
  it: {
    name: 'Stazione del treno solare di Tilcara',
    title: 'Stazione del treno solare di Tilcara | Mappa e biglietti',
    description: 'Trova la stazione del treno solare di Tilcara e consulta le informazioni per l’imbarco, l’acquisto dei biglietti e il ritorno da Maimará.',
    card: 'Trova il punto d’imbarco del treno solare e consulta le partenze da Tilcara.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'La stazione di Tilcara è una fermata del Tren Solar de la Quebrada, il treno turistico che collega alcuni paesi della Quebrada de Humahuaca.',
    photoAlt: 'Binari del treno solare presso la stazione di Tilcara, con i rilievi sullo sfondo',
    imageChange: 'immagine ridimensionata',
    visit: 'Dove salire a bordo',
    location: 'Stazione di Tilcara, Tilcara, Jujuy',
    approach: 'Se il biglietto indica Tilcara come stazione di partenza, usa il punto sulla mappa chiamato «Estación de Tren Antigua Tilcara». Una volta arrivato, segui le indicazioni per salire a bordo.',
    map: 'Vedi il punto d’imbarco sulla mappa',
    tickets: 'Orari e biglietti',
    booking: 'Verifica le partenze per la data scelta sul sito del gestore o alla biglietteria di Tilcara. Prima di acquistare controlla la stazione di partenza, la tariffa e il ritorno se devi rientrare a Tilcara.',
    official: 'Sito del Tren Solar de la Quebrada',
    fare: 'Canali ufficiali di vendita',
    route: 'Il viaggio verso Maimará',
    routeText: 'La provincia ha annunciato un viaggio di andata e ritorno tra Tilcara e Maimará. Se vuoi scendere per visitare il paese, verifica la durata della sosta e l’orario di ritorno della corsa che hai scelto.',
    routeSource: 'Annuncio provinciale sul collegamento Tilcara–Maimará',
    nearby: 'Un’altra tappa a Tilcara',
    nearbyLink: 'Pucará di Tilcara',
  },
};
