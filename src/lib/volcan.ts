import type { Locale } from '../i18n/config';

export const volcanSlug = 'estacion-tren-solar-volcan';
export const volcanPhoto = '/nearby/estacion-tren-solar-volcan.jpg';
export const volcanPhotoSource = 'https://commons.wikimedia.org/wiki/File:ESTACION_TREN_VOLCAN_2026.jpg';
export const volcanMap = 'https://www.google.com/maps/place/Estaci%C3%B3n+Volc%C3%A1n+-+Tren+Solar+de+la+Quebrada/data=!4m7!3m6!1s0x941b3f95592b27a1:0xf306a2647f8fbfd9!8m2!3d-23.9160386!4d-65.4666467!16s%2Fg%2F11v0x5ls9j';
export const volcanContact = 'https://wa.me/5493885757366';
export const volcanRoute = 'https://provinciamultimedios.jujuy.gob.ar/el-tren-solar-proyecta-un-2027-con-nuevas-experiencias-para-potenciar-el-turismo-en-jujuy/';

interface VolcanCopy {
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
  route: string;
  routeText: string;
  routeSource: string;
  faq: string;
  boardingQuestion: string;
  boardingAnswer: string;
  transferQuestion: string;
  transferAnswer: string;
  contact: string;
  nearby: string;
  tilcara: string;
}

