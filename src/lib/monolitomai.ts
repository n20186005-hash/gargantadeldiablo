import type { Locale } from '../i18n/config';

export const monolitomaiSlug = 'mirador-el-monolito-maimara';
export const monolitomaiPhoto = '/nearby/mirador-el-monolito-maimara.jpg';
export const monolitomaiPhotoSource = 'https://commons.wikimedia.org/wiki/File:Monolito_de_Maimar%C3%A1_al_anochecer.jpg';
export const monolitomaiMap = 'https://www.google.com/maps/place/Mirador+del+Monolito+Maimara/@-23.6249069,-65.4120502,787m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b35537992533d:0xc55935051187866c!8m2!3d-23.6249069!4d-65.4120502!16s%2Fg%2F11f62_fmd3';
export const monolitomaiProvince = 'https://casadejujuy.jujuy.gob.ar/2020/08/07/serie-a-jujuy-siempre-se-vuelve-cap-10/';
export const monolitomaiOfficial = 'https://www.turismomaimara.com.ar/monolito';
export const monolitomaiWalk = 'https://www.turismomaimara.com.ar/guias-y-excursiones';

interface ViewpointCopy {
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

export const monolitomaiCopy: Record<Locale, ViewpointCopy> = {
  es: {
    name: "Mirador El Monolito de Maimará",
    title: "Mirador El Monolito de Maimará | Acceso y vistas",
    description: "Ubicá el mirador junto a la RN 9, prepará la subida a pie y mirá la Paleta del Pintor desde el pueblo.",
    card: "Ubicá la subida al Monolito y contemplá Maimará y la Paleta del Pintor.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "Desde el monolito coronado por una figura de Cristo se ven los techos de Maimará y las franjas de la Paleta del Pintor. El mirador se levanta en una loma del lado del pueblo, cerca de la Ruta Nacional 9.",
    photoAlt: "El monolito iluminado sobre una loma, con las luces de Maimará al pie",
    photoNote: "Foto del 7 de septiembre de 2025, redimensionada",
    directions: "Cómo llegar al mirador",
    approach: "El punto del mapa marca el mirador arriba de la loma. Desde el pueblo, el recorrido municipal sale de la plaza San Martín y lo visita como primera parada. Para orientar la subida, buscá la figura sobre el pilar y seguí los accesos peatonales habilitados.",
    map: "Abrir el mapa de El Monolito",
    faq: "Preguntas para preparar la visita",
    nearby: "Punto de partida en el pueblo",
    sources: "Fuentes para preparar el paseo",
    officialSource: "Turismo Maimará · Mirador El Monolito",
    walkSource: "Turismo Maimará · Guías y recorridos",
    provinceSource: "Casa de Jujuy · Miradores de Maimará",
    questions: [
      { question: "¿Qué se ve desde arriba?", answer: "La Paleta del Pintor queda al otro lado del valle. Desde el mirador podés encuadrar las capas de color con las casas del pueblo en primer plano." },
      { question: "¿Puedo salir a pie desde la plaza?", answer: "Sí. El recorrido municipal comienza en la plaza San Martín y sube al Monolito antes de pasar por los demás miradores. Si solo querés ver el monolito, podés volver hacia el centro después de la parada." },
      { question: "¿Dónde me deja el punto del mapa si voy en auto?", answer: "El marcador señala el mirador. Si llegás por la RN 9, buscá un lugar habilitado para estacionar antes de continuar a pie. Verificá el acceso peatonal en el lugar." },
      { question: "¿Qué figura corona el monolito?", answer: "Es una figura de Cristo. El municipio atribuye el diseño original al artista Arturo Morosini y documenta la restauración de la obra tras la caída de un rayo." },
      { question: "¿Hay un paseo que reúna varios miradores?", answer: "El circuito «Miradores y Fiestas Andinas» recorre El Monolito, Cuatro Palos, Cruz Mayor y el mirador del cementerio. Turismo Maimará publica 2,5 km y unas dos horas para el circuito completo. Consultá la salida con antelación." },
      { question: "¿Conviene subir de día o después de oscurecer?", answer: "Elegí luz de día si querés distinguir los colores de la ladera o ver bien el camino en tu primera subida. La foto nocturna muestra la iluminación en la fecha en que fue tomada." },
    ],
  },
  en: {
    name: "El Monolito Viewpoint in Maimará",
    title: "El Monolito Viewpoint in Maimará | Access and views",
    description: "Find the viewpoint beside Route 9, plan the walk up and see the Painter’s Palette across the valley.",
    card: "Find the walk up to El Monolito for views of Maimará and the Painter’s Palette.",
    home: "Home",
    languages: "Languages",
    intro: "From the monument topped by a figure of Christ, you can see Maimará’s rooftops and the coloured layers of the Painter’s Palette. The viewpoint stands on a hill by National Route 9 on the village side of the valley.",
    photoAlt: "The illuminated monument on a hill above the lights of Maimará",
    photoNote: "Photographed on 7 September 2025, resized",
    directions: "Getting to the viewpoint",
    approach: "The map pin marks the viewpoint on top of the hill. The municipal walking route begins at San Martín Square and reaches El Monolito first. Look for the figure on top of the pillar and follow the designated walking access uphill.",
    map: "Open the El Monolito map",
    faq: "Planning your visit",
    nearby: "Starting point in the village",
    sources: "Sources for planning your walk",
    officialSource: "Maimará tourism office · El Monolito Viewpoint",
    walkSource: "Maimará tourism office · Guides and walks",
    provinceSource: "Casa de Jujuy · Maimará’s viewpoints",
    questions: [
      { question: "What can I see from the top?", answer: "The Painter’s Palette lies across the valley. From the viewpoint you can frame the bands of colour with the village rooftops in the foreground." },
      { question: "Can I start on foot from the square?", answer: "Yes. The municipal route starts at San Martín Square and climbs to El Monolito before taking in the other viewpoints. If the monument is your only stop, you can head back towards the village centre from there." },
      { question: "Where does the pin take me if I drive?", answer: "The marker shows the viewpoint itself. If arriving on Route 9, find a designated place to park before continuing on foot. Check the pedestrian approach when you arrive." },
      { question: "What is the figure on top of the monument?", answer: "It is a figure of Christ. The municipality credits artist Arturo Morosini with the original design and records the restoration after a lightning strike." },
      { question: "Is there a walk that takes in several viewpoints?", answer: "The “Miradores y Fiestas Andinas” route includes El Monolito, Cuatro Palos, Cruz Mayor and the cemetery viewpoint. Maimará tourism lists 2.5 kilometres and about two hours for the full walk. Check departure arrangements in advance." },
      { question: "Is the viewpoint better in daylight or after dark?", answer: "Choose daylight to see the colours on the hillside or get a clear view of the path on your first climb. The night photo shows how the monument was lit on the day it was taken." },
    ],
  },
  zh: {
    name: "迈马拉石碑观景台",
    title: "迈马拉石碑观景台｜步行入口与观景",
    description: "查找 9 号国道旁的石碑观景台，规划步行上坡，从镇旁远眺画家调色盘山。",
    card: "查找石碑观景台的步行路线，俯瞰迈马拉和画家调色盘山。",
    home: "首页",
    languages: "语言",
    intro: "石碑顶部立有基督像。从观景台可以看到迈马拉的屋顶，以及对面画家调色盘山的彩色岩层。观景台位于镇旁的高地，靠近 9 号国道。",
    photoAlt: "山坡上的石碑在夜间亮起，山脚是迈马拉的灯光",
    photoNote: "拍摄于 2025 年 9 月 7 日，已缩放",
    directions: "怎么到观景台",
    approach: "地图标的是坡顶观景台。市旅游部门的步行路线从圣马丁广场出发，第一站就是石碑观景台。上坡时可以用石柱顶端的雕像辨认方向，请走开放的步行入口。",
    map: "打开石碑观景台地图",
    faq: "出行常见问题",
    nearby: "镇里的步行起点",
    sources: "出行信息来源",
    officialSource: "迈马拉旅游部门｜El Monolito 观景台",
    walkSource: "迈马拉旅游部门｜向导与步行路线",
    provinceSource: "胡胡伊省｜迈马拉观景台",
    questions: [
      { question: "坡顶能看到什么？", answer: "画家调色盘山在山谷另一侧。从观景台拍照时，可以把镇上的屋顶留在前景，带出对面一层层的岩石色带。" },
      { question: "能从圣马丁广场走过去吗？", answer: "可以。市旅游部门的路线从广场出发，先上石碑观景台，再去其他观景点。只想看石碑的话，到访后可以折回镇中心。" },
      { question: "开车按地图走会到哪里？", answer: "地图点位标的是观景台。从 9 号国道到附近后，请先找允许停车的位置，再步行上坡。现场确认步行入口。" },
      { question: "石碑顶端是什么雕像？", answer: "是一尊基督像。市镇资料记载，最初由艺术家 Arturo Morosini 设计，后来遭到雷击，经过修复。" },
      { question: "有串起几个观景台的路线吗？", answer: "「Miradores y Fiestas Andinas」路线依次经过石碑观景台、Cuatro Palos、Cruz Mayor 和墓园观景台。迈马拉旅游部门公布的全程是 2.5 公里，约两小时。出发前确认集合安排。" },
      { question: "白天去还是天黑后去？", answer: "想看清山坡岩层的颜色，或第一次上坡需要看清路面，宜选白天。夜景图记录的是拍摄当晚的灯光。" },
    ],
  },
  it: {
    name: "Belvedere El Monolito di Maimará",
    title: "Belvedere El Monolito di Maimará | Accesso e panorama",
    description: "Trova il belvedere vicino alla Ruta 9, organizza la salita a piedi e osserva la Paleta del Pintor.",
    card: "Trova la salita al Monolito per vedere Maimará e la Paleta del Pintor.",
    home: "Pagina iniziale",
    languages: "Lingue",
    intro: "Dal monumento sormontato da una statua del Cristo si vedono i tetti di Maimará e le fasce colorate della Paleta del Pintor. Il belvedere si trova su un colle vicino alla Ruta Nacional 9, sul lato del paese.",
    photoAlt: "Il monumento illuminato sul colle, con le luci di Maimará ai piedi",
    photoNote: "Foto del 7 settembre 2025, ridimensionata",
    directions: "Come arrivare al belvedere",
    approach: "Il punto sulla mappa indica il belvedere in cima al colle. Il percorso comunale parte da piazza San Martín e raggiunge prima il Monolito. Cerca la statua sopra il pilastro e segui l’accesso pedonale aperto.",
    map: "Apri la mappa di El Monolito",
    faq: "Come organizzare la visita",
    nearby: "Punto di partenza in paese",
    sources: "Fonti per organizzare la passeggiata",
    officialSource: "Turismo Maimará · Belvedere El Monolito",
    walkSource: "Turismo Maimará · Guide e percorsi",
    provinceSource: "Casa de Jujuy · I belvedere di Maimará",
    questions: [
      { question: "Che cosa si vede dall’alto?", answer: "La Paleta del Pintor è dall’altra parte della valle. Dal belvedere puoi inquadrare le fasce colorate con i tetti del paese in primo piano." },
      { question: "Si può partire a piedi dalla piazza?", answer: "Sì. Il percorso comunale parte da piazza San Martín e sale al Monolito prima di raggiungere gli altri belvedere. Se vuoi vedere solo il monumento, da lì puoi tornare verso il centro." },
      { question: "Dove mi porta il punto sulla mappa se arrivo in auto?", answer: "Il punto indica il belvedere. Se arrivi dalla Ruta 9, cerca un posto dove sia consentito parcheggiare e prosegui a piedi. Verifica sul posto l’accesso pedonale." },
      { question: "Che cos’è la statua sopra il monumento?", answer: "È una statua del Cristo. Il comune attribuisce il progetto originale all’artista Arturo Morosini e documenta il restauro dopo i danni provocati da un fulmine." },
      { question: "C’è una passeggiata che collega più belvedere?", answer: "Il percorso «Miradores y Fiestas Andinas» tocca El Monolito, Cuatro Palos, Cruz Mayor e il belvedere del cimitero. L’ufficio turistico indica 2,5 km e circa due ore per l’intero giro. Verifica in anticipo la partenza." },
      { question: "È meglio salire di giorno o dopo il tramonto?", answer: "Scegli la luce del giorno per distinguere i colori del pendio o vedere bene il sentiero alla prima salita. La foto notturna mostra l’illuminazione del giorno in cui è stata scattata." },
    ],
  },
};
