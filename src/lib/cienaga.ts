import type { Locale } from '../i18n/config';

export const cienagaSlug = 'dique-la-cienaga-el-carmen';
export const cienagaPhoto = '/nearby/dique-la-cienaga-el-carmen.jpg';
export const cienagaPhotoSource = 'https://commons.wikimedia.org/wiki/File:Dique_La_Ci%C3%A9naga.jpg';
export const cienagaMap = 'https://www.google.com/maps/place/Mirador+del+Dique+Las+Cienegas/@-24.4165244,-65.2879792,782m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941ba587055ac94d:0xeba997f800f59e9f!8m2!3d-24.4165244!4d-65.2879792!16s%2Fg%2F11gdzdhb68';
export const cienagaAccess = 'https://comisiondefilmaciones.jujuy.gob.ar/locaciones/la-cienaga/';
export const cienagaProvince = 'https://www.gajujuy.gob.ar/noticias/67/';
export const cienagaCamping = 'https://turismo.sansalvadordejujuy.gob.ar/alojamiento-camping/';

interface CienagaCopy {
  name: string;
  title: string;
  description: string;
  card: string;
  home: string;
  languages: string;
  intro: string;
  photoAlt: string;
  imageChange: string;
  directions: string;
  approach: string;
  map: string;
  access: string;
  viewpoint: string;
  viewpointText: string;
  province: string;
  faq: string;
  stopQuestion: string;
  stopAnswer: string;
  swimmingQuestion: string;
  swimmingAnswer: string;
  camping: string;
  nearby: string;
  xibi: string;
}

