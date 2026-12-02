import type { Locale } from '../i18n/config';

export const quiacasocorroSlug = 'iglesia-perpetuo-socorro-la-quiaca';
export const quiacasocorroPhoto = '/nearby/iglesia-perpetuo-socorro-la-quiaca.jpg';
export const quiacasocorroPhotoSource = 'https://commons.wikimedia.org/wiki/File:La_Quiaca-Jujuy,_Argentina.jpg';
export const quiacasocorroMap = 'https://www.google.com/maps/place/Church+of+Our+Lady+of+Perpetual+Help/@-22.1041683,-65.5970981,796m/data=!3m2!1e3!4b1!4m6!3m5!1s0x9406a43d2f5a3e2f:0xbf03685028e8562c!8m2!3d-22.1041683!4d-65.5970981!16s%2Fg%2F1tpn3nm4';
export const quiacasocorroProvince = 'https://casadejujuy.jujuy.gob.ar/2020/11/06/serie-a-jujuy-siempre-se-vuelve-cap-21/';
export const quiacasocorroOfficial = 'https://www.cancilleria.gob.ar/es/ministerio-de-relaciones-exteriores-comercio-internacional-y-culto/secretaria-de-culto/listado-de-iglesias?field_localidad_catolico_value=La%20Quiaca';
export const quiacasocorroWalk = 'https://laquiaca.gob.ar/la-quiaca-se-prepara-para-conmemorar-dos-fechas-historicas-en-agosto/';

interface ChurchCopy {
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
  provinceSource: string;
  officialSource: string;
  walkSource: string;
}

