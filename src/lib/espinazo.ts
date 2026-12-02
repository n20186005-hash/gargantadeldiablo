import type { Locale } from '../i18n/config';

export const espinazoSlug = 'espinazo-del-diablo-tres-cruces';
export const espinazoPhoto = '/nearby/espinazo-del-diablo-tres-cruces.jpg';
export const espinazoPhotoSource = 'https://commons.wikimedia.org/wiki/File:Vertical_Layers_of_Rock_near_Tres_Cruces_in_Jujuy_Province_in_Argentina_1.jpg';
export const espinazoMap = 'https://www.google.com/maps/place/Mirador+del+Espinazo+del+Diablo/@-22.912552,-65.5744063,480m/data=!3m1!1e3!4m6!3m5!1s0x940463001861a871:0xa1789bc9beea617b!8m2!3d-22.912552!4d-65.5744063!16s%2Fg%2F11zxk5d0jh';
export const espinazoRidgeMap = 'https://www.google.com/maps/place/El+Espinazo+del+Diablo/data=!4m7!3m6!1s0x94049755db65fed1:0xa6037340401e0ac7!8m2!3d-22.9048358!4d-65.5674127!16s%2Fg%2F11kc3y8681';
export const espinazoProvince = 'https://casadejujuy.jujuy.gob.ar/2020/10/23/serie-a-jujuy-siempre-se-vuelve-cap-19/';
export const espinazoRoad = 'https://www.argentina.gob.ar/transporte/vialidad-nacional/estado-de-rutas';
export const espinazoOperator = 'https://adntravel.com.ar/excursiones/yavi-la-quiaca-desde-tilcara-o-maimara/';

interface RidgeCopy {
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
  ridgeMap: string;
  faq: string;
  questions: { question: string; answer: string }[];
  nearby: string;
  sources: string;
  provinceSource: string;
  roadSource: string;
  operatorSource: string;
}

