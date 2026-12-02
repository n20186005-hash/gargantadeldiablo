import type { Locale } from '../i18n/config';

export const qhapaqjujuySlug = 'qhapaq-nan-quebrada-grande-las-escaleras';
export const qhapaqjujuyPhoto = '/nearby/qhapaq-nan-quebrada-grande-las-escaleras.jpg';
export const qhapaqjujuyPhotoSource = 'https://commons.wikimedia.org/wiki/File:Jujuy_Secci%C3%B3n_Quebrada_Grande-Las_Escaleras,_Foto_1_(14960178156)_(2).jpg';
export const qhapaqjujuyMap = 'https://www.google.com/maps/place/Qhapaq+%C3%91an+-+Las+Escaleras+de+Quebrada+Grande/@-23.3778184,-64.9714842,788m/data=!3m2!1e3!4b1!4m6!3m5!1s0x94052ff3a49a9d47:0x94ac6b590cf1b1a!8m2!3d-23.3778184!4d-64.9714842!16s%2Fg%2F11mxbk8vj9';
export const qhapaqjujuyTourism = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Catalogo-TRC-Rutas-73-y-83.pdf#page=135';
export const qhapaqjujuyHeritageMap = 'https://whc.unesco.org/en/list/1459/maps';
export const qhapaqjujuyCulture = 'https://cultura.jujuy.gob.ar/museos/';

interface TrailCopy {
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
  heritageMapSource: string;
  cultureSource: string;
}

