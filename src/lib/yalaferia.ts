import type { Locale } from '../i18n/config';

export const yalaferiaSlug = 'feria-del-pan-casero-yala';
export const yalaferiaPhoto = '/nearby/feria-del-pan-casero-yala.jpg';
export const yalaferiaPhotoSource = 'https://commons.wikimedia.org/wiki/File:Feria_del_pan_casero_Yala.jpg';
export const yalaferiaMap = 'https://www.google.com/maps/place/Feria+del+Pan+casero+y+Artesanias/@-24.1175767,-65.4051316,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b13fdea758d25:0xefbf354877f5345!8m2!3d-24.1175767!4d-65.4051316!16s%2Fg%2F11j8k4k22p';
export const yalaferiaCalendar = 'https://granjujuy360.com/calendario';
export const yalaferiaDestination = 'https://www.granjujuy360.com/yala';
export const yalaferiaGrounds = 'https://boletinoficial.jujuy.gob.ar/?p=115642';
export const yalaferiaProvince = 'https://prensa.jujuy.gob.ar/agenda/cultura-7-dias-agenda-actividades-jujuy-el-29-abril-n123399';
export const yalaferiaContact = 'https://www.yvera.gob.ar/calidad/distinguidos?rubro=Organismo+P%C3%BAblico&subprograma=Directrices+de+Gesti%C3%B3n+Ambiental';

interface FairCopy {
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
  calendar: string;
  nearby: string;
  sources: string;
  destinationSource: string;
  groundsSource: string;
  provinceSource: string;
  contactSource: string;
}

