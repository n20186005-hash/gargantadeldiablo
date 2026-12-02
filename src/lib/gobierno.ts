import type { Locale } from '../i18n/config';

export const gobiernoSlug = 'casa-de-gobierno-de-jujuy';
export const gobiernoPhoto = '/nearby/casa-de-gobierno-de-jujuy.jpg';
export const gobiernoPhotoSource = 'https://commons.wikimedia.org/wiki/File:Casa_de_Gobierno_de_la_Provincia_de_Jujuy.jpg';
export const gobiernoMap = 'https://www.google.com/maps/place/Government+House+Jujuy/@-24.1865656,-65.2994168,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b0f436f4d8e83:0x8007c7e28ea5e82!8m2!3d-24.1865656!4d-65.2994168!16s%2Fg%2F1hl3hkgb7';
export const gobiernoCulture = 'https://cultura.jujuy.gob.ar/museos/';
export const gobiernoHeritage = 'https://www.argentina.gob.ar/capital-humano/cultura/monumentos/casa-de-gobierno-de-jujuy';
export const gobiernoBookings = 'mailto:salonbanderajujuy@gmail.com';

interface GobiernoCopy {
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
  hours: string;
  groups: string;
  official: string;
  contact: string;
  exhibits: string;
  exhibitText: string;
  heritage: string;
  nearby: string;
  cabildo: string;
}

