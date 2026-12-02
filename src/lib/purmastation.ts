import type { Locale } from '../i18n/config';

export const purmastationSlug = 'estacion-tren-solar-purmamarca';
export const purmastationPhoto = '/nearby/estacion-tren-solar-purmamarca.jpg';
export const purmastationPhotoSource = 'https://commons.wikimedia.org/wiki/File:Purmamarca_estacion_nomenclador.jpg';
export const purmastationMap = 'https://www.google.com/maps/place/Estaci%C3%B3n+Purmamarca+-+Tren+Solar+de+la+Quebrada/@-23.7480173,-65.4697118,786m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b372133d223e9:0x59d421747d1f150f!8m2!3d-23.7480173!4d-65.4697118!16s%2Fg%2F11qg45jn2g';
export const purmastationBooking = 'https://trensolar.trenjujuy.com.ar/viajes';
export const purmastationMunicipalMap = 'https://purmamarca.gob.ar/wp-content/uploads/2025/04/Mapa-purma-A5-Web-3.pdf#page=1';
export const purmastationShortTrip = 'https://trensolar.com.ar/experiencia-180/';
export const purmastationFullTrip = 'https://trensolar.com.ar/experiencia-360/';
export const purmastationConditions = 'https://trensolar.com.ar/terminos-condiciones/';
export const purmastationContact = 'https://wa.me/5493885757366';

interface StationCopy {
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
  booking: string;
  contact: string;
  nearby: string;
  sources: string;
  municipalMapSource: string;
  shortTripSource: string;
  fullTripSource: string;
  conditionsSource: string;
}

