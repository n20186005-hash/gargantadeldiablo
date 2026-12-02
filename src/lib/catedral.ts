import type { Locale } from '../i18n/config';

export const catedralSlug = 'catedral-santisimo-salvador-de-jujuy';
export const catedralPhoto = '/nearby/catedral-santisimo-salvador-de-jujuy.jpg';
export const catedralPhotoSource = 'https://commons.wikimedia.org/wiki/File:Catedral_de_la_ciudad_de_San_Salvador_de_Jujuy.jpg';
export const catedralDiocese = 'https://obispadodejujuy.org.ar/parroquias';
export const catedralHeritage = 'https://www.argentina.gob.ar/capital-humano/cultura/monumentos/catedral-de-jujuy';
export const catedralPulpit = 'https://turismo.sansalvadordejujuy.gob.ar/identidad-pulpito-iglesia-catedral/';
export const catedralTour = 'https://turismo.sansalvadordejujuy.gob.ar/recorridos-free-tour/';
export const catedralBooking = 'https://forms.gle/WRrLJwd2eJtenHmz9';
export const catedralContact = 'tel:+543884235333';
export const catedralMap = 'https://www.google.com/maps/place/Cathedral+Basilica+of+the+Holy+Saviour,+San+Salvador+de+Jujuy/@-24.1854922,-65.3004421,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b0f43085e74e7:0x6da6af73e1cf619a!8m2!3d-24.1854922!4d-65.3004421!16s%2Fg%2F121ngm9b';

interface CatedralCopy {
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
  booking: string;
  nearby: string;
  sources: string;
  dioceseSource: string;
  heritageSource: string;
  pulpitSource: string;
  tourSource: string;
}