export const cienagaCopy: Record<Locale, CienagaCopy> = {
  es: {
    name: 'Dique La Ciénaga, El Carmen',
    title: 'Dique La Ciénaga, El Carmen | Acceso al mirador y visita',
    description: 'Ubicá el mirador del Dique La Ciénaga en El Carmen y organizá una parada si viajás por la Ruta Nacional 9.',
    card: 'Hacé una parada junto al embalse de El Carmen si viajás por la Ruta Nacional 9.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'Si viajás desde Salta hacia San Salvador de Jujuy y Tilcara por la Ruta Nacional 9, podés parar en El Carmen para ver el embalse La Ciénaga desde su mirador principal.',
    photoAlt: 'Aves en la orilla y una pasarela sobre el agua en el Dique La Ciénaga, El Carmen',
    imageChange: 'foto de 2021, redimensionada',
    directions: 'Cómo llegar al mirador',
    approach: 'Buscá el Dique La Ciénaga en El Carmen, en el tramo de la Ruta Nacional 9 conocido como camino de cornisa. La ficha provincial indica conexiones por las rutas provinciales 62 y 51. El enlace del mapa señala el mirador principal.',
    map: 'Ver el mirador del Dique La Ciénaga en el mapa',
    access: 'Accesos al dique en la ficha provincial',
    viewpoint: 'Qué ver desde el mirador',
    viewpointText: 'Desde el mirador se ve el embalse. En 2026, la provincia y el municipio descubrieron allí una placa por los cien años de la apertura de las compuertas del dique.',
    province: 'El mirador y el centenario en el sitio provincial',
    faq: 'Preguntas para organizar la parada',
    stopQuestion: '¿Puedo hacer una parada corta en La Ciénaga?',
    stopAnswer: 'Sí. Para ver el embalse y la placa conmemorativa, dirigite al mirador principal. Si también querés usar el camping o las piletas, consultá las condiciones de ingreso con el complejo municipal.',
    swimmingQuestion: '¿Dónde consulto si se puede usar la pileta?',
    swimmingAnswer: 'Consultá al balneario municipal por los días de apertura y el precio para tu fecha. Turismo Jujuy Ciudad publica los datos de contacto del camping municipal de El Carmen.',
    camping: 'Contacto y servicios del camping municipal',
    nearby: 'Otra parada al aire libre, en la capital',
    xibi: 'Parque Lineal Xibi Xibi',
  },
  en: {
    name: 'La Ciénaga Reservoir, El Carmen',
    title: 'La Ciénaga Reservoir, El Carmen | Viewpoint and Visitor Access',
    description: 'Find the La Ciénaga Reservoir viewpoint in El Carmen and plan a stop on National Route 9.',
    card: 'Stop by the reservoir in El Carmen if you’re traveling on National Route 9.',
    home: 'Home',
    languages: 'Languages',
    intro: 'If you’re traveling from Salta toward San Salvador de Jujuy and Tilcara on National Route 9, you can stop in El Carmen to see La Ciénaga Reservoir from its main viewpoint.',
    photoAlt: 'Birds on the shore and a walkway over the water at La Ciénaga Reservoir in El Carmen',
    imageChange: '2021 photograph, resized',
    directions: 'Getting to the viewpoint',
    approach: 'Look for La Ciénaga Reservoir in El Carmen along the mountain section of National Route 9 known as the camino de cornisa. Jujuy Province lists connections via Provincial Routes 62 and 51. The map link marks the main viewpoint.',
    map: 'Find the La Ciénaga Reservoir viewpoint on the map',
    access: 'Directions to the reservoir from Jujuy Province',
    viewpoint: 'What to see at the viewpoint',
    viewpointText: 'The viewpoint overlooks the reservoir. In 2026, the province and municipality unveiled a plaque there to mark 100 years since the dam’s gates first opened.',
    province: 'The viewpoint and centenary on the provincial website',
    faq: 'Planning your stop',
    stopQuestion: 'Can I make a short stop at La Ciénaga?',
    stopAnswer: 'Yes. Head to the main viewpoint to see the reservoir and the centenary plaque. If you also plan to use the campground or pools, check admission with the municipal complex.',
    swimmingQuestion: 'How can I check if the pool is open?',
    swimmingAnswer: 'Ask the municipal swimming complex about opening days and admission for your date. The city tourism directory lists contact details for El Carmen’s municipal campground.',
    camping: 'Municipal campground contact and facilities',
    nearby: 'Another outdoor stop in the provincial capital',
    xibi: 'Xibi Xibi Linear Park',
  },
  zh: {
    name: '埃尔卡门拉谢纳加水库',
    title: '埃尔卡门拉谢纳加水库 | 主要观景台与到达路线',
    description: '查找埃尔卡门拉谢纳加水库的主要观景台，安排 9 号国道途中的停留。',
    card: '沿 9 号国道经过埃尔卡门时，可在拉谢纳加水库观景。',
    home: '首页',
    languages: '语言',
    intro: '从萨尔塔沿 9 号国道前往圣萨尔瓦多-德胡胡伊和蒂尔卡拉时，可以在埃尔卡门停一站，从主要观景台眺望拉谢纳加水库。',
    photoAlt: '埃尔卡门拉谢纳加水库的岸边水鸟和水面上的栈桥',
    imageChange: '2021 年照片，已缩放',
    directions: '怎么到观景台',
    approach: '水库位于埃尔卡门，靠近 9 号国道被称为 camino de cornisa 的山路段。胡胡伊省资料列有 62 号和 51 号省道的接驳路线。地图标记指向主要观景台。',
    map: '在地图上查看拉谢纳加水库主要观景台',
    access: '胡胡伊省公布的水库到达路线',
    viewpoint: '在观景台看什么',
    viewpointText: '主要观景台可以俯瞰水库。2026 年，省府和市政府在这里为纪念水库闸门首次开启满百年揭牌。',
    province: '省府的观景台与百年纪念资料',
    faq: '停留与入场问答',
    stopQuestion: '可以只停留一会儿吗？',
    stopAnswer: '可以。想看水库和百年纪念牌，可直接前往主要观景台。如需使用露营地或泳池，请向市营游憩区查询入场条件。',
    swimmingQuestion: '怎么确认市营泳池是否开放？',
    swimmingAnswer: '向市营泳池确认到访当天是否开放及票价。市旅游局目录列有埃尔卡门市营露营地的联系方式。',
    camping: '市营露营地的联系方式与设施',
    nearby: '省会的另一处户外去处',
    xibi: 'Xibi Xibi 线性公园',
  },
  it: {
    name: 'Bacino La Ciénaga, El Carmen',
    title: 'Bacino La Ciénaga, El Carmen | Accesso al belvedere e visita',
    description: 'Trova il belvedere del bacino La Ciénaga a El Carmen e organizza una sosta lungo la Ruta Nacional 9.',
    card: 'Fai una sosta al bacino La Ciénaga di El Carmen lungo la Ruta Nacional 9.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Se viaggi da Salta verso San Salvador de Jujuy e Tilcara lungo la Ruta Nacional 9, puoi fermarti a El Carmen per vedere il bacino La Ciénaga dal belvedere principale.',
    photoAlt: 'Uccelli sulla riva e una passerella sull’acqua nel bacino La Ciénaga a El Carmen',
    imageChange: 'foto del 2021, ridimensionata',
    directions: 'Come arrivare al belvedere',
    approach: 'Cerca il bacino La Ciénaga a El Carmen, lungo il tratto montano della Ruta Nacional 9 noto come camino de cornisa. La provincia indica collegamenti attraverso le strade provinciali 62 e 51. La mappa indica il belvedere principale.',
    map: 'Vedi il belvedere del bacino La Ciénaga sulla mappa',
    access: 'Accessi al bacino sul sito della provincia',
    viewpoint: 'Cosa vedere dal belvedere',
    viewpointText: 'Dal belvedere si vede il bacino. Nel 2026, la provincia e il comune vi hanno inaugurato una targa per ricordare i cento anni dalla prima apertura delle paratoie della diga.',
    province: 'Il belvedere e il centenario sul sito della provincia',
    faq: 'Domande per organizzare la sosta',
    stopQuestion: 'Posso fermarmi solo per una breve visita?',
    stopAnswer: 'Sì. Per vedere il bacino e la targa del centenario, vai al belvedere principale. Se vuoi usare anche il campeggio o le piscine, chiedi al complesso comunale le condizioni d’ingresso.',
    swimmingQuestion: 'Come verifico se la piscina è aperta?',
    swimmingAnswer: 'Chiedi al complesso balneare comunale quali sono i giorni di apertura e il prezzo d’ingresso per la data scelta. L’ufficio turistico riporta i contatti del campeggio municipale di El Carmen.',
    camping: 'Contatti e servizi del campeggio comunale',
    nearby: 'Un’altra tappa all’aperto nel capoluogo',
    xibi: 'Parco lineare Xibi Xibi',
  },
};