export const purmastationCopy: Record<Locale, StationCopy> = {
  es: {
    name: 'Estación Purmamarca del Tren Solar',
    title: 'Estación Purmamarca del Tren Solar: acceso y pasajes',
    description: 'Encontrá la estación cerca del cruce de las rutas 9 y 52, elegí el recorrido desde Purmamarca y organizá el traslado al andén.',
    card: 'Ubicá la estación junto al empalme de las rutas 9 y 52 y consultá los tramos de ida y vuelta.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La estación de Purmamarca queda fuera del centro del pueblo, junto al cruce de las rutas nacionales 9 y 52. Desde este andén salen dos recorridos cortos del Tren Solar de la Quebrada, uno hacia Maimará y otro hacia Volcán.',
    photoAlt: 'Cartel de Purmamarca junto a las vías en la estación del Tren Solar',
    photoNote: 'Foto de agosto de 2024',
    directions: 'Cómo llegar al andén',
    approach: 'Buscá “Estación Purmamarca – Tren Solar de la Quebrada” en el cruce de las rutas 9 y 52. El plano municipal marca la estación y la plaza 9 de Julio en puntos distintos. Si pedís un remís, mostrá el marcador de la estación.',
    map: 'Abrir la estación Purmamarca en Google Maps',
    faq: 'Preguntas para organizar el viaje',
    questions: [
      { question: '¿Salgo desde la plaza 9 de Julio si mi pasaje dice Purmamarca?', answer: 'En la opción 180° el punto de embarque es la estación sobre la RN 9. Si estás en la plaza, calculá el traslado al andén antes de la hora indicada en tu pasaje.' },
      { question: '¿A dónde van los recorridos cortos que salen de esta estación?', answer: 'Podés elegir el tramo a Maimará o el tramo a Volcán. Ambos regresan a Purmamarca tras una pausa breve en el destino. Buscá el destino y la fecha en el portal de pasajes.' },
      { question: '¿El pasaje 180° incluye el traslado entre el pueblo y la estación?', answer: 'En esa modalidad el operador vende el pasaje de tren solamente. Organizá por tu cuenta la llegada al andén y el regreso al pueblo si querés continuar tu visita allí.' },
      { question: '¿Qué hago si todavía no descargué mi pasaje?', answer: 'Si compraste en línea, abrí «Mis Compras» en la plataforma oficial y guardá el pasaje en el teléfono antes de salir. Si necesitás ayuda con una compra directa, usá el WhatsApp del operador.' },
      { question: '¿Puedo subir con la valija de mi alojamiento?', answer: 'Las condiciones admiten bolsos pequeños o mochilas de hasta 3 kg y 45 × 35 × 25 cm. Si llevás una valija más grande, consultá al operador o coordiná dónde dejarla antes de llegar.' },
      { question: '¿Puedo bajar en varios pueblos desde Purmamarca?', answer: 'Para varias paradas, revisá la Experiencia 360° y su estación de salida. Esa modalidad admite subir y bajar en las estaciones habilitadas en los horarios indicados. Confirmá tu embarque antes de ir a Purmamarca.' },
    ],
    booking: 'Consultar fechas y pasajes oficiales',
    contact: 'Escribir al operador por WhatsApp',
    nearby: 'Otra estación del recorrido',
    sources: 'Fuentes para el viaje',
    municipalMapSource: 'Municipalidad de Purmamarca: plano turístico',
    shortTripSource: 'Tren Solar: recorridos cortos 180°',
    fullTripSource: 'Tren Solar: experiencia 360°',
    conditionsSource: 'Tren Solar: pasajes, equipaje y condiciones de uso',
  },
  en: {
    name: 'Purmamarca Solar Train Station',
    title: 'Purmamarca Solar Train Station: access and tickets',
    description: 'Find the station near the junction of routes 9 and 52, choose a train trip from Purmamarca and arrange your ride to the platform.',
    card: 'Find the station at the junction of routes 9 and 52 and check the round trips.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Purmamarca station is outside the village centre, by the junction of National Routes 9 and 52. Two short Quebrada Solar Train trips leave from this platform, one for Maimará and one for Volcán.',
    photoAlt: 'Purmamarca station sign beside the tracks at the Solar Train stop',
    photoNote: 'Photographed in August 2024',
    directions: 'Getting to the platform',
    approach: 'Look for “Estación Purmamarca – Tren Solar de la Quebrada” at the junction of routes 9 and 52. The municipal map marks the station and Plaza 9 de Julio in different places. Show the station pin if you book a local cab.',
    map: 'Open Purmamarca station in Google Maps',
    faq: 'Planning your train trip',
    questions: [
      { question: 'Do I leave from Plaza 9 de Julio if my ticket says Purmamarca?', answer: 'The 180° service boards at the station on National Route 9. If you are starting from the square, allow time to get to the platform before the departure on your ticket.' },
      { question: 'Where do the short trips from this station go?', answer: 'Choose Maimará or Volcán. Both trips return to Purmamarca after a short stop at their destination. Look up the destination and date in the official booking portal.' },
      { question: 'Does the 180° ticket include a ride between the village and station?', answer: 'The operator sells the train ticket only for this option. Arrange your own ride to the platform and back into the village if you plan to continue your visit there.' },
      { question: 'What if I have not downloaded my ticket yet?', answer: 'If you bought it online, open “Mis Compras” in the official booking platform and save the ticket on your phone before leaving. For help with a direct purchase, contact the operator on WhatsApp.' },
      { question: 'Can I take the suitcase from my accommodation on board?', answer: 'The operator allows small bags or backpacks up to 3 kg and 45 × 35 × 25 cm. For a larger suitcase, check with the operator or arrange somewhere to leave it before you arrive.' },
      { question: 'Can I get off in several villages from Purmamarca?', answer: 'For multiple stops, review the 360° Experience and its departure station. It allows passengers to get on and off at designated stations at set times. Confirm your boarding point before heading to Purmamarca.' },
    ],
    booking: 'Check official dates and tickets',
    contact: 'Contact the operator on WhatsApp',
    nearby: 'Another station on the route',
    sources: 'Sources for your train trip',
    municipalMapSource: 'Purmamarca Municipality: visitor map',
    shortTripSource: 'Solar Train: short 180° trips',
    fullTripSource: 'Solar Train: 360° Experience',
    conditionsSource: 'Solar Train: tickets, luggage and conditions',
  },
  zh: {
    name: '普尔马马尔卡太阳能列车站',
    title: '普尔马马尔卡太阳能列车站｜乘车地点与车票',
    description: '查看国道 9 号与 52 号交会处的普尔马马尔卡站，了解往返行程并安排到站交通。',
    card: '找国道 9 号与 52 号交会处的车站，查询太阳能列车往返行程。',
    home: '首页',
    languages: '切换语言',
    intro: '普尔马马尔卡站在镇中心外，靠近国道 9 号和 52 号的交会处。山谷太阳能列车从这个站台发出两条短程线路，分别前往迈马拉和沃尔坎。',
    photoAlt: '普尔马马尔卡太阳能列车站铁轨旁的站牌',
    photoNote: '摄于 2024 年 8 月',
    directions: '怎么到站台',
    approach: '在两条国道交会处找「Estación Purmamarca – Tren Solar de la Quebrada」。市镇街图分别标出了车站和七月九日广场。叫车时可以把车站定位给司机看。',
    map: '在 Google 地图中打开普尔马马尔卡站',
    faq: '乘车前常见问题',
    questions: [
      { question: '车票写普尔马马尔卡，是从七月九日广场出发吗？', answer: '180° 行程在国道 9 号旁的火车站上车。从广场出发时，按票面发车时间倒推，给到站台的路程留出时间。' },
      { question: '从这座车站出发的短程列车去哪里？', answer: '可选迈马拉或沃尔坎。两条线路都在目的地短暂停留，然后返回普尔马马尔卡站。请在订票页按目的地和日期查询。' },
      { question: '180° 车票包含镇区和车站之间的接送吗？', answer: '这一票种只含列车行程。到站台的交通需要自行安排，如果还要回镇里游览，也可以提前安排返程。' },
      { question: '还没有下载车票怎么办？', answer: '在线购票后，可以在官方平台的「Mis Compras」里下载车票，出发前先存到手机。通过官方渠道购票遇到问题时，可用运营方 WhatsApp 查询。' },
      { question: '能把住宿带来的行李箱带上车吗？', answer: '运营方允许携带不超过 3 公斤、尺寸不超过 45 × 35 × 25 厘米的小包或背包。行李箱更大时，请提前询问或到站前安排寄存。' },
      { question: '想在沿途几个村镇下车，应该怎么选？', answer: '查 360° 行程及它指定的出发站。这种行程允许在指定车站按时间上下车。前往普尔马马尔卡站前，先确认自己的上车站。' },
    ],
    booking: '查询官方车票与出发日期',
    contact: '用 WhatsApp 联系运营方',
    nearby: '线路上的另一座车站',
    sources: '乘车资料',
    municipalMapSource: '普尔马马尔卡市镇旅游地图',
    shortTripSource: '太阳能列车运营方的 180° 短程行程',
    fullTripSource: '太阳能列车运营方的 360° 行程',
    conditionsSource: '太阳能列车运营方的车票、行李及乘车条件',
  },
  it: {
    name: 'Stazione di Purmamarca del Tren Solar',
    title: 'Stazione di Purmamarca del Tren Solar: accesso e biglietti',
    description: 'Trova la stazione all’incrocio tra le strade 9 e 52, scegli il percorso da Purmamarca e organizza il trasferimento al binario.',
    card: 'Trova la stazione all’incrocio tra le strade 9 e 52 e controlla i viaggi di andata e ritorno.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'La stazione di Purmamarca si trova fuori dal centro del paese, all’incrocio tra le strade nazionali 9 e 52. Da questo binario partono due itinerari brevi del Tren Solar de la Quebrada, uno per Maimará e uno per Volcán.',
    photoAlt: 'Cartello della stazione di Purmamarca accanto ai binari del Tren Solar',
    photoNote: 'Scatto dell’agosto 2024',
    directions: 'Come raggiungere il binario',
    approach: 'Cerca “Estación Purmamarca – Tren Solar de la Quebrada” all’incrocio tra le strade 9 e 52. La mappa comunale indica la stazione e Plaza 9 de Julio in due punti diversi. Se prenoti un taxi locale, mostra il segnaposto della stazione.',
    map: 'Apri la stazione di Purmamarca in Google Maps',
    faq: 'Domande per organizzare il viaggio',
    questions: [
      { question: 'Devo partire da Plaza 9 de Julio se il biglietto indica Purmamarca?', answer: 'Per l’Esperienza 180° si sale alla stazione sulla strada nazionale 9. Se parti dalla piazza, calcola il tempo per raggiungere il binario prima dell’orario sul biglietto.' },
      { question: 'Dove vanno gli itinerari brevi da questa stazione?', answer: 'Puoi scegliere Maimará oppure Volcán. Entrambi i viaggi tornano a Purmamarca dopo una breve sosta a destinazione. Cerca la meta e la data sul portale ufficiale.' },
      { question: 'Il biglietto 180° comprende il trasferimento tra paese e stazione?', answer: 'Per questa formula il gestore vende solo il biglietto del treno. Organizza per conto tuo il tragitto al binario e il rientro in paese, se vuoi proseguire la visita.' },
      { question: 'Che cosa faccio se non ho ancora scaricato il biglietto?', answer: 'Se hai acquistato online, apri “Mis Compras” sulla piattaforma ufficiale e salva il biglietto sul telefono prima di partire. Per assistenza con un acquisto diretto, scrivi al gestore su WhatsApp.' },
      { question: 'Posso portare a bordo la valigia dell’alloggio?', answer: 'Il gestore ammette borse piccole o zaini fino a 3 kg e 45 × 35 × 25 cm. Se la valigia è più grande, chiedi al gestore o organizza dove lasciarla prima di arrivare.' },
      { question: 'Posso scendere in più paesi partendo da Purmamarca?', answer: 'Per più soste controlla l’Esperienza 360° e la relativa stazione di partenza. Questa formula permette di salire e scendere nelle stazioni previste agli orari indicati. Verifica dove devi salire prima di andare a Purmamarca.' },
    ],
    booking: 'Controlla date e biglietti ufficiali',
    contact: 'Scrivi al gestore su WhatsApp',
    nearby: 'Un’altra stazione sul percorso',
    sources: 'Fonti per il viaggio',
    municipalMapSource: 'Comune di Purmamarca: mappa turistica',
    shortTripSource: 'Tren Solar: itinerari brevi 180°',
    fullTripSource: 'Tren Solar: Esperienza 360°',
    conditionsSource: 'Tren Solar: biglietti, bagaglio e condizioni di viaggio',
  },
};
