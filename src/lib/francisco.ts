import type { Locale } from '../i18n/config';

export const franciscoSlug = 'complejo-san-francisco-jujuy';
export const franciscoPhoto = '/nearby/complejo-san-francisco-jujuy.jpg';
export const franciscoHeritage = 'https://www.argentina.gob.ar/node/400292';
export const franciscoOrder = 'https://franciscanos.org.ar/presencia/san-salvador-de-jujuy/';
export const franciscoCity = 'https://turismo.sansalvadordejujuy.gob.ar/arte-y-cultura-museos-en-la-ciudad/';
export const franciscoEvents = 'https://culturayturismo.jujuy.gob.ar/2026/10/29/13138/';
export const franciscoChurchMap = 'https://www.google.com/maps/place/Bas%C3%ADlica+de+San+Francisco/data=!4m6!3m5!1s0x941b0f43d2af951f:0xb9abf898bd5de9e9!8m2!3d-24.1850131!4d-65.3021839!16s%2Fg%2F1vd72dqy';
export const franciscoMuseumMap = 'https://www.google.com/maps/place/Museo+de+Arte+Sacro+Franciscano/data=!4m7!3m6!1s0x941b0f42323c8f27:0xf8c1e353bd2ae2c5!8m2!3d-24.1852497!4d-65.3021272!16s%2Fg%2F11c3k50w4v!19sChIJJ488MkIPG5QRxeIqvVPjwfg';
export const franciscoPhone = { display: '+54 388 423 3434', href: 'tel:+543884233434' };

interface FranciscoCopy {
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
  churchMap: string;
  museumMap: string;
  faq: string;
  questions: { question: string; answer: string }[];
  contact: string;
  nearby: string;
  sources: string;
  orderSource: string;
  citySource: string;
  heritageSource: string;
  eventsSource: string;
}

