import type { Locale } from '../i18n/config';

export const barrancasSlug = 'pueblo-de-barrancas-jujuy';
export const barrancasPhoto = '/nearby/pueblo-de-barrancas-jujuy.jpg';
export const barrancasPhotoSource = 'https://commons.wikimedia.org/wiki/File:Atardecer_en_el_pueblo_de_Barrancas,_Jujuy,_Argentina_(2026).jpg';
export const barrancasMap = 'https://mapcarta.com/es/20079762';
export const barrancasNational = 'https://prensa.jujuy.gob.ar/jujuy/jujuy-fortalece-la-cadena-textil-distinciones-pachamama-y-el-lanzamiento-profibra-360-n125871';
export const barrancasRoute = 'https://www.argentina.gob.ar/jefatura/turismo/best-tourism-villages-argentina/barrancas-jujuy';
export const barrancasWalk = 'https://ediciones.proyungas.org.ar/wp-content/uploads/2022/03/Guia-AP-Jujuy_-2-Edicion2021_FINAL_17-12-21_compressed.pdf#page=76';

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
  nationalSource: string;
  communitySource: string;
  routeSource: string;
  walkSource: string;
}

export const barrancasCommunity = 'https://www.turismo.jujuy.gob.ar/contacto/';

export const barrancasCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de Barrancas",
    title: "Barrancas (Abdón Castro Tolay), Jujuy | Plaza y vida del pueblo",
    description: "Ubicá Barrancas en Cochinoca, recorré las calles públicas cercanas a su plaza y averiguá por propuestas de la comunidad.",
    card: "Encontrá la plaza 9 de Julio y cómo consultar por propuestas de la comunidad.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "Barrancas, también conocido como Abdón Castro Tolay, es un pueblo de la Puna jujeña. La plaza 9 de Julio, junto a la iglesia de Nuestra Señora del Rosario, es un punto de partida para caminar por el centro y entender cómo se asentó el pueblo al pie de los paredones.",
    photoAlt: "Casas y calles del pueblo de Barrancas al atardecer, con los paredones detrás",
    photoNote: "Foto de archivo del 3 de junio de 2026, publicada sin cambios",
    directions: "Dónde queda y por dónde empezar",
    approach: "Marcá primero la localidad de Abdón Castro Tolay en Cochinoca. Para la vuelta a pie, abrí el mapa de la plaza y tomá la iglesia como referencia exterior. El paseo propuesto transcurre por la plaza y las calles públicas próximas.",
    map: "Abrir el mapa de Barrancas",
    faq: "Preguntas para preparar la parada",
    nearby: "Otro pueblo del departamento Cochinoca",
    sources: "Fuentes para preparar la visita",
    routeSource: "Turismo de Argentina · Ficha de Barrancas",
    walkSource: "Guía de Áreas Protegidas de Jujuy · Historia del pueblo y placa de la plaza",
    nationalSource: "Gobierno de Jujuy · Reconocimiento a las tejedoras de Kisma",
    communitySource: "Turismo de Jujuy · Oficinas de información",
    questions: [
      { question: "¿Qué nombre busco en el mapa?", answer: "Buscá Abdón Castro Tolay en el departamento Cochinoca, Jujuy. Es el marcador de la localidad que también se conoce como Barrancas. Usá el mapa de la plaza para ubicar el centro con más precisión." },
      { question: "¿Desde dónde empiezo a caminar por el centro?", answer: "Empezá en la plaza 9 de Julio, marcada como Plaza Central. La iglesia de Nuestra Señora del Rosario queda al sur de la plaza y su exterior sirve para orientarte al recorrer las calles de ese lado." },
      { question: "¿A quién recuerda la placa de la plaza?", answer: "La guía provincial registra una placa en homenaje a Abdón Castro Tolay, el maestro que propuso trasladar el poblado a un sitio más reparado. En su honor, el pueblo recibió su nombre en 1954." },
      { question: "¿Qué son los paredones que se ven detrás del pueblo?", answer: "Son las barrancas que dieron al pueblo su nombre. La foto de archivo permite distinguir las calles del casco y, detrás de ellas, la pared rocosa que enmarca el valle." },
      { question: "¿Qué nombre puedo preguntar si me interesan los tejidos?", answer: "Kisma es un colectivo de tejedoras de Barrancas reconocido por la provincia en noviembre de 2026. Si querés conocer su trabajo, preguntá por una muestra pública o una actividad que anuncien las propias artesanas." },
      { question: "¿Cómo confirmo una actividad comunitaria para mi fecha?", answer: "Usá el directorio oficial de Turismo de Jujuy para pedir el contacto local. Confirmá con quien organiza la actividad la fecha, el lugar público de encuentro y si hace falta reservar. Guiate por la convocatoria de esa edición." },
    ],
  },
  en: {
    name: "Barrancas Village",
    title: "Barrancas (Abdón Castro Tolay), Jujuy | Village square and community life",
    description: "Find Barrancas in Cochinoca, walk the public streets around its square and learn how to check for community-led activities.",
    card: "Find Plaza 9 de Julio and learn how to ask about community activities.",
    home: "Home",
    languages: "Languages",
    intro: "Barrancas, also known as Abdón Castro Tolay, is a village in Jujuy's Puna. Plaza 9 de Julio, beside the Church of Our Lady of the Rosary, is a starting point for a walk through the centre and a look at how the village sits below the cliffs.",
    photoAlt: "Houses and streets in Barrancas at sunset, with cliffs behind the village",
    photoNote: "Archival photograph from 3 June 2026, reproduced unchanged",
    directions: "Find the village and your starting point",
    approach: "Select the locality of Abdón Castro Tolay in Cochinoca first. For a short walk, open the square map and use the church exterior as a landmark. The walk stays around the square and nearby public streets.",
    map: "Open the Barrancas village map",
    faq: "Questions to plan your stop",
    nearby: "Another village in Cochinoca Department",
    sources: "Sources for planning your visit",
    routeSource: "Argentina Tourism · Barrancas village profile",
    walkSource: "Jujuy protected areas guide · Village history and the plaque in the square",
    nationalSource: "Jujuy Government · Recognition for the Kisma weaving group",
    communitySource: "Jujuy Tourism · Visitor information offices",
    questions: [
      { question: "Which name should I look for on the map?", answer: "Look for Abdón Castro Tolay in Cochinoca Department, Jujuy. This is the village pin for Barrancas. Open the separate square map to pinpoint the centre." },
      { question: "Where should I start a short walk through the village?", answer: "Start at Plaza 9 de Julio, marked as Plaza Central. The Church of Our Lady of the Rosary stands south of the square. Use its exterior to orient yourself on the surrounding streets." },
      { question: "Who is commemorated by the plaque in the square?", answer: "The provincial guide records a plaque honouring Abdón Castro Tolay, the teacher who proposed moving the village to a more sheltered site. The village was named after him in 1954." },
      { question: "What are the cliffs behind the village?", answer: "They are the barrancas that gave the village its name. The archival photograph shows the streets of the village with the rock face framing the valley behind them." },
      { question: "Who can I ask about if I am interested in weaving?", answer: "Kisma is a weaving group from Barrancas that Jujuy recognised in November 2026. If you want to see their work, ask about a public exhibition or an activity announced by the weavers themselves." },
      { question: "How can I confirm a community activity for my dates?", answer: "Use Jujuy Tourism's directory to ask for a local contact. Check the date, public meeting place and any booking requirement with the organiser. Use the announcement for the specific event you plan to attend." },
    ],
  },
  zh: {
    name: "巴兰卡斯村",
    title: "巴兰卡斯村（阿夫东·卡斯特罗·托莱）｜广场与社区生活",
    description: "找到科奇诺卡县的巴兰卡斯村，沿广场周边的公共街道短走，并了解如何核实社区主导的活动。",
    card: "找到七月九日广场，了解如何查询当地社区活动。",
    home: "首页",
    languages: "语言",
    intro: "巴兰卡斯又称阿夫东·卡斯特罗·托莱，是胡胡伊省普纳高原上的村落。七月九日广场挨着玫瑰圣母教堂。可以从广场沿附近公共街道走一段，看看村落如何坐落在岩壁下方。",
    photoAlt: "日落时分的巴兰卡斯村房屋和街道，村后可见高大的岩壁",
    photoNote: "2026 年 6 月 3 日存档照片，原样刊载",
    directions: "找到村落和步行起点",
    approach: "先在地图上选择科奇诺卡县的 Abdón Castro Tolay 村点。再打开广场地图，用教堂外观辨认方向。短走范围是广场和邻近公共街道。",
    map: "打开巴兰卡斯村地图",
    faq: "到访前常见问题",
    nearby: "科奇诺卡县的另一座村落",
    sources: "参观资料",
    routeSource: "阿根廷旅游部门 · 巴兰卡斯村资料",
    walkSource: "胡胡伊省保护区指南 · 村落历史与广场纪念牌",
    nationalSource: "胡胡伊省政府 · 对 Kisma 编织团体的表彰",
    communitySource: "胡胡伊旅游部门 · 旅游咨询处",
    questions: [
      { question: "地图上应搜哪个名字？", answer: "搜索位于胡胡伊省科奇诺卡县的 Abdón Castro Tolay。它就是巴兰卡斯的村落标记。要找村中心，可再打开单独的广场地图。" },
      { question: "在村中心从哪里开始短走？", answer: "从七月九日广场出发。地图上标作 Plaza Central。玫瑰圣母教堂位于广场南侧，在周边街道上可用教堂外观辨认方向。" },
      { question: "广场上的纪念牌纪念谁？", answer: "省指南记录了纪念阿夫东·卡斯特罗·托莱的牌匾。他是一名教师，曾提议把村落迁到较为避风的位置。1954 年，村落以他的名字命名。" },
      { question: "村后成排的岩壁是什么？", answer: "这些岩壁在当地称作 barrancas，村名就来自这个词。档案照片里可以分辨村内的街道，以及村后围合河谷的岩壁。" },
      { question: "想了解当地编织，可以打听哪个团体？", answer: "Kisma 是巴兰卡斯的编织团体，曾于 2026 年 11 月获胡胡伊省表彰。想看她们的作品，可询问有没有公开展出，或查看由手艺人自己公布的活动。" },
      { question: "怎样核实到访当天的社区活动？", answer: "通过胡胡伊旅游部门的咨询处目录向工作人员索取当地联络渠道。再向活动组织者核对日期、公共集合点及是否需要预约，以该场活动的公告为准。" },
    ],
  },
  it: {
    name: "Borgo di Barrancas",
    title: "Barrancas (Abdón Castro Tolay), Jujuy | Piazza e vita del borgo",
    description: "Individua Barrancas a Cochinoca, percorri le vie pubbliche attorno alla piazza e scopri come verificare le attività della comunità.",
    card: "Individua Plaza 9 de Julio e scopri a chi chiedere delle attività della comunità.",
    home: "Home",
    languages: "Lingue",
    intro: "Barrancas, nota anche come Abdón Castro Tolay, è un borgo nella Puna di Jujuy. Plaza 9 de Julio, accanto alla chiesa di Nostra Signora del Rosario, è un punto di partenza per passeggiare nel centro e osservare il borgo ai piedi delle pareti rocciose.",
    photoAlt: "Case e strade di Barrancas al tramonto, con le pareti rocciose dietro il borgo",
    photoNote: "Foto d'archivio del 3 giugno 2026, riprodotta senza modifiche",
    directions: "Dove si trova e da dove partire",
    approach: "Scegli innanzitutto la località di Abdón Castro Tolay a Cochinoca. Per una breve passeggiata, apri la mappa della piazza e usa l'esterno della chiesa come riferimento. Il giro si svolge attorno alla piazza e lungo le vie pubbliche vicine.",
    map: "Apri la mappa del borgo di Barrancas",
    faq: "Domande per preparare la sosta",
    nearby: "Un altro borgo nel dipartimento di Cochinoca",
    sources: "Fonti per preparare la visita",
    routeSource: "Turismo argentino · Scheda di Barrancas",
    walkSource: "Guida alle aree protette di Jujuy · Storia del borgo e targa in piazza",
    nationalSource: "Governo di Jujuy · Riconoscimento alle tessitrici di Kisma",
    communitySource: "Turismo di Jujuy · Uffici di informazione turistica",
    questions: [
      { question: "Quale nome cerco sulla mappa?", answer: "Cerca Abdón Castro Tolay nel dipartimento di Cochinoca, Jujuy. È il punto del borgo noto anche come Barrancas. Per localizzare il centro, apri la mappa separata della piazza." },
      { question: "Da dove parto per un giro del centro?", answer: "Parti da Plaza 9 de Julio, indicata come Plaza Central. La chiesa di Nostra Signora del Rosario si trova a sud della piazza. Usa l'esterno come riferimento lungo le vie circostanti." },
      { question: "Chi ricorda la targa in piazza?", answer: "La guida provinciale documenta una targa dedicata ad Abdón Castro Tolay, il maestro che propose di trasferire il borgo in un luogo più riparato. Nel 1954 il borgo prese il suo nome." },
      { question: "Che cosa sono le pareti rocciose dietro il borgo?", answer: "Sono le barrancas da cui il borgo ha preso il nome. Nella foto d'archivio si distinguono le strade dell'abitato e le pareti che delimitano la valle sullo sfondo." },
      { question: "A quale gruppo posso chiedere informazioni sulla tessitura?", answer: "Kisma è un collettivo di tessitrici di Barrancas premiato dalla provincia nel novembre 2026. Per conoscere il loro lavoro, chiedi di eventuali mostre pubbliche o di attività annunciate dalle tessitrici stesse." },
      { question: "Come verifico le attività della comunità per le mie date?", answer: "Consulta l'elenco degli uffici di Turismo di Jujuy e chiedi un contatto locale. Verifica con chi organizza la data, il punto di ritrovo pubblico e l'eventuale prenotazione. Fai riferimento all'annuncio dell'evento specifico." },
    ],
  },
};
