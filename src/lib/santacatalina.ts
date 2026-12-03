import type { Locale } from '../i18n/config';

export const santacatalinaSlug = 'pueblo-de-santa-catalina-jujuy';
export const santacatalinaPhoto = '/nearby/pueblo-de-santa-catalina-jujuy.jpg';
export const santacatalinaPhotoSource = 'https://commons.wikimedia.org/wiki/File:Llama_en_las_calles_de_Santa_Catalina.jpg';
export const santacatalinaMap = 'https://mapcarta.com/es/20018578';
export const santacatalinaSetting = 'https://comisiondefilmaciones.jujuy.gob.ar/locaciones/santa-catalina/';
export const santacatalinaRoute = 'https://prensa.jujuy.gob.ar/santa-catalina/prevencion-violencia-genero-jujuy-el-gobierno-acompana-las-jornadas-veraniegas-n122337';
export const santacatalinaHistory = 'https://prensa.jujuy.gob.ar/cultura/agenda-semanal-la-cultura-n121843';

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
  settingSource: string;
  visitorInfoSource: string;
  routeSource: string;
  historySource: string;
}

export const santacatalinaVisitorInfo = 'https://www.turismo.jujuy.gob.ar/contacto/';

export const santacatalinaCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de Santa Catalina",
    title: "Santa Catalina, Jujuy | Plaza San Martín y paseo por el pueblo",
    description: "Ubicá Santa Catalina en la Puna de Jujuy, empezá en la Plaza San Martín y prepará un paseo por las calles públicas del pueblo.",
    card: "Encontrá la Plaza San Martín y prepará una vuelta por las calles de Santa Catalina.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "Santa Catalina es un pueblo del norte de Jujuy. Si vas a hacer una parada corta, empezá en la Plaza San Martín y recorré las calles públicas cercanas. La iglesia histórica frente a la plaza sirve de referencia para orientarte en el centro.",
    photoAlt: "Una llama en la vereda de una calle de Santa Catalina, junto a una pared de adobe",
    photoNote: "Fotografía publicada el 11 de junio de 2026, reproducida sin cambios",
    directions: "Dónde queda y cómo organizar la llegada",
    approach: "Elegí el punto del pueblo de Santa Catalina, en la Puna de Jujuy. Antes de salir, consultá a Vialidad por el acceso local desde La Quiaca y confirmá el regreso con tu transporte. La vuelta por el centro abarca la plaza y las calles públicas.",
    map: "Abrir el mapa del pueblo",
    faq: "Preguntas para preparar la parada",
    nearby: "Otro pueblo del departamento Santa Catalina",
    sources: "Fuentes para preparar la visita",
    routeSource: "Gobierno de Jujuy · Uso comunitario de la plaza central",
    historySource: "Gobierno de Jujuy · Nombre de la Plaza San Martín",
    settingSource: "Comisión de Filmaciones de Jujuy · Trazado y entorno del pueblo",
    visitorInfoSource: "Turismo de Jujuy · Oficinas de información",
    questions: [
      { question: "¿Qué Santa Catalina tengo que elegir en el mapa?", answer: "Seleccioná el pueblo de Santa Catalina en el extremo norte de Jujuy. El marcador señala la localidad. Buscá la plaza central al llegar al casco, frente a la iglesia histórica." },
      { question: "¿Dónde empiezo si tengo poco tiempo?", answer: "Empezá en la Plaza San Martín. Mirá la fachada de la iglesia desde la plaza y seguí por las calles que la rodean. Podés hacer la vuelta sin entrar a ningún edificio." },
      { question: "¿Qué conviene averiguar antes de salir desde La Quiaca?", answer: "Consultá a Vialidad por el estado del acceso a Santa Catalina. Si contratás transporte, acordá el punto de encuentro y el regreso antes de salir." },
      { question: "¿Puedo contar con entrar a la iglesia o al museo?", answer: "Si querés visitar un interior, consultá antes con la institución correspondiente. Para una parada por tu cuenta, organizá la visita alrededor de la plaza y de las fachadas visibles desde la calle." },
      { question: "¿La plaza se usa para actividades del pueblo?", answer: "Sí. El Gobierno de Jujuy documentó allí la apertura de las jornadas comunitarias de enero de 2026. Para combinar tu paseo con un acto, buscá la fecha y el lugar en la agenda provincial." },
      { question: "¿Qué muestra la foto de esta guía?", answer: "Muestra una llama en una vereda del pueblo, junto a una pared de adobe. Si sacás fotos durante tu vuelta, quedate en la vía pública y pedí permiso antes de retratar a personas." },
    ],
  },
  en: {
    name: "Santa Catalina Village",
    title: "Santa Catalina, Jujuy | Plaza San Martín and village walk",
    description: "Find Santa Catalina in Jujuy's Puna, start at Plaza San Martín and plan a short walk on the village's public streets.",
    card: "Find Plaza San Martín and plan a walk through the public streets of Santa Catalina.",
    home: "Home",
    languages: "Languages",
    intro: "Santa Catalina is a village in northern Jujuy. On a short stop, start at Plaza San Martín and explore the nearby public streets. The historic church facing the square is a landmark for finding your way around the centre.",
    photoAlt: "A llama on a sidewalk in Santa Catalina beside an adobe wall",
    photoNote: "Photograph published on 11 June 2026, reproduced unchanged",
    directions: "Find the village and plan your approach",
    approach: "Select the village of Santa Catalina in Jujuy's Puna. Before leaving, ask the provincial road authority about the local approach from La Quiaca and confirm the return trip with your driver. The centre walk covers the square and public streets.",
    map: "Open the village map",
    faq: "Questions to plan your stop",
    nearby: "Another village in Santa Catalina Department",
    sources: "Sources for planning your visit",
    routeSource: "Jujuy Government · Community use of the central square",
    historySource: "Jujuy Government · Name of Plaza San Martín",
    settingSource: "Jujuy Film Commission · Village layout and setting",
    visitorInfoSource: "Jujuy Tourism · Visitor information offices",
    questions: [
      { question: "Which Santa Catalina should I select on the map?", answer: "Choose the village of Santa Catalina in far northern Jujuy. The marker identifies the settlement. Once in the village centre, look for the main square opposite the historic church." },
      { question: "Where should I start if I have little time?", answer: "Start at Plaza San Martín. See the church façade from the square and continue along the surrounding streets. You can complete the walk without entering a building." },
      { question: "What should I check before leaving La Quiaca?", answer: "Ask the provincial road authority about the approach to Santa Catalina. If you arrange a ride, agree on a pickup point and the return trip before leaving." },
      { question: "Can I count on going inside the church or museum?", answer: "Check with the institution in advance if you want to go inside. For a stop on your own, plan around the square and the exteriors you can see from the street." },
      { question: "Does the square host village events?", answer: "Yes. The Jujuy government recorded the opening of community activities there in January 2026. Check the provincial calendar for the date and venue if you want to combine a walk with an event." },
      { question: "What does the photograph in this guide show?", answer: "It shows a llama on a village sidewalk next to an adobe wall. If you take pictures on the walk, stay on public streets and ask before photographing people." },
    ],
  },
  zh: {
    name: "圣卡塔利娜村",
    title: "胡胡伊圣卡塔利娜村｜圣马丁广场与公共街道",
    description: "在胡胡伊普纳高原找到圣卡塔利娜村，从圣马丁广场出发，沿公共街道短走一圈。",
    card: "找到圣马丁广场，沿圣卡塔利娜村的公共街道走一圈。",
    home: "首页",
    languages: "语言",
    intro: "圣卡塔利娜村位于胡胡伊省北部。短暂停留可以从圣马丁广场出发，沿附近的公共街道走走。广场对面的历史教堂是辨认村中心的地标。",
    photoAlt: "圣卡塔利娜村街边一只站在土坯墙旁的羊驼",
    photoNote: "照片发布于 2026 年 6 月 11 日，原样刊载",
    directions: "找到村落和前往路线",
    approach: "在地图上选胡胡伊普纳高原的圣卡塔利娜村。出发前向省公路部门核实从拉基亚卡前往村里的路况，并和司机约好返程。村中心步行范围为广场和公共街道。",
    map: "打开村落地图",
    faq: "出发前常见问题",
    nearby: "圣卡塔利娜县的另一座村落",
    sources: "参观信息来源",
    routeSource: "胡胡伊省政府 · 中心广场的社区活动",
    historySource: "胡胡伊省政府 · 圣马丁广场名称",
    settingSource: "胡胡伊省影视委员会 · 村落街道与周边环境",
    visitorInfoSource: "胡胡伊省旅游部门 · 游客咨询办公室",
    questions: [
      { question: "地图上该选哪个圣卡塔利娜？", answer: "选择胡胡伊省最北部一带的圣卡塔利娜村。地图图钉代表整个村落。抵达村中心后，可在历史教堂对面找到中心广场。" },
      { question: "停留时间短，从哪里开始？", answer: "从圣马丁广场出发。在广场看教堂外观，再沿周围街道走一圈。整段步行都可以在室外完成。" },
      { question: "从拉基亚卡出发前要确认什么？", answer: "向省公路部门核实通往圣卡塔利娜村的路况。如果预约车辆，出发前就约好接车地点和返程。" },
      { question: "教堂或博物馆能入内吗？", answer: "有意入内时，请事先向管理方确认。自行短暂停留，可安排在广场和从街道能看见的建筑外观。" },
      { question: "广场会举办村里的活动吗？", answer: "会。省政府记录了 2026 年 1 月在中心广场举行的社区活动开幕式。想同时参加活动，可在省文化日程核对日期和地点。" },
      { question: "照片拍的是什么？", answer: "照片里是一只站在村内人行道上的羊驼，旁边是土坯墙。自己拍照时请留在公共街道，给人拍照前先征得同意。" },
    ],
  },
  it: {
    name: "Borgo di Santa Catalina",
    title: "Santa Catalina, Jujuy | Plaza San Martín e passeggiata nel borgo",
    description: "Individua Santa Catalina nella Puna di Jujuy e parti da Plaza San Martín per un giro a piedi lungo le vie pubbliche del borgo.",
    card: "Trova Plaza San Martín e organizza un giro a piedi lungo le vie di Santa Catalina.",
    home: "Home",
    languages: "Lingue",
    intro: "Santa Catalina è un borgo nel nord della provincia di Jujuy. Per una sosta breve, parti da Plaza San Martín e percorri le vie pubbliche vicine. La chiesa storica di fronte alla piazza è un punto di riferimento per orientarti nel centro.",
    photoAlt: "Un lama su un marciapiede di Santa Catalina, accanto a un muro di adobe",
    photoNote: "Fotografia pubblicata l'11 giugno 2026, riprodotta senza modifiche",
    directions: "Dove si trova e come organizzare l'arrivo",
    approach: "Seleziona il borgo di Santa Catalina nella Puna di Jujuy. Prima di partire, chiedi all'ente stradale provinciale informazioni sull'accesso da La Quiaca e concorda il ritorno con chi ti accompagna. La passeggiata comprende la piazza e le vie pubbliche.",
    map: "Apri la mappa del borgo",
    faq: "Domande per organizzare la sosta",
    nearby: "Un altro borgo del dipartimento di Santa Catalina",
    sources: "Fonti per preparare la visita",
    routeSource: "Governo di Jujuy · Uso comunitario della piazza centrale",
    historySource: "Governo di Jujuy · Nome di Plaza San Martín",
    settingSource: "Commissione cinematografica di Jujuy · Strade e paesaggio del borgo",
    visitorInfoSource: "Turismo di Jujuy · Uffici d'informazione",
    questions: [
      { question: "Quale Santa Catalina devo scegliere sulla mappa?", answer: "Cerca il borgo di Santa Catalina nell'estremo nord della provincia di Jujuy. Il punto indica l'abitato. In centro troverai la piazza principale davanti alla chiesa storica." },
      { question: "Dove comincio se ho poco tempo?", answer: "Parti da Plaza San Martín, osserva la facciata della chiesa dalla piazza e prosegui lungo le vie circostanti. Il giro si può fare interamente all'aperto." },
      { question: "Cosa devo verificare prima di partire da La Quiaca?", answer: "Chiedi all'ente stradale provinciale informazioni sulle condizioni dell'accesso a Santa Catalina. Se prenoti un passaggio, concorda il punto d'incontro e il ritorno prima di partire." },
      { question: "Posso contare di entrare in chiesa o al museo?", answer: "Se vuoi visitare un interno, chiedi prima a chi lo gestisce. Per una sosta autonoma, organizza il giro attorno alla piazza e alle facciate visibili dalla strada." },
      { question: "La piazza ospita eventi del paese?", answer: "Sì. La provincia ha documentato l'apertura delle giornate comunitarie nella piazza nel gennaio 2026. Per abbinare la passeggiata a un evento, controlla data e luogo nell'agenda provinciale." },
      { question: "Che cosa mostra la foto della guida?", answer: "Mostra un lama sul marciapiede, vicino a un muro di adobe. Se scatti fotografie durante la passeggiata, resta nelle vie pubbliche e chiedi il permesso prima di ritrarre le persone." },
    ],
  },
};
