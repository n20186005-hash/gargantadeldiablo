import type { Locale } from '../i18n/config';

export const plazaSlug = 'plaza-belgrano-san-salvador-de-jujuy';
export const plazaPhoto = '/nearby/plaza-belgrano-san-salvador-de-jujuy.jpg';
export const plazaPhotoSource = 'https://commons.wikimedia.org/wiki/File:PlazaBelgrano-fuente-01001.jpg';
export const plazaHistory = 'https://turismo.sansalvadordejujuy.gob.ar/recorridos-centro-historico/';
export const plazaTour = 'https://turismo.sansalvadordejujuy.gob.ar/recorridos-free-tour/';
export const plazaBooking = 'https://forms.gle/WRrLJwd2eJtenHmz9';
export const plazaMonument = 'https://www.argentina.gob.ar/capital-humano/cultura/monumentos/monumento-manuel-belgrano';
export const plazaBandstand = 'https://prensa.jujuy.gob.ar/carlos-sadir/el-gobernador-sadir-encabezo-la-reinauguracion-la-historica-glorieta-plaza-belgrano-n123232';
export const plazaCalendar = 'https://www.turismo.jujuy.gob.ar/eventosjujuy/';
export const plazaMap = 'https://www.google.com/maps/place/Plaza+Belgrano/@-24.1858241,-65.2994762,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b0f4313922973:0x552c0eaeb6432a0!8m2!3d-24.1858241!4d-65.2994762!16s%2Fg%2F1tcvqby9';

interface PlazaCopy {
  name: string;
  title: string;
  description: string;
  card: string;
  home: string;
  languages: string;
  intro: string;
  photoAlt: string;
  photoNote: string;
  directions: string;
  approach: string;
  map: string;
  faq: string;
  questions: { question: string; answer: string }[];
  booking: string;
  nearby: string;
  sources: string;
  historySource: string;
  tourSource: string;
  monumentSource: string;
  bandstandSource: string;
  calendarSource: string;
}

