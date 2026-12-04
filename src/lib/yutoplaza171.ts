import type { Locale } from '../i18n/config';

export const yutoplaza171Slug = 'plaza-hipolito-yrigoyen-yuto-jujuy';
export const yutoplaza171Photo = '/nearby/plaza-hipolito-yrigoyen-yuto-jujuy.jpg';
export const yutoplaza171PhotoSource = "https://commons.wikimedia.org/wiki/File:Plaza_Central_Yuto_(Jujuy).jpg";
export const yutoplaza171Map = "https://mapcarta.com/es/W555801974";
export const yutoplaza171Route = "https://culturayturismo.jujuy.gob.ar/2026/09/24/agenda-cultura-en-siete-dias-llega-con-musica-teatro-y-encuentros-esta-semana/";
export const yutoplaza171Province = "https://culturayturismo.jujuy.gob.ar/2025/12/23/cultura-en-7-dias-agenda-provincial-del-25-al-31-de-diciembre/";
export const yutoplaza171Operator = "https://vialidad.jujuy.gob.ar/";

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

export const yutoplaza171Copy: Record<Locale, ArtisanWalkCopy> = {
  es: {
    name: "Plaza Hipólito Yrigoyen de Yuto",
    title: "Plaza Hipólito Yrigoyen de Yuto: mapa y visita",
    description: "Ubicá la plaza central de Yuto en el departamento Ledesma y prepará una parada breve o una visita durante una actividad local.",
    card: "Encontrá la plaza central de Yuto y sus paseos entre arcos.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "La Plaza Hipólito Yrigoyen es la plaza central de Yuto, en el departamento Ledesma. Sus senderos pasan entre árboles, bancos y arcos amarillos. Allí se han realizado actividades de las fiestas patronales, como el encuentro y exposición de carpinteros anunciado por la provincia en septiembre de 2026.",
    photoAlt: "Sendero de piedra, bancos y dos hileras de arcos amarillos de la plaza central de Yuto.",
    photoNote: "Foto de noviembre de 2023, redimensionada.",
    directions: "Cómo llegar y organizar la visita",
    approach: "Entrá a Yuto desde la RN 34 y usá el marcador de la plaza central. Si viajás por una actividad, revisá el programa para confirmar que su sede sea la plaza y que el horario siga vigente.",
    map: "Abrir el mapa de la plaza central de Yuto",
    faq: "Preguntas frecuentes",
    nearby: "Otra visita en el departamento Ledesma",
    nearbyName: "Parque Nacional Calilegua",
    sources: "Fuentes de la guía",
    routeSource: "Cultura de Jujuy: encuentro de carpinteros en la plaza en 2026",
    provinceSource: "Cultura de Jujuy: aniversario de Yuto en la plaza",
    operatorSource: "Vialidad de Jujuy: accesos y estado de rutas",
    questions: [
      { question: "¿Dónde está la plaza Hipólito Yrigoyen de Yuto?", answer: "Está en el centro de Yuto, departamento Ledesma. Usá el marcador de la plaza cuando ingreses al pueblo desde la RN 34." },
      { question: "¿Es la misma plaza Hipólito Yrigoyen de la capital jujeña?", answer: "La de esta guía queda en Yuto. Al buscarla en una aplicación de mapas, comprobá que el destino diga Yuto, Jujuy." },
      { question: "¿Qué puedo ver en una parada breve?", answer: "Podés recorrer los caminos de la plaza, orientarte por los arcos amarillos y hacer una pausa en los bancos del espacio público." },
      { question: "¿La exposición de carpintería tiene una fecha fija?", answer: "La provincia anunció una edición en la plaza durante las fiestas patronales de septiembre de 2026. Consultá la programación del año de tu visita para conocer la fecha y la sede." },
      { question: "¿Cómo sé si habrá música u otra actividad por el aniversario de Yuto?", answer: "Revisá la agenda provincial y los avisos del municipio para tus fechas. Hubo actividades de aniversario en la plaza, con programación propia para cada edición." },
      { question: "¿Puedo combinar la plaza con el Parque Nacional Calilegua?", answer: "Son dos visitas distintas dentro del departamento Ledesma. Usá el mapa propio del parque y consultá sus condiciones de acceso antes de combinar las dos paradas." },
    ],
  },
  en: {
    name: "Yuto’s Hipólito Yrigoyen Square",
    title: "Yuto’s Hipólito Yrigoyen Square: map and visiting guide",
    description: "Find Yuto’s main square in Ledesma Department and plan a quick stop or a visit during a local event.",
    card: "Find Yuto’s main square and the paths between its yellow arches.",
    home: "Home",
    languages: "Guide languages",
    intro: "Hipólito Yrigoyen Square is Yuto’s main square in Ledesma Department. Its paths run past trees, benches and yellow arches. The square has hosted activities during the patron saint festivities, including a carpenters’ gathering and exhibition announced by the province for September 2026.",
    photoAlt: "Stone walkway, benches and two rows of yellow arches in Yuto’s main square.",
    photoNote: "Photographed in November 2023 and resized.",
    directions: "Getting there and planning a visit",
    approach: "Enter Yuto from RN 34 and follow the map pin to the main square. If you are travelling for an event, check the programme to confirm the venue and time.",
    map: "Open the map of Yuto’s main square",
    faq: "Frequently asked questions",
    nearby: "Another visit in Ledesma Department",
    nearbyName: "Calilegua National Park",
    sources: "Guide sources",
    routeSource: "Jujuy Culture: 2026 carpenters’ gathering in the square",
    provinceSource: "Jujuy Culture: Yuto anniversary celebrations in the square",
    operatorSource: "Jujuy road authority: access and road conditions",
    questions: [
      { question: "Where is Hipólito Yrigoyen Square in Yuto?", answer: "It is in central Yuto in Ledesma Department. Use the square’s map pin after you turn off RN 34 into town." },
      { question: "Is this the same Hipólito Yrigoyen Square as the one in the provincial capital?", answer: "The square in this guide is in Yuto. Make sure your map app shows Yuto, Jujuy as the destination." },
      { question: "What can I see on a quick stop?", answer: "Follow the paths through the square, use the yellow arches as landmarks and take a break on the benches in the public space." },
      { question: "Is the carpentry exhibition held on the same date each year?", answer: "The province announced an edition in the square during the September 2026 patron saint festivities. Check the programme for the year of your visit for its date and venue." },
      { question: "How do I find out about music or other events for Yuto’s anniversary?", answer: "Check the provincial calendar and municipal notices for your dates. The square has hosted anniversary celebrations, with a separate programme for each edition." },
      { question: "Can I combine the square with Calilegua National Park?", answer: "They are two separate stops in Ledesma Department. Use the park’s own map and check its access conditions before combining the visits." },
    ],
  },
  zh: {
    name: "尤托伊里戈延广场",
    title: "尤托伊里戈延广场｜地图与到访指南",
    description: "查找莱德斯马县尤托镇的中心广场，安排短暂停留，或按当期公告参加当地活动。",
    card: "查找尤托中心广场和黄色拱廊之间的步道。",
    home: "首页",
    languages: "本指南语言",
    intro: "伊里戈延广场是莱德斯马县尤托镇的中心广场。步道经过树木、长椅和黄色拱廊。广场曾举办主保圣人庆典相关活动，其中包括胡胡伊省文化旅游厅公布的 2026 年 9 月木工交流与展览。",
    photoAlt: "尤托中心广场的石板步道、长椅和两排黄色拱廊。",
    photoNote: "实拍于 2023 年 11 月，刊用图已调整尺寸。",
    directions: "怎样到达和安排到访",
    approach: "从 RN 34 驶入尤托镇后，按地图标记前往中心广场。若专程参加活动，先查当期节目单，确认地点设在广场且时间有效。",
    map: "打开尤托中心广场地图",
    faq: "常见问题",
    nearby: "莱德斯马县的另一处景点",
    nearbyName: "卡利莱瓜国家公园",
    sources: "资料来源",
    routeSource: "胡胡伊省文化旅游厅 2026 年广场木工交流展记录",
    provinceSource: "胡胡伊省文化旅游厅尤托镇周年活动记录",
    operatorSource: "胡胡伊省公路局的通行信息",
    questions: [
      { question: "尤托伊里戈延广场在哪里？", answer: "广场位于莱德斯马县尤托镇中心。从 RN 34 进镇后，可按地图标记定位。" },
      { question: "这是胡胡伊省首府的同名广场吗？", answer: "本页介绍的是尤托镇的伊里戈延广场。用地图搜索时，请确认目的地写的是胡胡伊省尤托镇。" },
      { question: "短暂停留能看到什么？", answer: "可以顺着广场里的石板步道走一圈，以黄色拱廊为参照，也可以在公共区域的长椅上休息。" },
      { question: "木工展有固定日期吗？", answer: "省文化旅游厅公布过 2026 年 9 月主保圣人庆典期间在广场举办的木工展。请按到访年份核对具体日期和地点。" },
      { question: "怎样查询尤托镇周年庆的音乐或其他活动？", answer: "按到访日期查看省级文化日历和市镇公告。广场过往办过周年活动，每一届有各自的节目安排。" },
      { question: "可以和卡利莱瓜国家公园安排在同一次出行吗？", answer: "两处都在莱德斯马县，各有自己的到访路线。请使用国家公园的独立地图并提前查通行条件，再安排两个停留点。" },
    ],
  },
  it: {
    name: "Piazza Hipólito Yrigoyen di Yuto",
    title: "Piazza Hipólito Yrigoyen di Yuto: mappa e visita",
    description: "Individua la piazza centrale di Yuto nel dipartimento di Ledesma e organizza una breve sosta o una visita durante un evento locale.",
    card: "Trova la piazza centrale di Yuto e i suoi vialetti tra gli archi gialli.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "La piazza Hipólito Yrigoyen è la piazza centrale di Yuto, nel dipartimento di Ledesma. I vialetti passano tra alberi, panchine e archi gialli. La piazza ha ospitato attività delle feste patronali, tra cui l'incontro e la mostra di falegnameria annunciati dalla provincia nel settembre 2026.",
    photoAlt: "Vialetto in pietra, panchine e due file di archi gialli nella piazza centrale di Yuto.",
    photoNote: "Foto del novembre 2023, ridimensionata.",
    directions: "Come arrivare e organizzare la visita",
    approach: "Entra a Yuto dalla RN 34 e segui il punto della piazza sulla mappa. Se viaggi per un evento, verifica nel programma che la sede sia la piazza e che l'orario sia confermato.",
    map: "Apri la mappa della piazza centrale di Yuto",
    faq: "Domande frequenti",
    nearby: "Un'altra visita nel dipartimento di Ledesma",
    nearbyName: "Parco nazionale Calilegua",
    sources: "Fonti della guida",
    routeSource: "Cultura di Jujuy: incontro di falegnameria in piazza nel 2026",
    provinceSource: "Cultura di Jujuy: anniversario di Yuto in piazza",
    operatorSource: "Vialidad de Jujuy: accessi e condizioni stradali",
    questions: [
      { question: "Dove si trova la piazza Hipólito Yrigoyen di Yuto?", answer: "È nel centro di Yuto, nel dipartimento di Ledesma. Usa il punto della piazza sulla mappa dopo l'uscita dalla RN 34." },
      { question: "È la stessa piazza Hipólito Yrigoyen del capoluogo di Jujuy?", answer: "La piazza di questa guida si trova a Yuto. Nell'app di navigazione verifica che la destinazione riporti Yuto, Jujuy." },
      { question: "Cosa posso vedere durante una breve sosta?", answer: "Puoi seguire i vialetti, orientarti con gli archi gialli e riposarti sulle panchine dello spazio pubblico." },
      { question: "La mostra di falegnameria ha una data fissa?", answer: "La provincia ha annunciato un'edizione in piazza durante le feste patronali del settembre 2026. Consulta il programma dell'anno della visita per verificare data e sede." },
      { question: "Dove trovo concerti e altre attività per l'anniversario di Yuto?", answer: "Consulta il calendario provinciale e gli avvisi del Comune per le date del viaggio. La piazza ha ospitato festeggiamenti per l'anniversario, con un programma per ogni edizione." },
      { question: "Posso abbinare la piazza al Parco nazionale Calilegua?", answer: "Sono due tappe distinte nel dipartimento di Ledesma. Usa la mappa specifica del parco e controlla le condizioni di accesso prima di abbinare le visite." },
    ],
  },
};
