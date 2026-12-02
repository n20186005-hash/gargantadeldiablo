import type { Locale } from '../i18n/config';

export const sanpedroSlug = 'iglesia-san-pedro-de-rio-negro-jujuy';
export const sanpedroPhoto = '/nearby/iglesia-san-pedro-de-rio-negro-jujuy.jpg';
export const sanpedroPhotoSource = 'https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Pedro_de_Jujuy_-_panoramio.jpg';
export const sanpedroDiocese = 'https://obispadodejujuy.org.ar/parroquias';
export const sanpedroTour = 'https://sanpedrodejujuy.gob.ar/turismo-2/';
export const sanpedroTourOffice = 'https://sanpedrodejujuy.gob.ar/san-pedro-fortalece-su-propuesta-turistica-con-actividades-para-toda-la-familia/';
export const sanpedroFeast = 'https://sanpedrodejujuy.gob.ar/comenzo-la-semana-de-san-pedro-apostol/';
export const sanpedroContact = 'tel:+543888420555';
export const sanpedroTourContact = 'tel:+543888363545';
export const sanpedroMap = 'https://www.google.com/maps/place/St.+Peter+the+Apostle+Parish/@-24.2315646,-64.8686485,783m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941a58650bee16a5:0xf4629ae77d696953!8m2!3d-24.2315646!4d-64.8686485!16s%2Fg%2F1tf16zf6';

interface SanPedroCopy {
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
  contact: string;
  tourContact: string;
  nearby: string;
  sources: string;
  dioceseSource: string;
  tourSource: string;
  tourOfficeSource: string;
  feastSource: string;
}