export const plazaCopy: Record<Locale, PlazaCopy> = {
  es: {
    name: 'Plaza Belgrano, San Salvador de Jujuy',
    title: 'Plaza Belgrano de Jujuy | Qué ver y cómo recorrerla',
    description: 'Encontrá la plaza central de San Salvador de Jujuy, el monumento ecuestre y la glorieta. Consultá el guiado municipal, el acceso y la agenda.',
    card: 'Ubicá la fuente, el monumento a Belgrano y la glorieta de la plaza central de Jujuy.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La Plaza General Belgrano ocupa el sitio de la antigua plaza de armas de San Salvador de Jujuy. Sus senderos conectan la fuente, la glorieta y el monumento ecuestre, entre los edificios del casco histórico.',
    photoAlt: 'Fuente de la Plaza Belgrano de San Salvador de Jujuy, con chorros de agua, árboles y senderos',
    photoNote: 'foto de 2018, redimensionada',
    directions: 'Cómo ubicar la plaza',
    approach: 'La plaza está entre Belgrano, Sarmiento, San Martín y Canónigo Gorriti. Para ubicarte, buscá el Cabildo sobre el lado de calle Belgrano y la Casa de Gobierno sobre el lado de calle San Martín. El marcador lleva al centro de la plaza.',
    map: 'Ver la Plaza Belgrano de la capital jujeña en Google Maps',
    faq: 'Preguntas para organizar el paseo',
    questions: [
      { question: '¿Necesito entrada para caminar por la plaza?', answer: 'Podés recorrer los senderos de la plaza pública y ver la fuente por tu cuenta. Si también querés entrar al Cabildo o al Salón de la Bandera, consultá sus horarios y condiciones de ingreso por separado.' },
      { question: '¿Qué vale la pena mirar en el monumento a Belgrano?', answer: 'Después de ver la estatua ecuestre, rodeá el pedestal. Buscá los relieves identificados como Mens y Labor, dedicados respectivamente a las ciencias y las artes y al trabajo agrícola.' },
      { question: '¿Cómo reconozco el lugar vinculado con la fundación de la ciudad?', answer: 'Buscá la referencia al Hito Fundacional en la plaza. Turismo municipal identifica este lugar con la fundación de San Salvador de Velazco en el Valle de Jujuy, en 1593. Su circuito del centro histórico te ayuda a ubicarlo en relación con los edificios vecinos.' },
      { question: '¿La glorieta tiene un acceso sin escalones?', answer: 'La renovación de 2026 incorporó rampas, un ascensor a la explanada superior y sanitarios adaptados. Si necesitás usar esas instalaciones, confirmá con la organización de la actividad qué accesos están habilitados ese día.' },
      { question: '¿Dónde me encuentro con el guía municipal?', answer: 'El paseo gratuito del centro histórico pasa por la plaza. El grupo se reúne en la Oficina de Información Turística del Paseo de Artesanos, en Urquiza 410. Pedí lugar en el formulario y seguí las indicaciones de la confirmación.' },
      { question: '¿Cómo sé si habrá música u otra actividad en la glorieta?', answer: 'Consultá la agenda oficial para tu fecha y buscá Glorieta Plaza Belgrano, San Salvador de Jujuy. Revisá el lugar indicado en cada anuncio para confirmar dónde se realiza la actividad.' },
    ],
    booking: 'Reservar el recorrido histórico municipal',
    nearby: 'Edificios históricos frente a la plaza',
    sources: 'Información oficial',
    historySource: 'Turismo municipal · Plaza y circuito histórico',
    tourSource: 'Turismo municipal · Recorrido guiado',
    monumentSource: 'Patrimonio nacional · Monumento a Manuel Belgrano',
    bandstandSource: 'Provincia de Jujuy · Remodelación de la glorieta',
    calendarSource: 'Turismo provincial · Agenda de actividades',
  },
  en: {
    name: 'Plaza Belgrano, San Salvador de Jujuy',
    title: 'Plaza Belgrano, Jujuy | Landmarks, access and walking tour',
    description: 'Find the main square in San Salvador de Jujuy, see the equestrian monument and bandstand, and check city tours, access and events.',
    card: 'Find the fountain, Belgrano monument and bandstand in the city’s main square.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Plaza General Belgrano stands on the site of the original main square of San Salvador de Jujuy. Its paths connect the fountain, bandstand and equestrian monument amid the buildings of the historic centre.',
    photoAlt: 'Fountain in Plaza Belgrano, San Salvador de Jujuy, with water jets, trees and paved paths',
    photoNote: 'photo taken in 2018, resized',
    directions: 'Finding the square',
    approach: 'The square is bordered by Belgrano, Sarmiento, San Martín and Canónigo Gorriti. Use the Cabildo on the Belgrano side and Government House on the San Martín side as landmarks. The map pin is in the middle of the square.',
    map: 'Find Plaza Belgrano in San Salvador de Jujuy on Google Maps',
    faq: 'Questions to plan your walk',
    questions: [
      { question: 'Do I need a ticket to walk through the square?', answer: 'You can follow the paths in this public square and see the fountain on your own. If you also want to visit the Cabildo or the Flag Hall, check their hours and admission arrangements separately.' },
      { question: 'What should I look for on the Belgrano monument?', answer: 'After seeing the equestrian statue, walk around its pedestal. Look for the reliefs labelled Mens and Labor, which depict the arts and sciences and agricultural work respectively.' },
      { question: 'How can I recognise the site linked to the founding of the city?', answer: 'Look for the Hito Fundacional reference in the square. The city’s tourist office identifies this site with the founding of San Salvador de Velazco en el Valle de Jujuy in 1593. Its historic centre route helps place it among the surrounding buildings.' },
      { question: 'Does the bandstand have step-free access?', answer: 'The 2026 renovation added ramps, a lift to the upper terrace and adapted toilets. If you need to use them, ask the event organiser which entrances and facilities will be available that day.' },
      { question: 'Where do I meet the city walking tour?', answer: 'The free historic centre walk visits the square. Meet the group at the Paseo de Artesanos tourist information office at Urquiza 410. Request a place through the form and follow the confirmation instructions.' },
      { question: 'How can I find music or other events at the bandstand?', answer: 'Check the official calendar for your date and look for Glorieta Plaza Belgrano, San Salvador de Jujuy. Check the venue listed in the event notice for the exact location.' },
    ],
    booking: 'Book the city’s historic walking tour',
    nearby: 'Historic buildings facing the square',
    sources: 'Official visitor information',
    historySource: 'City tourism · The square and the historic route',
    tourSource: 'City tourism · Guided walking tour',
    monumentSource: 'National heritage · Manuel Belgrano monument',
    bandstandSource: 'Jujuy Province · Bandstand renovation',
    calendarSource: 'Provincial tourism · Events calendar',
  },
  zh: {
    name: '圣萨尔瓦多德胡胡伊贝尔格拉诺广场',
    title: '胡胡伊贝尔格拉诺广场｜看点、导览和无障碍设施',
    description: '查看圣萨尔瓦多德胡胡伊中心广场的位置、骑马像与凉亭，了解市政府导览和活动查询方式。',
    card: '找准胡胡伊省会中心广场的喷泉、贝尔格拉诺纪念碑和凉亭。',
    home: '首页',
    languages: '语言',
    intro: '贝尔格拉诺广场位于圣萨尔瓦多德胡胡伊原来的中心广场旧址。步道连接喷泉、凉亭和骑马纪念像，周围是老城区的历史建筑。',
    photoAlt: '圣萨尔瓦多德胡胡伊贝尔格拉诺广场的喷泉、树木与步道',
    photoNote: '摄于 2018 年，已调整尺寸',
    directions: '如何找到广场',
    approach: '广场由 Belgrano、Sarmiento、San Martín 和 Canónigo Gorriti 四条街围合。Belgrano 街一侧可看到历史市政厅，San Martín 街一侧可看到省政府宫。地图标记落在广场中央。',
    map: '在 Google 地图上查看胡胡伊省会的贝尔格拉诺广场',
    faq: '行前常见问题',
    questions: [
      { question: '逛广场需要买票吗？', answer: '可以自行走公共广场的步道，到喷泉边看看。若还想进历史市政厅或旗帜厅，请分别查各场馆的开放时间和入场方式。' },
      { question: '贝尔格拉诺纪念碑有哪些细节值得看？', answer: '看过骑马像后，可以绕底座一圈，找标有 Mens 和 Labor 的两处浮雕。前者表现科学与艺术，后者表现农业劳动。' },
      { question: '如何找到与建城有关的地点？', answer: '在广场内寻找建城纪念标志 Hito Fundacional。市旅游局将此处与 1593 年的建城历史相联系。可用官方老城区步行路线对照广场及周边建筑的位置。' },
      { question: '去凉亭有无台阶的路线吗？', answer: '2026 年翻修时，凉亭增设了坡道、通往上层平台的电梯和无障碍卫生间。如需使用这些设施，请向活动组织方确认当天开放的入口及设施。' },
      { question: '市政府徒步导览在哪里集合？', answer: '免费老城区导览经过广场。请到乌尔基萨大道（Urquiza）410 号 Paseo de Artesanos 的游客咨询处集合，用官方表单预约，并按确认通知前往。' },
      { question: '怎么查凉亭有没有音乐或其他活动？', answer: '按出行日期查看省旅游局的活动日历，找标为 Glorieta Plaza Belgrano、地点为圣萨尔瓦多德胡胡伊的活动，再核对公告上的演出位置。' },
    ],
    booking: '预约市政府老城区徒步导览',
    nearby: '广场对面的历史建筑',
    sources: '官方参观资料',
    historySource: '市旅游局 · 广场与老城区线路',
    tourSource: '市旅游局 · 徒步导览',
    monumentSource: '国家文化遗产 · 贝尔格拉诺纪念碑',
    bandstandSource: '胡胡伊省政府 · 凉亭翻修',
    calendarSource: '省旅游局 · 活动日历',
  },
  it: {
    name: 'Plaza Belgrano, San Salvador de Jujuy',
    title: 'Plaza Belgrano a Jujuy | Cosa vedere e come visitarla',
    description: 'Trova la piazza principale di San Salvador de Jujuy, il monumento equestre e il chiosco della musica. Verifica visite, accessi ed eventi.',
    card: 'Scopri la fontana, il monumento a Belgrano e il chiosco della piazza principale.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Plaza General Belgrano occupa il sito dell’antica piazza principale di San Salvador de Jujuy. I vialetti collegano la fontana, il chiosco della musica e il monumento equestre tra gli edifici del centro storico.',
    photoAlt: 'Fontana di Plaza Belgrano a San Salvador de Jujuy, con getti d’acqua, alberi e vialetti',
    photoNote: 'foto del 2018, ridimensionata',
    directions: 'Come trovare la piazza',
    approach: 'La piazza è delimitata da Belgrano, Sarmiento, San Martín e Canónigo Gorriti. Come riferimenti, cerca il Cabildo sul lato di via Belgrano e il Palazzo del Governo sul lato di via San Martín. Il punto sulla mappa è al centro della piazza.',
    map: 'Vedi Plaza Belgrano a San Salvador de Jujuy su Google Maps',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Serve un biglietto per passeggiare in piazza?', answer: 'Puoi seguire i vialetti della piazza pubblica e vedere la fontana in autonomia. Per visitare anche il Cabildo o il Salone della Bandiera, controlla separatamente gli orari e le modalità di ingresso.' },
      { question: 'Quali dettagli cercare sul monumento a Belgrano?', answer: 'Dopo aver visto la statua equestre, fai il giro del piedistallo. Cerca i rilievi con le scritte Mens e Labor, dedicati rispettivamente alle scienze e alle arti e al lavoro agricolo.' },
      { question: 'Come riconosco il luogo legato alla fondazione della città?', answer: 'Cerca in piazza il riferimento chiamato Hito Fundacional. L’ufficio turistico comunale collega questo luogo alla fondazione di San Salvador de Velazco en el Valle de Jujuy nel 1593. L’itinerario del centro storico aiuta a orientarsi tra gli edifici vicini.' },
      { question: 'Si può accedere al chiosco della musica senza gradini?', answer: 'Con il restauro del 2026 sono state aggiunte rampe, un ascensore per la terrazza superiore e servizi igienici accessibili. Se ti servono, chiedi all’organizzatore dell’evento quali ingressi e servizi saranno disponibili quel giorno.' },
      { question: 'Dove si incontra la guida comunale?', answer: 'La visita gratuita del centro storico passa dalla piazza. Il ritrovo è all’ufficio informazioni del Paseo de Artesanos, in Urquiza 410. Chiedi un posto con il modulo e segui le indicazioni della conferma.' },
      { question: 'Come trovo concerti o altre attività al chiosco?', answer: 'Consulta il calendario ufficiale per la tua data e cerca Glorieta Plaza Belgrano, a San Salvador de Jujuy. Verifica la sede indicata nell’annuncio per sapere dove si svolge l’evento.' },
    ],
    booking: 'Prenota la passeggiata guidata del Comune',
    nearby: 'Edifici storici di fronte alla piazza',
    sources: 'Informazioni ufficiali per la visita',
    historySource: 'Ufficio turistico comunale · Piazza e itinerario storico',
    tourSource: 'Ufficio turistico comunale · Visita guidata',
    monumentSource: 'Patrimonio nazionale · Monumento a Manuel Belgrano',
    bandstandSource: 'Provincia di Jujuy · Restauro del chiosco della musica',
    calendarSource: 'Turismo provinciale · Calendario degli eventi',
  },
};
