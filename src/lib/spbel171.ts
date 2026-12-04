import type { Locale } from '../i18n/config';

export const spbel171Slug = 'plaza-belgrano-san-pedro-de-jujuy';
export const spbel171Photo = '/nearby/plaza-belgrano-san-pedro-de-jujuy.jpg';
export const spbel171PhotoSource = "https://commons.wikimedia.org/wiki/File:Plaza_Belgrano_in_San_Pedro_de_Jujuy.JPG";
export const spbel171Map = "https://mapcarta.com/es/W123172313";
export const spbel171Route = "https://sanpedrodejujuy.gob.ar/turismo-2/";
export const spbel171Province = "https://sanpedrodejujuy.gob.ar/san-pedro-conmemoro-el-dia-internacional-de-las-personas-con-discapacidad-con-una-jornada-de-inclusion-y-participacion/";
export const spbel171Operator = "https://sanpedrodejujuy.gob.ar/san-pedro-vivio-una-multitudinaria-celebracion-de-halloween-en-plaza-belgrano/";

interface ArtisanWalkCopy {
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

export const spbel171Copy: Record<Locale, ArtisanWalkCopy> = {
  es: {
    name: "Plaza Belgrano de San Pedro de Jujuy",
    title: "Plaza Belgrano de San Pedro de Jujuy: ubicación y visita",
    description: "Ubicá la plaza principal de San Pedro de Jujuy, frente a la iglesia de Río Negro, y consultá cómo organizar un paseo a pie.",
    card: "Visitá la plaza principal de San Pedro de Jujuy y ubicá la iglesia de Río Negro sobre calle Mitre.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "La Plaza General Manuel Belgrano es la plaza principal de San Pedro de Jujuy. El municipio la usa para actos y encuentros públicos. En su informe del 3 de diciembre de 2026 registró allí el izamiento de la bandera por el Día Internacional de las Personas con Discapacidad.",
    photoAlt: "Senderos, árboles y bancos de la plaza en una fotografía de 2012.",
    photoNote: "Foto histórica del 11 de abril de 2012, redimensionada.",
    directions: "Ubicación y visita a pie",
    approach: "Abrí el mapa de la plaza y orientate por calle Mitre. La iglesia de Río Negro queda enfrente. Para un paseo, recorré los senderos del espacio público y consultá al municipio si viajás por un acto, una feria o un encuentro anunciado.",
    map: "Abrir el mapa de la plaza",
    faq: "Preguntas frecuentes",
    nearby: "Otra parada frente a la plaza",
    nearbyName: "Iglesia San Pedro de Río Negro",
    sources: "Fuentes de la guía",
    routeSource: "Turismo municipal: ubicación frente a la iglesia",
    provinceSource: "Municipio: jornada pública del 3 de diciembre de 2026",
    operatorSource: "Municipio: actividad gratuita de octubre de 2026",
    questions: [
      { question: "¿Cómo encuentro esta Plaza Belgrano?", answer: "Buscá San Pedro de Jujuy, departamento San Pedro. El enlace abre la plaza céntrica en −24.23164, −64.86787. Revisá la ciudad antes de iniciar la navegación." },
      { question: "¿Por qué calle conviene empezar el paseo?", answer: "Usá calle Mitre como referencia. La iglesia San Pedro de Río Negro queda enfrente y sirve como punto de encuentro para iniciar el recorrido a pie." },
      { question: "¿Hace falta reservar para recorrer la plaza?", answer: "Para un paseo por el espacio público podés ir por tu cuenta. Si vas por un acto anunciado, revisá la convocatoria municipal para conocer posibles condiciones o cambios." },
      { question: "¿Cómo confirmo el horario de un evento?", answer: "Leé el aviso municipal de esa fecha y comprobá la sede de cada actividad. En la jornada del 3 de diciembre de 2026, el izamiento se hizo en la plaza y las actividades posteriores tuvieron otras sedes." },
      { question: "¿Puedo combinar la plaza con una visita a la iglesia?", answer: "Sí, están frente a frente. Podés ver la fachada desde la calle y consultar por separado los horarios antes de planear una visita al interior." },
      { question: "¿Qué me muestra la foto para orientarme?", answer: "La imagen documenta los senderos arbolados de la plaza en abril de 2012. Para elegir hoy un punto de encuentro, usá el mapa y la referencia de calle Mitre." },
    ],
  },
  en: {
    name: "Belgrano Square in San Pedro de Jujuy",
    title: "Belgrano Square in San Pedro de Jujuy: map and visitor guide",
    description: "Find the main square in San Pedro de Jujuy, opposite Río Negro Church, and plan a walk or check a municipal event.",
    card: "Find the city’s main square and the church across Mitre Street.",
    home: "Home",
    languages: "Guide languages",
    intro: "Plaza General Manuel Belgrano is the main square in San Pedro de Jujuy. The city uses it for public gatherings and ceremonies. A municipal report dated December 3, 2026 documents a flag-raising there for the International Day of Persons with Disabilities.",
    photoAlt: "Paths, trees and benches in Belgrano Square in a 2012 photograph.",
    photoNote: "Historical photo taken April 11, 2012, resized.",
    directions: "Finding the square and visiting on foot",
    approach: "Open the square map and use Mitre Street to get your bearings. Río Negro Church stands opposite. Follow the public paths for a short walk and check municipal announcements if you are coming for a ceremony, fair or other event.",
    map: "Open the square map",
    faq: "Frequently asked questions",
    nearby: "Another stop across from the square",
    nearbyName: "San Pedro de Río Negro Church",
    sources: "Sources for this guide",
    routeSource: "Municipal tourism: location opposite the church",
    provinceSource: "City report: December 3, 2026 public event",
    operatorSource: "City report: free October 2026 event",
    questions: [
      { question: "How do I find the right Belgrano Square?", answer: "Search for San Pedro de Jujuy in San Pedro Department. This map opens the downtown square at −24.23164, −64.86787. Check the city before starting navigation." },
      { question: "Which street is a good place to start?", answer: "Use Mitre Street as your landmark. The church of San Pedro de Río Negro across the street is a clear meeting point before you walk through the square." },
      { question: "Do I need to book a walk through the square?", answer: "You can explore the public square independently. If you are coming for an announced event, check the municipal notice for any special arrangements or changes." },
      { question: "How do I confirm where and when an event takes place?", answer: "Check the city notice for your date and look at the venue listed for each activity. On December 3, 2026 the square hosted the flag-raising, while later activities took place at other venues." },
      { question: "Can I visit the square and the church on the same stop?", answer: "Yes. They face each other across Mitre Street. You can see the church façade from the street and check its opening times separately if you intend to go inside." },
      { question: "What can I use the photograph to identify?", answer: "The image records the square’s tree-lined paths in April 2012. For a meeting point today, use the map and the Mitre Street landmark." },
    ],
  },
  zh: {
    name: "圣佩德罗-德胡胡伊贝尔格拉诺广场",
    title: "圣佩德罗-德胡胡伊贝尔格拉诺广场地图与参观指南",
    description: "定位圣佩德罗-德胡胡伊市中心的贝尔格拉诺广场，从米特雷街辨认对面的教堂，并查阅市府活动公告。",
    card: "从米特雷街找市中心广场和对面的里奥内格罗教堂。",
    home: "首页",
    languages: "本指南的语言版本",
    intro: "曼努埃尔·贝尔格拉诺将军广场是圣佩德罗-德胡胡伊的中心广场，也是市府举办公开仪式和社区活动的场地。市府在 2026 年 12 月 3 日的报道中记录了当天在这里举行的国际残疾人日升旗仪式。",
    photoAlt: "2012 年拍摄的广场步道、树木和长椅。",
    photoNote: "历史照片摄于 2012 年 4 月 11 日，已缩小尺寸。",
    directions: "广场位置与步行参观",
    approach: "打开广场地图，可用米特雷街和对面的里奥内格罗教堂辨方向。平日可沿公共步道散步。专程参加仪式、市集或其他活动时，先看市府当天的公告。",
    map: "打开广场地图",
    faq: "常见问题",
    nearby: "广场对面的下一站",
    nearbyName: "圣佩德罗-德里奥内格罗教堂",
    sources: "资料来源",
    routeSource: "市府旅游资料：广场与教堂的位置",
    provinceSource: "市府报道：2026 年 12 月 3 日公开活动",
    operatorSource: "市府报道：2026 年 10 月免费活动",
    questions: [
      { question: "怎么确认地图上是这座贝尔格拉诺广场？", answer: "把目的地设在圣佩德罗县的圣佩德罗-德胡胡伊市。地图指向市中心广场，坐标为 −24.23164、−64.86787。出发前检查导航显示的城市名。" },
      { question: "从哪条街开始走比较好找？", answer: "以米特雷街为参照。圣佩德罗-德里奥内格罗教堂与广场隔街相望，适合约好碰面后步行进入广场。" },
      { question: "到广场散步需要预约吗？", answer: "日常可以自行到公共广场散步。若为了已公布的活动来访，请查看市府公告中的参加方式及临时变动。" },
      { question: "怎么确认活动几点开始、在哪举行？", answer: "查对应日期的市府公告，逐项看场地。2026 年 12 月 3 日的升旗仪式在广场举行，之后的活动另有场地。" },
      { question: "能把广场和教堂安排在同一站吗？", answer: "可以，两处隔着米特雷街相对。沿街可以看教堂外立面，若想入内，另查教堂的开放安排。" },
      { question: "页面上的旧照片可以用来辨认什么？", answer: "照片记录了 2012 年 4 月的林荫步道。现在约见面时，用地图和米特雷街定位更明确。" },
    ],
  },
  it: {
    name: "Piazza Belgrano a San Pedro de Jujuy",
    title: "Piazza Belgrano a San Pedro de Jujuy: mappa e visita",
    description: "Trova la piazza principale di San Pedro de Jujuy, di fronte alla chiesa di Río Negro, e organizza una passeggiata.",
    card: "Individua la piazza principale e la chiesa dall’altro lato di calle Mitre.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Plaza General Manuel Belgrano è la piazza principale di San Pedro de Jujuy. Il Comune la usa per cerimonie e incontri pubblici. Un resoconto comunale del 3 dicembre 2026 documenta qui l’alzabandiera per la Giornata internazionale delle persone con disabilità.",
    photoAlt: "Vialetti, alberi e panchine della piazza in una foto del 2012.",
    photoNote: "Foto storica dell’11 aprile 2012, ridimensionata.",
    directions: "Come trovare la piazza e visitarla a piedi",
    approach: "Apri la mappa della piazza e orientati con calle Mitre. La chiesa di Río Negro si trova di fronte. Per una breve passeggiata segui i vialetti pubblici. Se vieni per una cerimonia o una fiera, consulta l’avviso del Comune.",
    map: "Apri la mappa della piazza",
    faq: "Domande frequenti",
    nearby: "Un’altra tappa di fronte alla piazza",
    nearbyName: "Chiesa di San Pedro de Río Negro",
    sources: "Fonti della guida",
    routeSource: "Turismo comunale: posizione di fronte alla chiesa",
    provinceSource: "Comune: evento pubblico del 3 dicembre 2026",
    operatorSource: "Comune: evento gratuito di ottobre 2026",
    questions: [
      { question: "Come trovo la piazza Belgrano giusta?", answer: "Cerca San Pedro de Jujuy, nel dipartimento di San Pedro. La mappa apre la piazza centrale a −24.23164, −64.86787. Controlla il nome della città prima di partire." },
      { question: "Da quale via conviene iniziare la passeggiata?", answer: "Prendi come riferimento calle Mitre. La chiesa di San Pedro de Río Negro, sul lato opposto, è un punto d’incontro comodo prima di entrare in piazza." },
      { question: "Serve prenotare per passeggiare in piazza?", answer: "Puoi passeggiare autonomamente nello spazio pubblico. Se arrivi per una manifestazione annunciata, controlla l’avviso del Comune per eventuali condizioni o variazioni." },
      { question: "Come verifico orario e luogo di un evento?", answer: "Consulta l’avviso del Comune per la data scelta e controlla la sede di ogni attività. Il 3 dicembre 2026 l’alzabandiera si è tenuto in piazza, mentre le attività successive si sono svolte altrove." },
      { question: "Posso abbinare la piazza e la chiesa nella stessa sosta?", answer: "Sì, si fronteggiano lungo calle Mitre. Puoi osservare la facciata dalla strada e verificare separatamente gli orari se vuoi entrare." },
      { question: "Che cosa posso riconoscere dalla foto?", answer: "L’immagine documenta i vialetti alberati nell’aprile del 2012. Per fissare un punto d’incontro oggi, usa la mappa e il riferimento di calle Mitre." },
    ],
  },
};
