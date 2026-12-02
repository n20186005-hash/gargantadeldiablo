import type { Locale } from '../i18n/config';

export const caspalaSlug = 'caspala-jujuy';
export const caspalaPhoto = '/nearby/caspala-jujuy.jpg';
export const caspalaPhotoSource = 'https://www.argentina.gob.ar/sites/default/files/q_caspala_trc_ph_w_reinaga_1viajaxarg.jpg';
export const caspalaMap = 'https://www.google.com/maps/place/Caspal%C3%A1,+Jujuy/@-23.3639582,-65.0921082,789m/data=!3m2!1e3!4b1!4m6!3m5!1s0x9404d8e5bb4081c5:0xf52fb7b4e8f0925c!8m2!3d-23.3634721!4d-65.0923094!16s%2Fg%2F120mhz85';
export const caspalaTourism = 'https://www.argentina.gob.ar/jefatura/turismo/best-tourism-villages-argentina/caspala-jujuy';
export const caspalaCatalogue = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Catalogo-TRC-Rutas-73-y-83.pdf#page=127';
export const caspalaDocumentary = 'https://www.argentina.gob.ar/noticias/caspala-patrimonio-cultural-y-resistencia';

interface VillageCopy {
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
  nearby: string;
  sources: string;
  tourismSource: string;
  catalogueSource: string;
  documentarySource: string;
}

