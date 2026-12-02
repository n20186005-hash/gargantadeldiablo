import type { Locale } from '../i18n/config';

export const maimarastationSlug = 'estacion-tren-solar-maimara';
export const maimarastationPhoto = '/nearby/estacion-tren-solar-maimara.jpg';
export const maimarastationPhotoSource = 'https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_Maimar%C3%A1.jpg';
export const maimarastationMap = 'https://www.google.com/maps/place/Estaci%C3%B3n+Maimar%C3%A1+-+Tren+Solar+de+la+Quebrada/@-23.628485,-65.4090014,787m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b353bc7bcc9d9:0x73f409e852c3d815!8m2!3d-23.628485!4d-65.4090014!16s%2Fg%2F11fkrrm90y';
export const maimarastationBooking = 'https://trensolar.trenjujuy.com.ar/viajes';
export const maimarastationStation = 'https://www.turismomaimara.com.ar/estacion-del-ferrocarril';
export const maimarastationExperience = 'https://prensa.jujuy.gob.ar/tren-solar/nueva-experiencia-180-el-tren-solar-suma-el-recorrido-tilcaramaimara-n125813';
export const maimarastationMuseum = 'https://www.turismomaimara.com.ar/museos';
export const maimarastationMarket = 'https://prensa.jujuy.gob.ar/tren-solar/carlos-sadir-inauguro-el-nuevo-mercado-maimara-el-tren-solar-la-quebrada-n123325';
export const maimarastationConditions = 'https://trensolar.com.ar/terminos-condiciones/';

interface StationVisitCopy {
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
  nearby: string;
  sources: string;
  stationSource: string;
  experienceSource: string;
  museumSource: string;
  marketSource: string;
  conditionsSource: string;
}

