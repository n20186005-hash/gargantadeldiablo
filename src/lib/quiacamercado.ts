import type { Locale } from '../i18n/config';

export const quiacamercadoSlug = 'mercado-municipal-la-quiaca';
export const quiacamercadoPhoto = '/nearby/mercado-municipal-la-quiaca.jpg';
export const quiacamercadoPhotoSource = 'https://commons.wikimedia.org/wiki/File:Mercado_Municipal_de_La_Quiaca_-_exterior.jpg';
export const quiacamercadoMap = 'https://www.google.com/maps/place/Mercado+Municipal/@-22.1031565,-65.5939123,796m/data=!3m2!1e3!4b1!4m6!3m5!1s0x9406a417e650ef75:0x7e662836199d504b!8m2!3d-22.1031565!4d-65.5939123!16s%2Fg%2F11hbbdm80w';
export const quiacamercadoContact = 'https://laquiaca.gob.ar/contacts/';
export const quiacamercadoCatalogue = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Sabores-con-Historia-Catalogo-Gastronomico.pdf#page=14';
export const quiacamercadoCityMap = 'https://laquiaca.gob.ar/wp-content/uploads/2024/05/mapa_turismo_2.jpg.pdf#page=1';
export const quiacamercadoGuide = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_PUNA_v5.pdf#page=107';
export const quiacamercadoNotice = 'https://laquiaca.gob.ar/areas-municipales-acompanaron-la-feria-de-ciencias-de-la-region-i-en-la-quiaca/';

interface MarketCopy {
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
  nearby: string;
  sources: string;
  catalogueSource: string;
  cityMapSource: string;
  guideSource: string;
  noticeSource: string;
}