export const caspalaCopy: Record<Locale, VillageCopy> = {
  es: {
    name: 'Caspalá',
    title: 'Caspalá, Jujuy: cómo llegar y recorrer el pueblo',
    description: 'Prepará una visita a pie a Caspalá, conocé la tradición de los rebozos bordados y coordiná el viaje desde Humahuaca.',
    card: 'Recorré las calles empedradas de Caspalá y consultá cómo coordinar una visita con artesanas locales.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'Caspalá es un pueblo del departamento Valle Grande, rodeado de cerros. Sus calles empedradas y casas de adobe se pueden ver a pie. En la comunidad Kolla se transmite el oficio de hilar, tejer y bordar rebozos y otras prendas.',
    photoAlt: 'Mujeres de Caspalá de espaldas, con rebozos de flores bordadas, frente a los cerros',
    photoNote: 'Foto de noviembre de 2021',
    directions: 'Cómo llegar a Caspalá',
    approach: 'Desde Humahuaca, consultá por el acceso de la Ruta Provincial 73 y el último tramo hacia Caspalá. El mapa marca el pueblo, a unos 3.100 metros de altura, según el catálogo provincial. Confirmá el estado del camino de ida y vuelta antes de salir.',
    map: 'Abrir el mapa del pueblo',
    faq: 'Preguntas para preparar la visita',
    questions: [
      { question: '¿Cuánto tiempo lleva el viaje desde Humahuaca?', answer: 'Turismo nacional calcula unas seis horas para unos 115 km de camino de montaña. Tomalo como referencia: consultá los tramos habilitados y el tiempo de regreso para tu fecha antes de definir el itinerario.' },
      { question: '¿Es posible viajar sin auto?', answer: 'El catálogo provincial indica que salen combis de la terminal de Humahuaca. Antes de viajar, confirmá en la terminal qué días hay servicio y cómo reservar el regreso desde Caspalá.' },
      { question: '¿Qué puedo ver en un paseo corto por el pueblo?', answer: 'Caminá por las calles públicas para ver los empedrados, las casas de adobe y los techos tradicionales. Las calles son angostas y tienen pendiente: avanzá despacio, con calzado que agarre bien.' },
      { question: '¿Cómo puedo conocer el trabajo de las bordadoras?', answer: 'Consultá por una visita acordada con artesanas locales para conocer el bordado de los rebozos, mantos que suelen llevar flores de colores. Pedí permiso antes de fotografiar a las personas o entrar en un taller.' },
      { question: '¿Qué conviene organizar si me quedo a dormir?', answer: 'Turismo nacional menciona alojamiento en casas de familia. Coordiná la llegada, las comidas y la forma de pago con tus anfitriones. El catálogo provincial advierte que la señal de telefonía es limitada, así que guardá los datos sin conexión.' },
      { question: '¿Puedo salir a caminar hacia las cascadas desde el pueblo?', answer: 'El catálogo provincial describe el circuito Casa Mocha–Antiguito como una salida con guía local. Si te interesa, acordá el recorrido y preguntá por el caudal y el estado del camino. Para una visita corta podés quedarte en las calles del pueblo.' },
    ],
    nearby: 'Otra parada en el departamento Valle Grande',
    sources: 'Fuentes para preparar el viaje',
    tourismSource: 'Turismo nacional: Caspalá',
    catalogueSource: 'Turismo Jujuy: catálogo de las rutas 73 y 83, acceso al pueblo',
    documentarySource: 'Museo Nacional Terry: documental con testimonios de la comunidad',
  },
  en: {
    name: 'Caspalá',
    title: 'Caspalá, Jujuy: getting there and walking around the village',
    description: 'Plan a walk through Caspalá, learn about local embroidered shawls and arrange the journey from Humahuaca.',
    card: 'Walk Caspalá’s cobbled streets and find out how to arrange a visit with local embroiderers.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Caspalá is a village surrounded by hills in the department of Valle Grande. Its cobbled streets and adobe houses can be seen on foot. The Kolla community passes down the skills of spinning, weaving and embroidering shawls and other garments.',
    photoAlt: 'Women from Caspalá seen from behind, wearing floral embroidered shawls against the hills',
    photoNote: 'Photographed in November 2021',
    directions: 'Getting to Caspalá',
    approach: 'From Humahuaca, ask about Provincial Route 73 and the final stretch to Caspalá. The map marks the village, which the provincial catalogue places at about 3,100 metres. Confirm road conditions in both directions before setting off.',
    map: 'Open the village map',
    faq: 'Planning your visit',
    questions: [
      { question: 'How long does the journey from Humahuaca take?', answer: 'Argentina’s national tourism site estimates about six hours for roughly 115 km of mountain roads. Treat that as a guide and check which sections are open and how long the return will take on your dates.' },
      { question: 'Can I make the trip without a car?', answer: 'The provincial catalogue lists minibuses from Humahuaca’s bus terminal. Before travelling, check with the terminal which days they run and how to arrange a seat back from Caspalá.' },
      { question: 'What can I see on a short walk in the village?', answer: 'Walk the public streets to see the cobblestones, adobe houses and traditional roofs. The lanes are narrow and sloped, so take your time and wear shoes with good grip.' },
      { question: 'How can I learn about the local embroidery?', answer: 'Ask about arranging a visit with local embroiderers to learn how they decorate rebozos, shawls often stitched with colourful flowers. Ask permission before photographing people or entering a workshop.' },
      { question: 'What should I arrange for an overnight stay?', answer: 'Argentina’s tourism site lists family-run accommodation. Agree on arrival, meals and payment with your hosts. The provincial catalogue notes limited phone reception, so save the details offline.' },
      { question: 'Can I walk out to the waterfalls from the village?', answer: 'The provincial catalogue describes the Casa Mocha–Antiguito outing with a local guide. If you want to go, agree on the route and ask about water levels and path conditions. For a shorter visit, stay within the village streets.' },
    ],
    nearby: 'Another stop in the Valle Grande department',
    sources: 'Sources for planning the trip',
    tourismSource: 'Argentina’s tourism office: Caspalá',
    catalogueSource: 'Jujuy Tourism: Routes 73 and 83 catalogue, village access',
    documentarySource: 'Museo Nacional Terry: documentary with community accounts',
  },
  zh: {
    name: '卡斯帕拉村',
    title: '胡胡伊卡斯帕拉村｜交通、步行与刺绣体验',
    description: '了解如何从胡马瓦卡往返卡斯帕拉村，在村中步行，并提前联系当地刺绣手艺人。',
    card: '步行看卡斯帕拉村的石铺街道，了解如何预约当地刺绣体验。',
    home: '首页',
    languages: '语言',
    intro: '卡斯帕拉位于胡胡伊省大谷地县，四周是山。从村里的石铺街道可以步行欣赏土坯房。当地科利亚社区世代传承纺线、织布和刺绣手艺，披肩是常见作品。',
    photoAlt: '山间的卡斯帕拉妇女背影，披着绣有彩色花朵的披肩',
    photoNote: '拍摄于 2021 年 11 月',
    directions: '怎么到卡斯帕拉村',
    approach: '从胡马瓦卡出发，先问清 73 号省道及最后一段进村路的情况。地图标记的是村落。省旅游目录记载，村庄海拔约 3,100 米。出发前确认往返路况。',
    map: '打开村落地图',
    faq: '出行常见问题',
    questions: [
      { question: '从胡马瓦卡过去要多久？', answer: '阿根廷国家旅游资料给出的参考是约 115 公里山路、约六小时。请结合出行日期，确认哪些路段可通行，以及返程要预留多久。' },
      { question: '不开车能到吗？', answer: '省旅游目录列有从胡马瓦卡客运站出发的小巴。出发前先问客运站哪些日期有车，以及从卡斯帕拉返程如何订座。' },
      { question: '在村内短走一圈能看什么？', answer: '沿公共街道可看石铺路面、土坯房和传统屋顶。村内道路窄且有坡，适合放慢脚步，穿防滑鞋。' },
      { question: '怎么了解当地的刺绣手艺？', answer: '可提前询问能否拜访当地手艺人，了解她们如何在称为 rebozo 的披肩上绣彩色花朵。拍摄人物或进入工坊前，先征得同意。' },
      { question: '打算留宿，哪些事要提前约好？', answer: '国家旅游资料列有家庭住宿。请先和房东约好抵达时间、用餐和付款方式。省旅游目录提示当地手机信号有限，建议离线保存联络方式。' },
      { question: '能从村里步行去看瀑布吗？', answer: '省旅游目录把 Casa Mocha–Antiguito 列为当地向导带领的路线。想去就先和向导确认路线、河水水位和路况。时间有限时，可只在村里步行。' },
    ],
    nearby: '大谷地县的另一处到访点',
    sources: '出行信息来源',
    tourismSource: '阿根廷国家旅游部门｜卡斯帕拉',
    catalogueSource: '胡胡伊旅游部门｜73 与 83 号省道旅游目录及进村方式',
    documentarySource: '特里国家博物馆｜社区居民讲述的纪录片',
  },
  it: {
    name: 'Caspalá',
    title: 'Caspalá, Jujuy: come arrivare e visitare il paese a piedi',
    description: 'Organizza una passeggiata a Caspalá, scopri gli scialli ricamati e prepara il viaggio da Humahuaca.',
    card: 'Passeggia per le vie acciottolate di Caspalá e scopri come concordare una visita con le ricamatrici del paese.',
    home: 'Pagina iniziale',
    languages: 'Lingue',
    intro: 'Caspalá è un paese del dipartimento di Valle Grande, circondato dalle montagne. Si possono vedere a piedi le sue vie acciottolate e le case in adobe. Nella comunità Kolla si tramanda l’arte di filare, tessere e ricamare scialli e altri capi.',
    photoAlt: 'Donne di Caspalá di spalle con scialli a fiori ricamati, davanti alle montagne',
    photoNote: 'Foto di novembre 2021',
    directions: 'Come arrivare a Caspalá',
    approach: 'Da Humahuaca, informati sulla Ruta Provincial 73 e sull’ultimo tratto verso Caspalá. Il punto sulla mappa indica il paese, che secondo il catalogo provinciale si trova a circa 3.100 metri. Verifica la viabilità all’andata e al ritorno prima di partire.',
    map: 'Apri la mappa del paese',
    faq: 'Come organizzare la visita',
    questions: [
      { question: 'Quanto dura il viaggio da Humahuaca?', answer: 'L’ente nazionale del turismo indica circa sei ore per 115 km di strada di montagna. È un riferimento: verifica i tratti percorribili e calcola il tempo per il ritorno in base alla data del viaggio.' },
      { question: 'Si può arrivare senza auto?', answer: 'Il catalogo provinciale indica minibus in partenza dall’autostazione di Humahuaca. Prima di partire verifica in autostazione in quali giorni circolano e come prenotare il rientro da Caspalá.' },
      { question: 'Che cosa si vede in una breve passeggiata in paese?', answer: 'Percorri le vie pubbliche per vedere il selciato, le case in adobe e i tetti tradizionali. Le strade sono strette e in pendenza: cammina con calma e usa scarpe con una buona aderenza.' },
      { question: 'Come si può conoscere il lavoro delle ricamatrici?', answer: 'Chiedi se puoi concordare una visita con le artigiane del posto per vedere come ricamano i rebozos, scialli spesso decorati con fiori colorati. Chiedi il permesso prima di fotografare le persone o entrare in un laboratorio.' },
      { question: 'Che cosa sistemo prima di fermarmi una notte?', answer: 'L’ente nazionale del turismo indica alloggi presso famiglie. Concorda arrivo, pasti e pagamento con chi ti ospita. Il catalogo provinciale segnala una copertura telefonica limitata: salva i dettagli offline.' },
      { question: 'Si può andare a piedi fino alle cascate?', answer: 'Il catalogo provinciale descrive Casa Mocha–Antiguito come un’escursione con guida locale. Concorda l’itinerario e chiedi informazioni sul livello dell’acqua e sul sentiero. Per una visita breve puoi restare nelle vie del paese.' },
    ],
    nearby: 'Un’altra tappa nel dipartimento di Valle Grande',
    sources: 'Fonti per preparare il viaggio',
    tourismSource: 'Ente nazionale del turismo: Caspalá',
    catalogueSource: 'Turismo Jujuy: catalogo delle strade 73 e 83, accesso al paese',
    documentarySource: 'Museo Nacional Terry: documentario con testimonianze della comunità',
  },
};
