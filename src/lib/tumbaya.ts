import type { Locale } from '../i18n/config';

export const tumbayaSlug = 'iglesia-nuestra-senora-de-los-dolores-tumbaya';
export const tumbayaPhoto = '/nearby/iglesia-nuestra-senora-de-los-dolores-tumbaya.jpg';
export const tumbayaPhotoSource = 'https://commons.wikimedia.org/wiki/File:Iglesia_Tumbaya.JPG';
export const tumbayaMap = 'https://www.google.com/maps/place/Iglesia+Nuestra+Se%C3%B1ora+de+Dolores/@-23.8576369,-65.468003,786m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b38a3b365736d:0x25d512f9173fd712!8m2!3d-23.8576369!4d-65.468003!16s%2Fg%2F1thkssp3';
export const tumbayaDiocese = 'https://obispadodejujuy.org.ar/parroquias';
export const tumbayaHeritage = 'https://www.argentina.gob.ar/node/400363';
export const tumbayaPilgrimage = 'https://www.turismo.jujuy.gob.ar/evento/domingo-de-ramos-tumbaya/';

interface TumbayaCopy {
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
  diocese: string;
  heritage: string;
  building: string;
  heritageLink: string;
  season: string;
  pilgrimage: string;
}

export const tumbayaCopy: Record<Locale, TumbayaCopy> = {
  es: {
    name: 'Iglesia Nuestra Señora de los Dolores de Tumbaya',
    title: 'Iglesia de Tumbaya | Ubicación, visita y misas',
    description: 'Encontrá la Iglesia Nuestra Señora de los Dolores frente a la plaza de Tumbaya y consultá los horarios de misa y cómo confirmar el acceso al interior.',
    card: 'Ubicá la iglesia histórica frente a la plaza de Tumbaya y consultá cómo visitarla.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La Iglesia Nuestra Señora de los Dolores es la parroquia histórica de Tumbaya, en la Quebrada de Humahuaca. Desde la plaza se ven el arco del atrio y la torre del campanario, con el cerro Rojo detrás.',
    photoAlt: 'Arco de entrada al atrio de la iglesia de Tumbaya, con el templo y el cerro al fondo',
    imageChange: 'foto de 2012, redimensionada',
    directions: 'Dónde queda',
    approach: 'Desde la Ruta Nacional 9, entrá a Tumbaya y dirigite a la plaza General Manuel Belgrano. El templo está frente a la plaza, en la esquina que la ficha patrimonial ubica en Álvarez Prado y Buenos Aires.',
    map: 'Ver la iglesia en el mapa',
    visit: 'Visita al interior y misas',
    entry: 'El Obispado de Jujuy publica misa los miércoles y sábados a las 18:00 y atención de secretaría de lunes a viernes de 8:00 a 12:00. Si querés recorrer el interior fuera de misa, consultá en la secretaría si es posible. En el directorio buscá la parroquia de Tumbaya.',
    diocese: 'Directorio del Obispado de Jujuy',
    heritage: 'Qué mirar',
    building: 'El templo actual se levantó en el siglo XIX y es Monumento Histórico Nacional. Si podés entrar, fijate en el púlpito y las pinturas coloniales que se conservaron de etapas anteriores.',
    heritageLink: 'Ficha oficial de patrimonio',
    season: 'Durante Semana Santa, la iglesia recibe la imagen de la Virgen de Punta Corral el Domingo de Ramos. Consultá el programa del año si pensás viajar para esa celebración.',
    pilgrimage: 'La llegada de la peregrinación, programa provincial de 2026',
  },
  en: {
    name: 'Our Lady of Sorrows Church, Tumbaya',
    title: 'Tumbaya Church | Location, Visits and Mass Times',
    description: 'Find Our Lady of Sorrows Church opposite Tumbaya’s main square, check Mass times, and see how to ask about a visit inside.',
    card: 'Find the historic church by Tumbaya’s main square and check how to visit.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Our Lady of Sorrows Church is the historic parish church of Tumbaya, in the Quebrada de Humahuaca. From the square you can see the entrance arch and the bell tower with Cerro Rojo behind them.',
    photoAlt: 'Entrance arch of the church courtyard in Tumbaya, with the church and hillside beyond',
    imageChange: '2012 photograph, resized',
    directions: 'Where to find it',
    approach: 'From National Route 9, enter Tumbaya and head for Plaza General Manuel Belgrano. The church faces the square, at the corner of Álvarez Prado and Buenos Aires according to the national heritage listing.',
    map: 'Find the church on the map',
    visit: 'Visiting the interior and attending Mass',
    entry: 'The Diocese of Jujuy lists Mass on Wednesdays and Saturdays at 6 p.m. and parish office hours from 8 a.m. to noon, Monday to Friday. For a visit outside Mass, ask the parish office about access. Look for the Tumbaya parish in the directory.',
    diocese: 'Diocese of Jujuy parish directory',
    heritage: 'What to look for',
    building: 'The current church was built in the 19th century and is a National Historic Monument. If you can go inside, look for the pulpit and colonial paintings preserved from earlier periods.',
    heritageLink: 'National heritage listing',
    season: 'During Holy Week, the church receives the image of Our Lady of Punta Corral on Palm Sunday. If you plan to travel for the celebration, check that year’s schedule.',
    pilgrimage: 'Pilgrimage arrival in the province’s 2026 programme',
  },
  zh: {
    name: '通巴亚圣母七苦教堂',
    title: '通巴亚圣母七苦教堂 | 地图、参观与弥撒',
    description: '查找通巴亚主广场对面的圣母七苦教堂，了解弥撒时段和如何向堂区确认入内参观。',
    card: '找到通巴亚主广场对面的历史教堂，查询参观方式和弥撒时段。',
    home: '首页',
    languages: '语言',
    intro: '圣母七苦教堂（Iglesia Nuestra Señora de los Dolores）是乌马瓦卡山谷通巴亚（Tumbaya）的历史堂区教堂。从广场能看到庭院拱门和钟楼，背后是红山（Cerro Rojo）。',
    photoAlt: '通巴亚教堂院门的拱券，后方是教堂和山坡',
    imageChange: '2012 年照片，已缩放',
    directions: '教堂在哪里',
    approach: '从 9 号国道进入通巴亚后，往曼努埃尔·贝尔格拉诺将军广场走。教堂正对广场，国家文保名录标注的位置是 Álvarez Prado 与 Buenos Aires 两条街的交会处。',
    map: '在地图上查看教堂',
    visit: '入内参观与弥撒',
    entry: '胡胡伊教区公布的弥撒时间为周三及周六 18:00，堂区办公室接待时间为周一至周五 8:00 至 12:00。如想在弥撒以外的时间入内，请向办公室确认。可在教区目录中查找通巴亚堂区。',
    diocese: '胡胡伊教区堂区目录',
    heritage: '参观时可以留意什么',
    building: '现存教堂建于 19 世纪，为阿根廷国家历史古迹。若能入内，可留意从早期保留下来的讲道台和殖民时期绘画。',
    heritageLink: '阿根廷国家文保名录',
    season: '圣周的棕枝主日，蓬塔科拉尔圣母像会随朝圣队伍来到这座教堂。若为庆典前往，请查阅当年活动安排。',
    pilgrimage: '省政府 2026 年朝圣抵达活动资料',
  },
  it: {
    name: 'Chiesa di Nostra Signora Addolorata a Tumbaya',
    title: 'Chiesa di Tumbaya | Visita, mappa e orari delle messe',
    description: 'Trova la chiesa di Nostra Signora Addolorata di fronte alla piazza di Tumbaya e scopri gli orari delle messe e come chiedere di visitare l’interno.',
    card: 'Trova la chiesa storica davanti alla piazza di Tumbaya e informati sulla visita.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'La chiesa di Nostra Signora Addolorata è la storica parrocchia di Tumbaya, nella Quebrada de Humahuaca. Dalla piazza si vedono l’arco d’ingresso al sagrato e il campanile, con il Cerro Rojo alle spalle.',
    photoAlt: 'Arco d’ingresso al sagrato di Tumbaya con la chiesa e il rilievo sullo sfondo',
    imageChange: 'foto del 2012, ridimensionata',
    directions: 'Dove si trova',
    approach: 'Dalla strada nazionale 9 entra a Tumbaya e dirigiti verso Plaza General Manuel Belgrano. La chiesa è di fronte alla piazza, all’incrocio tra Álvarez Prado e Buenos Aires indicato nella scheda del patrimonio nazionale.',
    map: 'Vedi la chiesa sulla mappa',
    visit: 'Visita all’interno e messe',
    entry: 'La diocesi di Jujuy indica la messa il mercoledì e il sabato alle 18:00 e l’apertura della segreteria dal lunedì al venerdì, dalle 8:00 alle 12:00. Per visitare l’interno fuori dalla messa, chiedi alla segreteria. Nell’elenco diocesano cerca la parrocchia di Tumbaya.',
    diocese: 'Elenco delle parrocchie della diocesi di Jujuy',
    heritage: 'Cosa osservare',
    building: 'L’edificio attuale risale al XIX secolo ed è un monumento storico nazionale. Se puoi entrare, osserva il pulpito e i dipinti di epoca coloniale conservati dalle fasi precedenti.',
    heritageLink: 'Scheda nazionale del patrimonio',
    season: 'Durante la Settimana Santa, la chiesa accoglie l’immagine della Madonna di Punta Corral la Domenica delle Palme. Se vuoi assistere alla celebrazione, consulta il programma dell’anno.',
    pilgrimage: 'Arrivo del pellegrinaggio nel programma provinciale del 2026',
  },
};
