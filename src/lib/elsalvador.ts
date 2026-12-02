import type { Locale } from '../i18n/config';

export const cemeterySlug = 'cementerio-el-salvador-jujuy';
export const cemeteryPhoto = '/nearby/cementerio-el-salvador-jujuy.jpg';
export const cemeteryPhotoSource = 'https://commons.wikimedia.org/wiki/File:ALMITA_SIBILA.jpg';
export const cemeteryTour = 'https://turismo.sansalvadordejujuy.gob.ar/recorridos-free-tour/';
export const cemeteryBooking = 'https://forms.gle/eAkatUgf8dzRvfLe8';
export const cemeteryHeritage = 'https://www.sansalvadordejujuy.gob.ar/vacaciones-de-invierno-el-municipio-invita-a-descubrir-la-ciudad-con-guiados-turisticos-gratuitos/';
export const cemeteryContact = 'tel:+543884694133';
export const cemeteryMap = 'https://www.google.com/maps/place/El+Salvador+Cemetery/@-24.1882259,-65.2908195,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b0f596fb2d41b:0xcf41059f29d2baf2!8m2!3d-24.1882259!4d-65.2908195!16s%2Fg%2F1tfstzgs';

interface CemeteryCopy {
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
  contact: string;
  nearby: string;
  sources: string;
  tourSource: string;
  heritageSource: string;
}

