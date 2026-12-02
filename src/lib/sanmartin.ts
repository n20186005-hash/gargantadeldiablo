import type { Locale } from '../i18n/config';

export const sanMartinSlug = 'parque-san-martin-jujuy';
export const sanMartinPhoto = '/nearby/parque-san-martin-jujuy.jpg';
export const sanMartinPhotoSource = 'https://commons.wikimedia.org/wiki/File:Sendero_arbolado_del_Parque_San_Martin-_San_Salvador_de_Jujuy-_Argentina_(2026).jpg';
export const sanMartinMap = 'https://www.google.com/maps/place/San+Mart%C3%ADn+Park/@-24.1826297,-65.3155217,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b0f1672100113:0x83837b5f9b5c2ca2!8m2!3d-24.1826297!4d-65.3155217!16s%2Fg%2F1tr7kg_0';
export const sanMartinTransport = 'https://turismo.sansalvadordejujuy.gob.ar/transporte/';
export const sanMartinExhibit = 'https://www.sansalvadordejujuy.gob.ar/el-parque-san-martin-suma-replicas-de-dinosaurios-que-habitaron-el-territorio-jujeno/';
export const sanMartinCouncil = 'https://cdjujuy.gob.ar/agenda/el-dr-millon-pondero-las-esculturas-de-animales-que-pudieron-encontrarse-hace-millones-de-anos-en-jujuy/';

interface SanMartinCopy {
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
  transport: string;
  visit: string;
  walks: string;
  exhibit: string;
  landmark: string;
  landmarkText: string;
  council: string;
  nearby: string;
  xibi: string;
}

