import type { Locale } from '../i18n/config';

export const pollera171Slug = 'yacoraite-cerro-pollera-de-la-coya';
export const pollera171Photo = '/nearby/yacoraite-cerro-pollera-de-la-coya.jpg';
export const pollera171PhotoSource = "https://commons.wikimedia.org/wiki/File:116-Cerro_Pollera_Coya_Uqu%C3%ADa.jpg";
export const pollera171Map = "https://wanderlog.com/place/details/574796/la-pollera-coya-o-mes%C3%B3n-de-yacoraite";
export const pollera171Route = "https://www.turismo.jujuy.gob.ar/wp-content/uploads/jujuy-mapa-alterno.pdf#page=1";
export const pollera171Province = "https://www.argentina.gob.ar/jefatura/turismo/viaja-por-argentina/conducir-por-la-quebrada-de-humahuaca";
export const pollera171Operator = "https://adntravel.com.ar/excursiones/serrania-de-hornocal-jujuy/";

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
  nearby: string;
  nearbyName: string;
  sources: string;
  routeSource: string;
  provinceSource: string;
  operatorSource: string;
  questions: { question: string; answer: string }[];
}

export const pollera171Copy: Record<Locale, StationCopy> = {
  es: {
    name: "Cerro Pollera de la Coya",
    title: "Cerro Pollera de la Coya y Mesón de Yacoraite",
    description: "Ubica el Cerro Pollera de la Coya entre Huacalera y Uquía y organiza una parada panorámica por la Ruta Nacional 9.",
    card: "Organiza una parada para ver el Mesón de Yacoraite desde la RN 9.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "El Cerro Pollera de la Coya, también conocido como Mesón de Yacoraite, destaca por su perfil ancho y las capas rojas y amarillas de sus laderas. Se puede contemplar en un recorrido por la Ruta Nacional 9 entre Huacalera y Uquía.",
    photoAlt: "Capas amarillas y rojas en la ladera del Cerro Pollera de la Coya.",
    photoNote: "Foto del 22 de octubre de 2021, reducida de tamaño.",
    directions: "Cómo organizar la parada panorámica",
    approach: "Si vas desde Huacalera hacia Uquía por la RN 9, ubica el sector de Yacoraite antes de seguir a Humahuaca. Las excursiones que incluyen el cerro lo presentan como una parada fotográfica. El mapa ubica la formación. Si viajas por tu cuenta, confirma un lugar habilitado para apartarte de la calzada.",
    map: "Abrir el mapa del Mesón de Yacoraite",
    faq: "Preguntas frecuentes",
    nearby: "Otra visita cerca de Humahuaca",
    nearbyName: "Peñas Blancas",
    sources: "Fuentes de la guía",
    routeSource: "Mapa turístico de Jujuy con el Cerro Pollera de la Coya",
    provinceSource: "Recorrido por la RN 9, Turismo de Argentina",
    operatorSource: "Excursión con parada panorámica en Yacoraite",
    questions: [
      { question: "¿Dónde queda el cerro?", answer: "En el sector de Yacoraite, al norte de Huacalera y antes de Uquía si viajas hacia Humahuaca. En los mapas también figura como Mesón de Yacoraite." },
      { question: "¿Tengo que subir para verlo?", answer: "La parada panorámica permite observar las capas y el perfil del cerro desde enfrente. Si buscas hacer senderismo, consulta con la comunidad cuáles son los caminos habilitados." },
      { question: "¿El marcador señala un estacionamiento?", answer: "El marcador identifica el destino paisajístico. Úsalo como referencia y confirma un punto autorizado para detenerte; no pares en la calzada ni en una curva." },
      { question: "¿Se puede combinar con una excursión a Humahuaca?", answer: "Sí. Hay circuitos desde San Salvador de Jujuy que incluyen una parada fotográfica en Yacoraite antes de seguir a Humahuaca y al Hornocal. Confirma las paradas al reservar." },
      { question: "¿La parada incluye el sitio arqueológico Los Amarillos?", answer: "La parada del cerro es panorámica. Si quieres visitar el yacimiento de Los Amarillos, consulta por separado con la comunidad o un guía sobre el acceso y los horarios." },
      { question: "¿Qué llevo para una parada breve?", answer: "Lleva agua y protección solar. Si vas a fotografiar desde un punto habilitado, un zoom ayuda a encuadrar las capas sin acercarte a la ladera." },
    ],
  },
  en: {
    name: "Cerro Pollera de la Coya",
    title: "Cerro Pollera de la Coya and Mesón de Yacoraite",
    description: "Locate Cerro Pollera de la Coya between Huacalera and Uquía and plan a scenic stop along National Route 9.",
    card: "Plan a stop to see Mesón de Yacoraite from RN 9.",
    home: "Home",
    languages: "Guide languages",
    intro: "Cerro Pollera de la Coya, also called Mesón de Yacoraite, stands out for its broad profile and red and yellow layers. You can see it on a drive along National Route 9 between Huacalera and Uquía.",
    photoAlt: "Yellow and red layers on the slopes of Cerro Pollera de la Coya.",
    photoNote: "Photographed on October 22, 2021. Resized.",
    directions: "Planning a scenic stop",
    approach: "On RN 9 from Huacalera toward Uquía, look for the Yacoraite area before continuing to Humahuaca. Excursions that include the hill list a photo stop. The map locates the formation. If driving independently, confirm where you may pull off the road.",
    map: "Open the map of Mesón de Yacoraite",
    faq: "Frequently asked questions",
    nearby: "Another stop near Humahuaca",
    nearbyName: "Peñas Blancas",
    sources: "Visitor sources",
    routeSource: "Jujuy tourist map showing Cerro Pollera de la Coya",
    provinceSource: "National Route 9 itinerary, Argentina Tourism",
    operatorSource: "Excursion with a scenic stop at Yacoraite",
    questions: [
      { question: "Where is the hill?", answer: "In the Yacoraite area, north of Huacalera and before Uquía on the way to Humahuaca. It also appears on maps as Mesón de Yacoraite." },
      { question: "Do I have to climb to see it?", answer: "The scenic stop gives a view of the layers and profile from across the valley. For hiking, check with the local community about which paths are open." },
      { question: "Does the pin mark parking?", answer: "The pin identifies the landscape feature. Use it for orientation and confirm a permitted pull-off; do not stop in a traffic lane or on a bend." },
      { question: "Can I combine the stop with a Humahuaca tour?", answer: "Yes. Some trips from San Salvador de Jujuy include a photo stop in Yacoraite before Humahuaca and Hornocal. Confirm the stops when booking." },
      { question: "Does the stop include Los Amarillos?", answer: "The hill stop is for the view. If you want to visit the Los Amarillos archaeological site, check access and visiting times with the community or a guide separately." },
      { question: "What should I bring for a short stop?", answer: "Bring water and sun protection. At a permitted stop, a zoom lens can frame the layers without walking closer to the slope." },
    ],
  },
  zh: {
    name: "波列拉德拉科亚山",
    title: "波列拉德拉科亚山与亚科赖特山景",
    description: "定位瓦卡莱拉和乌基亚之间的波列拉德拉科亚山，了解如何在 9 号国道行程中安排观景。",
    card: "沿 9 号国道安排亚科赖特山景停留。",
    home: "首页",
    languages: "本指南的其他语言",
    intro: "波列拉德拉科亚山也叫 Mesón de Yacoraite，山体轮廓宽阔，坡上可见红、黄相间的岩层。沿 9 号国道从瓦卡莱拉到乌基亚途中可以远观。",
    photoAlt: "波列拉德拉科亚山坡上的黄、红岩层。",
    photoNote: "摄于 2021 年 10 月 22 日，已缩小尺寸。",
    directions: "如何安排观景",
    approach: "从瓦卡莱拉沿 9 号国道往乌基亚走，可先定位亚科赖特一带，再继续去乌马瓦卡。包含此山景的旅行团通常安排拍照停留。地图用于定位山体，自驾请先确认哪里允许驶离主路停车。",
    map: "打开亚科赖特山景地图",
    faq: "常见问题",
    nearby: "乌马瓦卡附近的另一处去处",
    nearbyName: "佩尼亚斯布兰卡斯",
    sources: "参观资料",
    routeSource: "标注波列拉德拉科亚山的胡胡伊省旅游地图",
    provinceSource: "9 号国道自驾游线，阿根廷旅游部门",
    operatorSource: "含亚科赖特观景停留的行程",
    questions: [
      { question: "这座山在哪里？", answer: "在亚科赖特一带，从瓦卡莱拉往乌马瓦卡走，位置在乌基亚之前。地图也可能标作 Mesón de Yacoraite。" },
      { question: "一定要爬山才能看吗？", answer: "观景停留可以从对面看岩层和山体轮廓。若想徒步，请向当地社区询问哪些路线允许通行。" },
      { question: "地图点是停车场吗？", answer: "标记用于定位山景。请另外确认允许停靠的位置，避免在车道或弯道停车。" },
      { question: "能和乌马瓦卡一日游一起安排吗？", answer: "可以。有从圣萨尔瓦多-德胡胡伊出发的线路，会在亚科赖特拍照停留，再继续去乌马瓦卡和奥尔诺卡尔。预订时确认停靠点。" },
      { question: "观景停留包括洛斯阿马里约斯遗址吗？", answer: "此处停留主要看山景。若想参观洛斯阿马里约斯考古遗址，请另向社区或向导确认入口和参观时段。" },
      { question: "短暂停留需要带什么？", answer: "带水和防晒用品。在允许停靠的观景处，可用变焦镜头拍岩层，无需走近山坡。" },
    ],
  },
  it: {
    name: "Cerro Pollera de la Coya",
    title: "Cerro Pollera de la Coya e Mesón de Yacoraite",
    description: "Individua il Cerro Pollera de la Coya tra Huacalera e Uquía e organizza una sosta panoramica lungo la Ruta Nacional 9.",
    card: "Organizza una sosta per vedere il Mesón de Yacoraite dalla RN 9.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Il Cerro Pollera de la Coya, chiamato anche Mesón de Yacoraite, si riconosce per il profilo ampio e gli strati rossi e gialli. Si può osservare lungo la Ruta Nacional 9 tra Huacalera e Uquía.",
    photoAlt: "Strati gialli e rossi sul versante del Cerro Pollera de la Coya.",
    photoNote: "Foto del 22 ottobre 2021, ridimensionata.",
    directions: "Come organizzare la sosta",
    approach: "Sulla RN 9 da Huacalera verso Uquía individua la zona di Yacoraite prima di proseguire per Humahuaca. Le escursioni che includono il monte prevedono una sosta fotografica. La mappa indica la formazione. Se viaggi in auto, verifica dove è consentito lasciare la carreggiata.",
    map: "Apri la mappa del Mesón de Yacoraite",
    faq: "Domande frequenti",
    nearby: "Un’altra tappa vicino a Humahuaca",
    nearbyName: "Peñas Blancas",
    sources: "Fonti per la visita",
    routeSource: "Mappa turistica di Jujuy con il Cerro Pollera de la Coya",
    provinceSource: "Itinerario lungo la RN 9, Turismo argentino",
    operatorSource: "Escursione con sosta panoramica a Yacoraite",
    questions: [
      { question: "Dove si trova il monte?", answer: "Nella zona di Yacoraite, a nord di Huacalera e prima di Uquía andando verso Humahuaca. Sulle mappe compare anche come Mesón de Yacoraite." },
      { question: "Devo salire per vederlo?", answer: "Dalla sosta panoramica puoi osservare gli strati e il profilo da di fronte. Per camminare sul monte, chiedi alla comunità quali sentieri sono aperti." },
      { question: "Il punto sulla mappa indica un parcheggio?", answer: "Indica la formazione. Usalo per orientarti e verifica dove la sosta è consentita. Evita di fermarti sulla carreggiata o in curva." },
      { question: "Posso abbinare la sosta a una visita di Humahuaca?", answer: "Sì. Alcune escursioni da San Salvador de Jujuy includono una sosta fotografica a Yacoraite prima di Humahuaca e Hornocal. Verifica le tappe al momento della prenotazione." },
      { question: "La sosta comprende il sito di Los Amarillos?", answer: "La sosta è panoramica. Per visitare il sito archeologico di Los Amarillos, chiedi a parte alla comunità o a una guida come accedere e in quali orari." },
      { question: "Cosa porto per una sosta breve?", answer: "Porta acqua e protezione solare. Da un punto di sosta autorizzato, uno zoom permette di inquadrare gli strati senza avvicinarsi al pendio." },
    ],
  },
};
