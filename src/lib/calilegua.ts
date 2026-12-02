import type { Locale } from '../i18n/config';

const park = 'https://www.argentina.gob.ar/parquesnacionales/region-noroeste/parque-nacional-calilegua';
export const calileguaSlug = 'parque-nacional-calilegua';
export const calileguaPhoto = '/nearby/parque-nacional-calilegua.jpg';
export const calileguaPhotoSource = 'https://commons.wikimedia.org/wiki/File:Parque_Nacional_de_Calilegua_20181105_111503.jpg';
export const calileguaAccess = park + '/horarios-como-llegar';
export const calileguaTrails = park + '/actividades';
export const calileguaServices = park + '/servicios';
export const calileguaFees = park + '/tarifas';
export const calileguaContact = 'https://wa.me/5493886578465';
export const calileguaMap = 'https://www.google.com/maps/place/Parque+Naci%C3%B3nal+Calilegua,+Centro+de+Visitantes/@-23.7612078,-64.8497825,16.75z/data=!4m6!3m5!1s0x941ac464cfbb5ae7:0x50a12db4dd970897!8m2!3d-23.7597349!4d-64.8504986!16s%2Fg%2F11fzf6ttzn';

interface ParkCopy {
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
  accessSource: string;
  trailsSource: string;
  servicesSource: string;
  feesSource: string;
}