export const sanMartinCopy: Record<Locale, SanMartinCopy> = {
  es: {
    name: 'Parque San Martín de Jujuy',
    title: 'Parque San Martín de Jujuy | Caminatas y réplicas de dinosaurios',
    description: 'Ubicá el Parque San Martín en la avenida España y encontrá los senderos arbolados y las réplicas de dinosaurios.',
    card: 'Recorré los senderos arbolados y las réplicas de dinosaurios del Parque San Martín.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'Si hacés una parada en San Salvador de Jujuy antes de seguir hacia Tilcara, el Parque San Martín ofrece senderos arbolados y una muestra paleontológica al aire libre.',
    photoAlt: 'Sendero de tierra bajo la copa de los árboles en el Parque San Martín de San Salvador de Jujuy',
    imageChange: 'foto de 2026, redimensionada',
    directions: 'Cómo llegar',
    approach: 'Buscá el Parque San Martín sobre la avenida España, cerca de la avenida Córdoba. Si vas en auto, consultá la zona de estacionamiento medido y la señalización de la cuadra.',
    map: 'Ver el Parque San Martín en el mapa',
    transport: 'Transporte y estacionamiento en Turismo Jujuy Ciudad',
    visit: 'Qué ver en el parque',
    walks: 'Las dos réplicas de dinosaurios están en el sector central del parque. La Municipalidad y la Universidad Nacional de Jujuy instalaron carteles con códigos QR para conocer los animales representados.',
    exhibit: 'Muestra de dinosaurios en el sitio municipal',
    landmark: 'La conexión con Maimará',
    landmarkText: 'La muestra presenta animales prehistóricos vinculados con el registro paleontológico jujeño. El municipio destaca las huellas de Maimará, en la Quebrada de Humahuaca, entre las evidencias que ayudan a conocer ese pasado.',
    council: 'Más sobre las réplicas en el Concejo Deliberante',
    nearby: 'Otro paseo al aire libre en Jujuy',
    xibi: 'Parque Lineal Xibi Xibi',
  },
  en: {
    name: 'San Martín Park in Jujuy',
    title: 'San Martín Park in Jujuy | Shaded Walks and Dinosaur Replicas',
    description: 'Find San Martín Park on Avenida España and explore its shaded paths and outdoor dinosaur replicas.',
    card: 'Explore the shady paths and dinosaur replicas at San Martín Park.',
    home: 'Home',
    languages: 'Languages',
    intro: 'If you’re stopping in San Salvador de Jujuy on your way to Tilcara, San Martín Park has tree-lined paths and an outdoor paleontology display.',
    photoAlt: 'Dirt path under a canopy of trees in San Martín Park in San Salvador de Jujuy',
    imageChange: '2026 photograph, resized',
    directions: 'Getting there',
    approach: 'Look for San Martín Park on Avenida España near Avenida Córdoba. If you’re driving, check the city’s paid parking zone and the signs on your block.',
    map: 'Find San Martín Park on the map',
    transport: 'Transport and parking from the municipal tourism office',
    visit: 'What to see in the park',
    walks: 'The two dinosaur replicas stand in the central part of the park. The city and the National University of Jujuy put up signs with QR codes where you can learn about the animals.',
    exhibit: 'Dinosaur display on the city website',
    landmark: 'The connection with Maimará',
    landmarkText: 'The display features prehistoric animals linked to Jujuy’s fossil record. The city points to the tracks at Maimará, in the Quebrada de Humahuaca, as part of the evidence for that past.',
    council: 'More about the replicas from the city council',
    nearby: 'Another outdoor stop in Jujuy',
    xibi: 'Xibi Xibi Linear Park',
  },
  zh: {
    name: '胡胡伊圣马丁公园',
    title: '胡胡伊圣马丁公园 | 林荫步道与恐龙复原像',
    description: '在 España 大道找到胡胡伊圣马丁公园，沿林荫步道前往园中央的露天恐龙展区。',
    card: '到圣马丁公园走林荫步道，看园中央的恐龙复原像。',
    home: '首页',
    languages: '语言',
    intro: '去蒂尔卡拉途中如果在圣萨尔瓦多-德胡胡伊停留，可以到圣马丁公园走走林荫步道，看看露天古生物展区。',
    photoAlt: '圣萨尔瓦多-德胡胡伊圣马丁公园内，树冠下的一条土路',
    imageChange: '2026 年照片，已缩放',
    directions: '怎么到公园',
    approach: '公园位于 Avenida España，靠近 Avenida Córdoba。自驾时请查看市政府的收费停车区和所在路段的标识。',
    map: '在地图上查看圣马丁公园',
    transport: '市旅游局的交通与停车资料',
    visit: '园内看什么',
    walks: '两座恐龙复原像位于公园中央。市政府和胡胡伊国立大学设置了带二维码的说明牌，可查看展品所呈现的动物资料。',
    exhibit: '市政府的恐龙展区介绍',
    landmark: '和迈马拉的联系',
    landmarkText: '展区介绍与胡胡伊省化石记录有关的史前动物。市政府提到，克夫拉达德乌马瓦卡峡谷内迈马拉发现的足迹，也是认识当地史前动物的证据之一。',
    council: '市议会的复原像介绍',
    nearby: '胡胡伊另一处户外去处',
    xibi: 'Xibi Xibi 线性公园',
  },
  it: {
    name: 'Parco San Martín di Jujuy',
    title: 'Parco San Martín di Jujuy | Viali alberati e repliche di dinosauri',
    description: 'Trova il parco San Martín su Avenida España e scopri i viali alberati e le repliche di dinosauri.',
    card: 'Passeggia tra i viali alberati e le repliche di dinosauri del parco San Martín.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Se ti fermi a San Salvador de Jujuy sulla strada per Tilcara, il parco San Martín offre percorsi alberati e una mostra paleontologica all’aperto.',
    photoAlt: 'Sentiero sterrato sotto le chiome degli alberi nel parco San Martín di San Salvador de Jujuy',
    imageChange: 'foto del 2026, ridimensionata',
    directions: 'Come arrivare',
    approach: 'Cerca il parco San Martín su Avenida España, vicino ad Avenida Córdoba. Se arrivi in auto, controlla le zone di sosta a pagamento e la segnaletica della strada.',
    map: 'Vedi il parco San Martín sulla mappa',
    transport: 'Trasporti e parcheggi sul sito turistico comunale',
    visit: 'Cosa vedere nel parco',
    walks: 'Le due repliche di dinosauri si trovano nella parte centrale del parco. Il comune e l’Università Nazionale di Jujuy hanno installato pannelli con codici QR per conoscere gli animali raffigurati.',
    exhibit: 'La mostra sui dinosauri sul sito del comune',
    landmark: 'Il legame con Maimará',
    landmarkText: 'La mostra presenta animali preistorici legati ai reperti fossili della provincia di Jujuy. Il comune cita le impronte di Maimará, nella Quebrada de Humahuaca, tra le testimonianze che aiutano a ricostruire quel passato.',
    council: 'Approfondimento sulle repliche del consiglio comunale',
    nearby: 'Un’altra tappa all’aperto a Jujuy',
    xibi: 'Parco lineare Xibi Xibi',
  },
};
