import type { Locale } from '../i18n/config';

export const lavalleSlug = 'museo-historico-juan-galo-lavalle';
export const lavallePhoto = '/nearby/museo-historico-juan-galo-lavalle.jpg';
export const lavalleHeritage = 'https://www.argentina.gob.ar/node/400297';
export const lavalleProvince = 'https://cultura.jujuy.gob.ar/museos/';
export const lavalleCity = 'https://turismo.sansalvadordejujuy.gob.ar/arte-y-cultura-museos-en-la-ciudad/';
export const lavalleAccess = 'https://revistas.ucse.edu.ar/index.php/difusiones/article/download/753/911?inline=1';
export const lavalleMap = 'https://www.google.com/maps/place/Museo+Historico+J.G.+Lavalle/@-24.1859118,-65.3031945,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b0f43d0b1c9bd:0x15d9f1750fe2441e!8m2!3d-24.1859118!4d-65.3031945!16s%2Fg%2F11bwkzvpgc';
export const lavalleEmail = 'museohistoricoprovincial@gmail.com';

interface MuseumCopy {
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
  questions: Record<'hours' | 'admission' | 'guides' | 'highlights' | 'access' | 'cabildo', {
    question: string;
    answer: string;
  }>;
  sources: string;
  provinceSource: string;
  citySource: string;
  heritageSource: string;
  accessSource: string;
}