export const quiacamercadoCopy: Record<Locale, MarketCopy> = {
  es: {
    name: 'Mercado Municipal de La Quiaca',
    title: 'Mercado Municipal de La Quiaca: ubicación y visita',
    description: 'Dónde queda el mercado de Pellegrini 73, cómo llegar desde la terminal y dónde consultar el horario de los puestos antes de la visita.',
    card: 'El mercado de piedra de Pellegrini 73, cerca de la terminal de La Quiaca.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La entrada del Mercado Municipal de La Quiaca está en Pellegrini 73. Bajo el reloj de la fachada se lee «Mercado Municipal». Si estás de paso por La Quiaca, puedes ver el edificio por fuera y recorrer los puestos que estén abiertos.',
    photoAlt: 'Fachada de piedra del Mercado Municipal de La Quiaca con un reloj sobre la entrada',
    photoNote: 'Foto del 28 de noviembre de 2017, redimensionada',
    directions: 'Cómo encontrar la entrada',
    approach: 'Ubica el número 2 en el plano de la ciudad. Si sales de la Terminal de Ómnibus, busca el número 5 en el mismo plano y orienta el recorrido hacia Pellegrini. El marcador de Google Maps lleva a la dirección Pellegrini 73.',
    map: 'Ver Pellegrini 73 en Google Maps',
    faq: 'Preguntas para preparar la visita',
    questions: [
      { question: '¿Cómo confirmo si habrá puestos abiertos?', answer: 'Pregunta al municipio por el mercado de Pellegrini 73 y menciona la fecha de tu visita. Si vas un feriado, confirma si el puesto que te interesa abre y cuándo cierra.' },
      { question: '¿Qué detalle del edificio vale la pena mirar?', answer: 'Desde la vereda se distinguen el arco de entrada y el reloj. El manual de turismo de Jujuy fecha el mercado en 1917 e identifica la piedra como material de una cantera del ferrocarril.' },
      { question: '¿Dónde puedo sacar efectivo cerca?', answer: 'El plano municipal marca el Banco Nación y su cajero con el número 3. Pregunta primero en el puesto qué medios de pago acepta.' },
      { question: '¿Es el mismo lugar que el predio de la Manka Fiesta?', answer: 'La Dirección de Turismo identifica por separado el mercado de Pellegrini y el predio de la fiesta. Si tu objetivo es la feria, consulta el anuncio de su próxima edición para ubicar el acceso.' },
      { question: '¿Qué hago si quiero probar algo regional?', answer: 'Recorre los puestos abiertos y pregunta qué se preparó ese día. El catálogo gastronómico provincial incluye el mercado como parada en La Quiaca y sirve para ubicar otras opciones en la misma ciudad.' },
      { question: '¿Qué puedo ver si tengo poco tiempo antes del ómnibus?', answer: 'Empieza por la fachada sobre Pellegrini. Si viajas con poco margen, consulta tu andén y la hora de embarque antes de alejarte de la terminal.' },
    ],
    contact: 'Consultar por el horario al municipio',
    nearby: 'Otro mercado de la región',
    sources: 'Fuentes para la visita',
    catalogueSource: 'Turismo de Jujuy: catálogo gastronómico y dirección del mercado',
    cityMapSource: 'Municipalidad de La Quiaca: plano de la ciudad',
    guideSource: 'Turismo de Jujuy: manual de la Puna y ficha del edificio',
    noticeSource: 'Municipalidad de La Quiaca: el mercado en el material turístico de 2026',
  },
  en: {
    name: 'La Quiaca Municipal Market',
    title: 'La Quiaca Municipal Market: location and visit',
    description: 'Find La Quiaca Municipal Market at Pellegrini 73, get your bearings from the bus station, and learn where to check stall hours before visiting.',
    card: 'The historic stone market at Pellegrini 73, near La Quiaca bus station.',
    home: 'Home',
    languages: 'Languages',
    intro: 'The entrance to La Quiaca Municipal Market is at Pellegrini 73. Look for the words “Mercado Municipal” below the clock on the stone façade. If you are passing through La Quiaca, you can see the building from the street and browse whichever stalls are open.',
    photoAlt: 'Stone façade of La Quiaca Municipal Market with a clock above the entrance',
    photoNote: 'Photographed on 28 November 2017, resized',
    directions: 'Finding the entrance',
    approach: 'Look for stop 2 on the city map. If you are coming from the bus station, find stop 5 on the same map and head toward Pellegrini. The Google Maps pin leads to the Pellegrini 73 address.',
    map: 'Open Pellegrini 73 in Google Maps',
    faq: 'Planning your visit',
    questions: [
      { question: 'How can I check whether stalls will be open?', answer: 'Ask the municipality about the market at Pellegrini 73 and give your date. On a public holiday, confirm whether the stall you want will open and when it closes.' },
      { question: 'What should I look for on the building?', answer: 'The arch over the entrance and the clock are visible from the pavement. Jujuy’s tourism guide dates the market to 1917 and identifies the stone as coming from a railway quarry.' },
      { question: 'Where can I get cash nearby?', answer: 'The city map labels the Banco Nación branch and its cash machine as stop 3. Ask the vendor which forms of payment they accept before you order.' },
      { question: 'Is this where the Manka Fiesta is held?', answer: 'The tourism office lists the market and the festival grounds as separate locations. If you are going to the fair, check the announcement for the next edition for entrance details.' },
      { question: 'How can I find something regional to eat?', answer: 'Walk past the open stalls and ask what has been made that day. The provincial food guide lists the market and can help you find other food stops in La Quiaca.' },
      { question: 'What can I see if I have a bus to catch?', answer: 'Start with the façade on Pellegrini. If time is tight, check your platform and boarding time before walking away from the station.' },
    ],
    contact: 'Ask the municipality about opening hours',
    nearby: 'Another market in the region',
    sources: 'Visitor sources',
    catalogueSource: 'Jujuy Tourism: food guide and market address',
    cityMapSource: 'La Quiaca Municipality: city map',
    guideSource: 'Jujuy Tourism: Puna guide and market building entry',
    noticeSource: 'La Quiaca Municipality: the market in its 2026 visitor materials',
  },
  zh: {
    name: '拉基亚卡市立市场',
    title: '拉基亚卡市立市场｜地址与参观指南',
    description: '拉基亚卡市立市场位于 Pellegrini 73。查看从长途汽车站怎么找入口，以及出发前如何向市府确认摊位营业时间。',
    card: '拉基亚卡长途汽车站附近的石砌市场，入口在 Pellegrini 73。',
    home: '首页',
    languages: '切换语言',
    intro: '拉基亚卡市立市场的入口在 Pellegrini 73。石砌正面的钟下写着「Mercado Municipal」。如果只是途经拉基亚卡，可以先在街边看建筑，再进去逛当天营业的摊位。',
    photoAlt: '拉基亚卡市立市场的石砌正面，入口上方有一座钟',
    photoNote: '摄于 2017 年 11 月 28 日，已调整尺寸',
    directions: '怎么找入口',
    approach: '市府街图上，市场是 2 号，长途汽车站是 5 号。从车站出来，沿街图往 Pellegrini 街走。Google 地图定位到 Pellegrini 73。',
    map: '在 Google 地图中查看 Pellegrini 73',
    faq: '参观前常见问题',
    questions: [
      { question: '怎么确认当天有没有摊位营业？', answer: '联系市府时，请提供 Pellegrini 73 和你的到访日期。节假日出发前，可以顺便问想去的摊位当天开不开、几点收摊。' },
      { question: '市场建筑有什么细节值得看？', answer: '站在人行道上就能看到入口拱门和钟。胡胡伊省旅游手册记载，市场建于 1917 年，石料来自铁路采石场。' },
      { question: '想取现金，附近哪里有 ATM？', answer: '市府街图的 3 号是 Banco Nación 银行及取款机。买东西或点餐前，先问摊主接受哪些支付方式。' },
      { question: 'Manka Fiesta 也在这里举办吗？', answer: '市旅游部门把市场和 Manka Fiesta 的活动场地列为两个地点。想逛节庆集市，可以查下一届活动公告里的入口。' },
      { question: '想尝点当地食物，到了先看什么？', answer: '先逛当天营业的摊位，再问摊主当天做了什么。省里的美食目录收录了这座市场，也可以用来找拉基亚卡市内的其他用餐地点。' },
      { question: '还要赶长途车，时间紧可以看什么？', answer: '先看 Pellegrini 街上的市场正面。行程紧的话，离开车站前先确认站台和上车时间。' },
    ],
    contact: '向拉基亚卡市府查询营业时间',
    nearby: '本地区的另一处市场',
    sources: '参观资料',
    catalogueSource: '胡胡伊省旅游部门的美食目录及市场地址',
    cityMapSource: '拉基亚卡市府街图',
    guideSource: '胡胡伊省旅游部门的普纳手册及市场建筑条目',
    noticeSource: '拉基亚卡市府 2026 年旅游宣传资料中的市场',
  },
  it: {
    name: 'Mercato municipale di La Quiaca',
    title: 'Mercato municipale di La Quiaca: indirizzo e visita',
    description: 'Come trovare il mercato di Pellegrini 73 dalla stazione degli autobus e a chi chiedere gli orari dei banchi prima di andarci.',
    card: 'Lo storico mercato in pietra di Pellegrini 73, vicino alla stazione degli autobus.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'L’ingresso del mercato municipale di La Quiaca si trova in Pellegrini 73. Sotto l’orologio della facciata si legge «Mercado Municipal». Se sei di passaggio in città, puoi vedere l’edificio dalla strada e curiosare tra i banchi aperti.',
    photoAlt: 'Facciata in pietra del mercato municipale di La Quiaca, con un orologio sopra l’ingresso',
    photoNote: 'Scatto del 28 novembre 2017, ridimensionato',
    directions: 'Come trovare l’ingresso',
    approach: 'Sulla mappa della città il mercato è il punto 2. Se parti dalla stazione degli autobus, cerca il punto 5 sulla stessa mappa e orientati verso Pellegrini. Il segnaposto di Google Maps indica il civico 73.',
    map: 'Apri Pellegrini 73 in Google Maps',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Come verifico se i banchi saranno aperti?', answer: 'Chiedi al Comune del mercato di Pellegrini 73 e indica il giorno della visita. Nei festivi, verifica se il banco che ti interessa apre e a che ora chiude.' },
      { question: 'Quali dettagli si vedono sulla facciata?', answer: 'Dal marciapiede puoi vedere l’arco dell’ingresso e l’orologio. Il manuale turistico di Jujuy data l’edificio al 1917 e indica che la pietra proveniva da una cava della ferrovia.' },
      { question: 'Dove posso prelevare contanti?', answer: 'La mappa comunale indica il Banco Nación e il suo sportello automatico al punto 3. Prima di ordinare, chiedi al venditore come puoi pagare.' },
      { question: 'La Manka Fiesta si tiene in questo mercato?', answer: 'L’ufficio del turismo presenta il mercato e l’area della festa come due luoghi distinti. Se vuoi visitare la fiera, consulta l’annuncio della prossima edizione per trovare l’ingresso.' },
      { question: 'Dove cerco qualcosa di tipico da assaggiare?', answer: 'Guarda i banchi aperti e chiedi che cosa hanno preparato quel giorno. Il catalogo gastronomico provinciale segnala il mercato e altre tappe dove mangiare a La Quiaca.' },
      { question: 'Che cosa posso vedere prima di riprendere l’autobus?', answer: 'Comincia dalla facciata su Pellegrini. Se hai poco tempo, verifica da dove parte il tuo autobus e a che ora inizia l’imbarco prima di allontanarti dalla stazione.' },
    ],
    contact: 'Chiedi gli orari al Comune',
    nearby: 'Un altro mercato della regione',
    sources: 'Fonti per la visita',
    catalogueSource: 'Turismo di Jujuy: catalogo gastronomico e indirizzo del mercato',
    cityMapSource: 'Comune di La Quiaca: mappa della città',
    guideSource: 'Turismo di Jujuy: guida alla Puna e scheda dell’edificio',
    noticeSource: 'Comune di La Quiaca: il mercato nel materiale turistico del 2026',
  },
};