export const volcanCopy: Record<Locale, VolcanCopy> = {
  es: {
    name: 'Estación Volcán del Tren Solar',
    title: 'Estación Volcán del Tren Solar | Acceso y embarque 360°',
    description: 'Ubicá la estación Volcán del Tren Solar y confirmá cómo llegar y dónde embarcar para la Experiencia 360°.',
    card: 'Ubicá en Volcán el punto de partida de la Experiencia 360° del Tren Solar.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'Volcán es el punto de partida de la Experiencia 360° del Tren Solar de la Quebrada. Si vas a recorrer la Quebrada de Humahuaca hacia Tilcara, revisá la estación indicada en tu pasaje antes de organizar el traslado.',
    photoAlt: 'Cartel VOLCAN junto al acceso a la estación del Tren Solar en Volcán, Jujuy',
    imageChange: 'foto de 2026, redimensionada',
    directions: 'Cómo llegar a la estación',
    approach: 'Desde San Salvador de Jujuy, seguí la Ruta Nacional 9 hasta Volcán. Usá el mapa de la estación del Tren Solar y seguí la señalización local para llegar al embarque.',
    map: 'Ver la estación Volcán en el mapa',
    route: 'El recorrido desde Volcán',
    routeText: 'La Experiencia 360° recorre la Quebrada entre Volcán y Tilcara con paradas programadas. Para preparar el día, verificá el grupo y los horarios de salida y regreso de tu reserva.',
    routeSource: 'Recorrido del Tren Solar según la provincia de Jujuy',
    faq: 'Preguntas sobre el embarque en Volcán',
    boardingQuestion: '¿El paseo 180° a Volcán sale de esta estación?',
    boardingAnswer: 'El paseo corto que visita Volcán sale de Purmamarca y vuelve allí. La salida de la Experiencia 360° sí se realiza desde Volcán. Guiate por la estación de salida que figura en tu pasaje.',
    transferQuestion: '¿Puedo llegar a Volcán por mi cuenta?',
    transferAnswer: 'Sí. Para la 360°, el operador ofrece el pasaje de tren solo o con traslado de ida y vuelta desde San Salvador de Jujuy o Salta. Consultá la disponibilidad y el punto de encuentro al reservar.',
    contact: 'Consultar horarios y traslados por el WhatsApp oficial del Tren Solar',
    nearby: 'La estación al otro extremo del recorrido',
    tilcara: 'Estación Tilcara del Tren Solar',
  },
  en: {
    name: 'Volcán Solar Train Station',
    title: 'Volcán Solar Train Station | Getting There and Boarding the 360° Trip',
    description: 'Find Volcán Solar Train Station and check how to reach the departure point for the 360° trip.',
    card: 'Find the starting point for the Solar Train’s 360° trip in Volcán.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Volcán is the departure point for the Quebrada Solar Train’s 360° trip. If you’re traveling through the Quebrada de Humahuaca toward Tilcara, check the station on your ticket before arranging your ride there.',
    photoAlt: 'VOLCAN sign by the entrance to the Solar Train station in Volcán, Jujuy',
    imageChange: '2026 photograph, resized',
    directions: 'Getting to the station',
    approach: 'From San Salvador de Jujuy, follow National Route 9 to Volcán. Use the Solar Train station map and follow local signs to the boarding area.',
    map: 'Find Volcán station on the map',
    route: 'The route from Volcán',
    routeText: 'The 360° trip runs through the Quebrada between Volcán and Tilcara with scheduled stops. Check your booking group, departure time and return time before planning the rest of your day.',
    routeSource: 'Solar Train route information from Jujuy Province',
    faq: 'Boarding in Volcán',
    boardingQuestion: 'Does the short 180° trip to Volcán leave from this station?',
    boardingAnswer: 'The short trip that visits Volcán starts and ends at Purmamarca. The 360° trip does depart from Volcán. Use the departure station shown on your ticket.',
    transferQuestion: 'Can I get to Volcán on my own?',
    transferAnswer: 'Yes. For the 360° trip, the operator offers a train-only ticket or a ticket with round-trip transport from San Salvador de Jujuy or Salta. Check availability and the meeting point when you book.',
    contact: 'Ask the Solar Train operator about times and transfers on WhatsApp',
    nearby: 'The station at the other end of the route',
    tilcara: 'Tilcara Solar Train Station',
  },
  zh: {
    name: '太阳能列车沃尔坎站',
    title: '太阳能列车沃尔坎站 | 前往车站与 360° 行程乘车',
    description: '查找太阳能列车沃尔坎站，了解如何前往车站、核对 360° 行程的出发站和接送安排。',
    card: '查找太阳能列车 360° 行程在沃尔坎的出发站。',
    home: '首页',
    languages: '语言',
    intro: '沃尔坎站是峡谷太阳能列车 360° 行程的出发站。如果打算沿克夫拉达德乌马瓦卡峡谷去蒂尔卡拉，安排接送前先核对车票上的上车站。',
    photoAlt: '胡胡伊沃尔坎镇太阳能列车站入口旁的 VOLCAN 标牌',
    imageChange: '2026 年照片，已缩放',
    directions: '怎么到车站',
    approach: '从圣萨尔瓦多-德胡胡伊沿 9 号国道到沃尔坎镇，再按太阳能列车车站的地图和现场标识前往乘车区。',
    map: '在地图上查看沃尔坎站',
    route: '从沃尔坎出发的路线',
    routeText: '360° 行程在沃尔坎和蒂尔卡拉之间穿行峡谷，沿途按计划停靠。安排当天行程时，请核对预订上的组别、去程出发时间和回程时间。',
    routeSource: '胡胡伊省公布的太阳能列车路线',
    faq: '沃尔坎站乘车问答',
    boardingQuestion: '到沃尔坎的 180° 短线也从这里上车吗？',
    boardingAnswer: '到沃尔坎停靠的 180° 短线从普尔马马尔卡出发，并返回普尔马马尔卡。360° 行程才从沃尔坎站出发。上车站以车票为准。',
    transferQuestion: '可以自行前往沃尔坎站吗？',
    transferAnswer: '可以。360° 行程可只买车票，也可选含圣萨尔瓦多-德胡胡伊或萨尔塔往返接送的车票。预订时确认余位与集合点。',
    contact: '通过太阳能列车官方 WhatsApp 查询班次和接送',
    nearby: '线路另一端的车站',
    tilcara: '太阳能列车蒂尔卡拉站',
  },
  it: {
    name: 'Stazione di Volcán del Treno Solare',
    title: 'Stazione di Volcán del Treno Solare | Accesso e partenza del 360°',
    description: 'Trova la stazione di Volcán e verifica come raggiungere il punto di partenza dell’esperienza 360°.',
    card: 'Trova a Volcán la stazione di partenza dell’esperienza 360° del Treno Solare.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Volcán è il punto di partenza dell’esperienza 360° del Treno Solare della Quebrada. Se attraversi la Quebrada de Humahuaca verso Tilcara, controlla sul biglietto la stazione di partenza prima di organizzare il trasferimento.',
    photoAlt: 'Cartello VOLCAN accanto all’accesso alla stazione del Treno Solare a Volcán, Jujuy',
    imageChange: 'foto del 2026, ridimensionata',
    directions: 'Come arrivare in stazione',
    approach: 'Da San Salvador de Jujuy segui la Ruta Nacional 9 fino a Volcán. Usa la mappa della stazione del Treno Solare e segui la segnaletica per raggiungere il punto di imbarco.',
    map: 'Vedi la stazione di Volcán sulla mappa',
    route: 'Il percorso da Volcán',
    routeText: 'L’esperienza 360° attraversa la Quebrada tra Volcán e Tilcara con fermate programmate. Prima di organizzare il resto della giornata, verifica il gruppo e gli orari di partenza e ritorno indicati nella prenotazione.',
    routeSource: 'Percorso del Treno Solare sul sito della provincia di Jujuy',
    faq: 'Domande sulla partenza da Volcán',
    boardingQuestion: 'Il giro breve 180° per Volcán parte da questa stazione?',
    boardingAnswer: 'Il giro breve che fa tappa a Volcán parte da Purmamarca e vi ritorna. L’esperienza 360° parte da Volcán. Fai riferimento alla stazione di partenza indicata sul biglietto.',
    transferQuestion: 'Posso raggiungere Volcán per conto mio?',
    transferAnswer: 'Sì. Per l’esperienza 360° puoi acquistare il solo biglietto del treno oppure aggiungere il trasferimento di andata e ritorno da San Salvador de Jujuy o da Salta. Verifica disponibilità e punto d’incontro al momento della prenotazione.',
    contact: 'Chiedi orari e trasferimenti al Treno Solare tramite WhatsApp',
    nearby: 'La stazione all’altro capo del percorso',
    tilcara: 'Stazione di Tilcara del Treno Solare',
  },
};
