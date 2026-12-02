import type { Locale } from '../i18n/config';

export const maimaraplazaSlug = 'plaza-san-martin-maimara';
export const maimaraplazaPhoto = '/nearby/plaza-san-martin-maimara.jpg';
export const maimaraplazaPhotoSource = 'https://commons.wikimedia.org/wiki/File:Feria_Artesanal_Masi_Maky_Maimar%C3%A1_Jujuy_2026.jpg';
export const maimaraplazaMap = 'https://www.google.com/maps/place/Plaza+de+Maimara/@-23.6244141,-65.4089634,579m/data=!3m1!1e3!4m6!3m5!1s0x941b35e183564b6f:0xefaa1507a94b7cb!8m2!3d-23.6244141!4d-65.4089634!16s%2Fg%2F11qbcyrz7x';
export const maimaraplazaFair = 'https://www.turismo.jujuy.gob.ar/evento/masi-maky-maimara/';
export const maimaraplazaOfficial = 'https://www.turismomaimara.com.ar/plaza-san-martin';
export const maimaraplazaWalk = 'https://www.turismomaimara.com.ar/guias-y-excursiones';

interface SquareCopy {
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
  fairSource: string;
  officialSource: string;
  walkSource: string;
}

export const maimaraplazaCopy: Record<Locale, SquareCopy> = {
  es: {
    name: "Plaza General San Martín de Maimará",
    title: "Plaza General San Martín de Maimará | Mapa y paseo",
    description: "Ubicá la plaza pública de Maimará, reconocé su fuente y consultá cuándo se instala la feria Masi Maky.",
    card: "Encontrá la plaza de Maimará y prepará un paseo por el centro del pueblo.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "La plaza pública de Maimará tiene una fuente central y un cartel de colores con el nombre del pueblo. La capilla de la Candelaria queda enfrente. La plaza forma parte de los recorridos a pie que publica Turismo Maimará y es una de las sedes de la feria Masi Maky cuando se celebra en el pueblo.",
    photoAlt: "Músicos y puestos de la feria Masi Maky en la plaza de Maimará, con los cerros al fondo",
    photoNote: "Foto del 21 de julio de 2025, redimensionada",
    directions: "Dónde queda la plaza",
    approach: "Abrí el punto «Plaza de Maimara» y dirigite al centro del pueblo. La fuente y el cartel de colores te ayudan a reconocer la plaza. La capilla de la Candelaria sirve de referencia al cruzar la calle.",
    map: "Abrir el mapa de la plaza de Maimará",
    faq: "Preguntas para preparar la visita",
    nearby: "Una visita frente a la plaza",
    sources: "Fuentes para preparar el paseo",
    officialSource: "Turismo Maimará · Plaza General San Martín",
    walkSource: "Turismo Maimará · Guías y recorridos",
    fairSource: "Turismo de Jujuy · Feria Masi Maky 2026",
    questions: [
      { question: "¿Puedo recorrer la plaza por mi cuenta?", answer: "Sí. El municipio la presenta como plaza pública y la incluye en su recorrido por el pueblo. Podés pasar durante un paseo por el centro. Consultá la agenda local si querés coincidir con una actividad." },
      { question: "¿Cómo reconozco la plaza al llegar?", answer: "Buscá la fuente central y el cartel de colores con el nombre de Maimará. Si partís desde la capilla de la Candelaria, la plaza queda enfrente." },
      { question: "¿Cuándo se hace la feria Masi Maky?", answer: "El programa provincial anunció la edición de 2026 del 16 al 19 de julio. Para otra fecha, consultá la próxima programación antes de viajar." },
      { question: "¿Qué hay para ver durante la feria?", answer: "La edición de 2026 anunció artesanías, gastronomía y espectáculos. Revisá el programa de tu edición para saber qué puestos y actividades habrá el día que vayas." },
      { question: "¿Hay un recorrido guiado que pase por acá?", answer: "«Postales de mi pueblo» sale de la oficina de informes turísticos e incluye la plaza. El municipio indica 1,15 km para el recorrido completo. Confirmá el horario de salida con Turismo Maimará." },
      { question: "¿Qué puedo visitar al cruzar la calle?", answer: "La capilla de Nuestra Señora de la Candelaria está frente a la plaza. Podés ver la fachada durante el paseo y consultar por separado si el interior estará abierto." },
    ],
  },
  en: {
    name: "San Martín Square in Maimará",
    title: "San Martín Square in Maimará | Map and visiting guide",
    description: "Find Maimará’s public square, recognise its fountain and check when the Masi Maky fair takes place.",
    card: "Find Maimará’s main square and plan a walk through the village centre.",
    home: "Home",
    languages: "Languages",
    intro: "Maimará’s public square has a central fountain and a colourful sign spelling the village’s name. Candelaria Chapel stands across the street. The square features in the local tourism office’s walking routes and hosts part of the Masi Maky fair when it comes to town.",
    photoAlt: "Musicians and Masi Maky fair stalls in Maimará’s square, with hills in the background",
    photoNote: "Photographed on 21 July 2025, resized",
    directions: "Finding the square",
    approach: "Open the pin labelled “Plaza de Maimara” and head into the village centre. Look for the fountain and the colourful sign. Candelaria Chapel is the landmark across the street.",
    map: "Open the map of Maimará’s square",
    faq: "Planning your visit",
    nearby: "A stop across the street",
    sources: "Sources for planning a visit",
    officialSource: "Maimará tourism office · San Martín Square",
    walkSource: "Maimará tourism office · Guides and walks",
    fairSource: "Jujuy tourism office · 2026 Masi Maky fair",
    questions: [
      { question: "Can I visit the square on my own?", answer: "Yes. The municipality identifies it as a public square and includes it on its village circuit. Stop by during a walk through the centre. Check the local calendar if you want to catch an event." },
      { question: "How will I recognise the square?", answer: "Look for the fountain in the middle and the colourful Maimará sign. If you start from Candelaria Chapel, the square is across the street." },
      { question: "When does the Masi Maky fair take place?", answer: "The provincial programme listed the 2026 fair for 16–19 July. Check for the next published programme before planning a trip around the fair." },
      { question: "What can I see during the fair?", answer: "The 2026 programme listed crafts, food and performances. Check the programme for your dates to see what is scheduled on the day of your visit." },
      { question: "Is there a guided walk through the square?", answer: "“Postales de mi pueblo” starts at the tourist information office and includes the square. The municipality lists 1.15 km for the whole walk. Ask the local tourism office for the departure time." },
      { question: "What can I visit across the street?", answer: "Our Lady of Candelaria Chapel faces the square. You can see its frontage during your walk. Check separately if the chapel will be open for visitors to go inside." },
    ],
  },
  zh: {
    name: "迈马拉圣马丁广场",
    title: "迈马拉圣马丁广场｜地图、步行与手工艺市集",
    description: "查找迈马拉的公共广场，认识中央喷泉，了解如何查询 Masi Maky 手工艺市集日期。",
    card: "查找迈马拉主广场，规划镇中心步行路线。",
    home: "首页",
    languages: "语言",
    intro: "迈马拉主广场中央有喷泉，彩色标牌拼出镇名。广场对面是圣母礼拜堂。迈马拉旅游部门公布的步行路线会经过广场，镇上举办 Masi Maky 手工艺市集时，这里也是活动场地之一。",
    photoAlt: "迈马拉广场上的 Masi Maky 市集摊位和演出，远处可见山岭",
    photoNote: "拍摄于 2025 年 7 月 21 日，已缩放",
    directions: "怎么到广场",
    approach: "打开地图上标为「Plaza de Maimara」的地点，往镇中心走。找到喷泉和彩色镇名标牌就到了，街对面的圣母礼拜堂也可以作为参照。",
    map: "打开迈马拉广场地图",
    faq: "出行常见问题",
    nearby: "广场对面的参观地点",
    sources: "出行信息来源",
    officialSource: "迈马拉旅游部门｜圣马丁将军广场",
    walkSource: "迈马拉旅游部门｜向导与步行路线",
    fairSource: "胡胡伊省旅游部门｜2026 年 Masi Maky 市集",
    questions: [
      { question: "可以自己逛广场吗？", answer: "可以。市镇将这里列为公共广场，并把它纳入镇内步行路线。在镇中心散步时可以顺路到访。想赶上活动，请查当地日程。" },
      { question: "到了怎么认出广场？", answer: "找中央喷泉和彩色的 Maimará 镇名标牌。从圣母礼拜堂出来，过街就是广场。" },
      { question: "Masi Maky 市集什么时候办？", answer: "胡胡伊省公布的 2026 年活动日期是 7 月 16 至 19 日。如果计划专程看市集，出发前先查下一届公告。" },
      { question: "市集期间可以看什么？", answer: "2026 年节目列有手工艺、美食和演出。想看具体摊位或表演，请查看你到访当天的节目表。" },
      { question: "有经过广场的导览吗？", answer: "「Postales de mi pueblo」从旅游咨询处出发，会经过广场。市镇公布的全程为 1.15 公里。出发时间可向迈马拉旅游部门确认。" },
      { question: "过街还能参观哪里？", answer: "圣母礼拜堂就在广场对面。散步时可以看外观。想进去参观，请另外确认礼拜堂的开放安排。" },
    ],
  },
  it: {
    name: "Piazza San Martín di Maimará",
    title: "Piazza San Martín di Maimará | Mappa e visita",
    description: "Trova la piazza pubblica di Maimará, riconosci la fontana e scopri dove verificare le date della fiera Masi Maky.",
    card: "Trova la piazza principale di Maimará e organizza una passeggiata in centro.",
    home: "Pagina iniziale",
    languages: "Lingue",
    intro: "La piazza pubblica di Maimará ha una fontana al centro e una scritta colorata con il nome del paese. Di fronte si trova la cappella della Candelaria. La piazza fa parte dei percorsi a piedi dell’ufficio turistico e ospita alcune attività della fiera Masi Maky quando si svolge in paese.",
    photoAlt: "Musicisti e bancarelle della fiera Masi Maky nella piazza di Maimará, con i rilievi sullo sfondo",
    photoNote: "Foto del 21 luglio 2025, ridimensionata",
    directions: "Dove si trova la piazza",
    approach: "Apri il punto «Plaza de Maimara» e raggiungi il centro del paese. Riconoscerai la piazza dalla fontana e dalla scritta colorata. La cappella della Candelaria si trova dall’altro lato della strada.",
    map: "Apri la mappa della piazza di Maimará",
    faq: "Come organizzare la visita",
    nearby: "Una tappa di fronte alla piazza",
    sources: "Fonti per organizzare la visita",
    officialSource: "Turismo Maimará · Piazza San Martín",
    walkSource: "Turismo Maimará · Guide e percorsi",
    fairSource: "Turismo di Jujuy · Fiera Masi Maky 2026",
    questions: [
      { question: "Posso visitare la piazza per conto mio?", answer: "Sì. Il comune la presenta come piazza pubblica e la include nel percorso a piedi in paese. Puoi fermarti durante una passeggiata in centro. Per assistere a un evento, consulta il calendario locale." },
      { question: "Come riconosco la piazza quando arrivo?", answer: "Cerca la fontana centrale e la scritta colorata Maimará. Se parti dalla cappella della Candelaria, la piazza è di fronte." },
      { question: "Quando si tiene la fiera Masi Maky?", answer: "Il programma provinciale annunciava l’edizione 2026 dal 16 al 19 luglio. Se vuoi organizzare il viaggio intorno alla fiera, verifica le prossime date ufficiali." },
      { question: "Che cosa trovo durante la fiera?", answer: "Il programma 2026 includeva artigianato, gastronomia e spettacoli. Controlla il programma dell’edizione della tua visita per sapere che cosa è previsto quel giorno." },
      { question: "C’è un percorso guidato che passa dalla piazza?", answer: "«Postales de mi pueblo» parte dall’ufficio informazioni turistiche e passa dalla piazza. Il comune indica 1,15 km per l’intero percorso. Chiedi all’ufficio turistico di Maimará a che ora si parte." },
      { question: "Che cosa posso visitare dall’altra parte della strada?", answer: "La cappella di Nostra Signora della Candelaria si affaccia sulla piazza. Puoi vederne la facciata durante la passeggiata. Per entrare, verifica a parte l’apertura della cappella." },
    ],
  },
};
