import type { Locale } from '../i18n/config';

export const casabindovillageSlug = 'pueblo-de-casabindo-jujuy';
export const casabindovillagePhoto = '/nearby/pueblo-de-casabindo-jujuy.jpg';
export const casabindovillagePhotoSource = 'https://commons.wikimedia.org/wiki/File:ID_651_Pueblo_de_Casabindo,_plaza,_iglesia_y_casas_0210.jpg';
export const casabindovillageMap = 'https://mapcarta.com/es/20070566';
export const casabindovillageNational = 'https://www.argentina.gob.ar/capital-humano/cultura/monumentos/poblado-de-santa-ana-de-casabindo';
export const casabindovillageRoute = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_PUNA_v5.pdf#page=138';
export const casabindovillageWalk = 'https://prensa.jujuy.gob.ar/vialidad/vialidad-realizo-trabajos-mantenimiento-rutas-provinciales-n116482';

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

export const casabindovillageCommunity = 'https://prensa.jujuy.gob.ar/agenda/agenda-actividades-culturales-jujuy-n124815';

export const casabindovillageCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de Casabindo",
    title: "Pueblo de Casabindo, Jujuy | Plaza y paseo por el casco histórico",
    description: "Ubicá Casabindo por la RP 11 y prepará un paseo por la plaza Pedro Quipildor y las calles públicas del pueblo histórico.",
    card: "Explorá la plaza Pedro Quipildor y las calles del pueblo histórico.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "Casabindo es un pueblo histórico del departamento Cochinoca, en la Puna jujeña. La plaza Pedro Quipildor, frente a la iglesia de la Asunción, es un punto de partida para observar el trazado del pueblo y las casas bajas de las calles cercanas.",
    photoAlt: "Plaza de Casabindo, iglesia y casas bajas con laderas al fondo",
    photoNote: "Foto de archivo de 1989 · archivo original",
    directions: "Cómo llegar a Casabindo",
    approach: "Desde Abra Pampa, la referencia vial es la Ruta Provincial 11. Marcá Casabindo, departamento Cochinoca, y consultá el estado del camino antes de salir, sobre todo si hubo lluvias.",
    map: "Abrir el mapa del pueblo",
    faq: "Preguntas para preparar la parada",
    nearby: "Otra parada en Cochinoca",
    sources: "Fuentes para preparar la visita",
    routeSource: "Turismo de Jujuy · Guía de la Puna, plaza y capillas posas",
    walkSource: "Vialidad de Jujuy · Tramo Abra Pampa–Rachaite–Casabindo",
    nationalSource: "Patrimonio argentino · Poblado de Santa Ana de Casabindo",
    communitySource: "Gobierno de Jujuy · Agenda cultural provincial",
    questions: [
      { question: "¿Qué punto marco en el mapa?", answer: "Elegí la localidad de Casabindo, en Cochinoca. El marcador de la iglesia sirve para orientarte a pie cerca de la plaza. Para el viaje, usá el punto del pueblo." },
      { question: "¿Dónde empiezo si tengo poco tiempo?", answer: "Empezá en la plaza Pedro Quipildor, frente a la iglesia. Desde el espacio público podés mirar la fachada y las pequeñas capillas de las esquinas, llamadas posas. Seguí por las calles próximas. Para entrar al templo, confirmá por separado si recibe visitas." },
      { question: "¿Qué detalles puedo observar en las calles?", answer: "Buscá las casas bajas y los muros de piedra o adobe desde la calle. La ficha patrimonial documenta el uso de cardón y un trazado en cuadrícula con manzanas irregulares. Al alejarte de la plaza, fijate cómo cambia el ancho de las manzanas." },
      { question: "¿Por qué el pueblo y la iglesia figuran por separado en el registro patrimonial?", answer: "El registro nacional protege dos bienes. La iglesia fue declarada Monumento Histórico en 1941. El poblado de Santa Ana de Casabindo, que incluye el conjunto de calles y edificaciones, fue declarado Lugar Histórico en 1975." },
      { question: "¿Qué conviene confirmar sobre el camino desde Abra Pampa?", answer: "Consultá a Vialidad de Jujuy por el tramo de la RP 11 que pasa por Rachaite. Las lluvias pueden interrumpir el acceso. Antes de salir, averiguá si el tramo está transitable y si hay desvíos." },
      { question: "¿Qué cambia si la visita coincide con una fiesta anunciada?", answer: "Para un paseo habitual, la plaza y las calles aledañas son los puntos de referencia. Si coincide con una actividad de la agenda provincial, averiguá qué accesos peatonales y vehiculares estarán habilitados ese día." },
    ],
  },
  en: {
    name: "Casabindo Village",
    title: "Casabindo Village, Jujuy | Square and historic village walk",
    description: "Find Casabindo via Provincial Route 11 and plan a walk around Pedro Quipildor Square and the public streets of the historic village.",
    card: "Explore Pedro Quipildor Square and the streets of the historic village.",
    home: "Home",
    languages: "Languages",
    intro: "Casabindo is a historic village in the Cochinoca department of Jujuy’s Puna. Pedro Quipildor Square, opposite the Church of the Assumption, is a starting point for seeing the village layout and the low houses along its nearby streets.",
    photoAlt: "Casabindo square, church and low houses with hills behind them",
    photoNote: "Archive photograph from 1989 · original file",
    directions: "Getting to Casabindo",
    approach: "Provincial Route 11 is the approach from Abra Pampa. Select Casabindo in the Cochinoca department and check road conditions before departure, especially after rain.",
    map: "Open the village map",
    faq: "Planning your stop",
    nearby: "Another stop in Cochinoca",
    sources: "Sources for planning your visit",
    routeSource: "Jujuy Tourism · Puna guide, square and corner chapels",
    walkSource: "Jujuy road authority · Abra Pampa–Rachaite–Casabindo section",
    nationalSource: "Argentina’s heritage register · Village of Santa Ana de Casabindo",
    communitySource: "Government of Jujuy · Provincial cultural calendar",
    questions: [
      { question: "Which pin should I use on the map?", answer: "Use the Casabindo village pin in Cochinoca. The church marker helps you get your bearings on foot near the square. Use the village pin for the drive." },
      { question: "Where should I start on a short stop?", answer: "Start at Pedro Quipildor Square opposite the church. From public space you can see the façade and look for the small corner chapels known as posas. Then walk the surrounding streets. Confirm access separately if you want to go inside the church." },
      { question: "What should I look for on the streets?", answer: "Look for low houses and stone or adobe walls from the street. The heritage description records the use of cardón cactus wood and a street plan with irregular blocks. Notice how block widths vary as you walk away from the square." },
      { question: "Why are the village and the church listed separately?", answer: "The national register protects two distinct places. The church became a Historic Monument in 1941. The village of Santa Ana de Casabindo, including its network of streets and buildings, became a Historic Site in 1975." },
      { question: "What should I check about the road from Abra Pampa?", answer: "Ask the Jujuy road authority about the Provincial Route 11 section via Rachaite. Rain can cut off access. Check whether this section is passable and whether detours are in place before setting out." },
      { question: "What changes if my visit falls on a festival day?", answer: "For an ordinary walk, use the square and nearby streets. If your visit coincides with an event listed in the provincial calendar, find out which streets will be open to pedestrians and vehicles that day." },
    ],
  },
  zh: {
    name: "卡萨宾多村",
    title: "胡胡伊卡萨宾多村｜广场与历史街巷",
    description: "从阿布拉潘帕经 11 号省道前往卡萨宾多，了解佩德罗·基皮尔多尔广场和历史村落的公共街道。",
    card: "从佩德罗·基皮尔多尔广场出发，走访历史街巷。",
    home: "首页",
    languages: "语言",
    intro: "卡萨宾多位于胡胡伊省普纳高原的科奇诺卡县。佩德罗·基皮尔多尔广场就在圣母升天教堂对面，适合从这里步行，观察历史村落的街巷格局和沿街低矮的房屋。",
    photoAlt: "卡萨宾多的广场、教堂和低矮村屋，远处可见山坡",
    photoNote: "1989 年档案照片 · 原始文件",
    directions: "怎么去卡萨宾多",
    approach: "从阿布拉潘帕出发，走 11 号省道。地图上选择科奇诺卡县的卡萨宾多村。出发前核对路况，下雨后尤其要确认。",
    map: "打开村落地图",
    faq: "到访常见问题",
    nearby: "科奇诺卡县的另一处停留点",
    sources: "到访资料来源",
    routeSource: "胡胡伊旅游部门｜普纳指南、广场及角隅小礼拜堂",
    walkSource: "胡胡伊公路部门｜阿布拉潘帕经拉柴特至卡萨宾多路段",
    nationalSource: "阿根廷文化遗产名录｜圣安娜德卡萨宾多村落",
    communitySource: "胡胡伊省政府｜省文化活动日程",
    questions: [
      { question: "地图上选哪个地点？", answer: "开车导航选科奇诺卡县的卡萨宾多村落点。抵达广场附近后，可用教堂地图点作为步行地标。" },
      { question: "短暂停留从哪里走起？", answer: "从教堂对面的佩德罗·基皮尔多尔广场出发。站在公共区域可以看教堂正面，也可留意广场角隅称作 posas 的小礼拜堂，再沿附近公共街道走一段。想进教堂的话，请另行确认当天是否开放。" },
      { question: "沿街可以观察哪些建筑细节？", answer: "可以从街上看低矮村屋和石墙、土坯墙。国家遗产资料还记载了当地使用柱形仙人掌木材，以及网格中大小不一的街区。走出广场后，可以留意各街区宽度的变化。" },
      { question: "为什么遗产名录单列村落和教堂？", answer: "国家名录分别登记了两处遗产。教堂于 1941 年列为历史纪念建筑，街巷与建筑构成的圣安娜德卡萨宾多村落于 1975 年列为历史遗址。" },
      { question: "从阿布拉潘帕出发前要确认什么？", answer: "向胡胡伊公路部门查询 11 号省道经拉柴特的路段。降雨可能造成中断。上路前确认是否能通行、是否需要绕路。" },
      { question: "如果碰上节庆，散步安排要怎么改？", answer: "平日可以广场和周围街道为步行起点。若当天有省文化日程公布的活动，先问清哪些街道开放步行、哪些允许车辆通行。" },
    ],
  },
  it: {
    name: "Borgo di Casabindo",
    title: "Borgo di Casabindo, Jujuy | Piazza e passeggiata nel borgo storico",
    description: "Raggiungi Casabindo dalla Ruta Provincial 11 e organizza una passeggiata tra piazza Pedro Quipildor e le strade pubbliche del borgo storico.",
    card: "Esplora piazza Pedro Quipildor e le vie del borgo storico.",
    home: "Home",
    languages: "Lingue",
    intro: "Casabindo è un borgo storico del dipartimento di Cochinoca, nella Puna di Jujuy. Piazza Pedro Quipildor, di fronte alla chiesa dell’Assunzione, è un punto di partenza per osservare la pianta del borgo e le case basse delle vie circostanti.",
    photoAlt: "La piazza, la chiesa e le case basse di Casabindo, con le colline sullo sfondo",
    photoNote: "Fotografia d’archivio del 1989 · file originale",
    directions: "Come arrivare a Casabindo",
    approach: "Da Abra Pampa il riferimento è la Ruta Provincial 11. Seleziona Casabindo nel dipartimento di Cochinoca e verifica le condizioni della strada prima di partire, soprattutto dopo le piogge.",
    map: "Apri la mappa del borgo",
    faq: "Domande per organizzare la sosta",
    nearby: "Un’altra sosta a Cochinoca",
    sources: "Fonti per organizzare la visita",
    routeSource: "Turismo di Jujuy · Guida della Puna, piazza e cappelle d’angolo",
    walkSource: "Viabilità di Jujuy · Tratto Abra Pampa–Rachaite–Casabindo",
    nationalSource: "Patrimonio argentino · Insediamento di Santa Ana de Casabindo",
    communitySource: "Governo di Jujuy · Calendario culturale provinciale",
    questions: [
      { question: "Quale punto devo scegliere sulla mappa?", answer: "Per arrivare in auto scegli il punto del borgo di Casabindo, a Cochinoca. Il segnaposto della chiesa serve per orientarti a piedi vicino alla piazza." },
      { question: "Da dove comincio se ho poco tempo?", answer: "Parti da piazza Pedro Quipildor, davanti alla chiesa. Dallo spazio pubblico puoi vedere la facciata e cercare le piccole cappelle d’angolo, dette posas. Prosegui nelle vie vicine. Se vuoi entrare in chiesa, verifica l’apertura per il giorno della visita." },
      { question: "Quali dettagli si possono osservare lungo le vie?", answer: "Dalla strada osserva le case basse e i muri in pietra o adobe. La scheda del patrimonio documenta l’uso del legno del cardón e una pianta a griglia con isolati irregolari. Allontanandoti dalla piazza, nota come cambia la larghezza degli isolati." },
      { question: "Perché il borgo e la chiesa sono registrati separatamente?", answer: "Il registro nazionale tutela due beni distinti. La chiesa è stata dichiarata monumento storico nel 1941. L’insediamento di Santa Ana de Casabindo, con il suo insieme di strade ed edifici, è stato dichiarato luogo storico nel 1975." },
      { question: "Che cosa verificare sulla strada da Abra Pampa?", answer: "Chiedi all’ente stradale di Jujuy del tratto della Ruta Provincial 11 che passa per Rachaite. La pioggia può interrompere l’accesso. Prima di partire verifica se il tratto è percorribile e se ci sono deviazioni." },
      { question: "Come cambia la visita se coincide con una festa?", answer: "Per una normale passeggiata, usa la piazza e le vie circostanti come riferimento. Se il calendario provinciale segnala una festa per quel giorno, informati sugli accessi pedonali e su quelli aperti ai veicoli." },
    ],
  },
};
