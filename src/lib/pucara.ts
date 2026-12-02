import type { Locale } from '../i18n/config';

export const pucaraSlug = 'pucara-de-tilcara';
export const pucaraPhoto = '/nearby/pucara-de-tilcara.jpg';
export const pucaraMap = 'https://mapcarta.com/es/W46595370';
export const pucaraOfficial = 'https://tilcara.filo.uba.ar/pucar%C3%A1-de-tilcara';
export const pucaraHeritage = 'https://www.argentina.gob.ar/capital-humano/cultura/monumentos/sitio-arqueologico-pucara-de-tilcara';
export const pucaraPhotoSource = 'https://commons.wikimedia.org/wiki/File:TilcaraRuins.jpg';

interface PucaraCopy {
  name: string;
  title: string;
  description: string;
  card: string;
  home: string;
  language: string;
  intro: string;
  photoAlt: string;
  imageChange: string;
  visit: string;
  hours: string;
  schedule: string;
  tickets: string;
  booking: string;
  conditions: string;
  map: string;
  official: string;
  see: string;
  site: string;
  heritage: string;
  museum: string;
  museumText: string;
  museumLink: string;
}

export const pucaraCopy: Record<Locale, PucaraCopy> = {
  es: {
    name: 'Pucará de Tilcara',
    title: 'Pucará de Tilcara | Horarios, entrada y mapa',
    description: 'Cómo visitar el Pucará de Tilcara, un poblado prehispánico. Consultá los horarios, dónde comprar la entrada y cómo reservar una visita guiada.',
    card: 'Recorré el poblado arqueológico y consultá horarios, entradas y visitas guiadas.',
    home: 'Inicio',
    language: 'Idiomas',
    intro: 'El Pucará de Tilcara es un poblado prehispánico sobre un cerro al sur del pueblo, cerca de la confluencia de los ríos Grande y Huasamayo. Los senderos del sitio conectan sectores de viviendas, talleres y espacios ceremoniales.',
    photoAlt: 'Escalones y muros de piedra reconstruidos en el Pucará de Tilcara, con cardones al fondo',
    imageChange: 'imagen redimensionada',
    visit: 'Cómo organizar la visita',
    hours: 'Horario habitual',
    schedule: 'Martes a domingo, de 09:00 a 18:30. Último ingreso a las 17:15. Lunes cerrado.',
    tickets: 'Para recorrer por tu cuenta, comprá la entrada en el sitio y seguí los senderos señalizados.',
    booking: 'Para una visita guiada, reservá con el formulario de la fecha elegida. El Centro Universitario Tilcara habilita los formularios los lunes.',
    conditions: 'El recorrido se suspende si llueve. Antes de salir, verificá las tarifas y los cambios de horario en la página oficial.',
    map: 'Ver el sitio arqueológico en el mapa',
    official: 'Horarios, tarifas y reservas de la UBA',
    see: 'Qué mirar en el recorrido',
    site: 'Buscá los recintos de piedra y los caminos que conectan los distintos sectores. Varias estructuras fueron reconstruidas en el siglo XX. La pirámide de la cima se levantó en 1935 como homenaje a los primeros arqueólogos que trabajaron allí.',
    heritage: 'Ficha del Monumento Histórico Nacional',
    museum: 'Otra visita en el centro de Tilcara',
    museumText: 'El museo arqueológico está en el pueblo, frente a la plaza principal. Sus salas aportan contexto sobre la arqueología de la Quebrada de Humahuaca.',
    museumLink: 'Museo Arqueológico Dr. Eduardo Casanova',
  },
  en: {
    name: 'Pucará de Tilcara',
    title: 'Pucará de Tilcara | Opening Hours, Tickets and Map',
    description: 'Plan a visit to the pre-Hispanic settlement of Pucará de Tilcara. Find opening hours, tickets, guided tour booking and a map of the archaeological site.',
    card: 'Explore the archaeological site and find opening hours, tickets and guided tour details.',
    home: 'Home',
    language: 'Languages',
    intro: 'Pucará de Tilcara is a pre-Hispanic settlement on a hill south of town, near the meeting point of the Grande and Huasamayo rivers. Paths link former residential areas, workshops and ceremonial spaces.',
    photoAlt: 'Reconstructed stone steps and walls at Pucará de Tilcara, with cardón cacti behind them',
    imageChange: 'resized image',
    visit: 'Plan your visit',
    hours: 'Regular opening hours',
    schedule: 'Tuesday to Sunday, 09:00–18:30. Last entry at 17:15. Closed on Mondays.',
    tickets: 'For a self-guided visit, buy your ticket at the site and follow the signposted paths.',
    booking: 'For a guided tour, book through the form for your chosen date. The Tilcara University Center opens the forms on Mondays.',
    conditions: 'Visits are suspended in case of rain. Check the official page for ticket prices and changes to opening hours before setting out.',
    map: 'Find the archaeological site on the map',
    official: 'University of Buenos Aires hours, prices and bookings',
    see: 'What to look for',
    site: 'Look for the stone enclosures and the paths linking different parts of the settlement. Several structures were reconstructed in the 20th century. The pyramid at the top was built in 1935 to honor the first archaeologists who worked at the site.',
    heritage: 'National Historic Monument listing',
    museum: 'Another stop in central Tilcara',
    museumText: 'The archaeological museum is in town, across from the main square. Its galleries provide context for the archaeology of the Quebrada de Humahuaca.',
    museumLink: 'Dr. Eduardo Casanova Archaeological Museum',
  },
  zh: {
    name: '蒂尔卡拉普卡拉遗址',
    title: '蒂尔卡拉普卡拉遗址 | 开放时间、门票与地图',
    description: '查询蒂尔卡拉普卡拉遗址的开放时间、最晚入场、现场购票和导览预约，查看考古遗址地图。',
    card: '游览蒂尔卡拉山上的考古遗址，查看开放时间、门票和导览预约。',
    home: '首页',
    language: '语言',
    intro: '蒂尔卡拉普卡拉遗址（Pucará de Tilcara）是一处西班牙人到来前的聚落，位于镇南的山丘上，靠近格兰德河与瓦萨马约河汇流处。遗址步道串联了过去的居住区、作坊与仪式场所。',
    photoAlt: '蒂尔卡拉普卡拉遗址重建后的石阶与石墙，后方可见高大的柱状仙人掌',
    imageChange: '图片已缩放',
    visit: '参观安排',
    hours: '常规开放时间',
    schedule: '周二至周日 09:00–18:30，最晚 17:15 入场。周一关闭。',
    tickets: '自由参观可在遗址现场购票，沿有标识的步道游览。',
    booking: '参加导览需按所选日期填写预约表。布宜诺斯艾利斯大学蒂尔卡拉中心每周一开放预约表。',
    conditions: '下雨时暂停参观。出发前请到官方页面查看现行票价和开放时间调整。',
    map: '在地图上查看考古遗址',
    official: '布宜诺斯艾利斯大学官方时间、票价及预约',
    see: '沿途看什么',
    site: '留意石墙围出的空间，以及连接各区的步道。部分构筑物在 20 世纪重建。山顶的金字塔形纪念碑建于 1935 年，用来纪念最早在此开展工作的考古学家。',
    heritage: '阿根廷国家历史古迹档案',
    museum: '蒂尔卡拉镇中心的另一处参观点',
    museumText: '镇上的考古博物馆在主广场对面，可以进一步了解乌马瓦卡山谷的考古背景。',
    museumLink: '爱德华多·卡萨诺瓦考古博物馆',
  },
  it: {
    name: 'Pucará di Tilcara',
    title: 'Pucará di Tilcara | Orari, biglietti e mappa',
    description: 'Organizza la visita al Pucará di Tilcara. Consulta orari, biglietti, mappa del sito archeologico e modalità di prenotazione della visita guidata.',
    card: 'Esplora il sito archeologico e consulta orari, biglietti e visite guidate.',
    home: 'Home',
    language: 'Lingue',
    intro: 'Il Pucará di Tilcara è un insediamento preispanico su una collina a sud del paese, vicino alla confluenza dei fiumi Grande e Huasamayo. I sentieri collegano le antiche aree abitative, le botteghe e gli spazi cerimoniali.',
    photoAlt: 'Gradini e muri di pietra ricostruiti al Pucará di Tilcara, con cactus colonnari sullo sfondo',
    imageChange: 'immagine ridimensionata',
    visit: 'Come organizzare la visita',
    hours: 'Orari abituali',
    schedule: 'Da martedì a domenica, 09:00–18:30. Ultimo ingresso alle 17:15. Chiuso il lunedì.',
    tickets: 'Per una visita in autonomia, acquista il biglietto sul posto e segui i sentieri segnalati.',
    booking: 'Per una visita guidata, prenota con il modulo della data scelta. Il Centro universitario di Tilcara rende disponibili i moduli il lunedì.',
    conditions: 'In caso di pioggia le visite sono sospese. Prima di partire, consulta la pagina ufficiale per le tariffe e le variazioni di orario.',
    map: 'Vedi il sito archeologico sulla mappa',
    official: 'Orari, tariffe e prenotazioni dell’Università di Buenos Aires',
    see: 'Cosa osservare lungo il percorso',
    site: 'Osserva gli ambienti delimitati da muri di pietra e i sentieri che collegano i vari settori. Diverse strutture sono state ricostruite nel Novecento. La piramide in cima fu eretta nel 1935 in omaggio ai primi archeologi che lavorarono sul sito.',
    heritage: 'Scheda del Monumento storico nazionale',
    museum: 'Un’altra tappa nel centro di Tilcara',
    museumText: 'Il museo archeologico si trova in paese, di fronte alla piazza principale. Le sue sale aiutano a capire l’archeologia della Quebrada de Humahuaca.',
    museumLink: 'Museo archeologico Dr. Eduardo Casanova',
  },
};
