import type { Locale } from '../i18n/config';

export const reyesSlug = 'termas-de-reyes-jujuy';
export const reyesPhoto = '/nearby/termas-de-reyes-jujuy.jpg';
export const reyesNational = 'https://www.argentina.gob.ar/viaja-por-argentina/que-hacer/renovar-energia-en-las-termas';
export const reyesCity = 'https://turismo.sansalvadordejujuy.gob.ar/jujuy-natural-termas-de-reyes/';
export const reyesTransit = 'https://turismo.sansalvadordejujuy.gob.ar/transporte/';
export const reyesHotel = 'https://www.termasdereyes.com/preguntas-frecuentes/';
export const reyesServices = 'https://turismo.sansalvadordejujuy.gob.ar/jujuy-natural-quebrada-de-reyes-servicios/';
export const reyesContact = 'https://wa.me/5493884766482';
export const reyesMap = 'https://www.google.com/maps/place/Termas+de+Reyes/@-24.1708219,-65.4891145,784m/data=!3m1!1e3!4m9!3m8!1s0x941b0d53e7703ab1:0xb4cd07c215b03ee7!5m2!4m1!1i2!8m2!3d-24.1708219!4d-65.4891145!16s%2Fg%2F113ffl3s9';

interface ReyesCopy {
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
  contact: string;
  nearby: string;
  sources: string;
  citySource: string;
  transitSource: string;
  hotelSource: string;
  servicesSource: string;
  nationalSource: string;
}