export const franciscoCopy: Record<Locale, FranciscoCopy> = {
  es: {
    name: 'Complejo San Francisco de Jujuy',
    title: 'Complejo San Francisco de Jujuy | Basílica y Museo de Arte Sacro',
    description: 'Ubicá los accesos de la Basílica San Francisco y el Museo de Arte Sacro en San Salvador de Jujuy. Consultá horarios, entrada y visitas.',
    card: 'Visitá la basílica y el Museo de Arte Sacro franciscano en el centro de la capital.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'En pleno centro de San Salvador de Jujuy, la Basílica San Francisco y el Museo de Arte Sacro forman parte del mismo conjunto franciscano. La iglesia y el convento fueron declarados Monumento Histórico Nacional en 2009.',
    photoAlt: 'Campanario con reloj, estatua y ventanas de arco en la fachada de la Basílica San Francisco de Jujuy',
    photoNote: 'foto de la basílica, redimensionada',
    directions: 'Por dónde entrar',
    approach: 'Para el templo, buscá la esquina de General Lavalle y Belgrano. Para el museo, usá el acceso de General Belgrano 677. Los dos puntos del mapa corresponden al mismo conjunto.',
    churchMap: 'Ver el mapa de la Basílica San Francisco',
    museumMap: 'Ver el mapa del Museo de Arte Sacro',
    faq: 'Preguntas para organizar la visita',
    questions: [
      {
        question: '¿Puedo recorrer el museo al mediodía?',
        answer: 'El horario publicado para el museo es de lunes a viernes de 10 a 13 y de 17 a 20. Si llegás entre las 13 y las 17, podés ver la fachada desde la calle y volver al museo al comienzo del turno de la tarde.',
      },
      {
        question: '¿Cuánto cuesta entrar al museo?',
        answer: 'La guía municipal indica que el museo cobra entrada. Llamá al complejo para preguntar la tarifa vigente y cómo se paga. Si viajás en feriado, también podés confirmar si se mantiene el horario habitual.',
      },
      {
        question: '¿Puedo entrar a la basílica si hay misa?',
        answer: 'Si querés apreciar el interior con calma, consultá a la comunidad franciscana por los horarios de culto y elegí un momento entre celebraciones. Los horarios del museo corresponden solamente a sus salas.',
      },
      {
        question: '¿Por dónde empiezo si me interesa el arte colonial?',
        answer: 'En el museo, preguntá por la pintura de la escuela cusqueña y las tallas religiosas. Si también vas a entrar al templo, mirá hacia el crucero para distinguir la cúpula octogonal.',
      },
      {
        question: '¿Qué acceso conviene si uso silla de ruedas?',
        answer: 'La guía municipal señala que el museo es accesible. Consultá por el ingreso de Belgrano 677 y preguntá qué salas se pueden recorrer sin escalones. Si querés entrar a la basílica, averiguá por su acceso por separado.',
      },
      {
        question: '¿Cómo organizo un recorrido en grupo?',
        answer: 'Llamá al complejo con el día, la cantidad de personas y el idioma que necesitás. Preguntá si ofrecen una visita guiada para ese grupo y qué espacios incluye el recorrido.',
      },
    ],
    contact: 'Teléfono del complejo franciscano',
    nearby: 'Otra visita histórica a pie por el centro',
    sources: 'Fuentes para la visita',
    orderSource: 'Orden Franciscana, contactos del convento y de la basílica',
    citySource: 'Turismo Jujuy Ciudad, horarios y acceso al museo',
    heritageSource: 'Patrimonio nacional, historia y arquitectura del conjunto',
    eventsSource: 'Provincia de Jujuy, agenda cultural en la basílica',
  },
  en: {
    name: 'San Francisco Complex, Jujuy',
    title: 'San Francisco in Jujuy | Basilica and Sacred Art Museum',
    description: 'Find the separate entrances to the San Francisco Basilica and Sacred Art Museum in San Salvador de Jujuy. Check opening hours and plan a visit.',
    card: 'Visit the Franciscan basilica and Sacred Art Museum in central San Salvador de Jujuy.',
    home: 'Home',
    languages: 'Languages',
    intro: 'In central San Salvador de Jujuy, the San Francisco Basilica and the Sacred Art Museum share a Franciscan complex. The church and convent were designated a national historic monument in 2009.',
    photoAlt: 'Clock tower, statue and arched windows above the entrance of San Francisco Basilica in Jujuy',
    photoNote: 'basilica photograph, resized',
    directions: 'Which entrance to use',
    approach: 'For the church, head to the corner of General Lavalle and Belgrano. For the museum, use the entrance at 677 General Belgrano. Both map pins mark parts of the same complex.',
    churchMap: 'Open the San Francisco Basilica map',
    museumMap: 'Open the Sacred Art Museum map',
    faq: 'Planning your visit',
    questions: [
      {
        question: 'Can I visit the museum in the early afternoon?',
        answer: 'Published museum hours are Monday through Friday from 10 a.m. to 1 p.m. and 5 to 8 p.m. If you get there between 1 and 5, you can see the basilica’s facade from the street and return when the afternoon session starts.',
      },
      {
        question: 'How much is admission to the museum?',
        answer: 'The city tourism directory lists a museum admission charge. Call the complex to ask the current rate and how to pay. If you are visiting on a public holiday, confirm whether regular hours apply.',
      },
      {
        question: 'Can I visit the basilica during Mass?',
        answer: 'If you want time to look around the interior, ask the Franciscan community about service times and plan to come between services. The museum’s published hours apply to its galleries.',
      },
      {
        question: 'Where should I start if I’m interested in colonial art?',
        answer: 'At the museum, ask about the Cusco school paintings and carved religious figures. If you also visit the church, look up where the nave meets the transept to see the eight-sided dome.',
      },
      {
        question: 'Which entrance should I use with a wheelchair?',
        answer: 'The city tourism guide lists the museum as accessible. Ask about the entrance at 677 Belgrano and which galleries have step-free access. If you plan to visit the basilica too, check its entrance separately.',
      },
      {
        question: 'How can I arrange a group tour?',
        answer: 'Call the complex with your preferred date, group size and language. Ask whether they can arrange a guided visit and which spaces it would cover.',
      },
    ],
    contact: 'Call the Franciscan complex',
    nearby: 'Another historic stop within walking distance',
    sources: 'Visitor information sources',
    orderSource: 'Franciscan Order, convent and basilica contacts',
    citySource: 'Jujuy City Tourism, museum hours and access',
    heritageSource: 'National heritage listing for the complex',
    eventsSource: 'Jujuy Province cultural program at the basilica',
  },
  zh: {
    name: '胡胡伊圣方济各堂与圣艺博物馆',
    title: '胡胡伊圣方济各堂与圣艺博物馆｜入口与参观指南',
    description: '查找圣萨尔瓦多-德胡胡伊的圣方济各堂和圣艺博物馆各自的入口，了解开放时段、票务和无障碍信息。',
    card: '到胡胡伊省会市中心参观圣方济各堂和方济各会圣艺博物馆。',
    home: '首页',
    languages: '语言',
    intro: '圣方济各堂与圣艺博物馆位于圣萨尔瓦多-德胡胡伊市中心，同属一个方济各会建筑群。教堂和修道院于 2009 年被列为阿根廷国家历史古迹。',
    photoAlt: '胡胡伊圣方济各堂正立面上的钟楼、雕像和拱形窗',
    photoNote: '教堂实照，已缩放',
    directions: '分别从哪里进',
    approach: '去教堂，到 General Lavalle 街与 Belgrano 街的交叉口。去博物馆，从 General Belgrano 街 677 号进入。两个地图定位都在同一建筑群内。',
    churchMap: '打开圣方济各堂地图',
    museumMap: '打开圣艺博物馆地图',
    faq: '参观前常见问题',
    questions: [
      {
        question: '下午早些时候能进博物馆吗？',
        answer: '博物馆公布的开放时段为周一至周五 10:00–13:00、17:00–20:00。若在 13:00 至 17:00 之间抵达，可以先在街上看教堂立面，傍晚开馆后再去博物馆。',
      },
      {
        question: '圣艺博物馆门票多少钱？',
        answer: '市旅游局目录列为收费。出发前可打电话问馆方当天的票价和付款方式。如果碰上公共假日，也可以一并确认是否按平常时段开放。',
      },
      {
        question: '弥撒期间适合进教堂参观吗？',
        answer: '如果想慢慢看教堂内部，可先向方济各会确认礼拜时间，在两场活动之间到访。博物馆的开放时段只适用于展厅。',
      },
      {
        question: '对殖民时期艺术感兴趣，先看什么？',
        answer: '进博物馆后，可以先询问库斯科画派作品和宗教木雕的位置。若也去教堂，可在中殿与横翼相交处抬头看八角形穹顶。',
      },
      {
        question: '使用轮椅，应该走哪个入口？',
        answer: '市旅游指南把博物馆列为无障碍场所。可先向馆方确认 Belgrano 街 677 号入口怎么走，以及哪些展厅可无台阶到达。如也想进教堂，可另外确认教堂入口的条件。',
      },
      {
        question: '多人同行怎样安排导览？',
        answer: '致电馆方时说明希望参观的日期、人数和所需语种，再问当天能否安排团体导览、路线会经过哪些空间。',
      },
    ],
    contact: '方济各会建筑群联系电话',
    nearby: '从这里步行可到的另一处历史景点',
    sources: '参观信息来源',
    orderSource: '方济各会公布的修道院与教堂联系方式',
    citySource: '胡胡伊市旅游局的博物馆开放与入场信息',
    heritageSource: '阿根廷国家遗产档案中的建筑史',
    eventsSource: '胡胡伊省的教堂文化活动公告',
  },
  it: {
    name: 'Complesso di San Francesco a Jujuy',
    title: 'San Francesco a Jujuy | Basilica e Museo di Arte Sacra',
    description: 'Trova gli ingressi della Basilica di San Francesco e del Museo di Arte Sacra a San Salvador de Jujuy. Consulta orari e modalità di visita.',
    card: 'Visita la basilica francescana e il Museo di Arte Sacra nel centro del capoluogo.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Nel centro di San Salvador de Jujuy, la Basilica di San Francesco e il Museo di Arte Sacra fanno parte dello stesso complesso francescano. La chiesa e il convento sono stati dichiarati monumento storico nazionale nel 2009.',
    photoAlt: 'Campanile con orologio, statua e finestre ad arco sulla facciata della basilica di San Francesco a Jujuy',
    photoNote: 'foto della basilica, ridimensionata',
    directions: 'Da dove entrare',
    approach: 'Per la chiesa, vai all’incrocio fra General Lavalle e Belgrano. Per il museo, usa l’ingresso al numero 677 di General Belgrano. I due punti sulla mappa appartengono allo stesso complesso.',
    churchMap: 'Apri la mappa della Basilica di San Francesco',
    museumMap: 'Apri la mappa del Museo di Arte Sacra',
    faq: 'Domande per organizzare la visita',
    questions: [
      {
        question: 'Posso visitare il museo nel primo pomeriggio?',
        answer: 'Gli orari pubblicati sono dal lunedì al venerdì dalle 10 alle 13 e dalle 17 alle 20. Se arrivi tra le 13 e le 17, puoi osservare la facciata dalla strada e tornare alla riapertura pomeridiana del museo.',
      },
      {
        question: 'Quanto costa il biglietto del museo?',
        answer: 'La guida turistica comunale indica che l’ingresso è a pagamento. Chiama il complesso per sapere il prezzo del giorno e come pagare. Nei festivi puoi anche chiedere se valgono gli orari ordinari.',
      },
      {
        question: 'Posso visitare la basilica durante la messa?',
        answer: 'Per osservare l’interno con calma, chiedi alla comunità francescana gli orari delle funzioni e scegli un momento tra le celebrazioni. Gli orari del museo valgono per le sale espositive.',
      },
      {
        question: 'Da dove cominciare se mi interessa l’arte coloniale?',
        answer: 'Al museo chiedi dei dipinti della scuola di Cusco e delle sculture lignee a tema religioso. Se entri anche in basilica, guarda in alto all’incrocio tra navata e transetto per vedere la cupola ottagonale.',
      },
      {
        question: 'Quale ingresso usare con la sedia a rotelle?',
        answer: 'La guida del Comune indica il museo come accessibile. Chiedi dell’ingresso in via Belgrano 677 e di quali sale sono raggiungibili senza gradini. Per la basilica, informati separatamente sul suo accesso.',
      },
      {
        question: 'Come organizzo una visita di gruppo?',
        answer: 'Chiama il complesso e indica la data, il numero di persone e la lingua richiesta. Chiedi se è possibile organizzare una visita guidata e quali spazi comprende.',
      },
    ],
    contact: 'Telefono del complesso francescano',
    nearby: 'Un’altra tappa storica raggiungibile a piedi',
    sources: 'Fonti per la visita',
    orderSource: 'Ordine francescano, contatti del convento e della basilica',
    citySource: 'Turismo comunale di Jujuy, orari e accesso al museo',
    heritageSource: 'Scheda nazionale sul complesso e la sua architettura',
    eventsSource: 'Provincia di Jujuy, programma culturale della basilica',
  },
};