export const gobiernoCopy: Record<Locale, GobiernoCopy> = {
  es: {
    name: 'Casa de Gobierno de Jujuy',
    title: 'Casa de Gobierno de Jujuy | Salón de la Bandera y visitas',
    description: 'Ubicá la Casa de Gobierno en San Martín 450 y consultá los horarios de las visitas guiadas al Salón de la Bandera.',
    card: 'Ubicá la Casa de Gobierno y organizá la visita al Salón de la Bandera.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'Frente a Plaza Belgrano, la Casa de Gobierno de Jujuy es la sede del Ejecutivo provincial. En su primer piso se pueden visitar el Salón de la Bandera y el centro de interpretación.',
    photoAlt: 'Fachada de la Casa de Gobierno de Jujuy vista detrás de la fuente de Plaza Belgrano',
    imageChange: 'foto de 2021, redimensionada',
    directions: 'Dónde queda',
    approach: 'Buscá la Casa de Gobierno en San Martín 450, en el centro de San Salvador de Jujuy. En la entrada, preguntá por la visita al Salón de la Bandera.',
    map: 'Ver la Casa de Gobierno en el mapa',
    visit: 'Visitas guiadas y reservas',
    hours: 'El directorio provincial publica visitas guiadas gratuitas de lunes a viernes de 9:00 a 20:00 y los fines de semana y feriados de 10:00 a 19:00. Confirmá el horario de salida del recorrido para tu fecha.',
    groups: 'Los grupos escolares y contingentes turísticos deben pedir turno por adelantado al equipo del Salón de la Bandera.',
    official: 'Horarios y condiciones en el directorio provincial',
    contact: 'Escribir al equipo del Salón de la Bandera',
    exhibits: 'Dónde ver la bandera original',
    exhibitText: 'La bandera que Manuel Belgrano entregó al pueblo jujeño en 1813 se exhibe en el centro de interpretación, en una sala contigua al salón histórico. La visita también puede incluir Experiencia Éxodo, una presentación audiovisual sobre el Éxodo Jujeño.',
    heritage: 'Ficha histórica del edificio',
    nearby: 'Otra visita frente a Plaza Belgrano',
    cabildo: 'Cabildo Histórico de San Salvador de Jujuy',
  },
  en: {
    name: 'Jujuy Government House',
    title: 'Jujuy Government House | Flag Hall and Guided Visits',
    description: 'Find Jujuy Government House at San Martín 450 and check how to visit the Flag Hall on a free guided tour.',
    card: 'Find Jujuy Government House and plan a visit to the Flag Hall.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Jujuy Government House faces Plaza Belgrano and houses the provincial executive. The Flag Hall and its interpretation center are one level above the entrance.',
    photoAlt: 'Jujuy Government House facade behind the fountain in Plaza Belgrano',
    imageChange: '2021 photograph, resized',
    directions: 'Where to find it',
    approach: 'The building is at San Martín 450 in central San Salvador de Jujuy. At the entrance, ask about visiting the Flag Hall, or Salón de la Bandera.',
    map: 'Find Jujuy Government House on the map',
    visit: 'Guided visits and bookings',
    hours: 'The provincial directory lists free guided visits from 9 a.m. to 8 p.m. on weekdays and 10 a.m. to 7 p.m. on weekends and public holidays. Check when a tour departs on the day you plan to visit.',
    groups: 'School and tour groups need to book in advance with the Flag Hall team.',
    official: 'Opening hours and visitor information from the province',
    contact: 'Email the Flag Hall team',
    exhibits: 'Where to see the original flag',
    exhibitText: 'The flag Manuel Belgrano presented to the people of Jujuy in 1813 is displayed in the interpretation center, in a room next to the historic hall. Your visit may also include Experiencia Éxodo, an audiovisual account of the Jujuy Exodus.',
    heritage: 'National heritage listing for the building',
    nearby: 'Another visit by Plaza Belgrano',
    cabildo: 'Historic Cabildo of San Salvador de Jujuy',
  },
  zh: {
    name: '胡胡伊省政府宫',
    title: '胡胡伊省政府宫 | 旗帜厅导览与预约',
    description: '查找胡胡伊省政府宫的位置，了解旗帜厅免费导览时段、团体预约和原旗展出地点。',
    card: '查找省政府宫位置，了解旗帜厅导览和预约。',
    home: '首页',
    languages: '语言',
    intro: '胡胡伊省政府宫（Casa de Gobierno de Jujuy）正对贝尔格拉诺广场，是省行政机构所在地。旗帜厅与解说中心位于入口上一层，可随导览参观。',
    photoAlt: '从贝尔格拉诺广场喷泉后方望向胡胡伊省政府宫正面',
    imageChange: '2021 年照片，已缩放',
    directions: '入口在哪里',
    approach: '省政府宫位于圣萨尔瓦多-德胡胡伊市中心 San Martín 450 号。抵达入口后可询问旗帜厅（Salón de la Bandera）的参观安排。',
    map: '在地图上查看胡胡伊省政府宫',
    visit: '导览时段与预约',
    hours: '省文化厅目录列出的免费导览时段为周一至周五 9:00 至 20:00，周末及公共假日 10:00 至 19:00。请按到访日期核对导览出发时间。',
    groups: '学校团体和旅游团须提前向旗帜厅预约。',
    official: '省文化厅公布的时段与参观条件',
    contact: '发邮件联系旗帜厅',
    exhibits: '原旗在哪里展出',
    exhibitText: '曼努埃尔·贝尔格拉诺于 1813 年赠予胡胡伊人民的旗帜，现陈列在历史旗帜厅旁的解说中心。参观还可能包括介绍胡胡伊大撤离的视听展项 Experiencia Éxodo。',
    heritage: '省政府宫的国家文保资料',
    nearby: '贝尔格拉诺广场旁的另一处参观点',
    cabildo: '圣萨尔瓦多-德胡胡伊历史市政厅',
  },
  it: {
    name: 'Palazzo del Governo di Jujuy',
    title: 'Palazzo del Governo di Jujuy | Sala della Bandiera e visite',
    description: 'Trova il Palazzo del Governo in San Martín 450 e consulta gli orari delle visite guidate alla Sala della Bandiera.',
    card: 'Trova il Palazzo del Governo e organizza la visita alla Sala della Bandiera.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Il Palazzo del Governo di Jujuy si affaccia su Plaza Belgrano ed è sede dell’esecutivo provinciale. Al primo piano si possono visitare la Sala della Bandiera e il centro di interpretazione.',
    photoAlt: 'Facciata del Palazzo del Governo di Jujuy dietro la fontana di Plaza Belgrano',
    imageChange: 'foto del 2021, ridimensionata',
    directions: 'Dove si trova',
    approach: 'Il palazzo si trova in San Martín 450, nel centro di San Salvador de Jujuy. All’ingresso chiedi come partecipare alla visita della Sala della Bandiera, il Salón de la Bandera.',
    map: 'Vedi il Palazzo del Governo sulla mappa',
    visit: 'Visite guidate e prenotazioni',
    hours: 'Il sito della provincia indica visite guidate gratuite dal lunedì al venerdì dalle 9:00 alle 20:00 e nei fine settimana e nei festivi dalle 10:00 alle 19:00. Verifica l’orario di partenza della visita per il giorno scelto.',
    groups: 'Le scuole e i gruppi turistici devono prenotare in anticipo con il personale della Sala della Bandiera.',
    official: 'Orari e condizioni di visita sul sito della provincia',
    contact: 'Scrivi al personale della Sala della Bandiera',
    exhibits: 'Dove vedere la bandiera originale',
    exhibitText: 'La bandiera donata da Manuel Belgrano agli abitanti di Jujuy nel 1813 è esposta nel centro di interpretazione, accanto alla sala storica. La visita può includere Experiencia Éxodo, un racconto audiovisivo dell’Esodo di Jujuy.',
    heritage: 'Scheda nazionale del patrimonio',
    nearby: 'Un’altra visita nei pressi di Plaza Belgrano',
    cabildo: 'Cabildo storico di San Salvador de Jujuy',
  },
};
