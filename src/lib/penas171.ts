import type { Locale } from '../i18n/config';

export const penas171Slug = 'penas-blancas-humahuaca';
export const penas171Photo = '/nearby/penas-blancas-humahuaca.jpg';
export const penas171PhotoSource = "https://commons.wikimedia.org/wiki/File:Las_Pe%C3%B1as_Blancas,_Humaguaca,_Jujuy,_Argentina,_Arco_circunhorinzontal.jpg";
export const penas171Map = "https://es.wikiloc.com/rutas-senderismo/humahuaca-penas-blancas-y-alrededores-121836386";
export const penas171Route = "https://turismo-hca.com/circuitos/";
export const penas171Province = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf#page=128";
export const penas171Operator = "https://casadejujuy.jujuy.gob.ar/2020/09/25/serie-a-jujuy-siempre-se-vuelve-cap-15/";

interface StationCopy {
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
  nearby: string;
  nearbyName: string;
  sources: string;
  routeSource: string;
  provinceSource: string;
  operatorSource: string;
  questions: { question: string; answer: string }[];
}

export const penas171Copy: Record<Locale, StationCopy> = {
  es: {
    name: "Peñas Blancas",
    title: "Peñas Blancas en Humahuaca, paseo a pie a la gruta",
    description: "Cómo llegar a pie desde Humahuaca a Peñas Blancas, ubicar la gruta de la Medalla Milagrosa y consultar por el acceso al antigal.",
    card: "Camina desde Humahuaca hasta las lomas y la gruta de Peñas Blancas.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "Peñas Blancas se levanta en la margen izquierda del Río Grande, frente a Humahuaca. La gruta de la Medalla Milagrosa es una referencia para el paseo. En la parte alta se encuentra el Antigal de Peñas Blancas, un antiguo asentamiento con restos de viviendas y caminos.",
    photoAlt: "Ladera rocosa de Peñas Blancas bajo un arco de colores.",
    photoNote: "Fotografía del 17 de enero de 2013.",
    directions: "Cómo llegar desde Humahuaca",
    approach: "Desde el centro, cruza el puente sobre el Río Grande hacia el barrio La Banda y sigue hacia la gruta. El mapa muestra una caminata registrada en la zona, con un punto en la escalera de acceso. Consulta en Turismo de Humahuaca qué senderos están habilitados si quieres seguir hacia el antigal.",
    map: "Abrir el mapa del paseo a Peñas Blancas",
    faq: "Preguntas frecuentes",
    nearby: "Otra salida por la Quebrada",
    nearbyName: "Mirador del Espinazo del Diablo",
    sources: "Fuentes de la guía",
    routeSource: "Circuitos de Humahuaca, información turística local",
    provinceSource: "Gruta y antigal, manual de Turismo de Jujuy",
    operatorSource: "Circuito de Humahuaca, Casa de Jujuy",
    questions: [
      { question: "¿Qué distancia hay desde Humahuaca?", answer: "La guía provincial sitúa Peñas Blancas a unos 2 km de Humahuaca. La distancia a pie depende de dónde salgas y de si terminas en la gruta o continúas ladera arriba." },
      { question: "¿Qué puedo ver en la caminata corta?", answer: "La gruta de la Medalla Milagrosa está en la ladera. Desde los puntos despejados del paseo se puede mirar hacia el valle y la ciudad." },
      { question: "¿La gruta y el antigal se visitan desde el mismo punto?", answer: "La gruta es una referencia en la ladera. El antigal se encuentra más arriba. Antes de subir, pregunta en Turismo de Humahuaca por el acceso habilitado a los restos." },
      { question: "¿Cómo es el terreno?", answer: "La ruta registrada muestra escaleras y tramos de tierra y roca. Si las pendientes o los escalones son un problema, consulta por un tramo más corto." },
      { question: "¿Qué llevo?", answer: "Agua, calzado con agarre, sombrero y protector solar. Calcula el regreso con luz de día si vas a subir por la ladera." },
      { question: "¿Cómo cuido el sitio arqueológico?", answer: "Si el acceso está habilitado, usa el sendero indicado, evita subir a los muros y deja las piedras y otros restos en su lugar." },
    ],
  },
  en: {
    name: "Peñas Blancas",
    title: "Peñas Blancas in Humahuaca, a walk to the grotto",
    description: "Walk from Humahuaca to Peñas Blancas, find the Miraculous Medal grotto and check access to the archaeological site uphill.",
    card: "Walk from Humahuaca to the hills and grotto at Peñas Blancas.",
    home: "Home",
    languages: "Guide languages",
    intro: "Peñas Blancas rises on the left bank of the Río Grande, across from Humahuaca. The Miraculous Medal grotto is a landmark along the walk. Higher up is the Antigal de Peñas Blancas, an old settlement with remains of homes and paths.",
    photoAlt: "Rocky slope at Peñas Blancas below a colorful arc.",
    photoNote: "Photographed on January 17, 2013.",
    directions: "Getting there from Humahuaca",
    approach: "From the center, cross the Río Grande bridge toward the La Banda neighborhood and continue toward the grotto. The map shows a recorded walk with a waypoint at the access steps. Ask Humahuaca’s tourist office which paths are open if you want to continue to the ruins.",
    map: "Open the Peñas Blancas walk map",
    faq: "Frequently asked questions",
    nearby: "Another outing in the Quebrada",
    nearbyName: "Espinazo del Diablo viewpoint",
    sources: "Visitor sources",
    routeSource: "Humahuaca routes, local visitor information",
    provinceSource: "Grotto and archaeological site, Jujuy Tourism guide",
    operatorSource: "Humahuaca itinerary, Casa de Jujuy",
    questions: [
      { question: "How far is it from Humahuaca?", answer: "The provincial guide puts Peñas Blancas about 2 km from Humahuaca. Your walking distance depends on where you start and whether you stop at the grotto or continue uphill." },
      { question: "What can I see on the short walk?", answer: "The Miraculous Medal grotto is on the hillside. Open sections of the walk offer views back toward the valley and town." },
      { question: "Are the grotto and ruins at the same stop?", answer: "The grotto is a landmark on the slope. The old settlement is higher up. Ask Humahuaca’s tourist office about the route open to visitors before continuing to the ruins." },
      { question: "What is the ground like?", answer: "The recorded walk includes steps and stretches of dirt and rock. Ask about a shorter option if steps or slopes are a concern." },
      { question: "What should I bring?", answer: "Bring water, shoes with grip, a hat and sunscreen. Allow enough daylight to get back if you plan to climb the slope." },
      { question: "How can I protect the archaeological site?", answer: "If access is open, follow the designated path, keep off walls and leave stones and other remains where they are." },
    ],
  },
  zh: {
    name: "乌马瓦卡佩尼亚斯布兰卡斯",
    title: "乌马瓦卡佩尼亚斯布兰卡斯步行与圣母石龛",
    description: "从乌马瓦卡步行到佩尼亚斯布兰卡斯，找到显灵圣牌圣母石龛，并了解如何查询山坡上古聚落遗址的通行情况。",
    card: "从乌马瓦卡步行前往佩尼亚斯布兰卡斯的山坡和石龛。",
    home: "首页",
    languages: "本指南的其他语言",
    intro: "佩尼亚斯布兰卡斯位于格兰德河左岸，与乌马瓦卡城相对。显灵圣牌圣母石龛是步行地标。再往上是古聚落遗址，保留着房屋和道路的遗迹。",
    photoAlt: "佩尼亚斯布兰卡斯的岩坡，上方可见一道彩弧。",
    photoNote: "摄于 2013 年 1 月 17 日。",
    directions: "如何从乌马瓦卡前往",
    approach: "从市中心过格兰德河桥，进入拉班达街区，再朝石龛方向走。地图是当地实走轨迹，标出了入口台阶。若想继续上到古聚落遗址，请先向乌马瓦卡旅游咨询处确认开放的步道。",
    map: "打开佩尼亚斯布兰卡斯步行地图",
    faq: "常见问题",
    nearby: "克夫拉达峡谷的另一处去处",
    nearbyName: "恶魔之脊观景台",
    sources: "参观资料",
    routeSource: "乌马瓦卡游览线路，当地旅游资料",
    provinceSource: "石龛与古聚落遗址，胡胡伊省旅游手册",
    operatorSource: "乌马瓦卡游线，Casa de Jujuy",
    questions: [
      { question: "这里离乌马瓦卡多远？", answer: "省旅游手册标注约 2 公里。实际步行距离取决于出发点，以及你到石龛折返还是继续上坡。" },
      { question: "短程步行能看到什么？", answer: "山坡上有显灵圣牌圣母石龛。沿途开阔处可以回望河谷和乌马瓦卡城。" },
      { question: "石龛和遗址是同一站吗？", answer: "石龛在山坡上，古聚落位置更高。前往遗址前请向乌马瓦卡旅游咨询处确认可走的入口。" },
      { question: "路面是什么样的？", answer: "实走地图标有台阶，途中也有土路和岩石路面。如果上下坡或走台阶有困难，可咨询较短的一段。" },
      { question: "需要带什么？", answer: "带水、防滑鞋、帽子和防晒用品。如果打算上坡，安排在天黑前返回。" },
      { question: "怎样保护考古遗址？", answer: "若遗址开放，请沿指定步道走，别攀爬石墙，也别移动石块和其他遗存。" },
    ],
  },
  it: {
    name: "Peñas Blancas",
    title: "Peñas Blancas a Humahuaca, passeggiata alla grotta",
    description: "Raggiungi Peñas Blancas a piedi da Humahuaca, individua la grotta della Medaglia Miracolosa e verifica l’accesso al sito archeologico.",
    card: "Raggiungi a piedi le colline e la grotta di Peñas Blancas da Humahuaca.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Peñas Blancas sorge sulla riva sinistra del Río Grande, di fronte a Humahuaca. La grotta della Medaglia Miracolosa è un punto di riferimento della passeggiata. Più in alto si trova l’Antigal de Peñas Blancas, un antico abitato con resti di case e sentieri.",
    photoAlt: "Pendio roccioso di Peñas Blancas sotto un arco colorato.",
    photoNote: "Foto del 17 gennaio 2013.",
    directions: "Come arrivare da Humahuaca",
    approach: "Dal centro attraversa il ponte sul Río Grande verso il quartiere La Banda e prosegui verso la grotta. La mappa mostra un percorso registrato con un punto in corrispondenza della scalinata. Chiedi all’ufficio turistico quali sentieri sono aperti se vuoi proseguire fino alle rovine.",
    map: "Apri la mappa della passeggiata a Peñas Blancas",
    faq: "Domande frequenti",
    nearby: "Un’altra escursione nella Quebrada",
    nearbyName: "Belvedere dell’Espinazo del Diablo",
    sources: "Fonti per la visita",
    routeSource: "Itinerari di Humahuaca, informazioni turistiche locali",
    provinceSource: "Grotta e sito archeologico, guida del Turismo di Jujuy",
    operatorSource: "Itinerario di Humahuaca, Casa de Jujuy",
    questions: [
      { question: "Quanto dista da Humahuaca?", answer: "La guida provinciale colloca Peñas Blancas a circa 2 km da Humahuaca. La distanza a piedi dipende dalla partenza e dalla scelta di fermarsi alla grotta o proseguire in salita." },
      { question: "Cosa vedo lungo la passeggiata breve?", answer: "La grotta della Medaglia Miracolosa si trova sul pendio. Dai tratti aperti potrai guardare verso la valle e la città." },
      { question: "La grotta e le rovine sono alla stessa tappa?", answer: "La grotta si trova sul pendio, mentre l’antico abitato è più in alto. Prima di salire, chiedi all’ufficio turistico di Humahuaca quale accesso è aperto." },
      { question: "Com’è il terreno?", answer: "Il percorso registrato comprende gradini e tratti di terra e roccia. Se i gradini o le pendenze sono un problema, informati su un percorso più breve." },
      { question: "Cosa devo portare?", answer: "Porta acqua, scarpe con buona aderenza, cappello e protezione solare. Organizza il ritorno prima che faccia buio se vuoi salire sul pendio." },
      { question: "Come rispetto il sito archeologico?", answer: "Se l’accesso è aperto, segui il sentiero indicato, evita di salire sui muri e lascia pietre e altri resti al loro posto." },
    ],
  },
};
