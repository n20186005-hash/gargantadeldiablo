import type { Locale } from '../i18n/config';

export const cabildoSlug = 'cabildo-historico-san-salvador-de-jujuy';
export const cabildoPhoto = '/nearby/cabildo-historico-san-salvador-de-jujuy.jpg';
export const cabildoPhotoSource = 'https://commons.wikimedia.org/wiki/File:Cabildo_de_San_Salvador_de_Jujuy_-_Argentina.jpg';
export const cabildoMap = 'https://www.openstreetmap.org/node/4301542654';
export const cabildoOfficial = 'https://cabildo.jujuy.gob.ar/';
export const cabildoTickets = 'https://prensa.jujuy.gob.ar/cabildo-historico/se-encuentra-habilitada-la-venta-tickets-el-museo-del-cabildo-n116392';
export const cabildoExhibit = 'https://www.argentina.gob.ar/node/489383';

interface CabildoCopy {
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
  entry: string;
  official: string;
  tickets: string;
  exhibits: string;
  exhibitText: string;
  accessibility: string;
  exhibitSource: string;
}

export const cabildoCopy: Record<Locale, CabildoCopy> = {
  es: {
    name: 'Cabildo Histórico de San Salvador de Jujuy',
    title: 'Cabildo de Jujuy | Dónde queda y cómo visitar el museo',
    description: 'Ubicá el Cabildo de San Salvador de Jujuy frente a Plaza Belgrano. Consultá cómo verificar horarios y entradas para recorrer el museo.',
    card: 'Encontrá el Cabildo frente a Plaza Belgrano y consultá cómo visitar su museo.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'Frente a Plaza Belgrano, el antiguo Cabildo de San Salvador de Jujuy alberga un museo sobre la historia de la provincia. Además de recorrer las salas, desde la plaza podés ver la galería de arcos del edificio histórico.',
    photoAlt: 'Fachada blanca y galería de arcos del Cabildo de San Salvador de Jujuy',
    imageChange: 'foto de 2026, redimensionada',
    directions: 'Dónde queda',
    approach: 'Buscá la entrada del museo en General Belgrano 493, en la esquina con Sarmiento. Si estás en el centro de San Salvador de Jujuy antes de seguir viaje por la Quebrada, podés llegar a pie desde Plaza Belgrano.',
    map: 'Ver el Cabildo Histórico en el mapa',
    visit: 'Entradas y horario',
    hours: 'Consultá con el museo el horario para la fecha elegida y la hora del último ingreso, especialmente si vas un lunes o un feriado.',
    entry: 'La boletería del Cabildo vende entradas. El museo también indica Autoentrada como canal de venta por internet. Revisá el precio y la fecha antes de comprar.',
    official: 'Sitio del Cabildo y consulta de horarios',
    tickets: 'Canales de venta publicados por la provincia',
    exhibits: 'Qué se puede ver',
    exhibitText: 'Ocho salas con recursos audiovisuales recorren las raíces de Jujuy, la época colonial y las luchas por la independencia. Es una forma de conocer la historia regional antes de recorrer la Quebrada.',
    accessibility: 'El museo informa que hay rampas para acceder a las salas y baños accesibles.',
    exhibitSource: 'Descripción del museo en el portal nacional de turismo',
  },
  en: {
    name: 'Historic Cabildo of San Salvador de Jujuy',
    title: 'Cabildo of Jujuy | Museum Tickets and Location',
    description: 'Find the Cabildo across from Plaza Belgrano in San Salvador de Jujuy and see how to check museum hours and get tickets.',
    card: 'Find the Cabildo by Plaza Belgrano and see how to visit its museum.',
    home: 'Home',
    languages: 'Languages',
    intro: 'The former town hall across from Plaza Belgrano houses a museum on the history of Jujuy Province. From the square, you can see the historic building’s long arcade.',
    photoAlt: 'White facade and arched gallery of the Cabildo in San Salvador de Jujuy',
    imageChange: '2026 photograph, resized',
    directions: 'Where to find it',
    approach: 'The museum entrance is at General Belgrano 493, on the corner of Sarmiento. If you’re stopping in central San Salvador de Jujuy before heading into the Quebrada, you can walk there from Plaza Belgrano.',
    map: 'Find the historic Cabildo on the map',
    visit: 'Tickets and opening hours',
    hours: 'Check with the museum for opening hours and last admission on your chosen date, especially if you’re visiting on a Monday or public holiday.',
    entry: 'The Cabildo sells tickets at its box office. The museum also lists Autoentrada for online sales. Check the price and date before buying.',
    official: 'Cabildo website and opening hours enquiries',
    tickets: 'Ticket channels listed by the province',
    exhibits: 'What you’ll see',
    exhibitText: 'Eight rooms use audiovisual displays to explore the roots of Jujuy, the colonial period and the struggle for independence. It’s a way to get to know the region’s history before heading into the Quebrada.',
    accessibility: 'The museum lists ramp access to the exhibition rooms and accessible toilets.',
    exhibitSource: 'Museum overview from the national tourism portal',
  },
  zh: {
    name: '圣萨尔瓦多-德胡胡伊历史市政厅',
    title: '胡胡伊历史市政厅 | 位置、门票与博物馆',
    description: '查找圣萨尔瓦多-德胡胡伊历史市政厅的位置，了解博物馆购票方式和如何确认开放时间。',
    card: '查找贝尔格拉诺广场对面的历史市政厅，了解博物馆参观方式。',
    home: '首页',
    languages: '语言',
    intro: '圣萨尔瓦多-德胡胡伊历史市政厅（Cabildo）位于贝尔格拉诺广场对面，现设有介绍胡胡伊省历史的博物馆。从广场也能看到这座建筑的拱廊。',
    photoAlt: '圣萨尔瓦多-德胡胡伊历史市政厅的白色外墙和拱廊',
    imageChange: '2026 年照片，已缩放',
    directions: '入口在哪里',
    approach: '博物馆入口在 General Belgrano 493 号、与 Sarmiento 街交会处。如果去乌马瓦卡山谷前会在省会市中心停留，可以从贝尔格拉诺广场步行前往。',
    map: '在地图上查看历史市政厅',
    visit: '购票与开放时间',
    hours: '请向博物馆核对到访当天的开放时间和最晚入场时间，周一或公共假日尤其需要确认。',
    entry: '可在市政厅售票处现场购票。馆方也列出 Autoentrada 为网上售票渠道，购票前请核对票价和日期。',
    official: '市政厅官网与开放时间查询',
    tickets: '省政府公布的购票渠道',
    exhibits: '馆内看什么',
    exhibitText: '博物馆设八间展厅，用视听展项介绍胡胡伊的早期历史、殖民时期和独立斗争。前往山谷前，可以先在这里了解当地历史。',
    accessibility: '馆方说明，展厅可经坡道到达，馆内设有无障碍卫生间。',
    exhibitSource: '阿根廷国家旅游网站的博物馆介绍',
  },
  it: {
    name: 'Cabildo storico di San Salvador de Jujuy',
    title: 'Cabildo di Jujuy | Come arrivare e visitare il museo',
    description: 'Trova il Cabildo di San Salvador de Jujuy di fronte a Plaza Belgrano e scopri come verificare gli orari e acquistare i biglietti.',
    card: 'Trova il Cabildo davanti a Plaza Belgrano e scopri come visitare il museo.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'L’antico municipio di San Salvador de Jujuy, di fronte a Plaza Belgrano, ospita un museo sulla storia della provincia. Dalla piazza si vede il porticato dell’edificio storico.',
    photoAlt: 'Facciata bianca e porticato del Cabildo di San Salvador de Jujuy',
    imageChange: 'foto del 2026, ridimensionata',
    directions: 'Dove si trova',
    approach: 'L’ingresso del museo è in General Belgrano 493, all’angolo con Sarmiento. Se ti fermi nel centro di San Salvador de Jujuy prima di proseguire verso la Quebrada, puoi raggiungerlo a piedi da Plaza Belgrano.',
    map: 'Vedi il Cabildo storico sulla mappa',
    visit: 'Biglietti e orari',
    hours: 'Chiedi al museo gli orari di apertura e l’ultimo ingresso per il giorno scelto, soprattutto di lunedì o nei giorni festivi.',
    entry: 'I biglietti si acquistano alla biglietteria del Cabildo. Il museo indica anche Autoentrada per la vendita online. Controlla il prezzo e la data prima dell’acquisto.',
    official: 'Sito del Cabildo e informazioni sugli orari',
    tickets: 'Canali di vendita indicati dalla provincia',
    exhibits: 'Cosa vedere nel museo',
    exhibitText: 'Otto sale con installazioni audiovisive raccontano le origini di Jujuy, il periodo coloniale e le lotte per l’indipendenza. La visita offre un’introduzione alla storia della regione prima di proseguire verso la Quebrada.',
    accessibility: 'Il museo segnala rampe di accesso alle sale e servizi igienici accessibili.',
    exhibitSource: 'Presentazione del museo sul portale nazionale del turismo',
  },
};
