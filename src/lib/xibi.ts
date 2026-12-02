import type { Locale } from '../i18n/config';

export const xibiSlug = 'parque-lineal-xibi-xibi';
export const xibiPhoto = '/nearby/parque-lineal-xibi-xibi.jpg';
export const xibiPhotoSource = 'https://commons.wikimedia.org/wiki/File:ParqueXibiXibi.jpg';
export const xibiMap = 'https://www.google.com/maps/place/Lineal+Xibi-Xibi.+Park/@-24.1895734,-65.3018174,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b0f4446d0f1d5:0x63a60d97ff537ec7!8m2!3d-24.1895734!4d-65.3018174!16s%2Fg%2F11gh351n4w';
export const xibiTourism = 'https://turismo.sansalvadordejujuy.gob.ar/identidad-parque-xibi-xibi/';
export const xibiSafety = 'https://www.sansalvadordejujuy.gob.ar/las-estaciones-meteorologicas-que-posee-el-municipio-arrojaron-datos-precisos-sobre-el-caudal-de-agua-caido-en-la-ciudad/';
export const xibiFootbridges = 'https://www.sansalvadordejujuy.gob.ar/en-el-aniversario-del-parque-xibi-xibi-inauguraron-dos-nuevas-pasarelas-peatonales-que-homenajean-a-manuel-perez-y-nestor-groppa/';

interface XibiCopy {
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
  visit: string;
  walks: string;
  weather: string;
  official: string;
  safety: string;
  landmark: string;
  landmarkText: string;
  footbridges: string;
  nearby: string;
  gobierno: string;
}