export const maimarastationCopy: Record<Locale, StationVisitCopy> = {
  es: {
    name: 'Estación Maimará del Tren Solar',
    title: 'Estación Maimará del Tren Solar: acceso y qué ver',
    description: 'Dónde queda la estación de Maimará, cómo elegir el tramo desde Tilcara y qué visitar en el predio durante la parada.',
    card: 'Consultá la parada del Tren Solar en Maimará y qué ver cerca del andén.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La estación de Maimará forma parte del antiguo Ferrocarril General Belgrano y recibe el Tren Solar de la Quebrada desde junio de 2024. En el predio hay un mercado y un centro de interpretación. Si llegás en tren, el tiempo para visitarlos depende del tramo de tu pasaje.',
    photoAlt: 'Edificio de la antigua estación de Maimará y un galpón junto al corredor ferroviario',
    photoNote: 'Foto de archivo del 1 de febrero de 2009, anterior al Tren Solar',
    directions: 'Cómo encontrar la estación',
    approach: 'El marcador está en Álvarez Prado 1260, en Maimará. Si tu pasaje indica que salís de Tilcara, empezá el viaje en la estación de Tilcara. Usá este marcador para encontrar la parada de Maimará o llegar al predio por tu cuenta.',
    map: 'Abrir la estación de Maimará en Google Maps',
    faq: 'Preguntas para preparar la visita',
    questions: [
      { question: '¿Qué tramo elijo si quiero ir y volver desde Tilcara?', answer: 'Buscá la Experiencia 180° Tilcara–Maimará para tu fecha en el portal de pasajes. Revisá el origen y el regreso antes de comprar, porque también hay un tramo que llega a Maimará desde Purmamarca.' },
      { question: '¿Cuánto tiempo tengo en Maimará con la salida desde Tilcara?', answer: 'La provincia anunció una parada de 30 minutos para ese recorrido. Al bajar, confirmá la hora de regreso con el personal y elegí una sola visita cerca del andén si el tiempo es corto.' },
      { question: '¿Puedo tomar otro tren desde Maimará con el mismo pasaje?', answer: 'El pasaje 180° es válido para el tramo contratado. Si querés seguir hacia otra estación o quedarte más tiempo, consultá otra opción en el portal antes de subir.' },
      { question: '¿Dónde se ven las huellas de dinosaurios?', answer: 'El Centro de Interpretación “Huellas de Maimará” está en el predio ferroviario. Turismo municipal describe un recorrido autoguiado con huellas fósiles, réplicas y paneles sobre la Paleta del Pintor. Consultá sus horarios con el municipio.' },
      { question: '¿Hay un mercado en el mismo predio?', answer: 'Sí. La provincia inauguró un mercado para productores y emprendedores locales dentro de la estación. Si querés visitar un puesto concreto, consultá si abre el día de tu viaje.' },
      { question: '¿Qué cambió desde la foto de archivo?', answer: 'La foto muestra el predio en 2009, antes de que volviera el servicio ferroviario turístico. La ficha municipal permite ver el andén en uso y cuenta cómo se incorporó la estación al Tren Solar.' },
    ],
    booking: 'Consultar fechas y pasajes del Tren Solar',
    nearby: 'Si tu viaje sale de Tilcara',
    sources: 'Fuentes para la visita',
    stationSource: 'Turismo de Maimará: ficha de la estación',
    experienceSource: 'Gobierno de Jujuy: recorrido 180° Tilcara–Maimará',
    museumSource: 'Turismo de Maimará: centro de interpretación y contacto',
    marketSource: 'Gobierno de Jujuy: mercado en la estación',
    conditionsSource: 'Tren Solar: condiciones de cada pasaje',
  },
  en: {
    name: 'Maimará Solar Train Station',
    title: 'Maimará Solar Train Station: directions and what to see',
    description: 'Find the station in Maimará, choose the round trip from Tilcara, and see what you can visit during the stop.',
    card: 'Find the Solar Train stop in Maimará and plan time near the platform.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Maimará station was part of the General Belgrano Railway and has served the Quebrada Solar Train since June 2024. There is a market and an interpretation centre on the station grounds. If you arrive by train, the time you have for a visit depends on the ticket you booked.',
    photoAlt: 'The old Maimará station building and a shed beside the railway corridor',
    photoNote: 'Archive photograph taken on 1 February 2009, before the Solar Train',
    directions: 'Finding the station',
    approach: 'The map pin is at Álvarez Prado 1260 in Maimará. If your ticket says you depart from Tilcara, start at Tilcara station. Use this pin to identify the stop in Maimará or to reach the station on your own.',
    map: 'Open Maimará station in Google Maps',
    faq: 'Planning your visit',
    questions: [
      { question: 'Which ticket takes me from Tilcara and back?', answer: 'Look for the Tilcara–Maimará 180° Experience on your chosen date. Check the departure and return stations before booking, since another service reaches Maimará from Purmamarca.' },
      { question: 'How long do I have in Maimará on the trip from Tilcara?', answer: 'The province announced a 30-minute stop for that trip. When you get off, confirm the return time with staff and choose one thing near the platform if time is tight.' },
      { question: 'Can I catch another train from Maimará on the same ticket?', answer: 'The 180° ticket is valid for the route you booked. If you want to continue to a different station or stay longer, check other options in the booking portal before boarding.' },
      { question: 'Where can I see the dinosaur footprints?', answer: 'The Huellas de Maimará interpretation centre is on the station grounds. The local tourism office describes a self-guided visit with fossil tracks, replicas and displays on the Painter’s Palette. Ask the municipality about opening times.' },
      { question: 'Is there a market on the station grounds?', answer: 'Yes. The province opened a market for local producers and small businesses inside the station grounds. If you want to visit a particular stall, check whether it opens on your travel date.' },
      { question: 'What has changed since the archive photo?', answer: 'The photo shows the grounds in 2009, before tourist trains returned. The municipality’s station page shows the platform in use and explains how the station became part of the Solar Train.' },
    ],
    booking: 'Check Solar Train dates and tickets',
    nearby: 'If your train leaves from Tilcara',
    sources: 'Visitor sources',
    stationSource: 'Maimará Tourism: station profile',
    experienceSource: 'Government of Jujuy: Tilcara–Maimará 180° trip',
    museumSource: 'Maimará Tourism: interpretation centre and contact',
    marketSource: 'Government of Jujuy: market at the station',
    conditionsSource: 'Solar Train: ticket conditions',
  },
  zh: {
    name: '迈马拉太阳能列车站',
    title: '迈马拉太阳能列车站｜位置、车票与站内看点',
    description: '查看迈马拉站的位置、从蒂尔卡拉往返的票种，以及停靠期间站内可以看什么。',
    card: '查迈马拉太阳能列车停靠点和站内可参观的地方。',
    home: '首页',
    languages: '切换语言',
    intro: '迈马拉站原属贝尔格拉诺铁路，2024 年 6 月开始接待山谷太阳能列车。站区有市场和地质古生物展馆。坐火车到访时，能逛多久取决于车票对应的行程。',
    photoAlt: '迈马拉老站房和铁路旁的棚屋',
    photoNote: '档案照摄于 2009 年 2 月 1 日，当时太阳能列车尚未开通',
    directions: '怎么找迈马拉站',
    approach: '地图标记位于迈马拉的 Álvarez Prado 1260。如果车票写着从蒂尔卡拉出发，请到蒂尔卡拉站上车。想确认迈马拉停靠点或自行前往迈马拉站区，可以用下方地图。',
    map: '在 Google 地图中打开迈马拉站',
    faq: '参观前常见问题',
    questions: [
      { question: '从蒂尔卡拉当天往返，应该选哪种票？', answer: '按出游日期在订票页查「180°」蒂尔卡拉—迈马拉行程。付款前看清出发站和返回站，因为还有从普尔马马尔卡开往迈马拉的班次。' },
      { question: '从蒂尔卡拉过来，列车会在迈马拉停多久？', answer: '省政府公告给这条线路安排了 30 分钟停留。下车时向工作人员确认回车时间，时间紧就在站台附近选一处逛。' },
      { question: '同一张票能在迈马拉换乘去其他站吗？', answer: '180° 车票只适用于订购的行程。想在镇上多留一会儿或继续去别的站，上车前先在订票页确认适合的票。' },
      { question: '想看恐龙足迹，应该去哪里？', answer: 'Huellas de Maimará 展馆就在站区内。当地旅游部门介绍，馆内可以自行参观化石足迹、复制品和介绍「画家调色板」地貌的展板。开放时间可向市旅游部门查询。' },
      { question: '站区内有市场吗？', answer: '有。省政府在迈马拉站区开设了供当地生产者和小商家经营的市场。若有特别想逛的摊位，出发前先确认当天是否营业。' },
      { question: '档案照和今天的车站有什么差别？', answer: '照片拍摄于 2009 年，旅游列车当时尚未恢复。市旅游部门的车站页面可看到启用后的站台，也介绍了车站如何纳入太阳能列车线路。' },
    ],
    booking: '查询太阳能列车日期和车票',
    nearby: '如果从蒂尔卡拉出发',
    sources: '参观资料',
    stationSource: '迈马拉旅游部门的车站介绍',
    experienceSource: '胡胡伊省政府的蒂尔卡拉—迈马拉 180° 行程公告',
    museumSource: '迈马拉旅游部门的展馆介绍及联系方式',
    marketSource: '胡胡伊省政府的车站市场公告',
    conditionsSource: '太阳能列车运营方的车票条款',
  },
  it: {
    name: 'Stazione di Maimará del Tren Solar',
    title: 'Stazione di Maimará del Tren Solar: accesso e visita',
    description: 'Dove si trova la stazione di Maimará, quale biglietto scegliere da Tilcara e che cosa vedere durante la sosta.',
    card: 'Trova la fermata di Maimará e scopri che cosa visitare vicino al binario.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'La stazione di Maimará faceva parte della ferrovia General Belgrano e dal giugno 2024 accoglie il Tren Solar de la Quebrada. Nell’area della stazione ci sono un mercato e un centro di interpretazione. Se arrivi in treno, il tempo per la visita dipende dal percorso indicato sul biglietto.',
    photoAlt: 'Vecchio edificio della stazione di Maimará e deposito accanto al tracciato ferroviario',
    photoNote: 'Foto d’archivio del 1º febbraio 2009, precedente al Tren Solar',
    directions: 'Come trovare la stazione',
    approach: 'Il segnaposto indica Álvarez Prado 1260, a Maimará. Se il biglietto riporta Tilcara come partenza, devi salire alla stazione di Tilcara. Usa la mappa per individuare la fermata di Maimará o raggiungerla per conto tuo.',
    map: 'Apri la stazione di Maimará in Google Maps',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Quale biglietto scelgo per andare e tornare da Tilcara?', answer: 'Cerca l’Esperienza 180° Tilcara–Maimará per la data che ti interessa. Prima di acquistare controlla la stazione di partenza e quella di ritorno, perché un altro itinerario arriva a Maimará da Purmamarca.' },
      { question: 'Quanto dura la sosta a Maimará sul percorso da Tilcara?', answer: 'La Provincia ha annunciato una sosta di 30 minuti per questo itinerario. Alla discesa chiedi al personale l’orario di ritorno e, se il tempo stringe, scegli una sola visita vicino al binario.' },
      { question: 'Posso prendere un altro treno da Maimará con lo stesso biglietto?', answer: 'Il biglietto 180° vale per il percorso acquistato. Se vuoi proseguire per un’altra stazione o fermarti più a lungo, controlla le altre opzioni sul portale prima di salire.' },
      { question: 'Dove si vedono le impronte dei dinosauri?', answer: 'Il centro Huellas de Maimará si trova nell’area ferroviaria. L’ufficio turistico descrive una visita autonoma tra impronte fossili, repliche e pannelli sulla Paleta del Pintor. Chiedi al Comune gli orari di apertura.' },
      { question: 'C’è un mercato nell’area della stazione?', answer: 'Sì. La Provincia ha inaugurato nell’area un mercato per produttori e piccoli imprenditori locali. Se ti interessa un banco preciso, verifica che sia aperto il giorno del viaggio.' },
      { question: 'Che cosa è cambiato rispetto alla foto d’archivio?', answer: 'La foto mostra l’area nel 2009, prima del ritorno dei treni turistici. La scheda del Comune mostra il marciapiede in uso e spiega come la stazione sia entrata nel percorso del Tren Solar.' },
    ],
    booking: 'Controlla date e biglietti del Tren Solar',
    nearby: 'Se il tuo treno parte da Tilcara',
    sources: 'Fonti per la visita',
    stationSource: 'Turismo di Maimará: scheda della stazione',
    experienceSource: 'Provincia di Jujuy: percorso 180° Tilcara–Maimará',
    museumSource: 'Turismo di Maimará: centro di interpretazione e contatti',
    marketSource: 'Provincia di Jujuy: mercato in stazione',
    conditionsSource: 'Tren Solar: condizioni dei biglietti',
  },
};
