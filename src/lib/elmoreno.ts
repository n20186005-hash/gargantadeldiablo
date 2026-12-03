import type { Locale } from '../i18n/config';

export const elmorenoSlug = 'pueblo-de-el-moreno-jujuy';
export const elmorenoPhoto = '/nearby/pueblo-de-el-moreno-jujuy.jpg';
export const elmorenoPhotoSource = 'https://commons.wikimedia.org/wiki/File:Atardecer_en_las_calles_de_El_Moreno,_Jujuy,_Argentina.jpg';
export const elmorenoMap = 'https://mapcarta.com/es/N198448396';
export const elmorenoNational = 'https://casadejujuy.jujuy.gob.ar/2020/07/';
export const elmorenoRoute = 'https://mapcarta.com/es/N3750733773';
export const elmorenoWalk = 'https://prensa.jujuy.gob.ar/agenda-cultural/agenda-cultural-jujuy-del-28-mayo-al-3-junio-n123843';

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

export const elmorenoCommunity = 'https://prensa.jujuy.gob.ar/cultura-siete-dias/cultura-siete-dias-la-pachamama-y-el-charango-marcan-la-semana-toda-la-provincia-n124627';

export const elmorenoCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de El Moreno",
    title: "El Moreno, Jujuy | Plaza Toribio Flores y paseo por el pueblo",
    description: "Ubicá El Moreno en el departamento Tumbaya y prepará una vuelta corta por la plaza Toribio Flores y las calles públicas cercanas.",
    card: "Ubicá la plaza Toribio Flores y la iglesia de Nuestra Señora de las Nieves.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "En El Moreno, pueblo de la Puna jujeña, la plaza Toribio Flores es un punto de partida para recorrer el centro a pie. En las calles próximas se ven fachadas de adobe y, al norte de la plaza, se encuentra la iglesia de Nuestra Señora de las Nieves.",
    photoAlt: "Atardecer sobre una calle junto a la plaza Toribio Flores de El Moreno, con árboles y un mural al fondo",
    photoNote: "Foto de archivo de junio de 2026, publicada sin cambios",
    directions: "Dónde queda y por dónde empezar",
    approach: "Elegí primero el punto de El Moreno en el departamento Tumbaya. Para una vuelta por el centro, abrí después el mapa de la plaza y usá la iglesia como referencia al norte. La vuelta se puede plantear por las calles públicas sin cruzar patios.",
    map: "Abrir el mapa del pueblo de El Moreno",
    faq: "Preguntas para preparar la parada",
    nearby: "Otro lugar del departamento Tumbaya",
    sources: "Fuentes para preparar la visita",
    routeSource: "Mapa de la iglesia de Nuestra Señora de las Nieves",
    walkSource: "Gobierno de Jujuy · La plaza en la agenda cultural de mayo de 2026",
    nationalSource: "Casa de Jujuy · El pueblo y sus calles de adobe",
    communitySource: "Gobierno de Jujuy · Programa de la fiesta patronal de agosto de 2026",
    questions: [
      { question: "¿Qué punto del mapa corresponde al pueblo?", answer: "Elegí El Moreno, departamento Tumbaya, Jujuy. El marcador de la localidad identifica el pueblo. La plaza Toribio Flores tiene otro marcador, dentro del casco." },
      { question: "¿Dónde empiezo si solo tengo tiempo para una vuelta corta?", answer: "Empezá en la plaza Toribio Flores. Podés recorrer su borde por las calles públicas y volver a la plaza sin sumar un trayecto por caminos rurales." },
      { question: "¿Cómo reconozco la iglesia desde el centro?", answer: "En el mapa figura como Nuestra Señora de las Nieves, unos 100 metros al norte de la plaza. Usá el exterior como referencia para orientarte en la calle." },
      { question: "¿Qué detalles puedo observar desde las calles?", answer: "Casa de Jujuy describe casas de adobe y barro. En la foto de archivo del borde de la plaza también se ven árboles y un mural al fondo de la calle. Observá las fachadas desde la vía pública." },
      { question: "¿Por qué aparece la plaza en la agenda de la fiesta patronal?", answer: "La agenda provincial de agosto de 2026 situó en la plaza del pueblo el inicio de los festejos a Nuestra Señora de las Nieves, con misa, procesión y desfile. Para otra edición, consultá el programa del año correspondiente." },
      { question: "¿A qué altura está el centro?", answer: "El pueblo está a unos 3.600 metros sobre el nivel del mar. Para una primera parada, dejá margen para hacer la vuelta alrededor de la plaza a tu ritmo." },
    ],
  },
  en: {
    name: "El Moreno Village",
    title: "El Moreno, Jujuy | Toribio Flores Square and village walk",
    description: "Find El Moreno in Tumbaya Department and plan a short walk around Toribio Flores Square and the surrounding public streets.",
    card: "Find Toribio Flores Square and the Church of Our Lady of the Snows.",
    home: "Home",
    languages: "Languages",
    intro: "In El Moreno, a village in Jujuy's Puna, Toribio Flores Square is a starting point for a walk through the centre. Adobe façades line some of the nearby streets, and the Church of Our Lady of the Snows stands north of the square.",
    photoAlt: "Sunset over a street beside Toribio Flores Square in El Moreno, with trees and a mural at the far end",
    photoNote: "Archival photograph from June 2026, reproduced unchanged",
    directions: "Find the village and your starting point",
    approach: "Select El Moreno in Tumbaya Department first. For a short walk through the centre, open the square map and use the church to the north as a landmark. You can plan the walk around public streets and stay clear of courtyards.",
    map: "Open the El Moreno village map",
    faq: "Questions to plan your stop",
    nearby: "Another place in Tumbaya Department",
    sources: "Sources for planning your visit",
    routeSource: "Map of the Church of Our Lady of the Snows",
    walkSource: "Jujuy Government · The square in the May 2026 cultural calendar",
    nationalSource: "Casa de Jujuy · The village and its adobe streetscapes",
    communitySource: "Jujuy Government · August 2026 patron saint festivities",
    questions: [
      { question: "Which map pin identifies the village?", answer: "Choose El Moreno in Tumbaya Department, Jujuy. The village has its own map pin. Toribio Flores Square is marked separately within the village." },
      { question: "Where should I start if I only have time for a short walk?", answer: "Start at Toribio Flores Square. Follow the public streets around its edge and return to the square. That keeps the walk within the village centre." },
      { question: "How do I identify the church from the village centre?", answer: "Look for Nuestra Señora de las Nieves on the map, about 100 metres north of the square. Its exterior is a landmark you can use while walking on the street." },
      { question: "What details can I see from the streets?", answer: "Casa de Jujuy describes adobe and earthen houses. The archival photo by the square also shows trees and a mural at the end of the street. View the façades from the public street." },
      { question: "Why does the square appear in the patron saint festivities programme?", answer: "Jujuy's August 2026 calendar listed the village square as the starting point for festivities honouring Our Lady of the Snows, with Mass, a procession and a parade. Check the programme for the year you intend to visit." },
      { question: "How high is the village centre?", answer: "The village sits at about 3,600 metres above sea level. For a first stop, allow yourself time to walk around the square at an easy pace." },
    ],
  },
  zh: {
    name: "埃尔莫雷诺村",
    title: "埃尔莫雷诺村｜托里比奥·弗洛雷斯广场与村街短走",
    description: "找到胡胡伊省通巴亚县的埃尔莫雷诺村，从托里比奥·弗洛雷斯广场出发，沿附近公共街道短走。",
    card: "找到托里比奥·弗洛雷斯广场和雪地圣母教堂。",
    home: "首页",
    languages: "语言",
    intro: "埃尔莫雷诺是胡胡伊省普纳高原上的村落。托里比奥·弗洛雷斯广场适合用作村中心短走的起点。附近街道可见土坯建筑，广场北侧是雪地圣母教堂。",
    photoAlt: "日落时分的埃尔莫雷诺村街，旁边是托里比奥·弗洛雷斯广场，街边有树，前方有一面壁画",
    photoNote: "2026 年 6 月存档照片，原样刊载",
    directions: "找到村落和步行起点",
    approach: "先在地图上选通巴亚县的埃尔莫雷诺村点。到村内再打开广场地图，用北侧的教堂辨认方向。沿公共街道安排短走即可，无需穿过院落。",
    map: "打开埃尔莫雷诺村地图",
    faq: "到访前常见问题",
    nearby: "通巴亚县的另一处地点",
    sources: "参观资料",
    routeSource: "雪地圣母教堂地图",
    walkSource: "胡胡伊省政府 · 2026 年 5 月文化日程中的广场",
    nationalSource: "胡胡伊之家 · 村落与土坯建筑",
    communitySource: "胡胡伊省政府 · 2026 年 8 月主保节日程",
    questions: [
      { question: "地图上哪个点是埃尔莫雷诺村？", answer: "选择胡胡伊省通巴亚县的 El Moreno。这个地图点标的是村落。托里比奥·弗洛雷斯广场是村内另一个独立标记。" },
      { question: "时间有限，从哪里开始短走？", answer: "从托里比奥·弗洛雷斯广场起步，沿广场边缘的公共街道走一段，再回到广场。全程可以留在村中心。" },
      { question: "从村中心怎么辨认教堂？", answer: "地图上标作 Nuestra Señora de las Nieves，约在广场以北 100 米。沿公共街道走时，可以用教堂外观辨认方向。" },
      { question: "在公共街道上可以观察什么？", answer: "胡胡伊之家记录了村里的土坯与泥土房屋。广场边的存档照还拍到了树木和街道尽头的壁画。沿街即可观察建筑外墙。" },
      { question: "省里的主保节日程为什么提到广场？", answer: "2026 年 8 月的省文化日程把村广场列为雪地圣母庆祝活动的起点，当年的安排包括弥撒、游行和列队巡游。其他年份请查当年的正式公告。" },
      { question: "村中心海拔多高？", answer: "村落约在海拔 3,600 米。第一次停留可以给自己多留一点时间，按舒服的步速绕广场走。" },
    ],
  },
  it: {
    name: "Borgo di El Moreno",
    title: "El Moreno, Jujuy | Plaza Toribio Flores e passeggiata nel borgo",
    description: "Individua El Moreno nel dipartimento di Tumbaya e prepara una breve passeggiata attorno a Plaza Toribio Flores e lungo le vie pubbliche vicine.",
    card: "Individua Plaza Toribio Flores e la chiesa di Nostra Signora della Neve.",
    home: "Home",
    languages: "Lingue",
    intro: "A El Moreno, borgo della Puna di Jujuy, Plaza Toribio Flores è un punto di partenza per una passeggiata nel centro. Nelle vie vicine si vedono facciate in adobe. La chiesa di Nostra Signora della Neve si trova a nord della piazza.",
    photoAlt: "Tramonto su una via accanto a Plaza Toribio Flores a El Moreno, con alberi e un murale sullo sfondo",
    photoNote: "Foto d'archivio di giugno 2026, riprodotta senza modifiche",
    directions: "Dove si trova e da dove partire",
    approach: "Scegli innanzitutto il punto di El Moreno nel dipartimento di Tumbaya. Per un giro del centro, apri la mappa della piazza e usa la chiesa a nord come riferimento. Puoi seguire le vie pubbliche senza attraversare cortili.",
    map: "Apri la mappa del borgo di El Moreno",
    faq: "Domande per preparare la sosta",
    nearby: "Un altro luogo nel dipartimento di Tumbaya",
    sources: "Fonti per preparare la visita",
    routeSource: "Mappa della chiesa di Nostra Signora della Neve",
    walkSource: "Governo di Jujuy · La piazza nel calendario culturale di maggio 2026",
    nationalSource: "Casa de Jujuy · Il borgo e le case in adobe",
    communitySource: "Governo di Jujuy · Programma della festa patronale di agosto 2026",
    questions: [
      { question: "Quale punto sulla mappa indica il borgo?", answer: "Scegli El Moreno, dipartimento di Tumbaya, Jujuy. Il segnaposto della località indica il borgo. Plaza Toribio Flores ha un segnaposto a parte all'interno del centro." },
      { question: "Da dove parto se ho tempo solo per un giro breve?", answer: "Parti da Plaza Toribio Flores. Segui le vie pubbliche che costeggiano la piazza e torna al punto di partenza, restando nel centro del borgo." },
      { question: "Come riconosco la chiesa dal centro del borgo?", answer: "Sulla mappa è indicata come Nuestra Señora de las Nieves, circa 100 metri a nord della piazza. L'esterno è un riferimento per orientarti mentre cammini lungo la via." },
      { question: "Quali dettagli si possono osservare dalla strada?", answer: "Casa de Jujuy descrive case in adobe e terra. Nella foto d'archivio scattata a bordo piazza si vedono anche alberi e un murale in fondo alla via. Osserva le facciate dalla strada pubblica." },
      { question: "Perché la piazza compare nel programma della festa patronale?", answer: "Il calendario provinciale di agosto 2026 indicava la piazza come punto di partenza delle celebrazioni per Nostra Signora della Neve, con messa, processione e sfilata. Per un'altra edizione consulta il programma dell'anno della visita." },
      { question: "A quale altitudine si trova il centro del borgo?", answer: "Il borgo si trova a circa 3.600 metri di quota. Per una prima sosta, prevedi il tempo per un giro della piazza al tuo passo." },
    ],
  },
};