export const catedralCopy: Record<Locale, CatedralCopy> = {
  es: {
    name: 'Catedral Basílica del Santísimo Salvador de Jujuy',
    title: 'Catedral de Jujuy | Entrada, horarios de misa y púlpito',
    description: 'Ubicá la entrada de la Catedral de Jujuy, consultá el horario de misa y conocé el púlpito barroco y los detalles de la fachada.',
    card: 'Encontrá la Catedral frente a la plaza y consultá cómo ver el púlpito barroco.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La Catedral Basílica del Santísimo Salvador reúne una nave colonial, un púlpito barroco y una fachada italianizante de fines del siglo XIX. Sigue siendo un templo en uso.',
    photoAlt: 'Fachada y torre de la Catedral de Jujuy vistas desde la esquina de Belgrano y Sarmiento',
    photoNote: 'foto de 2021, redimensionada',
    directions: 'Cómo ubicar la entrada',
    approach: 'El Obispado indica Belgrano 556. En la esquina con Sarmiento, frente a la plaza Belgrano, buscá la entrada del templo bajo la torre central. El mapa lleva a la catedral.',
    map: 'Ver la Catedral de Jujuy en Google Maps',
    faq: 'Preguntas para organizar la visita',
    questions: [
      { question: '¿Cuál es el horario habitual de misa?', answer: 'El Obispado publica misas a las 8 y a las 20 todos los días, con celebraciones adicionales los domingos a las 10 y a las 11. Confirmá el horario con la parroquia si vas en feriado o durante una festividad.' },
      { question: '¿A quién consulto para entrar a ver el templo fuera de misa?', answer: 'Llamá a la secretaría parroquial para preguntar cuándo se puede recorrer la nave el día que pensás ir. El Obispado publica atención de lunes a viernes de 10:30 a 12 y de 18:30 a 20:30. Es el horario de la secretaría.' },
      { question: '¿Qué puedo mirar desde la vereda si el templo está cerrado?', answer: 'Desde la esquina de Belgrano y Sarmiento podés ver la torre central y la balaustrada. Desde el lado de la plaza se aprecia el conjunto de la fachada y sus columnas de estilo corintio.' },
      { question: '¿Qué detalles busco en el púlpito barroco?', answer: 'Si podés recorrer la nave, mirá la madera tallada y dorada del púlpito. Distinguí la tribuna, la escalera con baranda y el tornavoz que la cubre. Turismo municipal muestra fotografías de estas piezas para preparar la visita.' },
      { question: '¿Dónde está la capilla de la patrona de Jujuy?', answer: 'La ficha nacional ubica la capilla de la Virgen del Rosario de Río Blanco y Paypaya en el muro sur de la catedral. Si querés acercarte, preguntá en la parroquia si ese sector está disponible para la visita.' },
      { question: '¿La catedral forma parte del recorrido histórico gratuito?', answer: 'Sí, figura en el circuito del centro histórico. Reservá el recorrido municipal y seguí las indicaciones de la confirmación. Si querés ver el interior, preguntá al guía si podrá entrar en tu fecha.' },
    ],
    contact: 'Llamar a la secretaría de la Catedral',
    booking: 'Reservar el recorrido histórico municipal',
    nearby: 'Otros lugares del centro histórico',
    sources: 'Información oficial',
    dioceseSource: 'Obispado de Jujuy · Horarios y contacto',
    heritageSource: 'Patrimonio nacional · Catedral de Jujuy',
    pulpitSource: 'Turismo municipal · Detalles del púlpito',
    tourSource: 'Turismo municipal · Recorrido histórico',
  },
  en: {
    name: 'Cathedral Basilica of the Holy Saviour, Jujuy',
    title: 'Jujuy Cathedral | Entrance, Mass times and Baroque pulpit',
    description: 'Find the entrance to Jujuy Cathedral, check Mass times and look for the Baroque pulpit and the details of the façade.',
    card: 'Find the cathedral opposite the square and check how to see its Baroque pulpit.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Jujuy Cathedral has a colonial nave, a Baroque pulpit and a late 19th-century Italianate façade. It remains an active church.',
    photoAlt: 'Façade and bell tower of Jujuy Cathedral from the corner of Belgrano and Sarmiento',
    photoNote: 'photo taken in 2021, resized',
    directions: 'Finding the entrance',
    approach: 'The diocese lists Belgrano 556. At the corner of Sarmiento, across from Plaza Belgrano, look for the church entrance below the central tower. The map pin marks the cathedral.',
    map: 'Find Jujuy Cathedral on Google Maps',
    faq: 'Questions to plan your visit',
    questions: [
      { question: 'What are the regular Mass times?', answer: 'The diocese lists Mass at 8 am and 8 pm every day, with additional Sunday services at 10 am and 11 am. Check with the parish if your visit falls on a public holiday or religious festival.' },
      { question: 'Who can tell me when to visit outside Mass?', answer: 'Call the parish office and ask when the nave can be visited on your date. The diocese lists office hours Monday to Friday from 10:30 am to noon and 6:30 to 8:30 pm.' },
      { question: 'What can I see from the pavement if the church is closed?', answer: 'Look for the central tower and balustrade from the corner of Belgrano and Sarmiento. From the square side you can take in the façade and its Corinthian-style columns.' },
      { question: 'What details should I look for on the Baroque pulpit?', answer: 'If the nave is open to visitors, look for the carved, gilded wood of the pulpit. Pick out the preaching platform, the stair with its railing and the canopy overhead. The city tourism page has detail photographs.' },
      { question: 'Where is the chapel of Jujuy’s patron saint?', answer: 'The national heritage entry locates the chapel of Our Lady of the Rosary of Río Blanco and Paypaya in the cathedral’s south wall. Ask the parish whether visitors can approach that part of the church.' },
      { question: 'Does the free historic walking tour include the cathedral?', answer: 'Yes, it is a stop on the city’s historic route. Use the municipal booking form and follow the confirmation instructions. Ask the guide whether the group can go inside on the day of your visit.' },
    ],
    contact: 'Call the cathedral parish office',
    booking: 'Book the city’s historic walking tour',
    nearby: 'Other stops in the historic centre',
    sources: 'Official visitor information',
    dioceseSource: 'Diocese of Jujuy · Mass times and contact',
    heritageSource: 'National heritage · Jujuy Cathedral',
    pulpitSource: 'City tourism · Details of the pulpit',
    tourSource: 'City tourism · Historic walking tour',
  },
  zh: {
    name: '胡胡伊至圣救主主教座堂',
    title: '胡胡伊至圣救主主教座堂｜入口、弥撒与巴洛克讲坛',
    description: '查看胡胡伊至圣救主主教座堂的入口和弥撒时间，了解如何参观巴洛克讲坛、立面与小堂。',
    card: '找到广场对面的主教座堂，查询如何参观巴洛克讲坛。',
    home: '首页',
    languages: '语言',
    intro: '胡胡伊至圣救主主教座堂仍用于宗教礼仪。建筑保留殖民时期的中殿和巴洛克讲坛，正面的意大利式立面建于 19 世纪末。',
    photoAlt: '从 Belgrano 与 Sarmiento 街交会处远望主教座堂立面和钟楼',
    photoNote: '摄于 2021 年，已调整尺寸',
    directions: '如何找到座堂入口',
    approach: '教区公布的地址是 Belgrano 556 号。到 Belgrano 街与 Sarmiento 街交会处，从贝尔格拉诺广场对面找座堂中央钟楼下方的入口。地图标记指向座堂。',
    map: '在 Google 地图上查看胡胡伊主教座堂',
    faq: '行前常见问题',
    questions: [
      { question: '平常什么时候举行弥撒？', answer: '教区公布每天 08:00 和 20:00 举行弥撒，周日另有 10:00 和 11:00 两场。如果遇到节日或宗教庆典，请向堂区确认当天安排。' },
      { question: '想在弥撒以外进堂参观，可以问谁？', answer: '请致电堂区秘书处，询问到访当天何时能参观中殿。教区公布的秘书处服务时段为周一至周五 10:30–12:00 和 18:30–20:30。' },
      { question: '如果座堂关门，从街上可以看什么？', answer: '从 Belgrano 和 Sarmiento 街角可看中央钟楼和栏杆。从广场一侧往座堂看，可看到整座正立面和科林斯式柱饰。' },
      { question: '巴洛克讲坛有哪些细节值得看？', answer: '如果中殿开放，可看讲坛镀金木雕、带扶手的楼梯和顶部的华盖。市旅游局页面有这些部位的照片，行前可以先看。' },
      { question: '胡胡伊主保圣母的小堂在哪里？', answer: '国家文化遗产资料将里奥布兰科和派帕亚玫瑰圣母小堂标在座堂南墙一侧。想走近观看，可先询问堂区该区域当天是否开放。' },
      { question: '免费老城区导览经过座堂吗？', answer: '市政府的老城区导览把座堂列为一站。可通过官方表单预约，按确认通知集合。如果想参观内部，请问导游当天是否可以入内。' },
    ],
    contact: '致电主教座堂秘书处',
    booking: '预约市政府老城区徒步导览',
    nearby: '老城区的其他参观点',
    sources: '官方参观资料',
    dioceseSource: '胡胡伊教区 · 弥撒时段与联系方式',
    heritageSource: '国家文化遗产 · 胡胡伊主教座堂',
    pulpitSource: '市旅游局 · 讲坛细节',
    tourSource: '市旅游局 · 老城区导览',
  },
  it: {
    name: 'Cattedrale del Santissimo Salvatore, Jujuy',
    title: 'Cattedrale di Jujuy | Ingresso, messe e pulpito barocco',
    description: 'Trova l’ingresso della cattedrale di Jujuy, verifica gli orari delle messe e scopri i dettagli del pulpito barocco e della facciata.',
    card: 'Trova la cattedrale di fronte alla piazza e scopri come vedere il pulpito barocco.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'La cattedrale di Jujuy conserva una navata coloniale e un pulpito barocco. La facciata di gusto italiano risale alla fine dell’Ottocento. La chiesa è tuttora in uso.',
    photoAlt: 'Facciata e campanile della cattedrale di Jujuy dall’angolo tra Belgrano e Sarmiento',
    photoNote: 'foto del 2021, ridimensionata',
    directions: 'Come trovare l’ingresso',
    approach: 'La diocesi indica l’indirizzo Belgrano 556. All’angolo con Sarmiento, di fronte a Plaza Belgrano, cerca l’ingresso della chiesa sotto il campanile centrale. Il punto sulla mappa indica la cattedrale.',
    map: 'Vedi la cattedrale di Jujuy su Google Maps',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Quali sono gli orari abituali delle messe?', answer: 'La diocesi indica messe tutti i giorni alle 8 e alle 20, con altre due celebrazioni la domenica alle 10 e alle 11. Nei giorni festivi o durante una ricorrenza religiosa, verifica l’orario con la parrocchia.' },
      { question: 'A chi chiedo quando visitare la chiesa fuori dalla messa?', answer: 'Chiama la segreteria parrocchiale per sapere quando si può visitare la navata nella data che ti interessa. La diocesi indica per la segreteria gli orari feriali dal lunedì al venerdì, dalle 10:30 alle 12 e dalle 18:30 alle 20:30.' },
      { question: 'Che cosa si vede dalla strada quando la chiesa è chiusa?', answer: 'Dall’angolo tra Belgrano e Sarmiento si vedono il campanile centrale e la balaustra. Dal lato della piazza si può osservare l’insieme della facciata con le colonne di stile corinzio.' },
      { question: 'Quali particolari cercare sul pulpito barocco?', answer: 'Se la navata è aperta al pubblico, osserva il legno intagliato e dorato. Riconosci la tribuna, la scala con ringhiera e il baldacchino sovrastante. La pagina del turismo comunale mostra le fotografie dei particolari.' },
      { question: 'Dove si trova la cappella della patrona di Jujuy?', answer: 'La scheda del patrimonio nazionale colloca la cappella della Madonna del Rosario di Río Blanco e Paypaya lungo la parete sud della cattedrale. Chiedi in parrocchia se quel settore è accessibile il giorno della visita.' },
      { question: 'La cattedrale è una tappa della visita guidata gratuita?', answer: 'Sì, è una tappa della passeggiata comunale nel centro storico. Chiedi un posto tramite il modulo e segui le indicazioni della conferma. Se ti interessa l’interno, chiedi alla guida se il gruppo potrà entrare quel giorno.' },
    ],
    contact: 'Chiama la segreteria della cattedrale',
    booking: 'Prenota la visita guidata del centro storico',
    nearby: 'Altre tappe nel centro storico',
    sources: 'Informazioni ufficiali per la visita',
    dioceseSource: 'Diocesi di Jujuy · Orari delle messe e contatti',
    heritageSource: 'Patrimonio nazionale · Cattedrale di Jujuy',
    pulpitSource: 'Ufficio turistico comunale · Particolari del pulpito',
    tourSource: 'Ufficio turistico comunale · Visita del centro storico',
  },
};