export const yalaferiaCopy: Record<Locale, FairCopy> = {
  es: {
    name: 'Feria del Pan Casero y Artesanías de Yala',
    title: 'Feria del Pan Casero de Yala: ubicación y visita',
    description: 'Encontrá el predio de la feria junto a El Refugio, consultá la próxima edición y prepará una parada para comprar pan casero y artesanías.',
    card: 'Pan casero y artesanías en el predio junto a El Refugio de Yala.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'En el Predio de Feria Artesanal de Yala se reúnen productores y artesanos locales. Es una parada junto a la Ruta Nacional 9, entre San Salvador de Jujuy y la Quebrada. Antes de desviarte, verificá si hay feria en la fecha de tu viaje.',
    photoAlt: 'Visitantes y banderines en el predio arbolado de la Feria del Pan Casero de Yala',
    photoNote: 'Foto del 8 de marzo de 2026, redimensionada',
    directions: 'Cómo encontrar el predio',
    approach: 'Buscá el Predio de Feria Artesanal junto al complejo El Refugio. Seguí el marcador de la feria y la señalización del acceso local desde la Ruta Nacional 9.',
    map: 'Abrir el predio de la feria en Google Maps',
    faq: 'Preguntas para preparar la visita',
    questions: [
      { question: '¿Qué día suele hacerse la feria?', answer: 'La feria local suele realizarse los domingos. Consultá la fecha y la hora en la agenda regional. Si todavía no figura tu fecha, preguntá a Turismo de Yala antes de salir.' },
      { question: '¿Tengo que entrar al camping para encontrarla?', answer: 'El predio artesanal está al lado de El Refugio. Usá la entrada señalizada para la feria. Si también querés usar las instalaciones del camping, consultá directamente al complejo.' },
      { question: '¿Qué se puede comprar en los puestos?', answer: 'La agenda menciona pan casero, productos regionales, plantas y artesanías. Si buscás algo concreto para llevar, preguntá al llegar qué trajeron los productores ese día.' },
      { question: '¿Hay música o baile en todas las ediciones?', answer: 'Algunas ediciones anuncian grupos de música y danza. Si te interesa un espectáculo, consultá el programa de ese domingo antes de organizar el horario de la parada.' },
      { question: '¿Puedo combinarla con las lagunas de Yala?', answer: 'Armá dos paradas. La feria está junto a la RN 9 y las lagunas se visitan dentro del Parque Provincial Potrero de Yala. Verificá el acceso al parque y reservá tiempo aparte para visitar la feria.' },
      { question: '¿La feria habitual y la Feria Nacional del Pan Casero son la misma cita?', answer: 'La guía regional presenta la feria local y la Feria Nacional como dos propuestas. Si buscás el encuentro nacional, confirmá su programa y sede en el anuncio de esa edición.' },
    ],
    calendar: 'Consultar la agenda regional',
    nearby: 'Otra parada en Yala',
    sources: 'Fuentes para la visita',
    destinationSource: 'Gran Jujuy 360°: guía de Yala',
    groundsSource: 'Boletín Oficial de Jujuy: predio de la feria',
    provinceSource: 'Gobierno de Jujuy: la feria en la agenda cultural',
    contactSource: 'Turismo de la Nación: contacto de la Comisión Municipal de Yala',
  },
  en: {
    name: 'Yala Homemade Bread and Crafts Fair',
    title: 'Yala Homemade Bread Fair: location and visit',
    description: 'Find the fairgrounds beside El Refugio and check the next date for a stop to buy homemade bread and local crafts.',
    card: 'Homemade bread and crafts at the fairgrounds beside El Refugio in Yala.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Local producers and artisans gather at the Yala craft fairgrounds. It is a stop off National Route 9 between San Salvador de Jujuy and the Quebrada. Check whether the fair is running on your travel date before making the detour.',
    photoAlt: 'Visitors and bunting among the trees at the Yala Homemade Bread Fair',
    photoNote: 'Photographed on 8 March 2026, resized',
    directions: 'Finding the fairgrounds',
    approach: 'Look for the Predio de Feria Artesanal next to the El Refugio complex. Use the fair’s map pin and follow the signs for local access off National Route 9.',
    map: 'Open the fairgrounds in Google Maps',
    faq: 'Planning your visit',
    questions: [
      { question: 'What day does the fair usually take place?', answer: 'The local fair usually takes place on Sundays. Check the date and time in the regional calendar. If your date is missing, ask the Yala tourism office before leaving.' },
      { question: 'Do I need to enter the campground to find it?', answer: 'The craft fairgrounds are next to El Refugio. Follow the signs to the fair entrance. Contact the campground directly if you also want to use its facilities.' },
      { question: 'What can I buy at the stalls?', answer: 'The calendar lists homemade bread, regional goods, plants and crafts. If you want something specific to take home, ask what the producers have brought that day.' },
      { question: 'Is there music or dancing every time?', answer: 'Some editions announce music and dance groups. If you want to see a performance, check that Sunday’s programme before deciding when to stop.' },
      { question: 'Can I combine it with a visit to the Yala lakes?', answer: 'Plan two stops. The fair is beside National Route 9 and the lakes are in Potrero de Yala Provincial Park. Check access to the park and set aside time to visit the fair separately.' },
      { question: 'Is the regular fair the same event as the National Homemade Bread Fair?', answer: 'The regional guide lists the local fair and the national event separately. If you are planning around the national event, check its own programme and venue.' },
    ],
    calendar: 'Check the regional events calendar',
    nearby: 'Another stop in Yala',
    sources: 'Visitor sources',
    destinationSource: 'Gran Jujuy 360°: Yala visitor guide',
    groundsSource: 'Jujuy Official Gazette: fairgrounds',
    provinceSource: 'Government of Jujuy: fair in the cultural calendar',
    contactSource: 'Argentina Tourism: contact details for the Yala municipal commission',
  },
  zh: {
    name: '亚拉家庭面包与手工艺集市',
    title: '亚拉家庭面包集市｜地点与到访安排',
    description: '查看亚拉集市在 El Refugio 旁的具体位置，查询活动日期，安排一站购买手工面包和当地手工艺品。',
    card: '亚拉 El Refugio 旁的手工面包与手工艺集市。',
    home: '首页',
    languages: '切换语言',
    intro: '亚拉的本地生产者和手艺人会到 Predio de Feria Artesanal 集市场地摆摊。场地在胡胡伊省会与山谷之间的国道 9 号旁，适合顺路停一站。出发前先查到访当天有没有集市。',
    photoAlt: '亚拉家庭面包集市树荫下的游客和彩旗',
    photoNote: '摄于 2026 年 3 月 8 日，已调整尺寸',
    directions: '怎么找集市场地',
    approach: '集市场地在 El Refugio 综合设施旁。从国道 9 号转入当地道路时，按下方集市定位和现场入口标识走。',
    map: '在 Google 地图中打开集市位置',
    faq: '到访前常见问题',
    questions: [
      { question: '集市通常哪天举办？', answer: '当地集市通常在周日。请查地区活动日历上的日期和开场时间。若日历还没有列出你的到访日期，出发前可问亚拉旅游部门。' },
      { question: '要进露营地才能找到集市吗？', answer: '集市场地就在 El Refugio 旁，按集市入口指示走即可。如果还想使用露营地的设施，请直接向露营地查询。' },
      { question: '摊位上一般能买到什么？', answer: '活动日历列出了手工面包、地方产品、植物和手工艺品。想买特定商品带走，可以到场问生产者当天带了什么。' },
      { question: '每次都有音乐或舞蹈表演吗？', answer: '部分场次会公布音乐和舞蹈团体的节目。若是专程来看表演，请按当天节目单安排停留时间。' },
      { question: '可以和亚拉湖区安排在同一天吗？', answer: '可以按两个停靠点来安排。集市在国道 9 号旁，湖区在亚拉波特雷罗省立公园内。先查入园条件，再给集市另留时间。' },
      { question: '平常的集市和全国手工面包节是同一个活动吗？', answer: '地区旅游指南分别列出当地集市和全国活动。专程去全国活动的话，请查该届的活动地点和节目。' },
    ],
    calendar: '查看地区活动日历',
    nearby: '亚拉的另一处停靠点',
    sources: '到访资料',
    destinationSource: 'Gran Jujuy 360° 的亚拉旅游指南',
    groundsSource: '胡胡伊官方公报的集市场地资料',
    provinceSource: '胡胡伊省政府文化日历中的集市',
    contactSource: '阿根廷国家旅游部门列出的亚拉市委员会联系方式',
  },
  it: {
    name: 'Fiera del pane fatto in casa e dell’artigianato di Yala',
    title: 'Fiera del pane fatto in casa di Yala: accesso e visita',
    description: 'Trova l’area della fiera accanto a El Refugio, controlla la prossima data e organizza una sosta per pane e artigianato locale.',
    card: 'Pane fatto in casa e artigianato nell’area fieristica accanto a El Refugio.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Produttori e artigiani locali si ritrovano nell’area fieristica di Yala. È una sosta lungo la Ruta Nacional 9 tra San Salvador de Jujuy e la Quebrada. Prima di fare la deviazione, controlla se la fiera è in programma il giorno del tuo viaggio.',
    photoAlt: 'Visitatori e bandierine tra gli alberi nell’area della fiera del pane di Yala',
    photoNote: 'Scatto dell’8 marzo 2026, ridimensionato',
    directions: 'Come trovare l’area fieristica',
    approach: 'Cerca il Predio de Feria Artesanal accanto al complesso El Refugio. Usa il segnaposto della fiera e segui le indicazioni per l’accesso locale dalla Ruta Nacional 9.',
    map: 'Apri l’area fieristica in Google Maps',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'In quale giorno si tiene di solito la fiera?', answer: 'La fiera locale si tiene di solito la domenica. Consulta la data e l’ora nel calendario regionale. Se la data che ti interessa non compare, chiedi all’ufficio turistico di Yala prima di partire.' },
      { question: 'Per trovarla devo entrare nel campeggio?', answer: 'L’area fieristica è accanto a El Refugio. Segui le indicazioni per l’ingresso della fiera. Se vuoi usare anche i servizi del campeggio, contatta direttamente il complesso.' },
      { question: 'Che cosa si compra ai banchi?', answer: 'Il calendario cita pane fatto in casa, prodotti regionali, piante e artigianato. Se cerchi qualcosa in particolare da portare a casa, chiedi che cosa hanno portato i produttori quel giorno.' },
      { question: 'Ci sono musica e balli a ogni edizione?', answer: 'Alcune edizioni annunciano gruppi musicali e di danza. Se vuoi assistere a uno spettacolo, controlla il programma di quella domenica prima di decidere quando fermarti.' },
      { question: 'Posso abbinare la fiera a una visita ai laghi di Yala?', answer: 'Prevedi due tappe. La fiera si trova sulla Ruta Nacional 9 e i laghi sono nel Parco provinciale Potrero de Yala. Verifica l’accesso al parco e lascia tempo anche per la fiera.' },
      { question: 'La fiera abituale coincide con la Feria Nacional del Pan Casero?', answer: 'La guida regionale presenta la fiera locale e quella nazionale come due appuntamenti distinti. Se ti interessa l’evento nazionale, controlla il programma e la sede di quella edizione.' },
    ],
    calendar: 'Consulta il calendario regionale',
    nearby: 'Un’altra sosta a Yala',
    sources: 'Fonti per la visita',
    destinationSource: 'Gran Jujuy 360°: guida di Yala',
    groundsSource: 'Bollettino ufficiale di Jujuy: area fieristica',
    provinceSource: 'Provincia di Jujuy: fiera nel calendario culturale',
    contactSource: 'Turismo nazionale argentino: contatti della commissione municipale di Yala',
  },
};