export const sanpedroCopy: Record<Locale, SanPedroCopy> = {
  es: {
    name: 'Iglesia San Pedro de Río Negro',
    title: 'Iglesia San Pedro de Río Negro, Jujuy | Visita y horarios',
    description: 'Ubicá la iglesia de San Pedro de Jujuy en Mitre 257, consultá las misas con la parroquia y recorré el circuito histórico municipal.',
    card: 'Ubicá la iglesia de San Pedro de Jujuy y su torre frente a la plaza.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La iglesia San Pedro de Río Negro se alza frente a la plaza central de San Pedro de Jujuy. El municipio sitúa la colocación de la piedra fundamental en 1916 y la finalización de su torre con reloj en 1936.',
    photoAlt: 'Dos arcos de entrada a la nave con un crucifijo entre ellos, dentro de la iglesia San Pedro de Río Negro',
    photoNote: 'foto de archivo publicada en 2010, redimensionada',
    directions: 'Cómo ubicar la iglesia',
    approach: 'El Obispado indica Mitre 257, en San Pedro de Jujuy. Buscá el frente del templo sobre Mitre, frente a la Plaza General Manuel Belgrano de esta ciudad. El mapa la muestra como Parroquia San Pedro de Río Negro.',
    map: 'Ver la iglesia San Pedro de Río Negro en Google Maps',
    faq: 'Preguntas para organizar la visita',
    questions: [
      { question: '¿Qué detalle se ve desde la plaza?', answer: 'Desde el lado de la plaza sobre Mitre, buscá la torre y su reloj. El circuito municipal describe el estilo gótico del templo y señala que la torre se terminó en 1936, después del comienzo de la construcción de la iglesia.' },
      { question: '¿Cuándo se celebran las misas?', answer: 'El Obispado publica misas a las 20 todos los días y dos celebraciones adicionales los domingos, a las 8 y a las 11:30. Si vas en feriado o para una fiesta patronal, confirmá el horario con la parroquia.' },
      { question: '¿Cómo consulto si puedo entrar fuera de misa?', answer: 'Llamá a la secretaría parroquial. El Obispado indica atención de lunes a viernes de 18 a 19:45. Preguntá si el templo recibe visitantes fuera de las celebraciones y por qué puerta conviene entrar en tu fecha.' },
      { question: '¿Puedo incluir la iglesia en un recorrido histórico?', answer: 'El municipio incluye el templo en su circuito histórico, que parte de la Casa Hacienda. La ficha publica recorridos de jueves a sábado, de 9 a 12. Consultá en la oficina turística de la terminal si hay salida en tu fecha y si incluye acceso al interior.' },
      { question: '¿Qué cambia si viajo para la fiesta de San Pedro Apóstol?', answer: 'La ciudad celebra a su patrono el 29 de junio. Para ver la procesión o asistir a misa, consultá el programa de ese año. La parroquia y el municipio anuncian los horarios y lugares de las actividades.' },
      { question: '¿Qué otro lugar del circuito ayuda a entender la historia del templo?', answer: 'La Casa Hacienda, hoy Museo Pablo Balduin, es el punto de partida del itinerario municipal. El relato del circuito explica que antes del templo actual se acondicionó un galpón frente a la casona. Consultá por separado los horarios del museo si querés entrar.' },
    ],
    contact: 'Llamar a la secretaría parroquial',
    tourContact: 'Llamar a Turismo de San Pedro',
    nearby: 'Otra visita en la región de las Yungas',
    sources: 'Información oficial',
    dioceseSource: 'Obispado de Jujuy · Horarios y contacto de la parroquia',
    tourSource: 'Municipalidad · Circuito histórico de San Pedro',
    tourOfficeSource: 'Municipalidad · Oficina turística de la terminal',
    feastSource: 'Municipalidad · Fiesta patronal de San Pedro Apóstol',
  },
  en: {
    name: 'San Pedro de Río Negro Church',
    title: 'San Pedro de Río Negro Church, Jujuy | Visiting and Mass times',
    description: 'Find the church at Mitre 257 in San Pedro de Jujuy, check Mass times with the parish and follow the city’s historic route.',
    card: 'Find San Pedro de Jujuy’s church and clock tower across from the main square.',
    home: 'Home',
    languages: 'Languages',
    intro: 'San Pedro de Río Negro Church faces the main square in San Pedro de Jujuy. The city dates the laying of its foundation stone to 1916 and the completion of its clock tower to 1936.',
    photoAlt: 'Two arches into the nave with a crucifix between them inside San Pedro de Río Negro Church',
    photoNote: 'archive photo first published in 2010, resized',
    directions: 'Finding the church',
    approach: 'The diocese lists Mitre 257 in San Pedro de Jujuy. Look for the church front on Mitre, opposite this city’s Plaza General Manuel Belgrano. The map lists it as St. Peter the Apostle Parish.',
    map: 'Find San Pedro de Río Negro Church on Google Maps',
    faq: 'Questions to plan your visit',
    questions: [
      { question: 'What can I see from the square?', answer: 'Look for the tower and its clock from the Mitre side of the square. The city’s historic route describes the church’s Gothic style and notes that the tower was completed in 1936, after construction of the church began.' },
      { question: 'When are Masses held?', answer: 'The diocese lists Mass at 8 pm daily, with two more services on Sundays at 8 am and 11:30 am. Check with the parish if your date falls on a public holiday or patronal feast.' },
      { question: 'How do I check whether I can go inside outside Mass?', answer: 'Call the parish office. The diocese lists office hours Monday to Friday from 6 to 7:45 pm. Ask whether the church welcomes visitors between services and which entrance to use on your date.' },
      { question: 'Can I include the church in a historic walk?', answer: 'The city includes the church in its historic route, which starts at Casa Hacienda. The listing gives Thursday to Saturday, 9 am to noon. Check with the tourist office at the bus terminal for a departure on your date and whether it includes going inside.' },
      { question: 'What changes during the feast of St. Peter the Apostle?', answer: 'The city honours its patron saint on 29 June. If you want to see the procession or attend Mass, check that year’s programme. The parish and the city announce the times and locations of activities.' },
      { question: 'Which other stop helps explain the church’s history?', answer: 'Casa Hacienda, now the Pablo Balduin Museum, is the first stop on the city route. The route explains that a building across from the house served as a church before the current one was built. Check the museum’s hours separately if you want to go inside.' },
    ],
    contact: 'Call the parish office',
    tourContact: 'Call San Pedro Tourism',
    nearby: 'Another visit in the Yungas region',
    sources: 'Official visitor information',
    dioceseSource: 'Diocese of Jujuy · Parish times and contact',
    tourSource: 'City government · San Pedro historic route',
    tourOfficeSource: 'City government · Tourist office at the bus terminal',
    feastSource: 'City government · Feast of St. Peter the Apostle',
  },
  zh: {
    name: '圣佩德罗德里奥内格罗教堂',
    title: '胡胡伊圣佩德罗德里奥内格罗教堂｜参观与弥撒时间',
    description: '查看教堂在圣佩德罗德胡胡伊 Mitre 257 号的位置，查询堂区弥撒、入内参观以及市政府历史路线。',
    card: '找准圣佩德罗德胡胡伊中心广场对面的教堂与钟楼。',
    home: '首页',
    languages: '语言',
    intro: '圣佩德罗德里奥内格罗教堂位于圣佩德罗德胡胡伊中心广场对面。据市政府资料，现有教堂于 1916 年奠基，带时钟的塔楼于 1936 年完工。',
    photoAlt: '教堂内通向中殿的两道拱门，中间悬挂十字架',
    photoNote: '档案实照最初发布于 2010 年，已调整尺寸',
    directions: '如何找到教堂',
    approach: '教区地址为圣佩德罗德胡胡伊的 Mitre 257 号。教堂正面朝向 Mitre 街，位于这座城市的贝尔格拉诺将军广场对面。地图条目也显示堂区名称 Parroquia San Pedro de Río Negro。',
    map: '在 Google 地图上查看圣佩德罗德里奥内格罗教堂',
    faq: '行前常见问题',
    questions: [
      { question: '从广场对面可以看到什么？', answer: '在广场靠 Mitre 街的一侧，可以看到塔楼和时钟。市政府的历史路线介绍了教堂的哥特式风格，也指出塔楼是在教堂开建后于 1936 年完工的。' },
      { question: '平常什么时候举行弥撒？', answer: '教区公布每天 20:00 举行弥撒，周日另有 08:00 和 11:30 两场。如果遇到公共假日或主保庆典，请向堂区确认当天安排。' },
      { question: '想在弥撒之外入内，可以问谁？', answer: '请致电堂区秘书处。教区公布的秘书处服务时段为周一至周五 18:00–19:45。可询问当天是否接待游客，以及应走哪道入口。' },
      { question: '市政府历史路线经过教堂吗？', answer: '教堂是历史路线的一站，路线从 Casa Hacienda 出发。市政府资料列出周四至周六 09:00–12:00。可向汽车站内的游客咨询处确认当天有没有导览，以及是否入内。' },
      { question: '想看圣佩德罗主保庆典，该怎么安排？', answer: '当地在 6 月 29 日庆祝主保圣伯多禄。如果想看巡游或参加弥撒，请查当年的节目单，以堂区和市政府公布的时间、地点为准。' },
      { question: '哪一站可以继续了解教堂的来历？', answer: '市政府路线从 Casa Hacienda 出发，那里现为巴勃罗·巴尔杜因博物馆。路线资料介绍，现教堂建成前，人们曾借用这座宅邸对面的建筑作礼拜场所。想进博物馆请另查开放时间。' },
    ],
    contact: '致电堂区秘书处',
    tourContact: '致电圣佩德罗市旅游办公室',
    nearby: '云加斯地区的另一处参观点',
    sources: '官方参观资料',
    dioceseSource: '胡胡伊教区 · 堂区时段与联系方式',
    tourSource: '市政府 · 圣佩德罗历史路线',
    tourOfficeSource: '市政府 · 汽车站游客咨询处',
    feastSource: '市政府 · 圣佩德罗主保庆典',
  },
  it: {
    name: 'Chiesa di San Pedro de Río Negro',
    title: 'Chiesa di San Pedro de Río Negro, Jujuy | Visita e messe',
    description: 'Trova la chiesa in via Mitre 257 a San Pedro de Jujuy, verifica gli orari delle messe e scopri l’itinerario storico comunale.',
    card: 'Trova la chiesa di San Pedro de Jujuy con la torre dell’orologio di fronte alla piazza principale.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'La chiesa di San Pedro de Río Negro si affaccia sulla piazza principale di San Pedro de Jujuy. Secondo il Comune, la prima pietra fu posata nel 1916 e la torre con l’orologio fu completata nel 1936.',
    photoAlt: 'Due archi verso la navata e un crocifisso tra loro, all’interno della chiesa di San Pedro de Río Negro',
    photoNote: 'foto d’archivio pubblicata nel 2010, ridimensionata',
    directions: 'Come trovare la chiesa',
    approach: 'La diocesi indica via Mitre 257, a San Pedro de Jujuy. Cerca la facciata su via Mitre, di fronte a Plaza General Manuel Belgrano di questa città. La mappa indica la parrocchia di San Pietro Apostolo.',
    map: 'Vedi la chiesa di San Pedro de Río Negro su Google Maps',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Che cosa si vede dalla piazza?', answer: 'Cerca la torre e l’orologio dal lato della piazza che dà su via Mitre. L’itinerario del Comune descrive lo stile gotico della chiesa e ricorda che la torre fu completata nel 1936, dopo l’inizio dei lavori del tempio.' },
      { question: 'Quando si celebrano le messe?', answer: 'La diocesi indica una messa tutti i giorni alle 20 e altre due celebrazioni la domenica, alle 8 e alle 11:30. Nei giorni festivi o durante la festa patronale, verifica l’orario con la parrocchia.' },
      { question: 'Come chiedo se posso entrare fuori dagli orari delle messe?', answer: 'Chiama la segreteria parrocchiale. La diocesi indica che risponde dal lunedì al venerdì, dalle 18 alle 19:45. Chiedi se la chiesa accoglie visitatori tra le celebrazioni e da quale porta entrare.' },
      { question: 'La chiesa fa parte di un itinerario storico?', answer: 'Il Comune la include nell’itinerario storico che parte da Casa Hacienda. La scheda indica dal giovedì al sabato, dalle 9 alle 12. Chiedi all’ufficio turistico nella stazione degli autobus se c’è una partenza nella tua data e se comprende l’accesso all’interno.' },
      { question: 'Come organizzo una visita per la festa di San Pietro Apostolo?', answer: 'La città festeggia il suo patrono il 29 giugno. Per vedere la processione o partecipare alla messa, consulta il programma dell’anno. La parrocchia e il Comune pubblicano gli orari e i luoghi delle attività.' },
      { question: 'Quale altra tappa aiuta a capire la storia della chiesa?', answer: 'Casa Hacienda, oggi Museo Pablo Balduin, è il punto di partenza dell’itinerario. La scheda racconta che prima della chiesa attuale si usava un edificio di fronte alla casa come luogo di culto. Per entrare al museo, verifica i suoi orari separatamente.' },
    ],
    contact: 'Chiama la segreteria parrocchiale',
    tourContact: 'Chiama l’ufficio turistico di San Pedro',
    nearby: 'Un’altra visita nella regione delle Yungas',
    sources: 'Informazioni ufficiali',
    dioceseSource: 'Diocesi di Jujuy · Orari e contatti della parrocchia',
    tourSource: 'Comune · Itinerario storico di San Pedro',
    tourOfficeSource: 'Comune · Ufficio turistico nella stazione degli autobus',
    feastSource: 'Comune · Festa patronale di San Pietro Apostolo',
  },
};
