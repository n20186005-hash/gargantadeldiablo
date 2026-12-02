import type { Locale } from '../i18n/config';

export const libertadorplazaSlug = 'plaza-san-martin-libertador-general-san-martin';
export const libertadorplazaPhoto = '/nearby/plaza-san-martin-libertador-general-san-martin.jpg';
export const libertadorplazaPhotoSource = 'https://commons.wikimedia.org/wiki/File:Libertador_San_Mart%C3%ADn_square_in_Libertador_General_San_Mart%C3%ADn,_Jujuy.JPG';
export const libertadorplazaMap = 'https://mapcarta.com/W180368430';
export const libertadorplazaTourism = 'https://municipiolgsmjujuy.gob.ar/hospedaje-y-gastronomia';
export const libertadorplazaTouristMap = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/plano-ciudad.pdf#page=1';
export const libertadorplazaCalileguaAccess = 'https://www.argentina.gob.ar/parquesnacionales/region-noroeste/parque-nacional-calilegua/horarios-como-llegar';

interface PlazaCopy {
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
  tourismSource: string;
  touristMapSource: string;
  calileguaSource: string;
}

export const libertadorplazaCopy: Record<Locale, PlazaCopy> = {
  es: {
    name: 'Plaza San Martín de Libertador General San Martín',
    title: 'Plaza San Martín de Libertador General San Martín, Jujuy',
    description: 'Ubicá la plaza central de Libertador, recorré su monumento y organizá una parada en el centro antes o después de visitar Calilegua.',
    card: 'Encontrá el monumento a San Martín y las calles para recorrer a pie el centro de Libertador.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La Plaza San Martín es la plaza central de Libertador General San Martín, en las Yungas de Jujuy. Los senderos del predio llevan al monumento a José de San Martín. El municipio propone recorrer la plaza y las calles del centro al atardecer.',
    photoAlt: 'Sendero pavimentado entre árboles y canteros de la Plaza San Martín de Libertador',
    photoNote: 'Foto de abril de 2012, redimensionada',
    directions: 'Cómo encontrar la plaza central',
    approach: 'Buscá la plaza entre las calles Jujuy, Sixto Ovejero, Victoria y Belgrano. El plano turístico la identifica como Plaza Central, en el punto 4, cerca de la Municipalidad y el Centro Cultural.',
    map: 'Ver el perímetro de la plaza en el mapa',
    faq: 'Preguntas para organizar la visita',
    questions: [
      { question: '¿Qué nombre pongo en el mapa?', answer: 'Buscá «Plaza General San Martín» junto con «Libertador General San Martín, Jujuy». El plano turístico usa «Plaza Central» y marca la Plaza Cristo de la Hermandad como otro punto.' },
      { question: '¿Qué puedo ver en una parada corta?', answer: 'Entrá desde cualquiera de las calles que rodean la manzana y seguí los senderos hacia el monumento a José de San Martín. Si tenés más tiempo, el plano señala el Centro Cultural y la Municipalidad en las inmediaciones.' },
      { question: '¿Cuándo conviene buscar la feria de artesanos?', answer: 'Turismo municipal sugiere recorrer la plaza al atardecer y menciona ferias y actividades municipales. Consultá la programación para tu fecha si querés coincidir con una feria.' },
      { question: '¿Dónde puedo parar a comer?', answer: 'Buscá en las calles alrededor de la plaza. El municipio señala comedores, restaurantes, cafés y heladerías en el centro, así que podés combinar el paseo con una comida o una merienda.' },
      { question: '¿Desde la plaza se entra al Parque Nacional Calilegua?', answer: 'Para llegar al área protegida, salí hacia el norte por la RN 34, cruzá el río San Lorenzo y tomá la RP 83 hacia Aguas Negras. Revisá el acceso y el estado de la ruta con Parques Nacionales.' },
      { question: '¿Dónde averiguo por el colectivo al parque?', answer: 'Consultá en la terminal de Libertador por los servicios a San Francisco o Valle Grande. Pedí bajar en Aguas Negras y confirmá el regreso antes de salir del centro.' },
    ],
    nearby: 'Otra visita en las Yungas',
    sources: 'Fuentes para la visita',
    tourismSource: 'Turismo municipal: Plaza Central y servicios',
    touristMapSource: 'Plano turístico de Libertador General San Martín',
    calileguaSource: 'Parques Nacionales: acceso a Calilegua',
  },
  en: {
    name: 'San Martín Square in Libertador General San Martín',
    title: 'San Martín Square in Libertador General San Martín, Jujuy',
    description: 'Find Libertador’s central square, walk to its monument and plan a town-centre stop before or after visiting Calilegua.',
    card: 'Find the San Martín monument and explore the streets around Libertador’s central square on foot.',
    home: 'Home',
    languages: 'Languages',
    intro: 'San Martín Square lies at the centre of Libertador General San Martín, in Jujuy’s Yungas region. Paths through the square lead to a monument to José de San Martín. The local tourism office suggests exploring the square and the town centre in the late afternoon.',
    photoAlt: 'Paved path between trees and planted beds in Libertador’s San Martín Square',
    photoNote: 'Photographed in April 2012, resized',
    directions: 'Finding the central square',
    approach: 'Look for the block bounded by Jujuy, Sixto Ovejero, Victoria and Belgrano streets. The visitor map labels it Plaza Central, stop 4, close to City Hall and the Cultural Centre.',
    map: 'See the square’s boundaries on the map',
    faq: 'Planning your visit',
    questions: [
      { question: 'Which name should I enter in my map app?', answer: 'Search for “Plaza General San Martín” in Libertador General San Martín, Jujuy. The visitor map calls it Plaza Central and marks Plaza Cristo de la Hermandad as a separate stop.' },
      { question: 'What can I see on a short stop?', answer: 'Enter from one of the streets around the block and follow the paths to the José de San Martín monument. For a longer walk, the visitor map also shows the nearby Cultural Centre and City Hall.' },
      { question: 'When should I look for craft stalls?', answer: 'The local tourism office suggests a late-afternoon visit and mentions craft fairs and municipal events. Check what is scheduled for your date if you hope to catch a fair.' },
      { question: 'Where can I stop for something to eat?', answer: 'Try the streets around the square. The local tourism office lists eateries, restaurants, cafés and ice-cream shops in the town centre, so you can combine your walk with a meal or a snack.' },
      { question: 'How do I get from town to Calilegua National Park?', answer: 'Head north on National Route 34, cross the San Lorenzo River and take Provincial Route 83 to Aguas Negras. Check the national park authority’s directions and road notices before leaving.' },
      { question: 'Where can I ask about a bus to the park?', answer: 'At Libertador’s bus terminal, ask about services to San Francisco or Valle Grande. Ask to get off at Aguas Negras and confirm the return service before leaving town.' },
    ],
    nearby: 'Another stop in the Yungas',
    sources: 'Visitor sources',
    tourismSource: 'Municipal tourism office: central square and local services',
    touristMapSource: 'Libertador General San Martín visitor map',
    calileguaSource: 'National park authority: getting to Calilegua',
  },
  zh: {
    name: '解放者圣马丁市圣马丁广场',
    title: '胡胡伊解放者圣马丁市圣马丁广场参观指南',
    description: '查找解放者圣马丁市的中心广场，步行参观圣马丁纪念碑，在前往或离开卡利莱瓜国家公园时安排市区停留。',
    card: '找到圣马丁纪念碑，沿广场周围的街道步行游览市中心。',
    home: '首页',
    languages: '语言',
    intro: '圣马丁广场位于胡胡伊省云加斯地区的解放者圣马丁市中心。沿广场步道可走到何塞·德·圣马丁纪念碑。市旅游部门建议傍晚来广场，顺路逛逛周围的街道。',
    photoAlt: '解放者圣马丁市圣马丁广场的铺装步道，两侧有树木和花坛',
    photoNote: '拍摄于 2012 年 4 月，已缩放',
    directions: '如何找到市中心广场',
    approach: '广场由 Jujuy、Sixto Ovejero、Victoria 和 Belgrano 四条街围合。市区旅游图上的 4 号点标为 Plaza Central，靠近市政厅和文化中心。',
    map: '在独立地图上查看广场范围',
    faq: '参观常见问题',
    questions: [
      { question: '导航时该搜索哪个名字？', answer: '搜索 Plaza General San Martín，并加上城市名 Libertador General San Martín 和省名 Jujuy。市区旅游图将这里标为 Plaza Central，并另行标出基督博爱广场（Plaza Cristo de la Hermandad）。' },
      { question: '短暂停留可以看什么？', answer: '从广场四周的街道进入，沿步道走到何塞·德·圣马丁纪念碑。时间宽裕的话，可按市区旅游图步行看看附近的文化中心和市政厅。' },
      { question: '什么时候容易遇到手工艺市集？', answer: '市旅游部门推荐傍晚游览，也介绍了手工艺市集和市政活动。如果想专程逛市集，请先查当天的活动安排。' },
      { question: '散步后去哪里吃东西？', answer: '可以到广场周围的街道找。市旅游部门列出的市中心餐饮包括简餐店、餐厅、咖啡馆和冰淇淋店，适合安排正餐或小歇。' },
      { question: '从市区怎么去卡利莱瓜国家公园？', answer: '沿 34 号国道向北，过圣洛伦索河后转入 83 号省道，前往阿瓜斯内格拉斯。出发前查看国家公园管理部门发布的入园路线和路况。' },
      { question: '去国家公园的公共汽车在哪里问？', answer: '到解放者圣马丁市汽车站询问开往 San Francisco 或 Valle Grande 的班车。请司机在 Aguas Negras 停车，并在离开市区前确认返程。' },
    ],
    nearby: '云加斯地区的另一处景点',
    sources: '参观信息来源',
    tourismSource: '市旅游部门的中心广场及周边服务介绍',
    touristMapSource: '解放者圣马丁市旅游地图',
    calileguaSource: '国家公园管理部门的卡利莱瓜交通指南',
  },
  it: {
    name: 'Piazza San Martín a Libertador General San Martín',
    title: 'Piazza San Martín a Libertador General San Martín, Jujuy',
    description: 'Trova la piazza centrale di Libertador, raggiungi il monumento a piedi e organizza una sosta in città prima o dopo Calilegua.',
    card: 'Raggiungi il monumento a San Martín e passeggia per le vie intorno alla piazza centrale di Libertador.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Piazza San Martín è la piazza centrale di Libertador General San Martín, nelle Yungas di Jujuy. I vialetti portano al monumento a José de San Martín. L’ufficio turistico comunale suggerisce una passeggiata in piazza e per le vie del centro verso sera.',
    photoAlt: 'Vialetto pavimentato tra alberi e aiuole in piazza San Martín a Libertador',
    photoNote: 'Foto di aprile 2012, ridimensionata',
    directions: 'Come trovare la piazza centrale',
    approach: 'La piazza è delimitata dalle vie Jujuy, Sixto Ovejero, Victoria e Belgrano. Sulla mappa turistica è indicata come Plaza Central, al punto 4, vicino al municipio e al centro culturale.',
    map: 'Vedi il perimetro della piazza sulla mappa',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Quale nome devo cercare sulla mappa?', answer: 'Cerca «Plaza General San Martín» a Libertador General San Martín, Jujuy. Sulla mappa turistica è la Plaza Central, mentre la Plaza Cristo de la Hermandad è indicata a parte.' },
      { question: 'Che cosa posso vedere durante una sosta breve?', answer: 'Entra da una delle vie intorno alla piazza e segui i vialetti fino al monumento a José de San Martín. Per una passeggiata più lunga, sulla mappa trovi anche il centro culturale e il municipio, entrambi nei dintorni.' },
      { question: 'Quando posso trovare il mercato artigianale?', answer: 'L’ufficio turistico consiglia di passare verso sera e segnala fiere dell’artigianato e iniziative comunali. Se vuoi vedere la fiera, controlla il programma per il giorno della visita.' },
      { question: 'Dove posso fermarmi a mangiare?', answer: 'Cerca nelle vie intorno alla piazza. L’ufficio turistico segnala trattorie, ristoranti, bar e gelaterie in centro, dove puoi fermarti per un pasto o uno spuntino.' },
      { question: 'Come raggiungo il Parco Nazionale Calilegua dalla città?', answer: 'Segui la strada nazionale 34 verso nord, attraversa il fiume San Lorenzo e prendi la provinciale 83 in direzione Aguas Negras. Prima di partire consulta le indicazioni e gli avvisi sulla viabilità del parco.' },
      { question: 'Dove mi informo sugli autobus per il parco?', answer: 'Chiedi all’autostazione di Libertador delle corse per San Francisco o Valle Grande. Chiedi di scendere ad Aguas Negras e verifica il ritorno prima di partire dal centro.' },
    ],
    nearby: 'Un’altra tappa nelle Yungas',
    sources: 'Fonti per la visita',
    tourismSource: 'Ufficio turistico comunale: piazza centrale e servizi',
    touristMapSource: 'Mappa turistica di Libertador General San Martín',
    calileguaSource: 'Ente dei parchi nazionali: come arrivare a Calilegua',
  },
};