export const quiacasocorroCopy: Record<Locale, ChurchCopy> = {
  es: {
    name: "Iglesia Nuestra Señora del Perpetuo Socorro de La Quiaca",
    title: "Iglesia del Perpetuo Socorro de La Quiaca | Mapa y visita",
    description: "Ubicá la iglesia de piedra de La Quiaca y consultá cómo confirmar si podés visitar su interior.",
    card: "Encontrá la iglesia de piedra y su torre con reloj en el centro de La Quiaca.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "La iglesia del Perpetuo Socorro se distingue por su fachada de piedra, la torre con reloj y la escalinata frontal. Casa de Jujuy la incluye en su recorrido a pie por el centro. Es una parroquia en actividad: para entrar, consultá con la parroquia antes de ir.",
    photoAlt: "Fachada de piedra de la iglesia del Perpetuo Socorro con su torre, reloj y escalinata",
    photoNote: "Foto de noviembre de 2014. Versión recortada y enderezada por Acabashi",
    directions: "Dónde queda la iglesia",
    approach: "El registro nacional la ubica en Plaza Independencia, sin número. El mapa marca la iglesia en el centro de La Quiaca. Al llegar, buscá la torre de piedra y la escalinata que sube a la puerta principal.",
    map: "Abrir el mapa de la iglesia",
    faq: "Preguntas para preparar la visita",
    nearby: "Otra parada en el centro de La Quiaca",
    sources: "Fuentes para preparar la visita",
    officialSource: "Cancillería argentina · Registro de parroquias",
    walkSource: "Municipalidad de La Quiaca · Celebraciones en la iglesia",
    provinceSource: "Casa de Jujuy · Recorrido a pie por La Quiaca",
    questions: [
      { question: "¿Cómo reconozco la entrada desde la plaza?", answer: "Buscá el arco de ladrillo de la puerta central, al pie de la torre con reloj. La escalinata se aprecia desde la calle." },
      { question: "¿Hay un horario fijo para visitar el interior?", answer: "El recorrido provincial incluye la iglesia. Para confirmar la apertura al público el día de tu visita, llamá a la parroquia al +54 3885 42-2334, el número que figura en el mapa." },
      { question: "¿Puedo recorrerla durante una misa o un acto?", answer: "La iglesia sigue en uso para el culto. El municipio anunció allí un tedeum en agosto de 2026. Si hay una celebración cuando llegás, dejá el recorrido interior para cuando termine y consultá si podés entrar." },
      { question: "¿Qué distingue a la iglesia de otras de la Puna?", answer: "Casa de Jujuy destaca el uso de piedra en lugar de adobe. Desde afuera podés mirar el contraste entre los muros de piedra y el ladrillo que enmarca la entrada." },
      { question: "¿Qué hago si necesito evitar las escaleras?", answer: "El acceso principal visible en la foto tiene escalones. Si necesitás un acceso sin escalones, consultá con la parroquia si hay otra entrada habilitada para tu visita." },
      { question: "¿Qué puedo visitar a pie en el mismo paseo?", answer: "El Mercado Municipal de La Quiaca también figura en el recorrido provincial por el centro. El enlace de abajo lleva a la guía del mercado para planear la segunda parada." },
    ],
  },
  en: {
    name: "Our Lady of Perpetual Help Church in La Quiaca",
    title: "Our Lady of Perpetual Help Church in La Quiaca | Map and visit",
    description: "Find La Quiaca’s stone church and check how to arrange an interior visit.",
    card: "Find the stone church and its clock tower in central La Quiaca.",
    home: "Home",
    languages: "Languages",
    intro: "Our Lady of Perpetual Help Church has a stone façade, a clock tower and a broad flight of steps. Casa de Jujuy includes it on its walking route through the city centre. It is an active parish, so ask the parish before planning a visit inside.",
    photoAlt: "Stone façade of Our Lady of Perpetual Help Church with its tower, clock and steps",
    photoNote: "Photographed in November 2014. Cropped and straightened by Acabashi",
    directions: "Finding the church",
    approach: "Argentina’s register of churches lists it at Plaza Independencia, with no street number. The map pin marks the church in central La Quiaca. Look for the stone tower and steps leading to the main door.",
    map: "Open the church map",
    faq: "Planning your visit",
    nearby: "Another stop in central La Quiaca",
    sources: "Sources for planning a visit",
    officialSource: "Argentine Foreign Ministry · Parish register",
    walkSource: "La Quiaca municipality · Services at the church",
    provinceSource: "Casa de Jujuy · Walking route through La Quiaca",
    questions: [
      { question: "How do I recognise the entrance from the square?", answer: "Look for the brick arch above the central door beneath the clock tower. You can see the front steps from the street." },
      { question: "Are there regular hours for visiting the interior?", answer: "The provincial walking route includes the church. To check when visitors can enter on your day, call the parish on +54 3885 42-2334, the number listed on the map." },
      { question: "Can I look around during Mass or a civic service?", answer: "The church is in active use. The municipality announced a Te Deum there in August 2026. If a service is under way, wait until it ends and ask whether you can visit inside." },
      { question: "What sets it apart from other churches in the Puna?", answer: "Casa de Jujuy highlights the use of stone in place of adobe. From the street, look for the contrast between the stone walls and the brick around the doorway." },
      { question: "What if I need to avoid stairs?", answer: "The historic photograph shows steps at the main entrance. Ask the parish whether a step-free entrance will be available for your visit." },
      { question: "What else can I visit on foot?", answer: "The provincial walk also includes La Quiaca Municipal Market. The link below takes you to the market guide so you can plan the second stop." },
    ],
  },
  zh: {
    name: "拉基亚卡永援圣母教堂",
    title: "拉基亚卡永援圣母教堂｜地图与参观",
    description: "找到拉基亚卡的石砌教堂，了解如何确认入内参观，以及怎样和市集顺路游览。",
    card: "查找拉基亚卡市中心的石砌教堂和钟楼。",
    home: "首页",
    languages: "语言",
    intro: "永援圣母教堂有石砌立面、钟楼和正门台阶。胡胡伊省的城市步行路线将它列为一站。教堂仍供堂区使用，想入内可提前向堂区确认。",
    photoAlt: "永援圣母教堂的石砌立面、钟楼和正门台阶",
    photoNote: "拍摄于 2014 年 11 月，由 Acabashi 裁切并校正倾斜",
    directions: "教堂在哪里",
    approach: "阿根廷教会登记把地址列为独立广场，无门牌号。地图点标的是拉基亚卡市中心的教堂。到了可找石砌钟楼和通向正门的台阶。",
    map: "打开教堂地图",
    faq: "出行常见问题",
    nearby: "拉基亚卡中心的另一站",
    sources: "出行信息来源",
    officialSource: "阿根廷外交部｜堂区登记",
    walkSource: "拉基亚卡市政府｜教堂礼仪活动",
    provinceSource: "胡胡伊省｜拉基亚卡步行路线",
    questions: [
      { question: "从广场怎么认出正门？", answer: "找到钟楼下的砖砌拱门。正门台阶从街上就能看见。" },
      { question: "入内参观有固定时段吗？", answer: "胡胡伊省的步行路线包括这座教堂。想确认到访当天的入内安排，可拨打独立地图列出的堂区电话 +54 3885 42-2334。" },
      { question: "遇到弥撒或纪念仪式能参观吗？", answer: "教堂仍会举行宗教仪式。市政府公布过 2026 年 8 月在这里举行的感恩礼。若到访时正在举行仪式，可等结束后再询问是否能入内参观。" },
      { question: "这座教堂和普纳高原的其他教堂有什么不同？", answer: "胡胡伊省旅游资料特别指出，这里用石材代替了常见的土坯。从街上可以对照看石墙和门口的砖砌拱券。" },
      { question: "需要避开台阶怎么办？", answer: "历史照片里的正门有台阶。需要无台阶通行时，请先问堂区当天是否开放其他入口。" },
      { question: "还能步行去哪一站？", answer: "拉基亚卡市立市场也在省旅游部门的市中心步行路线里。可用下方的市场指南安排第二站。" },
    ],
  },
  it: {
    name: "Chiesa della Madonna del Perpetuo Soccorso a La Quiaca",
    title: "Chiesa del Perpetuo Soccorso a La Quiaca | Mappa e visita",
    description: "Trova la chiesa in pietra di La Quiaca e scopri come verificare l’accesso all’interno.",
    card: "Trova la chiesa in pietra e la torre con l’orologio nel centro di La Quiaca.",
    home: "Pagina iniziale",
    languages: "Lingue",
    intro: "La chiesa della Madonna del Perpetuo Soccorso ha una facciata in pietra, una torre con orologio e una scalinata. Casa de Jujuy la include nel percorso a piedi in centro. È una parrocchia attiva: chiedi alla parrocchia se puoi visitare l’interno.",
    photoAlt: "Facciata in pietra della chiesa con la torre, l’orologio e la scalinata",
    photoNote: "Foto di novembre 2014. Versione ritagliata e raddrizzata da Acabashi",
    directions: "Dove si trova la chiesa",
    approach: "Il registro argentino delle chiese indica Plaza Independencia, senza numero civico. Il punto sulla mappa coincide con la chiesa nel centro di La Quiaca. Cerca la torre in pietra e la scalinata che porta all’ingresso principale.",
    map: "Apri la mappa della chiesa",
    faq: "Come organizzare la visita",
    nearby: "Un’altra tappa nel centro di La Quiaca",
    sources: "Fonti per organizzare la visita",
    officialSource: "Ministero degli Esteri argentino · Registro delle parrocchie",
    walkSource: "Comune di La Quiaca · Celebrazioni in chiesa",
    provinceSource: "Casa de Jujuy · Percorso a piedi a La Quiaca",
    questions: [
      { question: "Come riconosco l’ingresso dalla piazza?", answer: "Cerca l’arco in mattoni sopra il portone centrale, sotto la torre con l’orologio. I gradini si vedono dalla strada." },
      { question: "Ci sono orari fissi per visitare l’interno?", answer: "Il percorso provinciale include la chiesa. Per verificare quando si può entrare il giorno della visita, chiama il numero della parrocchia indicato sulla mappa: +54 3885 42-2334." },
      { question: "Posso visitare la chiesa durante la messa o una cerimonia?", answer: "La chiesa è tuttora usata per il culto. Il comune vi ha annunciato un Te Deum nell’agosto 2026. Se è in corso una celebrazione, aspetta che finisca e chiedi se si può entrare." },
      { question: "Che cosa la distingue dalle altre chiese della Puna?", answer: "Casa de Jujuy segnala l’uso della pietra al posto dell’adobe. Dalla strada puoi osservare il contrasto fra i muri in pietra e i mattoni intorno al portone." },
      { question: "Che cosa faccio se devo evitare le scale?", answer: "La foto storica mostra i gradini davanti all’ingresso principale. Chiedi alla parrocchia se per la tua visita sarà disponibile un ingresso senza gradini." },
      { question: "Quale altra tappa posso raggiungere a piedi?", answer: "Il percorso provinciale passa anche dal Mercato municipale di La Quiaca. Il collegamento qui sotto apre la guida del mercato per organizzare la seconda tappa." },
    ],
  },
};
