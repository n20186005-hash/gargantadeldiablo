import type { Locale } from '../i18n/config';

export const mitreSlug = 'teatro-mitre-jujuy';
export const mitrePhoto = '/nearby/teatro-mitre-jujuy.jpg';
export const mitrePhotoSource = 'https://commons.wikimedia.org/wiki/File:Teatro_Mitre_de_Jujuy_-_vista_nocturna.JPG';
export const mitreMap = 'https://www.google.com/maps/place/Teatro+Mitre/@-24.1841957,-65.3073089,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b0f40306821c9:0xd2d77a1b2aedcf29!8m2!3d-24.1841957!4d-65.3073089!16s%2Fg%2F11c3k55r1p';
export const mitreVisit = 'https://turismo.sansalvadordejujuy.gob.ar/arte-y-cultura-teatro-mitre/';
export const mitreProgramme = 'https://ventas.autoentrada.com/';
export const mitreHeritage = 'https://www.argentina.gob.ar/capital-humano/cultura/monumentos/teatro-mitre';

interface MitreCopy {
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
  tickets: string;
  access: string;
  official: string;
  programme: string;
  architecture: string;
  architectureText: string;
  heritage: string;
  nearby: string;
  gobierno: string;
}

export const mitreCopy: Record<Locale, MitreCopy> = {
  es: {
    name: 'Teatro Mitre de Jujuy',
    title: 'Teatro Mitre de Jujuy | Cartelera, entradas y acceso',
    description: 'Ubicá el Teatro Mitre en Alvear 1009, consultá la cartelera y organizá la llegada a tu función.',
    card: 'Consultá la cartelera del Teatro Mitre y encontrá su entrada en el centro de la capital.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'Si pasás una noche en San Salvador de Jujuy antes de subir a Tilcara o al volver de la Quebrada, consultá si hay función en el Teatro Mitre, un teatro histórico en el centro de la capital.',
    photoAlt: 'Arcadas iluminadas de la fachada del Teatro Mitre de Jujuy, vistas de noche desde la esquina',
    imageChange: 'foto de 2013, redimensionada',
    directions: 'Dónde queda',
    approach: 'Buscá la entrada principal en Gral. Alvear 1009, en la esquina con Gral. Lamadrid. La oficina de turismo municipal indica que el teatro es accesible. Si necesitás un espacio para silla de ruedas, consultá la disponibilidad para tu función.',
    map: 'Ver el Teatro Mitre en el mapa',
    visit: 'Funciones y entradas',
    tickets: 'Elegí una función y comprá la entrada mediante Autoentrada, la plataforma oficial de venta, o en la boletería del teatro. Si vas a comprar en persona, verificá el horario de boletería en la ficha de la función.',
    access: 'Algunas funciones no admiten el ingreso una vez comenzadas. Revisá la hora en tu entrada y llegá con margen para ubicarte.',
    official: 'Ficha del teatro en Turismo Jujuy Ciudad',
    programme: 'Buscar «Teatro Mitre» en Autoentrada',
    architecture: 'La fachada y la sala',
    architectureText: 'Desde la calle se distinguen las arcadas sobre Alvear. Si vas a una función en la sala principal, vas a ver la disposición en herradura de la platea y los palcos.',
    heritage: 'Ficha nacional del monumento histórico',
    nearby: 'Otra visita en el centro de Jujuy',
    gobierno: 'Casa de Gobierno de Jujuy',
  },
  en: {
    name: 'Teatro Mitre in Jujuy',
    title: 'Teatro Mitre in Jujuy | Shows, Tickets and Access',
    description: 'Find Teatro Mitre at Alvear 1009, check what’s on and plan your arrival for a performance.',
    card: 'See what’s on at Teatro Mitre and find its entrance in downtown Jujuy.',
    home: 'Home',
    languages: 'Languages',
    intro: 'If you’re spending a night in San Salvador de Jujuy on the way to Tilcara or back from the Quebrada, check what’s on at Teatro Mitre, a historic theater in the city center.',
    photoAlt: 'The illuminated arches of Teatro Mitre’s facade in Jujuy, seen from the corner at night',
    imageChange: '2013 photograph, resized',
    directions: 'Where to find it',
    approach: 'The main entrance is at Gral. Alvear 1009, at the corner of Gral. Lamadrid. The municipal tourism office lists the theater as accessible. Check wheelchair seating availability for your performance if needed.',
    map: 'Find Teatro Mitre on the map',
    visit: 'Performances and tickets',
    tickets: 'Choose a performance and buy tickets through Autoentrada, the official ticket seller, or at the theater box office. If you plan to buy in person, check the box office hours listed for your show.',
    access: 'Some performances prohibit late entry. Check the time on your ticket and leave enough time to find your seat.',
    official: 'Theater listing from the municipal tourism office',
    programme: 'Search for “Teatro Mitre” on Autoentrada',
    architecture: 'The facade and auditorium',
    architectureText: 'Look for the arches along Alvear. If you attend a performance in the main auditorium, you’ll see its horseshoe layout, with floor seating and boxes.',
    heritage: 'National heritage listing for the theater',
    nearby: 'Another stop in downtown Jujuy',
    gobierno: 'Jujuy Government House',
  },
  zh: {
    name: '胡胡伊米特雷剧院',
    title: '胡胡伊米特雷剧院 | 演出、购票与入口',
    description: '查找 Alvear 1009 号的米特雷剧院，核对演出、购票和入场安排。',
    card: '查看米特雷剧院的演出安排，找到胡胡伊市中心的剧院入口。',
    home: '首页',
    languages: '语言',
    intro: '如果去蒂尔卡拉前或从峡谷返回后在圣萨尔瓦多-德胡胡伊住一晚，可以看看市中心的历史剧院 Teatro Mitre 当晚有没有演出。',
    photoAlt: '从街角拍摄的胡胡伊米特雷剧院夜景，正面拱廊亮着灯',
    imageChange: '2013 年照片，已缩放',
    directions: '入口在哪里',
    approach: '主入口位于 Gral. Alvear 1009 号，与 Gral. Lamadrid 街交会处。市旅游局将该剧院列为无障碍场所。如需轮椅席位，请按场次确认。',
    map: '在地图上查看米特雷剧院',
    visit: '演出与购票',
    tickets: '选定场次后，可在官方售票平台 Autoentrada 或剧院售票处购票。打算现场买票时，请先看该场次页面所列的柜台时段。',
    access: '部分场次开演后谢绝入场。请核对票面时间，提前到场找座位。',
    official: '市旅游局的剧院介绍',
    programme: '在 Autoentrada 搜索 Teatro Mitre',
    architecture: '剧院外观与观众厅',
    architectureText: '沿 Alvear 街可以看到剧院的拱廊。若在主厅看演出，可以留意马蹄形的观众厅、池座和包厢。',
    heritage: '剧院的国家文保资料',
    nearby: '胡胡伊市中心的另一处参观点',
    gobierno: '胡胡伊省政府宫',
  },
  it: {
    name: 'Teatro Mitre di Jujuy',
    title: 'Teatro Mitre di Jujuy | Spettacoli, biglietti e accesso',
    description: 'Trova il Teatro Mitre in Alvear 1009, consulta il cartellone e organizza l’arrivo per lo spettacolo.',
    card: 'Consulta il cartellone del Teatro Mitre e trova l’ingresso nel centro di Jujuy.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Se passi una notte a San Salvador de Jujuy prima di salire a Tilcara o al ritorno dalla Quebrada, guarda cosa propone il Teatro Mitre, uno storico teatro del centro.',
    photoAlt: 'Le arcate illuminate della facciata del Teatro Mitre di Jujuy, viste di notte dall’angolo della strada',
    imageChange: 'foto del 2013, ridimensionata',
    directions: 'Dove si trova',
    approach: 'L’ingresso principale è in Gral. Alvear 1009, all’angolo con Gral. Lamadrid. L’ufficio turistico comunale indica il teatro come accessibile. Se ti serve un posto per sedia a rotelle, verificane la disponibilità per lo spettacolo.',
    map: 'Vedi il Teatro Mitre sulla mappa',
    visit: 'Spettacoli e biglietti',
    tickets: 'Scegli lo spettacolo e acquista i biglietti su Autoentrada, il canale di vendita ufficiale, oppure alla biglietteria del teatro. Per acquistare sul posto, verifica gli orari di biglietteria indicati nella scheda dello spettacolo.',
    access: 'Alcuni spettacoli vietano l’ingresso a chi arriva in ritardo. Controlla l’orario sul biglietto e arriva in tempo per trovare il tuo posto.',
    official: 'Scheda del teatro sul sito turistico comunale',
    programme: 'Cerca «Teatro Mitre» su Autoentrada',
    architecture: 'La facciata e la sala',
    architectureText: 'Da Alvear si vedono le arcate della facciata. Se assisti a uno spettacolo nella sala principale, nota la pianta a ferro di cavallo con platea e palchi.',
    heritage: 'Scheda nazionale del monumento storico',
    nearby: 'Un’altra visita nel centro di Jujuy',
    gobierno: 'Palazzo del Governo di Jujuy',
  },
};
