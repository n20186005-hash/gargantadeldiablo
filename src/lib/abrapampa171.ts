import type { Locale } from '../i18n/config';

export const abrapampa171Slug = 'paseo-urbano-abra-pampa-jujuy';
export const abrapampa171Photo = '/nearby/paseo-urbano-abra-pampa-jujuy.jpg';
export const abrapampa171PhotoSource = "https://commons.wikimedia.org/wiki/File:ABRA_PAMPA.jpg";
export const abrapampa171Map = "https://mapcarta.com/es/W264567423";
export const abrapampa171Route = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf#page=167";
export const abrapampa171Province = "https://eltribunodejujuy.com/nota/2026-7-16-0-40-0-city-tour-urbano-por-puntos-de-atraccion-en-abra-pampa";
export const abrapampa171Operator = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Calendario-Verano-2026.pdf#page=25";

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

export const abrapampa171Copy: Record<Locale, ArtisanWalkCopy> = {
  es: {
    name: "Centro de Abra Pampa",
    title: "Centro de Abra Pampa: paseo a pie desde la plaza Eugenio Tello",
    description: "Ubicá la plaza Eugenio Tello, orientate en el centro de Abra Pampa y consultá cómo confirmar un recorrido guiado municipal.",
    card: "Empezá en la plaza Eugenio Tello y recorré a pie las calles céntricas de Abra Pampa.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "Abra Pampa es la cabecera del departamento Cochinoca, en la Puna jujeña. Para conocer su centro a pie, empezá en la plaza Eugenio Tello. Desde allí podés orientarte por la parroquia de Nuestra Señora del Rosario y San José y recorrer las calles públicas del entorno.",
    photoAlt: "Vista de Abra Pampa desde la carretera, con un cartel que lleva el nombre de la ciudad y las sierras al fondo.",
    photoNote: "Foto del 9 de octubre de 2022, redimensionada.",
    directions: "Cómo llegar y empezar el paseo",
    approach: "Entrá a Abra Pampa por la RN 9 y dirigite a la plaza Eugenio Tello con el marcador del mapa. Si querés sumar un guiado, consultá a la oficina de turismo qué salidas ofrece en tus fechas y dónde se encuentra el grupo.",
    map: "Abrir el mapa de la plaza Eugenio Tello",
    faq: "Preguntas frecuentes",
    nearby: "Otra visita cerca de Abra Pampa",
    nearbyName: "Cerro El Huancar",
    sources: "Fuentes de la guía",
    routeSource: "Turismo de Jujuy: guía provincial de Abra Pampa",
    provinceSource: "El Tribuno de Jujuy: recorrido urbano de julio de 2026",
    operatorSource: "Turismo de Jujuy: actividades de 2026 en la plaza",
    questions: [
      { question: "¿Dónde puedo empezar un paseo corto por Abra Pampa?", answer: "Empezá en la plaza Eugenio Tello y recorré las calles públicas de las manzanas cercanas. La parroquia frente a la plaza sirve como referencia." },
      { question: "¿Qué puedo mirar en la plaza?", answer: "Buscá las referencias a los distritos del municipio y a celebraciones de la Puna, como el Festival de la Copla y el Contrapunto, que señaló el recorrido de invierno de 2026." },
      { question: "¿Se ofrece un recorrido guiado todos los días?", answer: "La Secretaría de Cultura y Turismo municipal organizó salidas durante las vacaciones de invierno de 2026. Consultá la programación de tus fechas y confirmá el lugar de encuentro." },
      { question: "¿Se puede recorrer el centro sin entrar a edificios?", answer: "Sí. La plaza, las calles y la fachada de la parroquia se pueden incorporar a un paseo por espacios públicos. Verificá el acceso por separado si querés visitar algún interior." },
      { question: "¿Qué me conviene llevar para una vuelta a pie?", answer: "Llevá agua, abrigo y protección solar. Si recién llegás a la Puna, caminá a un ritmo cómodo y hacé la primera vuelta corta." },
      { question: "¿Puedo combinar el centro con el cerro El Huancar?", answer: "Podés hacer las dos visitas en el mismo viaje. Para el cerro, usá su propio mapa y reservá tiempo aparte del paseo por la plaza." },
    ],
  },
  en: {
    name: "Central Abra Pampa",
    title: "Central Abra Pampa: a walk from Plaza Eugenio Tello",
    description: "Find Plaza Eugenio Tello, plan a short walk in central Abra Pampa and learn where to confirm municipal guided tours.",
    card: "Start at Plaza Eugenio Tello and explore the public streets of central Abra Pampa.",
    home: "Home",
    languages: "Guide languages",
    intro: "Abra Pampa is the administrative centre of Cochinoca Department in the Jujuy Puna. To explore the centre on foot, start at Plaza Eugenio Tello. Use the Our Lady of the Rosary and Saint Joseph parish church as a landmark and explore the surrounding public streets.",
    photoAlt: "Roadside view of Abra Pampa, with a sign bearing the city’s name and hills in the background.",
    photoNote: "Photographed on 9 October 2022 and resized.",
    directions: "Getting there and starting the walk",
    approach: "Enter Abra Pampa from RN 9 and use the map pin to find Plaza Eugenio Tello. If you want a guided tour, ask the tourism office about departures during your stay and confirm the meeting point.",
    map: "Open the Plaza Eugenio Tello map",
    faq: "Frequently asked questions",
    nearby: "Another visit near Abra Pampa",
    nearbyName: "Cerro El Huancar",
    sources: "Guide sources",
    routeSource: "Jujuy Tourism: provincial guide to Abra Pampa",
    provinceSource: "El Tribuno de Jujuy: July 2026 city tour",
    operatorSource: "Jujuy Tourism: 2026 events in the square",
    questions: [
      { question: "Where should I start a short walk in Abra Pampa?", answer: "Start at Plaza Eugenio Tello and follow the public streets on the surrounding blocks. The parish church facing the square is a useful landmark." },
      { question: "What can I see in the square?", answer: "Look for references to the municipality’s districts and to Puna celebrations, such as the Festival de la Copla y el Contrapunto, highlighted on the 2026 winter tour." },
      { question: "Is there a guided tour every day?", answer: "The municipal Culture and Tourism department organised departures during the 2026 winter holidays. Check availability for your dates and confirm the meeting point." },
      { question: "Can I explore the centre without going inside buildings?", answer: "Yes. Include the square, public streets and parish church exterior in your walk. Confirm access separately for any interiors you want to visit." },
      { question: "What should I bring for a walk?", answer: "Bring water, warm layers and sun protection. If you have just arrived in the Puna, walk at a comfortable pace and keep the first walk short." },
      { question: "Can I combine the centre with Cerro El Huancar?", answer: "You can see both on the same trip. Use the separate map for Cerro El Huancar and set aside time beyond your walk around the square." },
    ],
  },
  zh: {
    name: "阿夫拉潘帕市中心",
    title: "阿夫拉潘帕市中心｜从欧亨尼奥·特略广场出发的步行路线",
    description: "查找欧亨尼奥·特略广场，安排阿夫拉潘帕市中心短程步行，并了解怎样确认市政导览。",
    card: "从欧亨尼奥·特略广场出发，步行逛阿夫拉潘帕市中心的公共街道。",
    home: "首页",
    languages: "本指南语言",
    intro: "阿夫拉潘帕是胡胡伊省普纳高原科奇诺卡县的县治。步行逛市中心，可以从欧亨尼奥·特略广场出发，以玫瑰圣母与圣若瑟教堂为地标，在附近的公共街道走一圈。",
    photoAlt: "从公路拍摄的阿夫拉潘帕，前方的路牌写着城名，背景可见山丘。",
    photoNote: "实拍于 2022 年 10 月 9 日，刊用图已调整尺寸。",
    directions: "怎样到达和开始步行",
    approach: "沿 RN 9 进入阿夫拉潘帕后，按地图标记找到欧亨尼奥·特略广场。若想参加导览，可向当地游客咨询处查询到访日期的场次，并确认集合点。",
    map: "打开欧亨尼奥·特略广场地图",
    faq: "常见问题",
    nearby: "阿夫拉潘帕附近的另一处景点",
    nearbyName: "埃尔万卡尔山",
    sources: "资料来源",
    routeSource: "胡胡伊省旅游厅的阿夫拉潘帕指南",
    provinceSource: "胡胡伊《论坛报》2026 年 7 月市区导览报道",
    operatorSource: "胡胡伊省旅游厅 2026 年广场活动日历",
    questions: [
      { question: "从哪里开始短程步行？", answer: "可从欧亨尼奥·特略广场出发，在附近街区走一圈。广场对面的教堂是显眼的地标。" },
      { question: "在广场可以看什么？", answer: "可留意介绍市镇辖区及普纳高原节庆的标识。2026 年冬季导览提到了当地对唱节的相关展示。" },
      { question: "市政导览每天都有吗？", answer: "市文化与旅游部门在 2026 年冬季假期安排过市区导览。请按到访日期查询当期场次和集合点。" },
      { question: "只走户外也能逛市中心吗？", answer: "可以把广场、公共街道和教堂外观串成短程路线。想入内参观时，请另行确认相关场馆的开放安排。" },
      { question: "步行时带什么合适？", answer: "带饮水、保暖衣物和防晒用品。初到普纳高原时，可以放慢脚步，把第一次步行安排得短一些。" },
      { question: "能把市中心和埃尔万卡尔山安排在同一次出行吗？", answer: "可以。去埃尔万卡尔山时请用它自己的地图，并在市中心步行之外另留时间。" },
    ],
  },
  it: {
    name: "Centro di Abra Pampa",
    title: "Centro di Abra Pampa: passeggiata da Plaza Eugenio Tello",
    description: "Trova Plaza Eugenio Tello, organizza una passeggiata nel centro di Abra Pampa e verifica come partecipare a una visita guidata comunale.",
    card: "Parti da Plaza Eugenio Tello per esplorare a piedi le vie del centro di Abra Pampa.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Abra Pampa è il capoluogo del dipartimento di Cochinoca nella Puna di Jujuy. Per vedere il centro a piedi, parti da Plaza Eugenio Tello. Prendi come riferimento la parrocchia di Nostra Signora del Rosario e San Giuseppe e percorri le vie pubbliche circostanti.",
    photoAlt: "Abra Pampa vista dalla strada, con il cartello della città e le montagne sullo sfondo.",
    photoNote: "Foto del 9 ottobre 2022, ridimensionata.",
    directions: "Come arrivare e iniziare la passeggiata",
    approach: "Raggiungi Abra Pampa dalla RN 9 e usa il punto sulla mappa per trovare Plaza Eugenio Tello. Se vuoi partecipare a una visita guidata, chiedi all'ufficio turistico quali partenze sono previste durante il tuo soggiorno e conferma il ritrovo.",
    map: "Apri la mappa di Plaza Eugenio Tello",
    faq: "Domande frequenti",
    nearby: "Un'altra visita vicino ad Abra Pampa",
    nearbyName: "Cerro El Huancar",
    sources: "Fonti della guida",
    routeSource: "Turismo di Jujuy: guida provinciale ad Abra Pampa",
    provinceSource: "El Tribuno de Jujuy: visita urbana di luglio 2026",
    operatorSource: "Turismo di Jujuy: attività del 2026 nella piazza",
    questions: [
      { question: "Da dove parto per una breve passeggiata ad Abra Pampa?", answer: "Inizia da Plaza Eugenio Tello e percorri le vie pubbliche degli isolati circostanti. La parrocchia di fronte alla piazza è un punto di riferimento." },
      { question: "Cosa posso osservare nella piazza?", answer: "Cerca i riferimenti ai distretti comunali e alle feste della Puna, come il Festival de la Copla y el Contrapunto, citato nella visita invernale del 2026." },
      { question: "C'è una visita guidata tutti i giorni?", answer: "L'assessorato comunale alla Cultura e al Turismo ha organizzato partenze durante le vacanze invernali del 2026. Verifica il calendario per le tue date e conferma il ritrovo." },
      { question: "Posso esplorare il centro restando all'aperto?", answer: "Sì. Puoi includere la piazza, le vie pubbliche e l'esterno della parrocchia. Se vuoi visitare un interno, verifica a parte le condizioni di accesso." },
      { question: "Cosa è meglio portare per camminare in centro?", answer: "Porta acqua, indumenti caldi e protezione solare. Se sei appena arrivato nella Puna, tieni un ritmo tranquillo e fai una prima passeggiata breve." },
      { question: "Posso abbinare il centro al Cerro El Huancar?", answer: "Puoi visitare entrambi nello stesso viaggio. Per il Cerro El Huancar usa la sua mappa e riserva tempo oltre alla passeggiata in piazza." },
    ],
  },
};