export const lavalleCopy: Record<Locale, MuseumCopy> = {
  es: {
    name: 'Museo Histórico Provincial Juan Galo Lavalle',
    title: 'Museo Juan Galo Lavalle en Jujuy | Horarios y visita',
    description: 'Organizá tu visita al Museo Histórico Provincial Juan Galo Lavalle en San Salvador de Jujuy. Consultá la entrada, los horarios y qué ver.',
    card: 'Conocé una casona histórica de la capital jujeña y averiguá cuándo visitar sus salas.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'El Museo Histórico Provincial funciona en una casona del siglo XVIII en el centro de San Salvador de Jujuy. Allí murió Juan Galo Lavalle en 1841. La casa es Monumento Histórico Nacional y reúne siete salas sobre la historia regional.',
    photoAlt: 'Arcos blancos, piso de lajas y un farol en la galería interior del Museo Juan Galo Lavalle',
    photoNote: 'foto de la galería interior, redimensionada',
    directions: 'Cómo encontrar la entrada',
    approach: 'Buscá el 256 de la calle General Lavalle. La entrada está entre dos ventanas con rejas, en una fachada baja de tejas. El mapa abre la ficha del museo en el centro de San Salvador de Jujuy.',
    map: 'Abrir el mapa del Museo Juan Galo Lavalle',
    faq: 'Preguntas para organizar la visita',
    questions: {
      hours: {
        question: '¿Puedo ir un lunes o durante un feriado?',
        answer: 'La Secretaría de Cultura publica el cierre de los lunes. De martes a viernes figura de 8 a 19 h, y los sábados, domingos y feriados de 9 a 19 h. Si el feriado cae lunes, confirmá la apertura antes de ir.',
      },
      admission: {
        question: '¿Tengo que pagar entrada?',
        answer: 'La ficha provincial indica entrada gratuita, mientras que la guía municipal indica ingreso con cargo. Si el costo define tu visita, escribí al museo para confirmar la tarifa de ese día.',
      },
      guides: {
        question: '¿Cómo consulto por una visita guiada?',
        answer: 'Escribí al museo con la fecha, la cantidad de personas y el idioma que necesitás. Preguntá qué turnos hay y si hace falta reservar. Las visitas anunciadas para eventos especiales pueden tener otros horarios.',
      },
      highlights: {
        question: '¿Qué salas priorizo si tengo poco tiempo?',
        answer: 'Si querés conocer el episodio ocurrido en la casa, preguntá primero por la sala de las Guerras Civiles. Para seguir la historia de la independencia en Jujuy, buscá la sección del Éxodo Jujeño de 1812.',
      },
      access: {
        question: '¿Se puede entrar con silla de ruedas?',
        answer: 'Un estudio de accesibilidad patrimonial muestra una rampa desde la vereda al ingreso. Si necesitás un recorrido sin escalones, consultá al museo qué salas se pueden recorrer de ese modo y si hay un baño adaptado disponible.',
      },
      cabildo: {
        question: '¿Cuál conviene visitar, este museo o el Cabildo?',
        answer: 'Elegí esta casa museo para conocer la historia de Lavalle y ver una casona colonial por dentro. Si te interesan el antiguo cabildo y el recorrido audiovisual sobre la historia de Jujuy, andá al Cabildo, sobre la plaza Belgrano.',
      },
    },
    sources: 'Fuentes para la visita',
    provinceSource: 'Secretaría de Cultura de Jujuy, ficha del museo',
    citySource: 'Turismo Jujuy Ciudad, guía de museos',
    heritageSource: 'Patrimonio nacional, historia de la casona y sus salas',
    accessSource: 'Estudio de accesibilidad con una foto del ingreso (figura 5)',
  },
  en: {
    name: 'Juan Galo Lavalle Provincial History Museum',
    title: 'Juan Galo Lavalle Museum in Jujuy | Hours and Visitor Guide',
    description: 'Plan your visit to the Juan Galo Lavalle Museum in San Salvador de Jujuy. Check opening hours, admission and which galleries to see.',
    card: 'Visit a historic house in Jujuy’s capital and find out when its galleries are open.',
    home: 'Home',
    languages: 'Languages',
    intro: 'The provincial history museum occupies an eighteenth-century house in central San Salvador de Jujuy. Juan Galo Lavalle died here in 1841. Now a national historic monument, the house has seven galleries on the region’s history.',
    photoAlt: 'White arches, a stone floor and a hanging lantern in the Juan Galo Lavalle Museum’s interior gallery',
    photoNote: 'interior gallery photograph, resized',
    directions: 'Finding the entrance',
    approach: 'Go to 256 General Lavalle Street. The entrance is between two barred windows in a low, tiled-roof building. The map opens the museum’s pin in central San Salvador de Jujuy.',
    map: 'Open the Juan Galo Lavalle Museum map',
    faq: 'Planning your museum visit',
    questions: {
      hours: {
        question: 'Can I visit on a Monday or a public holiday?',
        answer: 'The provincial culture office lists Mondays as closed. Its regular hours are 8 a.m. to 7 p.m. Tuesday through Friday and 9 a.m. to 7 p.m. on Saturdays, Sundays and public holidays. If a holiday falls on a Monday, check with the museum before going.',
      },
      admission: {
        question: 'Should I budget for a ticket?',
        answer: 'The province lists free admission. The city tourism directory lists an admission charge. If that affects your plans, email the museum to confirm the admission policy for the day of your visit.',
      },
      guides: {
        question: 'How do I ask for a guided visit?',
        answer: 'Email the museum with your preferred date, group size and language. Ask which tours are available and whether you need to book. Times announced for special events may differ from the regular schedule.',
      },
      highlights: {
        question: 'Which galleries should I see if I’m short on time?',
        answer: 'Ask for the Civil Wars gallery if you want to understand what happened in the house. For the story of Jujuy during the struggle for independence, look for the section on the Jujuy Exodus of 1812.',
      },
      access: {
        question: 'Is there a wheelchair entrance?',
        answer: 'A heritage accessibility study shows a ramp from the sidewalk to the entrance. If you need a step-free visit, ask the museum which galleries you can reach that way and whether an accessible restroom is available.',
      },
      cabildo: {
        question: 'Should I visit this museum or the Cabildo?',
        answer: 'Choose this house museum to learn about Lavalle and see the inside of a colonial home. For the former town hall and an audiovisual account of Jujuy’s history, choose the Cabildo on Belgrano Square.',
      },
    },
    sources: 'Visitor information sources',
    provinceSource: 'Jujuy’s provincial culture office museum listing',
    citySource: 'Jujuy city tourism museum directory',
    heritageSource: 'National heritage listing for the house and galleries',
    accessSource: 'Accessibility study with a photo of the entrance (figure 5)',
  },
  zh: {
    name: '胡安·加洛·拉瓦列省立历史博物馆',
    title: '胡安·加洛·拉瓦列博物馆｜圣萨尔瓦多-德胡胡伊参观指南',
    description: '查找胡安·加洛·拉瓦列省立历史博物馆的入口和地图，了解开放时间、票务及值得先看的展厅。',
    card: '到胡胡伊省会参观一座殖民时期的老宅，先查展厅和开放时间。',
    home: '首页',
    languages: '语言',
    intro: '这座省立历史博物馆位于圣萨尔瓦多-德胡胡伊市中心的一栋 18 世纪宅邸。胡安·加洛·拉瓦列于 1841 年在此去世。宅邸现为国家历史古迹，设有七间介绍地区历史的展厅。',
    photoAlt: '拉瓦列博物馆室内连廊里的白色拱门、石板地面与吊灯',
    photoNote: '馆内连廊实照，已缩放',
    directions: '怎么找到入口',
    approach: '到 General Lavalle 街 256 号，找一栋有瓦顶的低层建筑。入口在两扇带铁栏杆的窗户之间，地图会直接打开博物馆的定位。',
    map: '打开拉瓦列博物馆地图',
    faq: '参观前常见问题',
    questions: {
      hours: {
        question: '周一或公共假日能参观吗？',
        answer: '省文化厅公布周一闭馆。周二至周五开放时间为 8:00–19:00，周六、周日和公共假日为 9:00–19:00。公共假日恰逢周一时，出发前先向馆方确认。',
      },
      admission: {
        question: '需要买票吗？',
        answer: '省文化厅的馆方目录列为免费，市旅游局的目录则列为收费。如果票价会影响行程，可先发邮件请馆方确认到访当天的票务安排。',
      },
      guides: {
        question: '怎样询问导览场次？',
        answer: '给馆方发邮件时写明想参观的日期、人数和所需语种，并询问有哪些场次、是否须预约。特别活动公布的导览时间可能与平日不同。',
      },
      highlights: {
        question: '时间有限，应该先看哪些展厅？',
        answer: '想了解拉瓦列在这栋宅邸的经历，可以先问内战展厅在哪里。想了解胡胡伊在独立战争中的角色，可以找 1812 年胡胡伊人口大撤离的展区。',
      },
      access: {
        question: '轮椅可以从哪里进馆？',
        answer: '一项历史建筑无障碍研究的照片显示，人行道与入口之间有坡道。如需全程无台阶，先向馆方确认哪些展厅可这样到达，以及当天是否有可用的无障碍卫生间。',
      },
      cabildo: {
        question: '这座博物馆和历史市政厅，选哪一个？',
        answer: '想了解拉瓦列、看看殖民时期住宅的内部，可选这座宅邸博物馆。想看旧市政厅建筑，并通过视听展览了解胡胡伊历史，可去贝尔格拉诺广场的历史市政厅。',
      },
    },
    sources: '参观信息来源',
    provinceSource: '胡胡伊省文化厅博物馆目录',
    citySource: '圣萨尔瓦多-德胡胡伊市旅游局博物馆目录',
    heritageSource: '国家遗产档案中的宅邸与展厅介绍',
    accessSource: '附入口实照的无障碍研究（图 5）',
  },
  it: {
    name: 'Museo storico provinciale Juan Galo Lavalle',
    title: 'Museo Juan Galo Lavalle a Jujuy | Orari e visita',
    description: 'Organizza la visita al museo Juan Galo Lavalle a San Salvador de Jujuy. Verifica ingresso, orari e sale da vedere.',
    card: 'Visita una dimora storica nel capoluogo di Jujuy e scopri quando sono aperte le sale.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Il museo storico provinciale occupa una dimora del Settecento nel centro di San Salvador de Jujuy. Qui morì Juan Galo Lavalle nel 1841. La casa, oggi monumento storico nazionale, ospita sette sale dedicate alla storia della regione.',
    photoAlt: 'Archi bianchi, pavimento in pietra e lanterna nella galleria interna del museo Juan Galo Lavalle',
    photoNote: 'foto della galleria interna, ridimensionata',
    directions: 'Come trovare l’ingresso',
    approach: 'Vai al numero 256 di via General Lavalle. La porta è tra due finestre con inferriate, nella facciata bassa con tetto di tegole. La mappa apre la posizione del museo nel centro di San Salvador de Jujuy.',
    map: 'Apri la mappa del museo Juan Galo Lavalle',
    faq: 'Domande per organizzare la visita',
    questions: {
      hours: {
        question: 'Si può visitare il lunedì o nei giorni festivi?',
        answer: 'La Segreteria provinciale per la cultura indica la chiusura del lunedì. Gli orari ordinari sono dalle 8 alle 19 da martedì a venerdì e dalle 9 alle 19 il sabato, la domenica e nei festivi. Se il festivo cade di lunedì, verifica l’apertura prima di andare.',
      },
      admission: {
        question: 'L’ingresso è a pagamento?',
        answer: 'La scheda della provincia indica l’ingresso gratuito, mentre la guida turistica comunale lo indica a pagamento. Se il prezzo incide sui tuoi programmi, scrivi al museo per sapere quali condizioni valgono per il giorno della visita.',
      },
      guides: {
        question: 'Come posso chiedere una visita guidata?',
        answer: 'Scrivi al museo indicando il giorno, il numero di persone e la lingua che ti serve. Chiedi quali turni sono disponibili e se occorre prenotare. Gli orari delle visite per eventi speciali possono variare.',
      },
      highlights: {
        question: 'Quali sale vedere se ho poco tempo?',
        answer: 'Chiedi della sala delle Guerre civili per capire che cosa accadde nella casa. Se ti interessa il ruolo di Jujuy nella lotta per l’indipendenza, cerca la sezione sull’Esodo di Jujuy del 1812.',
      },
      access: {
        question: 'Si può entrare con una sedia a rotelle?',
        answer: 'Uno studio sull’accessibilità degli edifici storici mostra una rampa dal marciapiede all’ingresso. Se ti serve un percorso senza gradini, chiedi al museo quali sale puoi raggiungere in questo modo e se è disponibile un bagno accessibile.',
      },
      cabildo: {
        question: 'Meglio questo museo o il Cabildo?',
        answer: 'Scegli questa casa museo per conoscere la storia di Lavalle e vedere l’interno di una dimora coloniale. Se ti interessano l’antico municipio e il percorso audiovisivo sulla storia di Jujuy, visita il Cabildo in piazza Belgrano.',
      },
    },
    sources: 'Fonti per la visita',
    provinceSource: 'Scheda del museo della Segreteria per la cultura di Jujuy',
    citySource: 'Guida ai musei del turismo comunale di Jujuy',
    heritageSource: 'Scheda nazionale sulla storia della casa e delle sale',
    accessSource: 'Studio sull’accessibilità con una foto dell’ingresso (figura 5)',
  },
};