export const reyesCopy: Record<Locale, ReyesCopy> = {
  es: {
    name: 'Termas de Reyes, Jujuy',
    title: 'Termas de Reyes, Jujuy | Cómo llegar y organizar la visita',
    description: 'Ubicá las Termas de Reyes en la Ruta Provincial 4. Consultá qué colectivo tomar y qué averiguar si querés pasar el día o alojarte.',
    card: 'Organizá una salida a las termas por la Ruta Provincial 4 o en colectivo desde la capital.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'A unos 19 km de San Salvador de Jujuy, los complejos termales se reúnen en la quebrada del río Reyes. El hotel termal histórico es un punto de referencia para llegar a la zona.',
    photoAlt: 'La quebrada de Termas de Reyes con el río, sus laderas y el camino al fondo del valle',
    photoNote: 'foto de la quebrada de 2016, redimensionada',
    directions: 'Cómo ubicar las termas',
    approach: 'Desde San Salvador de Jujuy, seguí la Ruta Provincial 4 hacia el kilómetro 19. El enlace lleva al hotel termal. Si vas a otro complejo, usá el acceso que te indique ese prestador.',
    map: 'Ubicar el Hotel Termas de Reyes en el mapa',
    faq: 'Preguntas para organizar la salida',
    questions: [
      {
        question: '¿Qué colectivo tomo desde la capital?',
        answer: 'Buscá el ramal de Santa Ana que llega a Termas de Reyes. Turismo municipal lo lista como línea 38 y el hotel lo identifica como 38C. Confirmá el destino con el chofer y verificá el horario de vuelta antes de salir.',
      },
      {
        question: '¿Puedo bañarme en las termas sin alojarme?',
        answer: 'Para ir por el día, elegí primero el complejo. Consultá si recibe visitantes sin habitación, qué pileta o baño incluye la entrada, el precio y si hace falta reservar. Para el hotel, usá su WhatsApp. Para otras opciones, consultá el directorio municipal.',
      },
      {
        question: '¿Qué incluye una noche en el hotel termal?',
        answer: 'El hotel indica que la estadía incluye sus piscinas termales, los espacios comunes del spa y desayuno buffet. Si querés un tratamiento específico, preguntá por el turno y su costo al reservar.',
      },
      {
        question: 'Si me alojo, ¿a qué hora puedo usar la pileta o el spa?',
        answer: 'El hotel publica pileta de 9 a 21 y spa de 13 a 21. Si tu plan es nadar antes del mediodía, la pileta abre primero. Confirmá los horarios de tu fecha con el hotel.',
      },
      {
        question: '¿Dónde puedo estacionar si voy en auto?',
        answer: 'El hotel publica estacionamiento descubierto sin cargo para huéspedes. Si vas únicamente por el día o a otro complejo, preguntá por su propio estacionamiento antes de manejar hasta allí.',
      },
      {
        question: '¿Me sirve el mismo colectivo para visitar también Yala?',
        answer: 'La guía municipal lista la línea 35 para Los Nogales y Yala y la 38 para las termas. Si querés hacer las dos salidas sin auto, planificá cada trayecto desde la ciudad y confirmá el último tramo a las lagunas por separado.',
      },
    ],
    contact: 'Consultar al Hotel Termas de Reyes por WhatsApp',
    nearby: 'Para una salida a las lagunas',
    sources: 'Fuentes para la visita',
    citySource: 'Turismo Jujuy Ciudad, ubicación de las termas',
    transitSource: 'Turismo Jujuy Ciudad, líneas de colectivo',
    hotelSource: 'Hotel Termas de Reyes, servicios y horarios',
    servicesSource: 'Turismo Jujuy Ciudad, directorio de prestadores en la quebrada',
    nationalSource: 'Turismo nacional, Termas de Reyes',
  },
  en: {
    name: 'Termas de Reyes, Jujuy',
    title: 'Termas de Reyes, Jujuy | Getting There and Planning a Visit',
    description: 'Find Termas de Reyes on Provincial Route 4, check which bus to take, and see what to confirm for a day visit or an overnight stay.',
    card: 'Plan a hot springs visit from Jujuy’s capital by car or local bus.',
    home: 'Home',
    languages: 'Languages',
    intro: 'About 19 km from San Salvador de Jujuy, several thermal complexes sit in the Reyes River valley. The historic thermal hotel is a useful landmark when you’re finding your way.',
    photoAlt: 'Reyes River, mountain slopes and a road in the Termas de Reyes valley',
    photoNote: '2016 valley photograph, resized',
    directions: 'Finding the hot springs',
    approach: 'From San Salvador de Jujuy, follow Provincial Route 4 toward kilometer 19. The map pin marks the thermal hotel. If you’re going to another complex, use the entrance its operator gives you.',
    map: 'Find Hotel Termas de Reyes on the map',
    faq: 'Planning your hot springs visit',
    questions: [
      {
        question: 'Which bus should I take from the city?',
        answer: 'Look for the Santa Ana bus going all the way to Termas de Reyes. The city lists route 38 and the hotel calls its branch 38C. Check the destination with the driver and look up your return departure before setting off.',
      },
      {
        question: 'Can I take a thermal bath without staying overnight?',
        answer: 'For a day visit, pick a complex first. Ask whether it takes visitors without a room, which pool or bath the ticket covers, what it costs and whether you need to book. Contact the hotel on WhatsApp or use the city directory to find another operator.',
      },
      {
        question: 'What is included when I stay at the thermal hotel?',
        answer: 'The hotel says an overnight stay includes the thermal pools, shared spa facilities and a buffet breakfast. If you want a specific treatment, ask about its appointment time and price when you book.',
      },
      {
        question: 'When can hotel guests use the pool and spa?',
        answer: 'The hotel lists the pool as open from 9 a.m. to 9 p.m. and the spa from 1 p.m. to 9 p.m. For a morning swim, the pool opens first. Confirm the hours for your dates.',
      },
      {
        question: 'Where can I park if I drive?',
        answer: 'The hotel lists free outdoor parking for overnight guests. If you’re visiting for the day or going to another complex, ask that operator about parking before you drive out.',
      },
      {
        question: 'Can I use the same bus to visit Yala?',
        answer: 'The city lists route 35 for Los Nogales and Yala and route 38 for the hot springs. If you’re traveling without a car, plan each trip from the city and check the final leg to the Yala lagoons separately.',
      },
    ],
    contact: 'Ask Hotel Termas de Reyes on WhatsApp',
    nearby: 'For a trip to the lagoons',
    sources: 'Visitor information sources',
    citySource: 'Jujuy City Tourism, getting to the hot springs',
    transitSource: 'Jujuy City Tourism, local bus routes',
    hotelSource: 'Hotel Termas de Reyes, services and hours',
    servicesSource: 'Jujuy City Tourism, operators in the Reyes valley',
    nationalSource: 'Argentina’s national tourism portal, Termas de Reyes',
  },
  zh: {
    name: '胡胡伊雷耶斯温泉',
    title: '胡胡伊雷耶斯温泉｜公交、入口和一日游',
    description: '查找 4 号省道上的雷耶斯温泉，了解从省会搭哪班公交，以及当天往返和住宿分别要确认什么。',
    card: '从胡胡伊省会沿 4 号省道自驾，或乘公交到雷耶斯温泉。',
    home: '首页',
    languages: '语言',
    intro: '雷耶斯河谷的几处温泉设施距圣萨尔瓦多-德胡胡伊约 19 公里。历史悠久的雷耶斯温泉酒店是前往这一带的地标。',
    photoAlt: '雷耶斯温泉河谷的河道、山坡和谷底道路',
    photoNote: '2016 年河谷实照，已缩放',
    directions: '怎么到温泉区',
    approach: '从圣萨尔瓦多-德胡胡伊沿 4 号省道前往 19 公里处。地图标的是雷耶斯温泉酒店。如果去其他温泉设施，请按对应经营方提供的入口走。',
    map: '打开雷耶斯温泉酒店地图',
    faq: '温泉行程常见问题',
    questions: [
      {
        question: '从胡胡伊省会搭哪班公交？',
        answer: '找 Santa Ana 开往雷耶斯温泉的车。市旅游局列为 38 路，酒店标为 38C 支线。上车前问司机是否到温泉区，并提前查好回程班次。',
      },
      {
        question: '当天往返、不住宿，也能泡温泉吗？',
        answer: '先选定设施，再问经营方是否接待非住客、门票包含哪个池或浴间、当天多少钱、要不要预约。可用 WhatsApp 问温泉酒店，也可通过市旅游局目录联系其他经营方。',
      },
      {
        question: '住温泉酒店一晚，房费含哪些服务？',
        answer: '酒店公布住宿含温泉池、水疗公共区域和自助早餐。想加订某项护理时，订房时可问开放场次和费用。',
      },
      {
        question: '住客几点能去温泉池或水疗区？',
        answer: '酒店公布温泉池 9:00–21:00，水疗区 13:00–21:00。想在上午泡温泉，可先安排温泉池，并向酒店确认入住当天的时段。',
      },
      {
        question: '自驾到温泉区，车停在哪里？',
        answer: '温泉酒店公布住客可免费使用露天停车区。若只去当天，或前往另一家设施，出发前先问对应经营方有没有可用车位。',
      },
      {
        question: '去温泉的公交也能顺路去亚拉吗？',
        answer: '市旅游局把前往洛斯诺加莱斯和亚拉的车列为 35 路，去温泉则是 38 路。没有自驾时，可按从省会分别出发来安排行程，并单独确认去亚拉湖区的最后一段。',
      },
    ],
    contact: '通过 WhatsApp 咨询雷耶斯温泉酒店',
    nearby: '另一天想去湖区',
    sources: '参观信息来源',
    citySource: '胡胡伊市旅游局的温泉区位置说明',
    transitSource: '胡胡伊市旅游局的公交线路',
    hotelSource: '雷耶斯温泉酒店的服务与开放时段',
    servicesSource: '胡胡伊市旅游局的雷耶斯河谷经营方目录',
    nationalSource: '阿根廷国家旅游网站的雷耶斯温泉介绍',
  },
  it: {
    name: 'Terme di Reyes, Jujuy',
    title: 'Terme di Reyes, Jujuy | Come arrivare e organizzare la visita',
    description: 'Trova le Terme di Reyes sulla strada provinciale 4. Scopri quale autobus prendere e cosa verificare per un ingresso giornaliero o un pernottamento.',
    card: 'Organizza una giornata alle terme dal capoluogo in auto o in autobus.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'A circa 19 km da San Salvador de Jujuy, diversi complessi termali si trovano nella valle del fiume Reyes. Lo storico hotel termale è un punto di riferimento per orientarsi.',
    photoAlt: 'Il fiume, i versanti e la strada nella valle delle Terme di Reyes',
    photoNote: 'foto della valle del 2016, ridimensionata',
    directions: 'Come trovare le terme',
    approach: 'Da San Salvador de Jujuy segui la strada provinciale 4 fino al chilometro 19. Il punto sulla mappa indica l’hotel termale. Se hai scelto un altro complesso, usa l’ingresso indicato dal gestore.',
    map: 'Trova l’Hotel Termas de Reyes sulla mappa',
    faq: 'Domande per organizzare la visita',
    questions: [
      {
        question: 'Quale autobus prendo dal capoluogo?',
        answer: 'Cerca il bus Santa Ana con destinazione Termas de Reyes. Il Comune indica la linea 38 e l’hotel precisa il ramo 38C. Verifica la destinazione con l’autista e controlla l’orario di ritorno prima di partire.',
      },
      {
        question: 'Posso fare un bagno termale senza pernottare?',
        answer: 'Per una visita in giornata scegli prima il complesso. Chiedi se accetta visitatori senza camera, quale vasca è inclusa, il prezzo e se serve prenotare. Per l’hotel usa WhatsApp. Per altri gestori consulta l’elenco comunale.',
      },
      {
        question: 'Cosa comprende il pernottamento all’hotel termale?',
        answer: 'L’hotel indica che il soggiorno include le piscine termali, gli spazi comuni della spa e la colazione a buffet. Se desideri un trattamento specifico, chiedi orario e costo quando prenoti.',
      },
      {
        question: 'A che ora gli ospiti possono usare piscina e spa?',
        answer: 'L’hotel indica la piscina aperta dalle 9 alle 21 e la spa dalle 13 alle 21. Per fare il bagno al mattino, scegli la piscina. Verifica gli orari per le date del tuo soggiorno.',
      },
      {
        question: 'Dove posso parcheggiare se arrivo in auto?',
        answer: 'L’hotel indica un parcheggio all’aperto gratuito per chi pernotta. Se vieni in giornata o vai in un altro complesso, chiedi prima al gestore dove lasciare l’auto.',
      },
      {
        question: 'Posso usare lo stesso autobus per visitare Yala?',
        answer: 'Il Comune indica la linea 35 per Los Nogales e Yala e la 38 per le terme. Se viaggi senza auto, organizza le due gite con partenza dalla città e verifica a parte l’ultimo tratto per le lagune.',
      },
    ],
    contact: 'Chiedi informazioni all’Hotel Termas de Reyes su WhatsApp',
    nearby: 'Per una gita alle lagune',
    sources: 'Fonti per la visita',
    citySource: 'Turismo comunale di Jujuy, posizione delle terme',
    transitSource: 'Turismo comunale di Jujuy, linee degli autobus',
    hotelSource: 'Hotel Termas de Reyes, servizi e orari',
    servicesSource: 'Turismo comunale di Jujuy, elenco dei gestori della valle',
    nationalSource: 'Portale turistico nazionale argentino, Termas de Reyes',
  },
};
