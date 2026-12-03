import type { Locale } from '../i18n/config';

export const rinconadillasSlug = 'pueblo-de-rinconadillas-jujuy';
export const rinconadillasPhoto = '/nearby/pueblo-de-rinconadillas-jujuy.jpg';
export const rinconadillasPhotoSource = 'https://commons.wikimedia.org/wiki/File:COMUNIDAD_ABORIGEN_DE_RINCONADILLAS-_JUJUY-_ARGENTINA.jpg';
export const rinconadillasMap = 'https://mapcarta.com/es/20023716';
export const rinconadillasWeaving = 'https://prensa.jujuy.gob.ar/jujuy/jujuy-fortalece-la-cadena-textil-distinciones-pachamama-y-el-lanzamiento-profibra-360-n125871';
export const rinconadillasRoute = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf#page=182';
export const rinconadillasHistory = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_PUNA_v5.pdf#page=149';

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
  weavingSource: string;
  visitorInfoSource: string;
  routeSource: string;
  historySource: string;
}

export const rinconadillasVisitorInfo = 'https://www.turismo.jujuy.gob.ar/contacto/';

export const rinconadillasCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "Pueblo de Rinconadillas",
    title: "Rinconadillas, Jujuy | Plaza, llegada por RP 11 y tejidos",
    description: "Ubicá Rinconadillas en Cochinoca, prepará una vuelta por su plaza y averiguá por los tejidos de la comunidad.",
    card: "Encontrá la plaza, verificá la RP 11 y conocé el trabajo de las tejedoras de Rinconadillas.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "Rinconadillas es un pueblo de Cochinoca, en la Puna de Jujuy. Su plaza principal y la iglesia de enfrente son referencias para una vuelta corta por las calles públicas. Desde el casco se entiende cómo se asienta el pueblo en la cuenca de Guayatayoc.",
    photoAlt: "Vista elevada de las casas y calles de Rinconadillas, con la cuenca al fondo",
    photoNote: "Foto de archivo del 22 de enero de 2026, publicada sin cambios",
    directions: "Dónde queda y cómo preparar la llegada",
    approach: "Buscá Rinconadillas en el departamento Cochinoca. Desde la RN 52, el acceso indicado por Turismo de Jujuy sigue la RP 11 y pasa por el río de las Burras. Consultá a Vialidad por ese tramo y el cruce antes de salir. Limitá el paseo a la plaza y las calles públicas cercanas. Para entrar a una vivienda o un taller familiar, necesitás permiso de sus responsables.",
    map: "Abrir el mapa de Rinconadillas",
    faq: "Preguntas para preparar la parada",
    nearby: "Otro pueblo del departamento Cochinoca",
    sources: "Fuentes para preparar la visita",
    routeSource: "Turismo de Jujuy · Plaza, iglesia y acceso por RP 11",
    historySource: "Turismo de Jujuy · Historia del tambo y artesanías",
    weavingSource: "Gobierno de Jujuy · Reconocimiento a las tejedoras de LLoqe",
    visitorInfoSource: "Turismo de Jujuy · Oficinas de información",
    questions: [
      { question: "¿Qué punto del mapa corresponde a la localidad?", answer: "Elegí Rinconadillas, también llamada Rinconadilla, en Cochinoca. El marcador representa el pueblo sobre la RP 11, al sur de San Francisco de Alfarcito. Rinconada es otra localidad." },
      { question: "¿Dónde puedo empezar un paseo corto por el centro?", answer: "Empezá en la plaza principal. La guía provincial ubica la iglesia frente a ella. Usá su exterior para orientarte y hacé la vuelta por las calles que rodean la plaza." },
      { question: "¿Qué tramo debo consultar antes de ir en auto?", answer: "Pedí a Vialidad información sobre la RP 11 desde el empalme con la RN 52 hasta Rinconadillas, incluido el cruce del río de las Burras. El acceso final es de tierra. El estado de la RN 52 por sí solo no confirma ese tramo." },
      { question: "¿Qué paisaje se ve detrás de las casas en la foto?", answer: "El pueblo está en el margen occidental de la cuenca de Salinas Grandes y Guayatayoc, según la guía provincial. La foto muestra cómo el casco se abre hacia la planicie, una referencia para entender el paisaje desde el pueblo." },
      { question: "¿Qué historia ayuda a entender esta parada?", answer: "El manual provincial identifica Rinconadilla como un antiguo tambo, una posta del camino incaico. El itinerario de Juan de Matienzo ya lo registraba en 1566. La plaza es un buen lugar para empezar a leer la escala del pueblo actual." },
      { question: "¿Cómo puedo conocer los tejidos de Rinconadillas?", answer: "Preguntá por una muestra pública de LLoqe, el colectivo local reconocido por la provincia en noviembre de 2026. Turismo de Jujuy puede orientarte para confirmar con las organizadoras el lugar y la fecha antes de ir." },
    ],
  },
  en: {
    name: "Rinconadillas Village",
    title: "Rinconadillas, Jujuy | Village square, RP 11 access and weaving",
    description: "Find Rinconadillas in Cochinoca, plan a walk around the square and learn how to ask about the community's weaving.",
    card: "Find the square, check RP 11 and learn about the Rinconadillas weaving group.",
    home: "Home",
    languages: "Languages",
    intro: "Rinconadillas is a village in Cochinoca, in Jujuy's Puna. The main square and the church opposite are landmarks for a short walk on public streets. From the village you can see how the settlement sits in the Guayatayoc basin.",
    photoAlt: "Elevated view of the houses and streets of Rinconadillas, with the basin beyond",
    photoNote: "Archival photograph from 22 January 2026, reproduced unchanged",
    directions: "Find the village and plan your approach",
    approach: "Select Rinconadillas in Cochinoca Department. From RN 52, Jujuy Tourism describes an approach along RP 11 that crosses the Río de las Burras. Check with the provincial road authority about that section and the crossing before travelling. Keep the walk to the square and the surrounding public streets. Ask the people responsible before entering any home or family workshop.",
    map: "Open the Rinconadillas village map",
    faq: "Questions to plan your stop",
    nearby: "Another village in Cochinoca Department",
    sources: "Sources for planning your visit",
    routeSource: "Jujuy Tourism · Square, church and RP 11 access",
    historySource: "Jujuy Tourism · History of the tambo and local crafts",
    weavingSource: "Jujuy Government · Recognition for the LLoqe weaving group",
    visitorInfoSource: "Jujuy Tourism · Visitor information offices",
    questions: [
      { question: "Which map pin identifies the village?", answer: "Choose Rinconadillas, also called Rinconadilla, in Cochinoca. This is the village on RP 11 south of San Francisco de Alfarcito. Rinconada is a separate locality." },
      { question: "Where can I start a short walk through the centre?", answer: "Start at the main square. The provincial guide places the church opposite it. Use the church exterior as a landmark as you follow the public streets around the square." },
      { question: "Which road section should I check before driving?", answer: "Ask the provincial road authority about RP 11 from the RN 52 junction to Rinconadillas, including the Río de las Burras crossing. The final access is unpaved. RN 52 road reports cover a separate road." },
      { question: "What is the landscape beyond the houses in the photograph?", answer: "The provincial guide places the village on the western side of the Salinas Grandes and Guayatayoc basin. The photograph shows how the village opens onto the plain, helping you read the landscape from the settlement." },
      { question: "What local history helps explain this stop?", answer: "The provincial guide identifies Rinconadilla as a former tambo, or way station on the Inca road. Juan de Matienzo recorded it in his 1566 itinerary. The village square is a starting point for understanding the scale of today's settlement." },
      { question: "How can I learn about weaving from Rinconadillas?", answer: "Ask about a public exhibition by LLoqe, the local weaving group recognised by Jujuy in November 2026. Use the provincial visitor information offices to find a contact and confirm the place and date with the organisers." },
    ],
  },
  zh: {
    name: "林科纳迪利亚斯村",
    title: "林科纳迪利亚斯村｜中心广场、11 号省道与编织",
    description: "在科奇诺卡县找到林科纳迪利亚斯村，安排广场周边短走，了解怎样查询当地编织活动。",
    card: "找到中心广场，核对 11 号省道，并了解村里的编织团体。",
    home: "首页",
    languages: "语言",
    intro: "林科纳迪利亚斯是胡胡伊省普纳高原上科奇诺卡县的村落。以中心广场和广场对面的教堂为地标，可以沿公共街道走一小段。从村里也能看出聚落在瓜亚塔约克盆地中的位置。",
    photoAlt: "从高处眺望林科纳迪利亚斯村的房屋和街道，背景是盆地",
    photoNote: "2026 年 1 月 22 日存档照片，原样刊载",
    directions: "找到村落和前往路线",
    approach: "在地图上选科奇诺卡县的 Rinconadillas 村点。省旅游指南记载，从 52 号国道转入 11 号省道，途中经过拉斯布拉斯河。出发前向省公路部门核实这一段及过河处的状况。步行范围为中心广场和邻近公共街道。进入民宅或家庭作坊前，须征得住户或经营者同意。",
    map: "打开林科纳迪利亚斯村地图",
    faq: "到访前常见问题",
    nearby: "科奇诺卡县的另一座村落",
    sources: "参观资料",
    routeSource: "胡胡伊旅游部门 · 广场、教堂和 11 号省道",
    historySource: "胡胡伊旅游部门 · 古驿站历史与地方工艺",
    weavingSource: "胡胡伊省政府 · 对 LLoqe 编织团体的表彰",
    visitorInfoSource: "胡胡伊旅游部门 · 旅游咨询处",
    questions: [
      { question: "地图上应该选哪个村点？", answer: "选科奇诺卡县的 Rinconadillas，地图也写作 Rinconadilla。它在 11 号省道上，位于圣弗朗西斯科德阿尔法西托以南。Rinconada 是另一处村镇。" },
      { question: "想在村里短走，从哪里开始？", answer: "从中心广场开始。省旅游指南把教堂标作广场对面的地标。可以凭教堂外观辨认方向，沿广场周围的公共街道走一圈。" },
      { question: "开车前需要核哪一段路？", answer: "向省公路部门查询从 52 号国道岔口到村里的 11 号省道路段，包括拉斯布拉斯河过河处。进村路段是土路。52 号国道的路况通报不能确认这段省道。" },
      { question: "照片中房屋后方是什么地形？", answer: "省旅游指南将村落定位在萨利纳斯格兰德斯与瓜亚塔约克盆地的西缘。照片能看出村内街巷怎样朝平地展开，到了村里可以用这个方位辨认周围景观。" },
      { question: "这里有什么历史值得到村时了解？", answer: "省旅游指南记载，林科纳迪利亚斯曾是印加古道上的驿站，当地称 tambo。胡安·德·马蒂恩索 1566 年的行程已有记载。可以从今天的村广场认识这个聚落的尺度。" },
      { question: "怎样了解林科纳迪利亚斯的编织？", answer: "可询问 LLoqe 有没有公开展出。这个村内编织团体在 2026 年 11 月获胡胡伊省表彰。可通过省旅游咨询处找联络渠道，再向组织者核实地点和日期。" },
    ],
  },
  it: {
    name: "Borgo di Rinconadillas",
    title: "Rinconadillas, Jujuy | Piazza, accesso dalla RP 11 e tessitura",
    description: "Individua Rinconadillas a Cochinoca, prepara un giro della piazza e scopri come informarti sui tessuti della comunità.",
    card: "Trova la piazza, verifica la RP 11 e scopri il lavoro delle tessitrici del borgo.",
    home: "Home",
    languages: "Lingue",
    intro: "Rinconadillas è un borgo di Cochinoca nella Puna di Jujuy. La piazza principale e la chiesa di fronte sono punti di riferimento per un breve giro lungo le vie pubbliche. Dal borgo si vede come l'abitato si inserisce nel bacino di Guayatayoc.",
    photoAlt: "Vista dall'alto delle case e delle strade di Rinconadillas, con il bacino sullo sfondo",
    photoNote: "Foto d'archivio del 22 gennaio 2026, riprodotta senza modifiche",
    directions: "Dove si trova e come preparare l'arrivo",
    approach: "Scegli Rinconadillas nel dipartimento di Cochinoca. Dalla RN 52, l'accesso descritto da Turismo di Jujuy segue la RP 11 e attraversa il Río de las Burras. Prima di partire chiedi informazioni sul tratto e sull'attraversamento all'ente stradale provinciale. Limita il giro alla piazza e alle vie pubbliche vicine. Per entrare in un’abitazione o in un laboratorio familiare, chiedi prima il permesso a chi lo gestisce.",
    map: "Apri la mappa del borgo di Rinconadillas",
    faq: "Domande per preparare la sosta",
    nearby: "Un altro borgo nel dipartimento di Cochinoca",
    sources: "Fonti per preparare la visita",
    routeSource: "Turismo di Jujuy · Piazza, chiesa e accesso dalla RP 11",
    historySource: "Turismo di Jujuy · Storia del tambo e artigianato",
    weavingSource: "Governo di Jujuy · Riconoscimento alle tessitrici di LLoqe",
    visitorInfoSource: "Turismo di Jujuy · Uffici di informazione turistica",
    questions: [
      { question: "Quale punto sulla mappa indica il borgo?", answer: "Scegli Rinconadillas, detta anche Rinconadilla, a Cochinoca. È il borgo sulla RP 11 a sud di San Francisco de Alfarcito. Rinconada è un'altra località." },
      { question: "Da dove parto per un giro breve del centro?", answer: "Parti dalla piazza principale. La guida provinciale colloca la chiesa di fronte. Usa l'esterno come riferimento mentre percorri le vie pubbliche attorno alla piazza." },
      { question: "Quale tratto verifico prima di partire in auto?", answer: "Chiedi alla viabilità provinciale della RP 11 tra l'innesto con la RN 52 e Rinconadillas, compreso l'attraversamento del Río de las Burras. L'ultimo tratto è sterrato. I bollettini della RN 52 riguardano una strada diversa." },
      { question: "Quale paesaggio si vede dietro le case nella foto?", answer: "La guida provinciale colloca il borgo sul lato occidentale del bacino di Salinas Grandes e Guayatayoc. La foto mostra come l'abitato si apra sulla pianura e aiuta a leggere il paesaggio dal borgo." },
      { question: "Quale storia aiuta a capire questa sosta?", answer: "La guida provinciale identifica Rinconadilla come antico tambo, una stazione di sosta lungo il cammino incaico. Juan de Matienzo lo registrò nel suo itinerario del 1566. La piazza del borgo è un punto di partenza per capire le dimensioni dell'abitato attuale." },
      { question: "Come posso conoscere la tessitura di Rinconadillas?", answer: "Chiedi di eventuali mostre pubbliche di LLoqe, il collettivo locale riconosciuto dalla provincia nel novembre 2026. Gli uffici di informazione turistica possono indicarti un contatto per verificare luogo e data con chi organizza." },
    ],
  },
};