export const qhapaqjujuyCopy: Record<Locale, TrailCopy> = {
  es: {
    name: 'Qhapaq Ñan: Quebrada Grande–Las Escaleras',
    title: 'Qhapaq Ñan en Santa Ana: Quebrada Grande y Las Escaleras',
    description: 'Ubicá las escalinatas del Qhapaq Ñan en Jujuy y organizá con un guía local la caminata desde Santa Ana y el regreso.',
    card: 'Ubicá las escalinatas del Camino del Inca y prepará la caminata desde Santa Ana.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'Entre Santa Ana y Valle Colorado, el segmento Quebrada Grande–Las Escaleras del Qhapaq Ñan conserva escalinatas de piedra en la ladera. Es parte del Sistema Vial Andino inscrito por la UNESCO. El camino une los pastizales de altura con la vertiente de las Yungas.',
    photoAlt: 'Escalinata de piedra del Qhapaq Ñan en la ladera de Quebrada Grande–Las Escaleras',
    photoNote: 'Foto de octubre de 2010, redimensionada',
    directions: 'Por dónde se llega',
    approach: 'Desde Santa Ana, el catálogo provincial indica seguir la RP 73 hacia Quebrada Grande para tomar el sendero histórico. El marcador del mapa identifica Las Escaleras en el tramo. Acordá con el guía el punto de encuentro antes de salir.',
    map: 'Ver el punto de Las Escaleras en el mapa',
    faq: 'Preguntas para planificar la caminata',
    questions: [
      { question: '¿Qué tramo está inscrito en la UNESCO?', answer: 'Buscá el componente 1459-001, Quebrada Grande–Las Escaleras, en el mapa patrimonial. El tramo protegido se encuentra entre Santa Ana y Valle Colorado. La RP 73 es la referencia para llegar al área.' },
      { question: '¿Puedo acordar una caminata que regrese a Santa Ana?', answer: 'Pedí al guía un recorrido de ida y vuelta hasta el sector de las escalinatas. Si preferís continuar hacia Valle Colorado, acordá antes el punto de llegada y el traslado de regreso.' },
      { question: '¿Cómo reservo y qué conviene confirmar?', answer: 'El catálogo provincial indica reservar con anticipación a través de los anfitriones de la comunidad. Confirmá la disponibilidad del guía, el precio, el medio de pago y el punto de encuentro antes de viajar.' },
      { question: '¿Qué llevo para caminar en altura?', answer: 'El catálogo recomienda salir por la mañana y llevar agua, calzado de trekking, sombrero y protector solar. Santa Ana queda a más de 3.300 m de altitud. Elegí con el guía una distancia y un ritmo que puedas sostener.' },
      { question: '¿Qué reviso si llovió antes de la salida?', answer: 'Preguntá al guía por el estado del sendero y del acceso por la RP 73. Hay escalones y descensos en una ladera abrupta. Acordá si conviene acortar el recorrido o posponerlo según las condiciones de ese día.' },
      { question: '¿Cómo recorro el tramo sin dañar las escalinatas?', answer: 'Seguí el camino de piedra y las indicaciones del guía. Evitá los atajos por la ladera y dejá las piedras en su sitio. Las comunidades de la zona siguen usando y conservando este camino.' },
    ],
    nearby: 'Otra parada en el departamento de Valle Grande',
    sources: 'Fuentes para la visita',
    tourismSource: 'Turismo de Jujuy: circuito y reservas desde Santa Ana',
    heritageMapSource: 'UNESCO: mapa del componente 1459-001',
    cultureSource: 'Cultura de Jujuy: Quebrada Grande–Las Escaleras',
  },
  en: {
    name: 'Qhapaq Ñan: Quebrada Grande–Las Escaleras',
    title: 'Qhapaq Ñan from Santa Ana: Quebrada Grande and Las Escaleras',
    description: 'Find the historic Qhapaq Ñan stone steps in Jujuy and plan a guided walk and return from Santa Ana.',
    card: 'Find the Inca road’s stone steps and plan the walk from Santa Ana.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Between Santa Ana and Valle Colorado, the Quebrada Grande–Las Escaleras section of the Qhapaq Ñan climbs a hillside on stone steps. It forms part of the UNESCO-listed Andean Road System, linking the high grasslands with the slopes of the Yungas.',
    photoAlt: 'Historic stone steps on the Qhapaq Ñan hillside at Quebrada Grande–Las Escaleras',
    photoNote: 'Photographed in October 2010, resized',
    directions: 'Getting to the trail',
    approach: 'From Santa Ana, the provincial visitor guide follows Provincial Route 73 toward Quebrada Grande to reach the historic path. The map pin marks the Las Escaleras section. Arrange a meeting point with your guide before you leave.',
    map: 'See the Las Escaleras location on the map',
    faq: 'Planning your hike',
    questions: [
      { question: 'Which section is on the UNESCO list?', answer: 'Look for component 1459-001, Quebrada Grande–Las Escaleras, on the heritage map. The protected stretch lies between Santa Ana and Valle Colorado. Provincial Route 73 is the road approach to the area.' },
      { question: 'Can I walk to the steps and return to Santa Ana?', answer: 'Ask your guide for a walk to the stone steps and back. If you want to continue toward Valle Colorado, agree on a finish point and a ride back before setting off.' },
      { question: 'How do I book, and what should I confirm?', answer: 'The provincial guide advises booking ahead through local hosts. Before travelling, confirm guide availability, the price, how to pay and where to meet.' },
      { question: 'What should I carry for a walk at altitude?', answer: 'The visitor guide suggests a morning start, drinking water, hiking shoes, a hat and sun protection. Santa Ana is above 3,300 metres. Agree on a distance and pace you can manage with your guide.' },
      { question: 'What should I check if it has been raining?', answer: 'Ask the guide about trail conditions and the approach on Provincial Route 73. The walk includes steps and descents on a steep hillside. Decide together whether to shorten or postpone it based on the conditions that day.' },
      { question: 'How can I help protect the stone steps?', answer: 'Stay on the stone path and follow the guide’s directions. Avoid shortcuts across the hillside and leave stones where they are. Local communities still use and maintain the path.' },
    ],
    nearby: 'Another stop in the Valle Grande department',
    sources: 'Visitor sources',
    tourismSource: 'Jujuy Tourism: route and bookings from Santa Ana',
    heritageMapSource: 'UNESCO: map of component 1459-001',
    cultureSource: 'Jujuy Culture: Quebrada Grande–Las Escaleras',
  },
  zh: {
    name: '安第斯古道：格兰德峡谷石阶路段',
    title: '胡胡伊安第斯古道格兰德峡谷石阶｜从圣安娜出发',
    description: '查找胡胡伊省 Qhapaq Ñan 古道的格兰德峡谷石阶，了解从圣安娜出发的接驳、导览预约和返程安排。',
    card: '找到格兰德峡谷的古道石阶，安排从圣安娜出发的徒步和返程。',
    home: '首页',
    languages: '语言',
    intro: '圣安娜（Santa Ana）与巴耶科罗拉多（Valle Colorado）之间的格兰德峡谷石阶路段（Quebrada Grande–Las Escaleras）保留着依山铺筑的石阶，是列入世界遗产名录的安第斯路网 Qhapaq Ñan 的一部分。古道连接高地草原与云加斯山坡。',
    photoAlt: '格兰德峡谷石阶路段依山而建的安第斯古道石阶',
    photoNote: '拍摄于 2010 年 10 月，已缩放',
    directions: '如何抵达古道',
    approach: '省旅游目录介绍从圣安娜沿 73 号省道前往格兰德峡谷，再转入古道。地图标记指向石阶路段，请提前和向导约好集合点。',
    map: '在地图上查看石阶路段的位置',
    faq: '徒步常见问题',
    questions: [
      { question: '世界遗产地图上该找哪一段？', answer: '查找编号 1459-001 的 Quebrada Grande–Las Escaleras。受保护的路段在圣安娜和巴耶科罗拉多之间，73 号省道是前往这一带的公路。' },
      { question: '可以看完石阶后原路回圣安娜吗？', answer: '可向向导询问到石阶后原路返回的走法。若想继续走向巴耶科罗拉多，出发前请确认终点和回程接驳。' },
      { question: '怎么预约导览，要提前确认什么？', answer: '省旅游目录建议通过当地接待人员提前预约。出发前确认向导能否接待、费用、付款方式和集合地点。' },
      { question: '高海拔徒步要带什么？', answer: '省旅游目录建议上午出发，带饮用水、徒步鞋、帽子和防晒用品。圣安娜海拔超过 3300 米，请与向导商定适合自己的距离和步速。' },
      { question: '下过雨，出发前要核对什么？', answer: '向向导询问步道和 73 号省道的路况。古道沿陡坡经过石阶和下坡段，请根据当天情况商量是否缩短行程或改期。' },
      { question: '怎样走才能保护古道石阶？', answer: '沿铺石步道行走，听从向导指引，避开山坡捷径，也别搬动石块。当地社区至今仍在使用和维护这条路。' },
    ],
    nearby: '巴耶格兰德县的另一处景点',
    sources: '参观信息来源',
    tourismSource: '胡胡伊省旅游部门的圣安娜线路和预约说明',
    heritageMapSource: '联合国教科文组织 1459-001 路段地图',
    cultureSource: '胡胡伊省文化部门的格兰德峡谷石阶路段介绍',
  },
  it: {
    name: 'Qhapaq Ñan: Quebrada Grande–Las Escaleras',
    title: 'Qhapaq Ñan da Santa Ana: Quebrada Grande e Las Escaleras',
    description: 'Individua la scalinata del Qhapaq Ñan a Jujuy e organizza con una guida locale il percorso da Santa Ana e il rientro.',
    card: 'Trova la scalinata del Cammino Inca e organizza la camminata da Santa Ana.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Tra Santa Ana e Valle Colorado, il tratto Quebrada Grande–Las Escaleras del Qhapaq Ñan conserva una scalinata in pietra sul pendio. Fa parte del sistema viario andino iscritto dall’UNESCO e collega le praterie d’alta quota ai versanti delle Yungas.',
    photoAlt: 'Scalinata in pietra del Qhapaq Ñan sul pendio di Quebrada Grande–Las Escaleras',
    photoNote: 'Foto di ottobre 2010, ridimensionata',
    directions: 'Come raggiungere il sentiero',
    approach: 'Da Santa Ana, la guida turistica provinciale indica di seguire la strada provinciale 73 verso Quebrada Grande, dove si imbocca il sentiero storico. Il segnaposto indica il tratto di Las Escaleras. Concorda il punto d’incontro con la guida prima di partire.',
    map: 'Vedi la posizione di Las Escaleras sulla mappa',
    faq: 'Domande per organizzare la camminata',
    questions: [
      { question: 'Quale tratto è iscritto nella lista dell’UNESCO?', answer: 'Cerca sulla mappa del patrimonio il componente 1459-001, Quebrada Grande–Las Escaleras. Il tratto tutelato è tra Santa Ana e Valle Colorado. La provinciale 73 è la strada di accesso alla zona.' },
      { question: 'Posso raggiungere la scalinata e tornare a Santa Ana?', answer: 'Chiedi alla guida un percorso di andata e ritorno fino alla scalinata. Se preferisci proseguire verso Valle Colorado, concorda prima il punto di arrivo e il trasporto per il rientro.' },
      { question: 'Come prenoto e che cosa devo confermare?', answer: 'Il catalogo provinciale consiglia di prenotare in anticipo tramite gli operatori della comunità. Prima di partire conferma la disponibilità della guida, il prezzo, il metodo di pagamento e il punto d’incontro.' },
      { question: 'Che cosa porto per camminare in quota?', answer: 'Il catalogo suggerisce di partire al mattino e portare acqua, scarpe da trekking, cappello e protezione solare. Santa Ana è oltre i 3.300 metri. Concorda con la guida una distanza e un ritmo adatti a te.' },
      { question: 'Che cosa controllo se ha piovuto?', answer: 'Chiedi alla guida come sono il sentiero e l’accesso lungo la provinciale 73. Il cammino ha scalini e discese su un pendio ripido. Valuta con la guida se accorciare o rinviare l’escursione in base alle condizioni del giorno.' },
      { question: 'Come posso contribuire a proteggere la scalinata?', answer: 'Resta sul sentiero lastricato e segui le indicazioni della guida. Evita le scorciatoie sul pendio e lascia le pietre al loro posto. Le comunità della zona usano e curano tuttora il sentiero.' },
    ],
    nearby: 'Un’altra tappa nel dipartimento di Valle Grande',
    sources: 'Fonti per la visita',
    tourismSource: 'Turismo di Jujuy: itinerario e prenotazioni da Santa Ana',
    heritageMapSource: 'UNESCO: mappa del componente 1459-001',
    cultureSource: 'Cultura di Jujuy: Quebrada Grande–Las Escaleras',
  },
};