export const cemeteryCopy: Record<Locale, CemeteryCopy> = {
  es: {
    name: 'Cementerio El Salvador, Jujuy',
    title: 'Cementerio El Salvador, Jujuy | Visita guiada y acceso',
    description: 'Ubicá el acceso al Cementerio El Salvador en San Salvador de Jujuy y reservá el recorrido municipal de historia y arte funerario.',
    card: 'Recorré el patrimonio funerario de la capital con el guiado municipal.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'El Cementerio El Salvador sigue en uso en San Salvador de Jujuy. El recorrido patrimonial municipal se detiene en su arquitectura funeraria y en las historias de las personas sepultadas allí.',
    photoAlt: 'Flores y placas conmemorativas en la tumba de Visitación Sibila, en el Cementerio El Salvador',
    photoNote: 'detalle recortado de una foto de 2022',
    directions: 'Cómo encontrar el acceso',
    approach: 'Turismo municipal fija el punto de encuentro en el acceso al cementerio, en avenida Italia esquina Ítalo Palanca. El mapa ubica el Cementerio El Salvador sobre avenida Italia. Para el guiado, seguí el punto de encuentro de tu confirmación.',
    map: 'Ver el Cementerio El Salvador en Google Maps',
    faq: 'Preguntas para organizar la visita',
    questions: [
      { question: '¿En qué horarios sale el guiado?', answer: 'El formulario municipal publica salidas de lunes a viernes a las 10 y a las 17. Usá esos horarios para elegir una opción y esperá la confirmación de tu fecha antes de salir.' },
      { question: '¿Hay que pagar o pedir un lugar?', answer: 'Turismo municipal presenta el recorrido como gratuito. Pedí un lugar mediante el formulario del cementerio y revisá WhatsApp para recibir el comprobante y las indicaciones que anuncia el municipio.' },
      { question: '¿Qué se ve durante el recorrido?', answer: 'El municipio describe una caminata por mausoleos históricos, vitrales, esculturas y sepulturas de figuras de Jujuy. La visita también aborda la devoción popular en torno a las almitas, a quienes algunas personas dejan flores o placas.' },
      { question: '¿Puedo ir por mi cuenta fuera del horario del guiado?', answer: 'Los horarios del formulario corresponden al recorrido de turismo. Si vas por tu cuenta, llamá antes para preguntar por el ingreso general en la fecha elegida, en especial si es feriado.' },
      { question: '¿Qué conviene llevar y cómo me comporto allí?', answer: 'El municipio pide calzado cómodo y una actitud respetuosa. Caminá sin bloquear el paso, bajá la voz cerca de quienes visitan una sepultura y dejá las flores y ofrendas en su lugar.' },
      { question: '¿Cómo consulto si el recorrido es accesible para mí?', answer: 'Antes de reservar, llamá a Turismo municipal y explicá qué necesitás. Preguntá por desniveles, superficies y la posibilidad de un trayecto más corto desde el acceso si caminar el circuito completo te resulta difícil.' },
    ],
    booking: 'Pedir lugar en el guiado del Cementerio El Salvador',
    contact: 'Llamar a Turismo municipal por el recorrido',
    nearby: 'Otro paseo con guiado municipal',
    sources: 'Información oficial para la visita',
    tourSource: 'Turismo municipal · Guiado del Cementerio El Salvador',
    heritageSource: 'Municipalidad · Descripción del recorrido y recomendaciones',
  },
  en: {
    name: 'El Salvador Cemetery, Jujuy',
    title: 'El Salvador Cemetery, Jujuy | Guided tour and entrance',
    description: 'Find the entrance to El Salvador Cemetery in San Salvador de Jujuy and book the city’s guided tour of its history and funerary art.',
    card: 'Explore the city’s funerary heritage on the municipal walking tour.',
    home: 'Home',
    languages: 'Languages',
    intro: 'El Salvador is an active cemetery in San Salvador de Jujuy. The city’s heritage walk explores its funerary architecture and the stories of people buried there.',
    photoAlt: 'Flowers and commemorative plaques at Visitación Sibila’s grave in El Salvador Cemetery',
    photoNote: 'cropped detail from a 2022 photo',
    directions: 'Finding the entrance',
    approach: 'City tourism lists the cemetery entrance at Avenida Italia and Ítalo Palanca as the meeting point. The map places El Salvador Cemetery on Avenida Italia. For a guided walk, follow the meeting instructions in your confirmation.',
    map: 'Find El Salvador Cemetery on Google Maps',
    faq: 'Questions to plan your visit',
    questions: [
      { question: 'When does the guided walk run?', answer: 'The city’s booking form lists weekday departures at 10 am and 5 pm. Choose a time and wait for confirmation for that date before setting out.' },
      { question: 'Is there a fee, and how do I get a place?', answer: 'The city lists the walk as free. Request a place using the cemetery tour form, then check WhatsApp for the voucher and instructions mentioned by the city.' },
      { question: 'What can I see on the tour?', answer: 'The city describes a walk past historic mausoleums, stained glass, sculptures and graves of notable people from Jujuy. The tour also discusses local devotion to the almitas, at whose graves some visitors leave flowers or plaques.' },
      { question: 'Can I visit on my own outside tour hours?', answer: 'The booking form gives guided tour times. If you plan to go on your own, call ahead and ask about general visitor access for your date, especially on a public holiday.' },
      { question: 'What should I wear, and how should I behave?', answer: 'The city asks visitors to wear comfortable shoes and behave respectfully. Keep paths clear, speak quietly around people visiting graves and leave flowers and offerings where they are.' },
      { question: 'How can I check whether the walk is accessible for me?', answer: 'Call city tourism before booking and describe what you need. Ask about steps and path surfaces, or about a shorter route from the entrance if the full walk would be difficult for you.' },
    ],
    booking: 'Request a place on the cemetery tour',
    contact: 'Call city tourism about the cemetery tour',
    nearby: 'Another city-guided walk',
    sources: 'Official visitor information',
    tourSource: 'City tourism · El Salvador Cemetery tour',
    heritageSource: 'City government · Tour description and advice',
  },
  zh: {
    name: '胡胡伊萨尔瓦多公墓',
    title: '胡胡伊萨尔瓦多公墓｜历史导览、入口与预约',
    description: '找准圣萨尔瓦多德胡胡伊萨尔瓦多公墓的集合点，预约市政府的墓园历史与丧葬艺术导览。',
    card: '参加市政府徒步导览，了解胡胡伊省会的墓园建筑与地方历史。',
    home: '首页',
    languages: '语言',
    intro: '萨尔瓦多公墓是圣萨尔瓦多德胡胡伊仍在使用的墓园。市政府组织的历史导览介绍墓园建筑，以及安葬于此的人物故事。',
    photoAlt: '萨尔瓦多公墓内 Visitación Sibila 墓前的纪念牌和花束',
    photoNote: '2022 年照片的裁切细节',
    directions: '如何找到墓园入口',
    approach: '市旅游局公布的集合点是意大利大道（Av. Italia）与 Ítalo Palanca 街交会处的墓园入口。地图标出意大利大道上的萨尔瓦多公墓。参加导览时，请以预约确认发来的集合说明为准。',
    map: '在 Google 地图上查看萨尔瓦多公墓',
    faq: '行前常见问题',
    questions: [
      { question: '导览什么时候出发？', answer: '市政府预约表单列出周一至周五 10:00 和 17:00 两个时段。选好场次后，请等到收到当天的确认再出发。' },
      { question: '导览收费吗，怎么预约？', answer: '市旅游局将这项导览列为免费。请通过墓园导览表单申请名额，并留意 WhatsApp 上的确认凭证和集合说明。' },
      { question: '导览会看到哪些内容？', answer: '市政府介绍的路线涉及历史陵墓、彩绘玻璃、雕塑和胡胡伊人物的墓葬，也会讲到当地人献花、留纪念牌的民间悼念传统。' },
      { question: '导览时间以外可以自行前往吗？', answer: '预约表单的时间是导览出发时间。如果计划自行参观，请先致电询问到访当天的一般开放安排，节假日尤其值得提前核实。' },
      { question: '参观时穿什么，有哪些礼节？', answer: '市政府建议穿好走的鞋，参观时保持尊重。请给祭扫者让路，在墓前降低音量，并把花束和供品留在原处。' },
      { question: '如何确认步行路线适合我？', answer: '预约前可致电市旅游局说明行动需求，询问沿途是否有台阶、路面是否平整，以及能否从入口走较短的路线。' },
    ],
    booking: '预约萨尔瓦多公墓导览',
    contact: '致电市旅游局咨询公墓导览',
    nearby: '另一项市政府导览',
    sources: '官方参观资料',
    tourSource: '市旅游局 · 萨尔瓦多公墓导览',
    heritageSource: '市政府 · 导览内容和参观提示',
  },
  it: {
    name: 'Cimitero El Salvador, Jujuy',
    title: 'Cimitero El Salvador, Jujuy | Visita guidata e ingresso',
    description: 'Trova l’ingresso del cimitero El Salvador a San Salvador de Jujuy e prenota la passeggiata comunale dedicata alla storia e all’arte funeraria.',
    card: 'Scopri il patrimonio funerario della città con la visita guidata comunale.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'El Salvador è un cimitero tuttora in uso a San Salvador de Jujuy. La visita comunale racconta l’architettura funeraria e le vicende delle persone sepolte qui.',
    photoAlt: 'Fiori e targhe commemorative sulla tomba di Visitación Sibila nel cimitero El Salvador',
    photoNote: 'dettaglio ritagliato da una foto del 2022',
    directions: 'Dove si trova l’ingresso',
    approach: 'Il punto di ritrovo indicato dall’ufficio turistico è all’ingresso del cimitero, all’incrocio tra Avenida Italia e Ítalo Palanca. La mappa colloca il cimitero su Avenida Italia. Per la visita guidata, segui le indicazioni ricevute con la conferma.',
    map: 'Vedi il cimitero El Salvador su Google Maps',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Quando parte la visita guidata?', answer: 'Il modulo comunale indica partenze dal lunedì al venerdì alle 10 e alle 17. Scegli l’orario e aspetta la conferma per quella data prima di partire.' },
      { question: 'Si paga e come si prenota?', answer: 'L’ufficio turistico comunale presenta la visita come gratuita. Chiedi un posto nel modulo dedicato e controlla su WhatsApp l’arrivo del voucher e delle indicazioni.' },
      { question: 'Che cosa si vede durante la visita?', answer: 'Il Comune descrive una passeggiata tra mausolei storici, vetrate, sculture e sepolture di personaggi di Jujuy. Il percorso racconta anche la devozione popolare per le almitas, sulle cui tombe alcune persone lasciano fiori e targhe.' },
      { question: 'Posso andare da solo fuori dall’orario della visita guidata?', answer: 'Gli orari nel modulo sono quelli delle partenze. Se vuoi andare per conto tuo, chiama prima per informarti sull’accesso al cimitero nella data scelta, soprattutto se è un giorno festivo.' },
      { question: 'Quali scarpe indossare e come comportarsi?', answer: 'Il Comune raccomanda scarpe comode e un comportamento rispettoso. Lascia liberi i passaggi, parla a bassa voce vicino a chi visita le tombe e lascia al loro posto fiori e offerte.' },
      { question: 'Come verifico se il percorso è adatto alle mie esigenze?', answer: 'Prima di prenotare, chiama l’ufficio turistico e spiega che cosa ti serve. Chiedi se ci sono gradini o superfici irregolari e se si può seguire un percorso più breve dall’ingresso.' },
    ],
    booking: 'Chiedi un posto per la visita del cimitero',
    contact: 'Chiama l’ufficio turistico per il percorso',
    nearby: 'Un’altra visita guidata comunale',
    sources: 'Informazioni ufficiali per la visita',
    tourSource: 'Ufficio turistico comunale · Visita del cimitero El Salvador',
    heritageSource: 'Comune · Descrizione del percorso e indicazioni',
  },
};