export const calileguaCopy: Record<Locale, ParkCopy> = {
  es: {
    name: 'Parque Nacional Calilegua',
    title: 'Parque Nacional Calilegua | Acceso, senderos y visita',
    description: 'Llegá al Centro de Visitantes Aguas Negras y averiguá cómo registrarte, qué senderos recorrer y cómo volver en colectivo.',
    card: 'Entrá a las yungas por Aguas Negras y elegí un sendero según la temporada.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'El Parque Nacional Calilegua protege las yungas de Jujuy. Para una primera visita, empezá por Aguas Negras, donde podés consultar el estado de los senderos antes de internarte en la selva.',
    photoAlt: 'Copas de árboles de las yungas y laderas boscosas en el Parque Nacional Calilegua',
    photoNote: 'foto de 2018, redimensionada',
    directions: 'Cómo llegar a Aguas Negras',
    approach: 'Desde Libertador General San Martín, seguí la RN 34 hacia el norte. Poco después del puente sobre el río San Lorenzo, tomá la RP 83. Son unos 8 km de ripio hasta el ingreso. El Centro de Visitantes atiende todos los días de 8 a 19 h, incluidos los feriados.',
    map: 'Ver el Centro de Visitantes Aguas Negras en Google Maps',
    faq: 'Preguntas para preparar la visita',
    questions: [
      { question: '¿Cómo confirmo si se cobra entrada?', answer: 'Escribí al parque por WhatsApp con la fecha de tu visita. Preguntá si ese día se cobra el acceso y, si corresponde, qué tarifa se aplica a tu grupo y qué medios de pago aceptan.' },
      { question: '¿Dónde me registro para hacer senderismo?', answer: 'Completá el registro previo en el Centro de Visitantes Aguas Negras. Aprovechá para consultar qué recorrido está habilitado ese día y a qué hora tenés que estar de vuelta.' },
      { question: '¿Qué cambia durante el verano?', answer: 'Del 1 de diciembre al 31 de marzo, el horario oficial de excursiones es de 8 a 17 h. El Tapir, Tataupá, La Junta y El Negrito cierran en esa temporada. Si llovió, consultá por el sendero que pensás hacer antes de salir.' },
      { question: '¿Hay una caminata corta con piso firme?', answer: 'Somos Selva tiene piso de cemento, 229 m en total y un tiempo estimado de 20 minutos. Está a unos 260 m de la Seccional Aguas Negras. Consultá en el centro por el acceso al inicio del sendero si necesitás un recorrido adaptado.' },
      { question: '¿Puedo conseguir agua o comida en el parque?', answer: 'Llevá agua potable y comida desde Libertador General San Martín o Calilegua. El parque no tiene agua potable ni proveeduría. En el camping Aguas Negras, el agua de los sanitarios es solo para higiene.' },
      { question: '¿Cómo organizo la ida y la vuelta sin auto?', answer: 'En la terminal de Libertador General San Martín, consultá los colectivos a San Francisco o Valle Grande que pasan por el parque. Pedile al chofer que te deje en Aguas Negras y confirmá el horario y el punto de regreso. También podés contratar un remis o taxi.' },
    ],
    contact: 'Consultar al Parque Nacional Calilegua por WhatsApp',
    nearby: 'Otra salida a las yungas de Jujuy',
    sources: 'Información de Parques Nacionales',
    accessSource: 'Horarios, acceso y transporte',
    trailsSource: 'Senderos, registro previo y áreas recreativas',
    servicesSource: 'Centro de Visitantes y servicios',
    feesSource: 'Información de tarifas del parque',
  },
  en: {
    name: 'Calilegua National Park',
    title: 'Calilegua National Park | Aguas Negras, trails and access',
    description: 'Find the Aguas Negras visitor centre, check hiking registration and seasonal closures, and plan the bus back from Calilegua National Park.',
    card: 'Enter Jujuy’s Yungas at Aguas Negras and pick a trail for the season.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Calilegua National Park protects part of Jujuy’s Yungas forest. Start at Aguas Negras for a first visit and ask which trails are open before heading into the forest.',
    photoAlt: 'Yungas treetops and forested hills in Calilegua National Park',
    photoNote: 'photo taken in 2018, resized',
    directions: 'Getting to Aguas Negras',
    approach: 'From Libertador General San Martín, head north on RN 34. Turn onto RP 83 just past the bridge over the San Lorenzo River and follow the gravel road for about 8 km to the entrance. The visitor centre is staffed daily from 8 am to 7 pm, including public holidays.',
    map: 'Find the Aguas Negras visitor centre on Google Maps',
    faq: 'Questions to plan your visit',
    questions: [
      { question: 'How do I check whether there is an admission fee?', answer: 'Message the park on WhatsApp with your visit date. Ask whether admission is being charged that day and, if so, which rate applies to your group and how you can pay.' },
      { question: 'Where do I register for a hike?', answer: 'Register before hiking at the Aguas Negras visitor centre. Ask the staff which routes are open that day and when you need to be back.' },
      { question: 'What changes in summer?', answer: 'From 1 December to 31 March, the park lists excursion hours of 8 am to 5 pm. El Tapir, Tataupá, La Junta and El Negrito close for the season. After rain, check the status of your trail before setting out.' },
      { question: 'Is there a short trail on a firm surface?', answer: 'Somos Selva has a concrete surface and is 229 metres in total, with an estimated walking time of 20 minutes. It is about 260 metres from the Aguas Negras ranger station. Ask at the visitor centre about access to the trailhead if you need an adapted route.' },
      { question: 'Can I get drinking water or food in the park?', answer: 'Bring drinking water and food from Libertador General San Martín or Calilegua. The park has no drinking-water supply or shop. Water in the Aguas Negras campground toilets is for washing only.' },
      { question: 'How do I get there and back without a car?', answer: 'At the Libertador General San Martín bus terminal, ask about buses to San Francisco or Valle Grande that go through the park. Ask the driver for Aguas Negras and confirm the pickup point and time for the return trip. You can also book a taxi or remis.' },
    ],
    contact: 'Ask Calilegua National Park staff on WhatsApp',
    nearby: 'Another visit in the Jujuy Yungas',
    sources: 'National Parks visitor information',
    accessSource: 'Hours, directions and transport',
    trailsSource: 'Trails, advance registration and picnic areas',
    servicesSource: 'Visitor centre and facilities',
    feesSource: 'Park admission information',
  },
  zh: {
    name: '卡利莱瓜国家公园',
    title: '卡利莱瓜国家公园｜游客中心、步道和交通',
    description: '查看阿瓜斯内格拉斯游客中心的位置、徒步登记和夏季关闭的步道，提前安排巴士返程。',
    card: '从阿瓜斯内格拉斯进入胡胡伊的云加斯森林，按季节选择步道。',
    home: '首页',
    languages: '语言',
    intro: '卡利莱瓜国家公园保护胡胡伊省的云加斯山地森林。初次到访可从阿瓜斯内格拉斯（Aguas Negras）开始，先向游客中心确认步道开放情况，再进森林。',
    photoAlt: '卡利莱瓜国家公园内的云加斯森林树冠和林木覆盖的山坡',
    photoNote: '摄于 2018 年，已调整尺寸',
    directions: '如何前往阿瓜斯内格拉斯',
    approach: '从解放者圣马丁市（Libertador General San Martín）沿 34 号国道向北，过圣洛伦索河桥不久转入 83 号省道，再沿碎石路行驶约 8 公里到入口。游客中心每天 08:00–19:00 有工作人员，节假日也是如此。',
    map: '在 Google 地图上查看阿瓜斯内格拉斯游客中心',
    faq: '行前常见问题',
    questions: [
      { question: '怎么确认入园是否收费？', answer: '出发前通过 WhatsApp 把到访日期发给园方，请他们确认当天是否收门票。若收费，再问同行人员适用的票价和付款方式。' },
      { question: '徒步前在哪里登记？', answer: '请先在阿瓜斯内格拉斯游客中心完成登记，并向工作人员确认当天可走的线路及最晚返回时间。' },
      { question: '夏季开放安排有什么变化？', answer: '每年 12 月 1 日至次年 3 月 31 日，园方公布的游览活动时段为 08:00–17:00。El Tapir、Tataupá、La Junta 和 El Negrito 在此期间关闭。下雨后出发前，先核实打算走的步道是否开放。' },
      { question: '有路面平整的短步道吗？', answer: 'Somos Selva 是水泥路面，总长 229 米，预计步行 20 分钟，距阿瓜斯内格拉斯巡护站约 260 米。如有无障碍通行需求，请先问游客中心怎么到步道起点。' },
      { question: '园内可以买食物或补充饮用水吗？', answer: '请在解放者圣马丁市或卡利莱瓜镇备好饮用水和食物。园内没有饮用水供应或商店。阿瓜斯内格拉斯营地卫生间的水只供清洁使用。' },
      { question: '没有车怎么安排往返？', answer: '在解放者圣马丁市汽车站询问开往 San Francisco 或 Valle Grande、途经公园的班车。上车时请司机在 Aguas Negras 停靠，并问清返程时间和上车点。也可提前约出租车或当地叫车服务（remis）。' },
    ],
    contact: '通过 WhatsApp 咨询公园工作人员',
    nearby: '胡胡伊云加斯森林的另一处游览地',
    sources: '国家公园管理局参观资料',
    accessSource: '开放时间、路线与交通',
    trailsSource: '步道、行前登记与野餐区',
    servicesSource: '游客中心与园内设施',
    feesSource: '公园入园费用信息',
  },
  it: {
    name: 'Parco nazionale Calilegua',
    title: 'Parco nazionale Calilegua | Accesso, orari e sentieri',
    description: 'Trova il centro visitatori di Aguas Negras, informati sulla registrazione e sulle chiusure estive e organizza il ritorno in autobus.',
    card: 'Entra nelle Yungas da Aguas Negras e scegli un sentiero adatto alla stagione.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Il Parco nazionale Calilegua tutela parte della foresta delle Yungas di Jujuy. Per una prima visita, parti da Aguas Negras e chiedi quali sentieri sono aperti prima di addentrarti nella foresta.',
    photoAlt: 'Chiome degli alberi delle Yungas e pendii boscosi nel Parco nazionale Calilegua',
    photoNote: 'foto del 2018, ridimensionata',
    directions: 'Come arrivare ad Aguas Negras',
    approach: 'Da Libertador General San Martín, percorri la RN 34 verso nord. Poco dopo il ponte sul río San Lorenzo, prendi la RP 83 e segui la strada sterrata per circa 8 km fino all’ingresso. Il centro visitatori è presidiato tutti i giorni dalle 8 alle 19, festivi compresi.',
    map: 'Vedi il centro visitatori di Aguas Negras su Google Maps',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Come faccio a sapere se l’ingresso è a pagamento?', answer: 'Scrivi al parco su WhatsApp indicando la data della visita. Chiedi se quel giorno si paga l’ingresso e, in caso affermativo, quale tariffa si applica al tuo gruppo e quali modalità di pagamento sono accettate.' },
      { question: 'Dove mi registro per fare un’escursione?', answer: 'Registrati prima di partire al centro visitatori di Aguas Negras. Chiedi al personale quali itinerari sono aperti quel giorno e a che ora devi rientrare.' },
      { question: 'Che cosa cambia in estate?', answer: 'Dal 1° dicembre al 31 marzo l’orario ufficiale delle escursioni è dalle 8 alle 17. I sentieri El Tapir, Tataupá, La Junta ed El Negrito chiudono per la stagione. Dopo la pioggia, verifica che il tuo sentiero sia percorribile prima di partire.' },
      { question: 'C’è un sentiero breve con fondo regolare?', answer: 'Somos Selva ha un fondo in cemento, misura 229 m in tutto e richiede circa 20 minuti. Si trova a circa 260 m dal posto dei guardiaparco di Aguas Negras. Se ti serve un percorso accessibile, chiedi al centro come raggiungere l’imbocco.' },
      { question: 'Nel parco si trovano acqua potabile e cibo?', answer: 'Porta acqua potabile e provviste da Libertador General San Martín o da Calilegua. Nel parco non ci sono acqua potabile né negozi. L’acqua dei servizi igienici del campeggio di Aguas Negras è solo per lavarsi.' },
      { question: 'Come organizzo andata e ritorno senza auto?', answer: 'Al terminal di Libertador General San Martín, chiedi quali autobus diretti a San Francisco o Valle Grande passano dal parco. Chiedi al conducente di farti scendere ad Aguas Negras e verifica il punto e l’orario di ritrovo per il ritorno. Puoi anche prenotare un taxi o un remis.' },
    ],
    contact: 'Contatta il Parco nazionale Calilegua su WhatsApp',
    nearby: 'Un’altra visita nelle Yungas di Jujuy',
    sources: 'Informazioni dell’amministrazione dei parchi nazionali',
    accessSource: 'Orari, accesso e trasporti',
    trailsSource: 'Sentieri, registrazione e aree picnic',
    servicesSource: 'Centro visitatori e servizi',
    feesSource: 'Informazioni sulle tariffe del parco',
  },
};
