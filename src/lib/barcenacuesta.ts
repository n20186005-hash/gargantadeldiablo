import type { Locale } from '../i18n/config';

export const barcenacuestaSlug = 'cuesta-de-barcena-jujuy';
export const barcenacuestaPhoto = '/nearby/cuesta-de-barcena-jujuy.jpg';
export const barcenacuestaPhotoSource = 'https://commons.wikimedia.org/wiki/File:Cuesta_de_Barcena_-_Jujuy_-_panoramio.jpg';
export const barcenacuestaMap = 'https://www.google.com/maps/place/Cuesta+de+Barcena/@-23.9930163,-65.4500876,785m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b150038609f45:0xdc9d3a6bc9de6652!8m2!3d-23.9930163!4d-65.4500876!16s%2Fg%2F11v_3jdj57';
export const barcenacuestaProvince = 'https://casadejujuy.jujuy.gob.ar/2020/07/20/serie-a-jujuy-siempre-se-vuelve-cap-7/';
export const barcenacuestaRoadStatus = 'https://www.argentina.gob.ar/transporte/vialidad-nacional/estado-de-rutas';

interface RoadCopy {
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
  roadStatusSource: string;
}

export const barcenacuestaCopy: Record<Locale, RoadCopy> = {
  es: {
    name: 'Cuesta de Bárcena',
    title: 'Cuesta de Bárcena, Jujuy: recorrido por la Ruta Nacional 9',
    description: 'Ubicá la subida pavimentada de la RN 9 entre Bárcena y Volcán, consultá el estado de la ruta y planificá la parada siguiente.',
    card: 'Reconocé la subida de la RN 9 hacia Volcán y consultá el estado de la ruta antes de salir.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La Cuesta de Bárcena es una subida pavimentada de la Ruta Nacional 9 que se atraviesa camino a la Quebrada de Humahuaca. En las curvas entre Bárcena y Volcán, el paisaje pasa de laderas verdes a un valle más abierto y seco.',
    photoAlt: 'Una curva pavimentada de la Cuesta de Bárcena entre laderas verdes y nubes bajas',
    photoNote: 'Foto de enero de 2010, redimensionada',
    directions: 'Dónde queda la cuesta',
    approach: 'Desde San Salvador de Jujuy, seguí la RN 9 hacia el norte, pasando por Yala y León. El ascenso comienza en el sector de Bárcena, antes de llegar a Volcán. El marcador señala el tramo de ruta.',
    map: 'Ver la Cuesta de Bárcena en el mapa',
    faq: 'Preguntas para organizar el trayecto',
    questions: [
      { question: '¿Necesito desviarme de la RN 9 para pasar por la cuesta?', answer: 'La subida forma parte de la RN 9 pavimentada. Si vas desde la capital hacia Volcán, la recorrés por la ruta principal. La Cuesta de Lipán queda más al norte, en la RN 52 hacia Salinas Grandes.' },
      { question: '¿Qué se ve durante la subida?', answer: 'Desde el vehículo se aprecia la transición entre los cerros verdes del sur y el paisaje más seco de la Quebrada. Las nubes bajas pueden tapar las vistas incluso cuando en Volcán hay cielo despejado.' },
      { question: '¿Dónde reviso si hubo lluvia, niebla o cortes?', answer: 'Antes de salir, consultá el Estado de Rutas de Vialidad Nacional y buscá la RN 9 en Jujuy. En el trayecto, seguí la señalización y las indicaciones del personal vial si hay baja visibilidad u obras.' },
      { question: '¿El marcador del mapa señala un lugar para estacionar?', answer: 'El punto identifica la cuesta. Si querés bajar para sacar fotos, usá únicamente un espacio señalizado fuera de la calzada. Si no encontrás un lugar habilitado, seguí hasta una localidad como Volcán.' },
      { question: '¿La Cascada de Bárcena se visita desde la calzada?', answer: 'La cascada se alcanza por un sendero aparte. Si querés visitarla, consultá primero por el acceso y las condiciones con Turismo local. Para disfrutar la cuesta alcanza con seguir por la RN 9.' },
      { question: '¿Puedo seguir al Tren Solar después de la cuesta?', answer: 'Sí, la RN 9 continúa hasta Volcán. Para tomar el tren, buscá el andén de la estación en el pueblo y confirmá tu salida con el operador antes de viajar.' },
    ],
    nearby: 'Siguiente parada hacia la Quebrada',
    sources: 'Fuentes para el viaje',
    provinceSource: 'Casa de Jujuy: itinerario por Bárcena y la RN 9',
    roadStatusSource: 'Vialidad Nacional: estado de rutas',
  },
  en: {
    name: 'Bárcena Grade',
    title: 'Bárcena Grade, Jujuy: driving National Route 9',
    description: 'Find the paved climb between Bárcena and Volcán on National Route 9, check road conditions and plan your next stop.',
    card: 'Find the Route 9 climb toward Volcán and check road conditions before leaving.',
    home: 'Home',
    languages: 'Languages',
    intro: 'The Bárcena Grade, or Cuesta de Bárcena, is a paved climb on National Route 9 on the way to the Quebrada de Humahuaca. Along the bends between Bárcena and Volcán, green slopes give way to a more open, drier valley.',
    photoAlt: 'A paved bend on the Bárcena Grade between green hillsides and low clouds',
    photoNote: 'Photographed in January 2010, resized',
    directions: 'Finding the grade',
    approach: 'From San Salvador de Jujuy, follow National Route 9 north past Yala and León. The climb begins near Bárcena, before you reach Volcán. The map pin identifies the road section.',
    map: 'See the Bárcena Grade on the map',
    faq: 'Planning the drive',
    questions: [
      { question: 'Do I need to leave National Route 9 to see the grade?', answer: 'The climb is part of paved National Route 9. The main road from the provincial capital to Volcán takes you through it. The Lipán Grade is farther north, on National Route 52 toward Salinas Grandes.' },
      { question: 'What can I see during the climb?', answer: 'From the vehicle, look for the change from green hills in the south to the drier landscape of the Quebrada. Low cloud can hide the views even when skies are clear in Volcán.' },
      { question: 'Where can I check for rain, fog or road closures?', answer: 'Before setting out, look up National Route 9 in Jujuy on the national road authority’s road status page. Follow local signs and instructions from road crews if visibility is poor or work is underway.' },
      { question: 'Does the map pin show a place to park?', answer: 'The pin identifies the grade. To get out and take photos, use a marked area off the carriageway. If you cannot find a designated place to stop, continue to a town such as Volcán.' },
      { question: 'Can I visit Bárcena Falls from the road?', answer: 'The waterfall has a separate walking route. Check access and trail conditions with the local tourism office first. To see the grade itself, stay on National Route 9.' },
      { question: 'Can I take the Solar Train after driving the grade?', answer: 'Yes. National Route 9 continues to Volcán. Find the train platform in the village and confirm your departure with the operator before travelling.' },
    ],
    nearby: 'The next stop toward the Quebrada',
    sources: 'Travel sources',
    provinceSource: 'Casa de Jujuy: Bárcena and National Route 9 itinerary',
    roadStatusSource: 'National road authority: road status',
  },
  zh: {
    name: '巴尔塞纳坡道',
    title: '胡胡伊巴尔塞纳坡道｜9 号国道行车指南',
    description: '查找巴尔塞纳至沃尔坎之间的 9 号国道上坡段，出发前核对路况，再安排下一站。',
    card: '找到通往沃尔坎的 9 号国道坡道，出发前查看公路路况。',
    home: '首页',
    languages: '语言',
    intro: '巴尔塞纳坡道（Cuesta de Bárcena）是通往乌马瓦卡峡谷的一段铺装上坡路，属于 9 号国道。从巴尔塞纳到沃尔坎，沿弯道可看到两侧由青绿山坡逐渐变成开阔、较干燥的谷地。',
    photoAlt: '巴尔塞纳坡道的一处铺装弯道，两侧是青翠山坡，上方有低云',
    photoNote: '拍摄于 2010 年 1 月，已缩放',
    directions: '坡道在哪里',
    approach: '从圣萨尔瓦多德胡胡伊沿 9 号国道向北，经过亚拉和莱昂。上坡段从巴尔塞纳一带开始，位于抵达沃尔坎之前。地图标记指向这段公路。',
    map: '在地图上查看巴尔塞纳坡道',
    faq: '行车常见问题',
    questions: [
      { question: '要离开 9 号国道才能经过坡道吗？', answer: '坡道就在铺装的 9 号国道上，从省会开往沃尔坎时沿主路即会经过。利潘坡道在更北面的 52 号国道上，通往大盐湖。' },
      { question: '沿途能看到什么景色？', answer: '从车内可看见南侧的青绿山丘逐渐过渡为峡谷较干燥的地貌。即使沃尔坎晴朗，坡道上的低云也可能遮住景色。' },
      { question: '在哪里查雨雾和封路消息？', answer: '出发前打开阿根廷国家公路局的路况页面，查询胡胡伊省 9 号国道。遇到能见度低或现场施工，按现场标识和工作人员指示通行。' },
      { question: '地图标记处可以停车吗？', answer: '标记用于定位坡道。若想下车拍照，请选有明确标识且在行车道之外的停靠点。找不到合规停车处时，可继续开到沃尔坎等镇区。' },
      { question: '可以从车道直接去巴尔塞纳瀑布吗？', answer: '瀑布另有徒步路线。若要前往，请先向当地旅游部门核对入口和步道状况。只看坡道景色时，沿 9 号国道行驶即可。' },
      { question: '经过坡道后可以去坐太阳能列车吗？', answer: '可以，9 号国道继续通往沃尔坎。请以镇内火车站站台为上车点，并在出行前向运营方确认班次。' },
    ],
    nearby: '前往乌马瓦卡峡谷的下一站',
    sources: '行车信息来源',
    provinceSource: '胡胡伊省政府的巴尔塞纳与 9 号国道游览说明',
    roadStatusSource: '阿根廷国家公路局路况查询',
  },
  it: {
    name: 'Salita di Bárcena',
    title: 'Salita di Bárcena, Jujuy: percorso sulla strada nazionale 9',
    description: 'Trova la salita asfaltata tra Bárcena e Volcán sulla strada nazionale 9, verifica la viabilità e organizza la prossima sosta.',
    card: 'Individua la salita verso Volcán sulla statale 9 e controlla la viabilità prima di partire.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'La salita di Bárcena, o Cuesta de Bárcena, è un tratto asfaltato della strada nazionale 9 verso la Quebrada de Humahuaca. Tra Bárcena e Volcán, le curve attraversano un paesaggio che passa da pendii verdi a una valle più aperta e asciutta.',
    photoAlt: 'Una curva asfaltata della salita di Bárcena, tra pendii verdi e nuvole basse',
    photoNote: 'Foto di gennaio 2010, ridimensionata',
    directions: 'Dove si trova la salita',
    approach: 'Da San Salvador de Jujuy segui la strada nazionale 9 verso nord, passando per Yala e León. La salita comincia nella zona di Bárcena, prima di arrivare a Volcán. Il segnaposto indica il tratto di strada.',
    map: 'Vedi la salita di Bárcena sulla mappa',
    faq: 'Domande per organizzare il tragitto',
    questions: [
      { question: 'Devo lasciare la statale 9 per percorrere la salita?', answer: 'La salita fa parte della strada nazionale 9 asfaltata. Da San Salvador de Jujuy a Volcán si passa di qui seguendo la strada principale. La salita di Lipán si trova più a nord, sulla strada nazionale 52 verso Salinas Grandes.' },
      { question: 'Che cosa si vede mentre si sale?', answer: 'Dal veicolo puoi osservare il passaggio dai pendii verdi a sud al paesaggio più secco della Quebrada. Le nuvole basse possono coprire il panorama anche quando a Volcán il cielo è sereno.' },
      { question: 'Dove verifico le condizioni in caso di pioggia, nebbia o chiusure?', answer: 'Prima della partenza cerca la strada nazionale 9 a Jujuy nel bollettino di Vialidad Nacional. Con scarsa visibilità o lavori in corso segui i cartelli e le indicazioni degli addetti.' },
      { question: 'Il segnaposto indica dove parcheggiare?', answer: 'Il segnaposto indica la salita. Per scendere a fotografare, usa solo un’area segnalata fuori dalla carreggiata. Se non trovi un punto di sosta autorizzato, prosegui fino a un centro abitato come Volcán.' },
      { question: 'Posso visitare la cascata di Bárcena dalla strada?', answer: 'Alla cascata si arriva seguendo un sentiero separato. Prima chiedi all’ufficio turistico locale come accedere e in che condizioni si trova il sentiero. Per la salita panoramica basta rimanere sulla statale 9.' },
      { question: 'Posso prendere il Treno Solare dopo la salita?', answer: 'Sì, la strada nazionale 9 prosegue fino a Volcán. Individua il binario della stazione in paese e conferma la partenza con l’operatore prima di metterti in viaggio.' },
    ],
    nearby: 'La tappa successiva verso la Quebrada',
    sources: 'Fonti per il viaggio',
    provinceSource: 'Casa de Jujuy: itinerario di Bárcena sulla strada nazionale 9',
    roadStatusSource: 'Vialidad Nacional: condizioni delle strade',
  },
};