export const xibiCopy: Record<Locale, XibiCopy> = {
  es: {
    name: 'Parque Lineal Xibi Xibi',
    title: 'Parque Lineal Xibi Xibi | Acceso y paseo junto al río',
    description: 'Ubicá el Parque Lineal Xibi Xibi en San Salvador de Jujuy y planificá una caminata desde el Puente Gorriti.',
    card: 'Caminá junto al río Xibi Xibi en el centro de San Salvador de Jujuy.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'Si tu viaje a Tilcara incluye una parada en San Salvador de Jujuy, el Parque Lineal Xibi Xibi ofrece un paseo junto al río en el centro de la ciudad.',
    photoAlt: 'Río Xibi Xibi y senderos del parque lineal vistos desde un puente, hacia el este',
    imageChange: 'foto de 2021, redimensionada',
    directions: 'Por dónde entrar',
    approach: 'El tramo que señala Turismo Jujuy Ciudad va del Puente Tucumán al Puente Argañarás. Para empezar a pie, buscá el acceso del Puente Gorriti, sobre la avenida Hipólito Yrigoyen. El mapa marca el parque.',
    map: 'Ver el Parque Lineal Xibi Xibi en el mapa',
    visit: 'Cómo organizar el paseo',
    walks: 'Podés recorrer el parque a pie o en bicicleta. Turismo Jujuy Ciudad ofrece un recorrido autoguiado y anuncia guiados gratuitos. Consultá la disponibilidad del guiado para tu fecha.',
    weather: 'El parque ocupa una zona inundable. Si empieza a llover o ves que cambia el color del agua, salí del parque hacia la calle y seguí las indicaciones municipales. Evitá refugiarte debajo de los puentes.',
    official: 'Recorridos y datos del parque en Turismo Jujuy Ciudad',
    safety: 'Indicaciones municipales ante crecidas',
    landmark: 'El anfiteatro y las pasarelas',
    landmarkText: 'El anfiteatro Las Lavanderas recuerda a quienes lavaban ropa en el río. Las pasarelas peatonales conectan las dos orillas y permiten continuar el paseo por la margen opuesta.',
    footbridges: 'Pasarelas del parque en el sitio municipal',
    nearby: 'Otra parada en el centro de Jujuy',
    gobierno: 'Casa de Gobierno de Jujuy',
  },
  en: {
    name: 'Xibi Xibi Linear Park',
    title: 'Xibi Xibi Linear Park | Entrances and Riverside Paths',
    description: 'Find Xibi Xibi Linear Park in San Salvador de Jujuy and plan a riverside walk from Puente Gorriti.',
    card: 'Walk along the Xibi Xibi River in central San Salvador de Jujuy.',
    home: 'Home',
    languages: 'Languages',
    intro: 'If you stop in San Salvador de Jujuy on your way to Tilcara, Xibi Xibi Linear Park offers a riverside walk in the city center.',
    photoAlt: 'Eastward view of the Xibi Xibi River and the park paths from a bridge',
    imageChange: '2021 photograph, resized',
    directions: 'Where to enter',
    approach: 'The municipal tourism office describes the stretch from Puente Tucumán to Puente Argañarás. For a walk, start at the Puente Gorriti access on Avenida Hipólito Yrigoyen. The map pin marks the park.',
    map: 'Find Xibi Xibi Linear Park on the map',
    visit: 'Planning your walk',
    walks: 'You can explore the park on foot or by bike. The municipal tourism office provides a self-guided route and lists free guided walks. Check availability for your date.',
    weather: 'The park is in a flood-prone area. If rain starts or the water changes color, leave the park for street level and follow municipal directions. Avoid sheltering under bridges.',
    official: 'Park information and routes from the municipal tourism office',
    safety: 'Municipal advice on rising water',
    landmark: 'The amphitheater and footbridges',
    landmarkText: 'The Las Lavanderas amphitheater is named for the women who washed clothes in the river. Footbridges connect the two banks so you can continue along the opposite side.',
    footbridges: 'Footbridges on the city website',
    nearby: 'Another stop in downtown Jujuy',
    gobierno: 'Jujuy Government House',
  },
  zh: {
    name: 'Xibi Xibi 线性公园',
    title: 'Xibi Xibi 线性公园 | 入口与河畔步道',
    description: '查找圣萨尔瓦多-德胡胡伊的 Xibi Xibi 线性公园，了解如何从 Gorriti 桥入口沿河步行。',
    card: '在圣萨尔瓦多-德胡胡伊市中心沿 Xibi Xibi 河散步。',
    home: '首页',
    languages: '语言',
    intro: '如果去蒂尔卡拉途中在圣萨尔瓦多-德胡胡伊停留，可以到市中心的 Xibi Xibi 线性公园沿河走一段。',
    photoAlt: '从桥上向东望去，Xibi Xibi 河两侧可见公园步道',
    imageChange: '2021 年照片，已缩放',
    directions: '从哪里进公园',
    approach: '市旅游局介绍的河畔路段位于 Tucumán 桥和 Argañarás 桥之间。步行可从 Hipólito Yrigoyen 大道的 Gorriti 桥入口下到公园。地图标记指向公园。',
    map: '在地图上查看 Xibi Xibi 线性公园',
    visit: '怎么安排游览',
    walks: '公园可步行或骑行。市旅游局提供自助路线，也公布免费导览。要参加导览，请按到访日期确认是否有场次。',
    weather: '公园地势低，河水上涨时容易淹没。如果开始下雨或发现河水变色，请沿出口回到街面，遵从市政指引，避开桥下。',
    official: '市旅游局的公园资料与游览路线',
    safety: '市政府的河水上涨应对指引',
    landmark: '露天剧场与过河步桥',
    landmarkText: 'Las Lavanderas 露天剧场纪念过去在河里洗衣的妇女。园内步桥连通两岸，可从对岸继续沿河散步。',
    footbridges: '市政府的公园步桥资料',
    nearby: '胡胡伊市中心的另一处参观点',
    gobierno: '胡胡伊省政府宫',
  },
  it: {
    name: 'Parco lineare Xibi Xibi',
    title: 'Parco lineare Xibi Xibi | Accessi e passeggiata lungo il fiume',
    description: 'Trova il parco lineare Xibi Xibi a San Salvador de Jujuy e organizza una passeggiata dal Puente Gorriti.',
    card: 'Passeggia lungo il fiume Xibi Xibi nel centro di San Salvador de Jujuy.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Se ti fermi a San Salvador de Jujuy sulla strada per Tilcara, il parco lineare Xibi Xibi offre una passeggiata lungo il fiume in pieno centro.',
    photoAlt: 'Il fiume Xibi Xibi e i sentieri del parco visti da un ponte verso est',
    imageChange: 'foto del 2021, ridimensionata',
    directions: 'Da dove entrare',
    approach: 'L’ufficio turistico comunale indica il tratto tra il Puente Tucumán e il Puente Argañarás. Per iniziare a piedi, cerca l’accesso del Puente Gorriti su Avenida Hipólito Yrigoyen. La mappa indica il parco.',
    map: 'Vedi il parco lineare Xibi Xibi sulla mappa',
    visit: 'Come organizzare la passeggiata',
    walks: 'Puoi esplorare il parco a piedi o in bicicletta. L’ufficio turistico comunale propone un itinerario in autonomia e visite guidate gratuite. Verifica la disponibilità della visita guidata per il giorno scelto.',
    weather: 'Il parco si trova in un’area soggetta a inondazioni. Se inizia a piovere o l’acqua cambia colore, risali al livello della strada e segui le indicazioni del comune. Evita di ripararti sotto i ponti.',
    official: 'Informazioni e percorsi dell’ufficio turistico comunale',
    safety: 'Indicazioni comunali in caso di piena',
    landmark: 'L’anfiteatro e le passerelle',
    landmarkText: 'L’anfiteatro Las Lavanderas ricorda le donne che lavavano i panni nel fiume. Le passerelle pedonali collegano le sponde e permettono di proseguire sulla riva opposta.',
    footbridges: 'Le passerelle sul sito del comune',
    nearby: 'Un’altra tappa nel centro di Jujuy',
    gobierno: 'Palazzo del Governo di Jujuy',
  },
};
