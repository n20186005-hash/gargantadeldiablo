import type { Locale } from '../i18n/config';

export const yutoparr171Slug = 'parroquia-san-miguel-arcangel-yuto-jujuy';
export const yutoparr171Photo = '/nearby/parroquia-san-miguel-arcangel-yuto-jujuy.jpg';
export const yutoparr171PhotoSource = "https://commons.wikimedia.org/wiki/File:Parr%C3%B3quia_San_Miguel_Arc%C3%A1ngel_Yuto_Jujuy.jpg";
export const yutoparr171Map = "https://mapcarta.com/es/N4213255455";
export const yutoparr171Route = "https://obispadodejujuy.org.ar/parroquias";
export const yutoparr171Province = "https://consolataargentina.com/donde-estamos/";
export const yutoparr171Operator = "https://culturayturismo.jujuy.gob.ar/2026/09/24/agenda-cultura-en-siete-dias-llega-con-musica-teatro-y-encuentros-esta-semana/";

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

export const yutoparr171Copy: Record<Locale, ArtisanWalkCopy> = {
  es: {
    name: "Parroquia San Miguel Arcángel de Yuto",
    title: "Parroquia San Miguel Arcángel de Yuto: misas y visita",
    description: "Ubicá la parroquia frente a la plaza central de Yuto y consultá el horario de misa y el contacto para visitar el interior.",
    card: "Ubicá la iglesia frente a la plaza y consultá cómo visitar el interior.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "La Parroquia San Miguel Arcángel se encuentra en el centro de Yuto, en el departamento Ledesma. El templo mira a la plaza Hipólito Yrigoyen y se distingue por la torre central de su fachada. Los Misioneros de la Consolata atienden la parroquia.",
    photoAlt: "Fachada de la iglesia de Yuto, con la torre central y la base verde, vista desde la calle.",
    photoNote: "Foto de noviembre de 2023, redimensionada.",
    directions: "Cómo llegar y organizar la visita",
    approach: "Buscá el templo en Bartolomé Mitre, esquina Sarmiento. Para recorrer el interior fuera de misa, consultá a la secretaría parroquial. El Obispado de Jujuy publica atención de lunes a viernes de 9:00 a 12:00 y el teléfono (03886) 498024.",
    map: "Abrir el mapa de la parroquia",
    faq: "Preguntas frecuentes",
    nearby: "Otra parada frente al templo",
    nearbyName: "Plaza Hipólito Yrigoyen de Yuto",
    sources: "Fuentes de la guía",
    routeSource: "Obispado de Jujuy: horarios de misa y secretaría",
    provinceSource: "Misioneros de la Consolata: dirección de la parroquia",
    operatorSource: "Cultura de Jujuy: actividades patronales de septiembre de 2026",
    questions: [
      { question: "¿Dónde está la iglesia de San Miguel Arcángel en Yuto?", answer: "En Bartolomé Mitre y Sarmiento, frente a la plaza Hipólito Yrigoyen. El marcador de esta guía apunta al templo." },
      { question: "¿A qué hora hay misa los domingos?", answer: "El obispado publica misa dominical a las 10:30, y otra a las 19:00 en invierno o a las 20:00 en verano. Confirmá el horario si viajás especialmente o si coincide con una festividad." },
      { question: "¿Puedo visitar el interior fuera de misa?", answer: "Consultá primero a la secretaría parroquial en su horario de atención. Si encontrás el templo cerrado, podés ver la fachada desde la calle o desde la plaza." },
      { question: "¿Cómo confirmo el programa de las fiestas patronales?", answer: "Consultá el anuncio del año de tu visita. En 2026 la provincia programó un concierto en la parroquia y otras actividades patronales en distintas sedes de Yuto." },
      { question: "¿Puedo sacar fotos dentro del templo?", answer: "Preguntá al personal parroquial antes de fotografiar el interior. Durante una celebración, mantené el paso libre y evitá interrumpir el oficio." },
      { question: "¿Dónde puedo esperar si llego antes de que abra la iglesia?", answer: "La plaza Hipólito Yrigoyen está enfrente. Si quedaste con alguien, acordá si se encontrarán en la puerta de la iglesia o en la plaza." },
    ],
  },
  en: {
    name: "St Michael the Archangel Church in Yuto",
    title: "St Michael the Archangel Church in Yuto: Mass and visits",
    description: "Find Yuto’s parish church opposite the main square, check Sunday Mass times and learn how to ask about visiting the interior.",
    card: "Find the church across from the main square and check how to visit the interior.",
    home: "Home",
    languages: "Guide languages",
    intro: "St Michael the Archangel Parish is in central Yuto in Ledesma Department. The church faces Hipólito Yrigoyen Square, and its façade has a central tower. The Consolata Missionaries serve the parish.",
    photoAlt: "Church façade in Yuto with its central tower and green base, seen from the street.",
    photoNote: "Photographed in November 2023 and resized.",
    directions: "Getting there and planning a visit",
    approach: "Find the church at Bartolomé Mitre and Sarmiento. To see the interior outside Mass, ask the parish office. The Diocese of Jujuy lists office hours from 9:00 to 12:00 on weekdays and the phone number +54 3886 498024.",
    map: "Open the parish church map",
    faq: "Frequently asked questions",
    nearby: "Another stop opposite the church",
    nearbyName: "Yuto’s Hipólito Yrigoyen Square",
    sources: "Guide sources",
    routeSource: "Diocese of Jujuy: Mass and parish office hours",
    provinceSource: "Consolata Missionaries: parish address",
    operatorSource: "Jujuy Culture: September 2026 patron saint festivities",
    questions: [
      { question: "Where is St Michael the Archangel Church in Yuto?", answer: "It is at Bartolomé Mitre and Sarmiento, facing Hipólito Yrigoyen Square. The map pin in this guide marks the church." },
      { question: "When is Sunday Mass?", answer: "The diocese lists Sunday Mass at 10:30 and another service at 19:00 in winter or 20:00 in summer. Confirm the schedule if making a special trip or visiting during a celebration." },
      { question: "Can I visit the interior outside Mass?", answer: "Ask the parish office during its listed hours. If the church is closed, you can see the façade from the public street or the square." },
      { question: "How can I check the patron saint festivities programme?", answer: "Look for the announcement for the year of your visit. In 2026 the province announced a concert at the church and other events at different venues in Yuto." },
      { question: "Can I take photos inside the church?", answer: "Ask parish staff before photographing the interior. If a service is under way, keep the aisle clear and avoid disrupting worship." },
      { question: "Where can I wait if I arrive before the church opens?", answer: "Hipólito Yrigoyen Square is across the street. If you are meeting someone, agree whether to meet at the church door or in the square." },
    ],
  },
  zh: {
    name: "尤托圣弥额尔总领天使堂",
    title: "尤托圣弥额尔总领天使堂｜弥撒与参观",
    description: "查找尤托中心广场对面的圣弥额尔总领天使堂，了解主日弥撒和入内参观的确认方式。",
    card: "查找尤托中心广场对面的教堂，了解如何确认入内参观。",
    home: "首页",
    languages: "本指南语言",
    intro: "圣弥额尔总领天使堂位于莱德斯马县尤托镇中心，正对伊里戈延广场，正面有一座中央塔楼。堂区由安慰圣母传教会负责牧灵服务。",
    photoAlt: "从街对面拍摄的尤托教堂正面，可见中央塔楼和绿色墙脚。",
    photoNote: "实拍于 2023 年 11 月，刊用图已调整尺寸。",
    directions: "怎样到达和安排参观",
    approach: "教堂位于 Bartolomé Mitre 街与 Sarmiento 街交会处。若计划在弥撒以外的时间入内，请先联系堂区办公室。胡胡伊教区公布的办公时间为周一至周五 9:00–12:00，电话为 +54 3886 498024。",
    map: "打开教堂地图",
    faq: "常见问题",
    nearby: "教堂对面的另一处停留点",
    nearbyName: "尤托伊里戈延广场",
    sources: "资料来源",
    routeSource: "胡胡伊教区的弥撒和堂区办公时间",
    provinceSource: "安慰圣母传教会的堂区地址",
    operatorSource: "胡胡伊省文化旅游厅 2026 年 9 月主保庆典活动",
    questions: [
      { question: "教堂在尤托镇哪里？", answer: "在 Bartolomé Mitre 街与 Sarmiento 街交会处，正对伊里戈延广场。本页地图的标记指向教堂。" },
      { question: "周日什么时候有弥撒？", answer: "教区公布周日 10:30 有弥撒，另有一场在冬季 19:00、夏季 20:00。若专程前往或恰逢节庆，请先确认时间。" },
      { question: "弥撒以外的时间可以入内参观吗？", answer: "请在办公时间向堂区办公室确认。若教堂关门，可以从公共街道或对面广场看外观。" },
      { question: "怎样确认主保圣人庆典的安排？", answer: "查看到访年份的公告。2026 年省方曾公布教堂内的音乐会，以及尤托其他场地的庆典活动。" },
      { question: "可以在教堂里拍照吗？", answer: "拍摄室内前请向堂区工作人员询问。遇到礼仪活动，请保持通道畅通，避免打扰。" },
      { question: "比开放时间早到可以在哪里等？", answer: "伊里戈延广场就在街对面。如果约了同行者，请事先说清在教堂门口还是广场会合。" },
    ],
  },
  it: {
    name: "Parrocchia di San Michele Arcangelo a Yuto",
    title: "San Michele Arcangelo a Yuto: messe e visita alla parrocchia",
    description: "Trova la parrocchia di fronte alla piazza centrale di Yuto e verifica gli orari delle messe e come visitare l'interno.",
    card: "Individua la chiesa di fronte alla piazza e verifica come visitarne l'interno.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "La parrocchia di San Michele Arcangelo si trova nel centro di Yuto, nel dipartimento di Ledesma. La chiesa affaccia su piazza Hipólito Yrigoyen e si riconosce dalla torre al centro della facciata. La parrocchia è affidata ai Missionari della Consolata.",
    photoAlt: "Facciata della chiesa di Yuto vista dalla strada, con la torre centrale e il basamento verde.",
    photoNote: "Foto del novembre 2023, ridimensionata.",
    directions: "Come arrivare e organizzare la visita",
    approach: "La chiesa si trova all'angolo tra Bartolomé Mitre e Sarmiento. Per visitare l'interno fuori dalla messa, contatta la segreteria parrocchiale. La diocesi di Jujuy indica che risponde dal lunedì al venerdì dalle 9:00 alle 12:00 al numero +54 3886 498024.",
    map: "Apri la mappa della parrocchia",
    faq: "Domande frequenti",
    nearby: "Un'altra sosta di fronte alla chiesa",
    nearbyName: "Piazza Hipólito Yrigoyen di Yuto",
    sources: "Fonti della guida",
    routeSource: "Diocesi di Jujuy: orari delle messe e della segreteria",
    provinceSource: "Missionari della Consolata: indirizzo della parrocchia",
    operatorSource: "Cultura di Jujuy: feste patronali del settembre 2026",
    questions: [
      { question: "Dove si trova la chiesa di San Michele Arcangelo a Yuto?", answer: "All'angolo tra Bartolomé Mitre e Sarmiento, di fronte a piazza Hipólito Yrigoyen. Il punto sulla mappa indica la chiesa." },
      { question: "A che ora si celebra la messa domenicale?", answer: "La diocesi indica una messa alle 10:30 e un'altra alle 19:00 in inverno o alle 20:00 in estate. Conferma l'orario se parti apposta o se il giorno coincide con una festa." },
      { question: "Posso visitare l'interno fuori dagli orari della messa?", answer: "Chiedi alla segreteria durante gli orari di ricevimento. Se la chiesa è chiusa, puoi vedere la facciata dalla strada pubblica o dalla piazza." },
      { question: "Come verifico il programma delle feste patronali?", answer: "Consulta l'avviso dell'anno della visita. Nel 2026 la provincia ha annunciato un concerto in chiesa e altre attività in sedi diverse di Yuto." },
      { question: "Posso fotografare l'interno della chiesa?", answer: "Chiedi al personale della parrocchia prima di scattare foto all'interno. Se c'è una celebrazione, lascia libero il passaggio ed evita di interromperla." },
      { question: "Dove posso aspettare se arrivo prima dell'apertura?", answer: "Piazza Hipólito Yrigoyen è di fronte. Se hai un appuntamento, concorda se incontrarsi all'ingresso della chiesa o in piazza." },
    ],
  },
};