export const espinazoCopy: Record<Locale, RidgeCopy> = {
  es: {
    name: 'Espinazo del Diablo',
    title: 'Espinazo del Diablo en Tres Cruces: dónde ver la serranía',
    description: 'Ubicá el mirador del Espinazo del Diablo junto a la RN 9, cerca de Tres Cruces, y prepará una parada para observar la serranía.',
    card: 'Ubicá el mirador de las capas inclinadas de Tres Cruces y organizá la parada por la RN 9.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'Cerca de Tres Cruces, las capas inclinadas de la serranía forman un perfil dentado en tonos ocres y rojizos. El Espinazo del Diablo se distingue desde la Ruta Nacional 9, en la transición entre la Quebrada de Humahuaca y la Puna.',
    photoAlt: 'Capas de roca empinadas del Espinazo del Diablo, con una ladera ocre al pie de la serranía',
    photoNote: 'Foto de enero de 2015, versión web del autor',
    directions: 'Cómo ubicar el mirador',
    approach: 'Desde Humahuaca, seguí la RN 9 hacia Tres Cruces. El primer marcador indica el mirador junto al corredor vial y el segundo ubica la serranía. Antes de bajar, verificá la señalización y que puedas salir por completo de la calzada. Si el lugar no permite una detención segura, seguí hasta el pueblo.',
    map: 'Abrir el mapa del mirador',
    ridgeMap: 'Ver la ubicación de la serranía',
    faq: 'Preguntas para organizar la visita',
    questions: [
      { question: '¿Qué se ve desde abajo?', answer: 'Se aprecia el perfil dentado de la serranía y cómo las bandas de roca cambian de inclinación. Una vista amplia deja ver el contraste entre las capas rojizas y las laderas ocres.' },
      { question: '¿Cuál de los dos puntos debo usar para una parada?', answer: 'Usá el mirador como referencia para acercarte por la RN 9. El punto de la serranía ayuda a identificar el relieve y no sirve como destino en auto. Detenete únicamente donde esté permitido y haya espacio fuera de la calzada.' },
      { question: '¿El Espinazo y el Puente del Diablo son lo mismo?', answer: 'El Espinazo es toda la formación rocosa. El Puente del Diablo es un arco natural en esa formación. Una parada panorámica se puede hacer sin caminar hasta el arco: para esa salida consultá antes en Tres Cruces por un guía y por el estado del sendero.' },
      { question: '¿Cómo organizo una parada si no manejo?', answer: 'Una agencia jujeña incluye el mirador en un itinerario hacia La Quiaca y Yavi desde Tilcara o Maimará. Confirmá la parada, el punto de recogida y el regreso con el operador antes de reservar.' },
      { question: '¿Qué llevo para bajar a mirar en la Puna?', answer: 'El pueblo de Tres Cruces está a unos 3.700 metros. Llevá agua, abrigo, protector solar y calzado firme. Para una parada breve, mantenete en el área permitida y evitá subir por la ladera.' },
      { question: '¿Qué confirmo antes de salir si el tiempo cambia?', answer: 'Revisá el tramo jujeño de la RN 9 en Vialidad Nacional y consultá la visibilidad antes del viaje. Si hay niebla o lluvia fuerte, posponé la parada cuando no se vea bien el acceso o la serranía.' },
    ],
    nearby: 'Otra parada más al norte por la RN 9',
    sources: 'Fuentes para preparar la visita',
    provinceSource: 'Casa de Jujuy: Tres Cruces y el Espinazo del Diablo',
    roadSource: 'Vialidad Nacional: estado de rutas',
    operatorSource: 'ADN Travel: itinerario que incluye el mirador',
  },
  en: {
    name: 'Espinazo del Diablo',
    title: 'Espinazo del Diablo in Tres Cruces: where to see the ridge',
    description: 'Find the Espinazo del Diablo viewpoint by National Route 9 near Tres Cruces and plan a stop to see the ridge.',
    card: 'Find the viewpoint for the tilted rock layers near Tres Cruces and plan a stop off Route 9.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Near Tres Cruces, tilted rock beds form a jagged ridge in shades of ochre and red. Espinazo del Diablo, the Devil’s Backbone, is visible from National Route 9 where the Quebrada de Humahuaca meets the Puna highlands.',
    photoAlt: 'Steep beds of rock at Espinazo del Diablo, with an ochre slope below the ridge',
    photoNote: 'Photographed in January 2015, photographer’s web version',
    directions: 'Finding the viewpoint',
    approach: 'From Humahuaca, follow National Route 9 towards Tres Cruces. The first pin marks the viewpoint near the road. The second locates the ridge. Before getting out, check the signs and make sure you can pull completely off the carriageway. Continue to town if there is nowhere to stop safely.',
    map: 'Open the viewpoint map',
    ridgeMap: 'See where the ridge lies',
    faq: 'Planning your visit',
    questions: [
      { question: 'What can I see from below?', answer: 'Look for the jagged profile and the changing angles of the rock bands. A wide view shows the contrast between the reddish layers and the ochre slopes.' },
      { question: 'Which map pin should I use for a stop?', answer: 'Use the viewpoint as a reference from Route 9. The ridge pin identifies the landform and is unsuitable for driving directions. Stop only where it is permitted and there is room to pull entirely off the road.' },
      { question: 'Are the Devil’s Backbone and the Devil’s Bridge the same?', answer: 'The Backbone is the whole rock formation. The Devil’s Bridge is a natural arch within it. You can see the ridge without hiking to the arch. For the longer outing, ask in Tres Cruces about a guide and trail conditions.' },
      { question: 'How can I arrange a stop without driving?', answer: 'A Jujuy tour operator lists the viewpoint on a trip from Tilcara or Maimará to La Quiaca and Yavi. Check the stop, pickup point and return with the operator before booking.' },
      { question: 'What should I bring for a stop in the Puna?', answer: 'The village of Tres Cruces is about 3,700 metres above sea level. Bring water, a warm layer, sunscreen and sturdy shoes. For a short visit, stay in the permitted viewing area and avoid climbing the slope.' },
      { question: 'What should I check if the weather turns?', answer: 'Check the Jujuy section of Route 9 with the national road authority and check visibility before leaving. If fog or heavy rain obscures the approach or the ridge, postpone the stop.' },
    ],
    nearby: 'Another stop farther north on Route 9',
    sources: 'Visitor sources',
    provinceSource: 'Casa de Jujuy: Tres Cruces and Espinazo del Diablo',
    roadSource: 'National road authority: road status',
    operatorSource: 'ADN Travel: itinerary with a viewpoint stop',
  },
  zh: {
    name: '魔鬼山脊',
    title: '特雷斯克鲁塞斯魔鬼山脊｜公路观景点与到访方式',
    description: '查找特雷斯克鲁塞斯附近 9 号国道旁的魔鬼山脊观景点，了解停车观景与天然石桥徒步的安排。',
    card: '查找特雷斯克鲁塞斯的山脊观景点，规划 9 号国道上的短停。',
    home: '首页',
    languages: '语言',
    intro: '特雷斯克鲁塞斯附近，倾斜的岩层勾出赭红色的锯齿山脊。从 9 号国道可以看见这处被称为魔鬼山脊的地貌，这里位于胡马瓦卡峡谷向普纳高原过渡的地带。',
    photoAlt: '魔鬼山脊倾斜陡立的岩层，下方有赭色山坡',
    photoNote: '拍摄于 2015 年 1 月，摄影者提供的网页版本',
    directions: '怎么找观景点',
    approach: '从胡马瓦卡沿 9 号国道往特雷斯克鲁塞斯。第一个地图点标出公路旁的观景位置，第二个点标出山脊。下车前先看现场标识，确认车辆能完全驶离行车道。若无安全停车位置，请继续前往村镇。',
    map: '打开观景点地图',
    ridgeMap: '查看山脊位置',
    faq: '出行常见问题',
    questions: [
      { question: '在山脚能看见什么？', answer: '可以看山脊的锯齿轮廓和岩层带倾角的变化。视野开阔时，更容易看出红色岩层与赭色坡面的对比。' },
      { question: '想短停，应该用哪个地图点？', answer: '沿 9 号国道前往时，用观景点作为路线参考。山脊点用来辨认地貌，不宜作为驾车目的地。只有现场允许且车辆能完全驶离车道时才停车。' },
      { question: '魔鬼山脊和魔鬼桥是同一个地方吗？', answer: '魔鬼山脊指整处岩层地貌，魔鬼桥是其中的天然石拱。短暂停车能看山脊，不必徒步到石拱。想走到石拱，请先在特雷斯克鲁塞斯咨询向导和步道状况。' },
      { question: '不开车怎么安排短停？', answer: '胡胡伊一家旅行社把该观景点列入从蒂尔卡拉或迈马拉前往拉基亚卡和亚维的行程。预约前向旅行社确认是否停靠、接客地点及返程安排。' },
      { question: '高原短停要带什么？', answer: '特雷斯克鲁塞斯村镇海拔约 3,700 米。带水、保暖层、防晒用品，穿鞋底抓地的鞋。短停时留在允许观景的范围内，避免爬上山坡。' },
      { question: '天气变化时，出发前查什么？', answer: '查看阿根廷国家公路部门发布的 9 号国道胡胡伊段路况，并核对能见度。若浓雾或强降雨让你看不清入口或山脊，就推迟停留。' },
    ],
    nearby: '沿 9 号国道继续向北的另一站',
    sources: '出行信息来源',
    provinceSource: '胡胡伊省｜特雷斯克鲁塞斯和魔鬼山脊',
    roadSource: '阿根廷国家公路部门｜路况',
    operatorSource: 'ADN Travel｜包含观景短停的行程',
  },
  it: {
    name: 'Espinazo del Diablo',
    title: 'Espinazo del Diablo a Tres Cruces: dove vedere la cresta',
    description: 'Trova il punto panoramico dell’Espinazo del Diablo vicino alla Ruta Nacional 9 e prepara una sosta a Tres Cruces.',
    card: 'Trova il punto panoramico sugli strati inclinati di Tres Cruces e organizza una sosta lungo la Ruta 9.',
    home: 'Pagina iniziale',
    languages: 'Lingue',
    intro: 'Vicino a Tres Cruces, gli strati inclinati di roccia disegnano una cresta dentellata nei toni dell’ocra e del rosso. L’Espinazo del Diablo si vede dalla Ruta Nacional 9, nel passaggio tra la Quebrada de Humahuaca e l’altopiano della Puna.',
    photoAlt: 'Strati di roccia molto inclinati nell’Espinazo del Diablo, con un pendio color ocra ai piedi della cresta',
    photoNote: 'Foto di gennaio 2015, versione web del fotografo',
    directions: 'Come trovare il punto panoramico',
    approach: 'Da Humahuaca segui la Ruta Nacional 9 verso Tres Cruces. Il primo punto indica il belvedere vicino alla strada, il secondo localizza la cresta. Prima di scendere, controlla la segnaletica e assicurati di poter uscire completamente dalla carreggiata. Se non puoi fermarti in sicurezza, prosegui fino al paese.',
    map: 'Apri la mappa del belvedere',
    ridgeMap: 'Vedi dove si trova la cresta',
    faq: 'Come organizzare la visita',
    questions: [
      { question: 'Che cosa si vede dal basso?', answer: 'Osserva il profilo dentellato e le diverse inclinazioni delle fasce di roccia. Una visuale ampia mette in evidenza il contrasto tra gli strati rossastri e i pendii color ocra.' },
      { question: 'Quale punto della mappa devo usare per una sosta?', answer: 'Usa il punto panoramico come riferimento dalla Ruta 9. Il punto della cresta serve a riconoscere il rilievo e non è una destinazione per l’auto. Fermati soltanto dove è consentito e c’è spazio fuori dalla carreggiata.' },
      { question: 'L’Espinazo e il Puente del Diablo sono lo stesso luogo?', answer: 'L’Espinazo è l’intera formazione rocciosa. Il Puente del Diablo è un arco naturale al suo interno. Puoi osservare la cresta senza salire fino all’arco. Per raggiungerlo, informati a Tres Cruces su guide e condizioni del sentiero.' },
      { question: 'Come organizzo una sosta se non guido?', answer: 'Un operatore di Jujuy include il belvedere in un itinerario da Tilcara o Maimará verso La Quiaca e Yavi. Prima di prenotare, conferma la sosta, il punto di partenza e il ritorno con l’operatore.' },
      { question: 'Che cosa porto per una sosta nella Puna?', answer: 'Il paese di Tres Cruces si trova a circa 3.700 metri. Porta acqua, un capo caldo, protezione solare e scarpe robuste. Per una visita breve, resta nell’area consentita senza salire sul pendio.' },
      { question: 'Che cosa controllo se cambia il tempo?', answer: 'Consulta lo stato del tratto della Ruta 9 nella provincia di Jujuy e controlla la visibilità prima di partire. Se nebbia o pioggia forte nascondono l’accesso o la cresta, rimanda la sosta.' },
    ],
    nearby: 'Un’altra tappa più a nord lungo la Ruta 9',
    sources: 'Fonti per organizzare la visita',
    provinceSource: 'Casa de Jujuy: Tres Cruces ed Espinazo del Diablo',
    roadSource: 'Ente nazionale delle strade: viabilità',
    operatorSource: 'ADN Travel: itinerario con sosta al belvedere',
  },
};
