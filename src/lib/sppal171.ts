import type { Locale } from '../i18n/config';

export const sppal171Slug = 'palacio-municipal-san-pedro-de-jujuy';
export const sppal171Photo = '/nearby/palacio-municipal-san-pedro-de-jujuy.jpg';
export const sppal171PhotoSource = "https://commons.wikimedia.org/wiki/File:San_Pedro_de_Jujuy%27s_town_hall_front_view.JPG";
export const sppal171Map = "https://mapcarta.com/es/N2701887782";
export const sppal171Route = "https://sanpedrodejujuy.gob.ar/turismo-2/";
export const sppal171Province = "https://sanpedrodejujuy.gob.ar/planifican-mejoras-edilicias-en-el-palacio-municipal/";
export const sppal171Operator = "https://sanpedrodejujuy.gob.ar/invitan-a-sumarse-al-gimnasio-municipal/";

interface ArtisanWalkCopy {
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

export const sppal171Copy: Record<Locale, ArtisanWalkCopy> = {
  es: {
    name: "Palacio Municipal de San Pedro de Jujuy",
    title: "Palacio Municipal de San Pedro de Jujuy: fachada y mapa",
    description: "Encontrá el Palacio Municipal en Mitre y Alsina, reconocé su fachada y sumalo al paseo histórico a pie.",
    card: "Ubicá el Palacio Municipal en Mitre y Alsina y mirá su fachada desde la calle.",
    home: "Inicio",
    languages: "Idiomas de esta guía",
    intro: "El Palacio Municipal cierra el circuito histórico que propone Turismo de San Pedro de Jujuy. La sede ocupa la esquina de Mitre y Alsina. En el edificio está el Salón de la Patria, antiguo recinto del Concejo Deliberante y escenario de juras tras el regreso de la democracia.",
    photoAlt: "Vista histórica de la fachada municipal, con tres ventanas circulares sobre un balcón de madera.",
    photoNote: "Foto histórica del 11 de abril de 2012, redimensionada.",
    directions: "Cómo reconocer el edificio desde la calle",
    approach: "Andá hasta Mitre y Alsina y buscá el frente desde la vereda pública. La foto histórica permite reconocer el balcón central, las tres ventanas redondas y el nombre Municipalidad sobre el frente. Para encuadrar la fachada completa, buscá espacio en la vereda de enfrente y usá el cruce de la esquina.",
    map: "Abrir el mapa del Palacio Municipal",
    faq: "Preguntas frecuentes",
    nearby: "Otra parada del paseo histórico",
    nearbyName: "Plaza Belgrano de San Pedro de Jujuy",
    sources: "Fuentes de la guía",
    routeSource: "Turismo municipal: circuito histórico",
    provinceSource: "Municipio: historia del Salón de la Patria",
    operatorSource: "Municipio: referencia de Mitre y Alsina en 2026",
    questions: [
      { question: "¿Dónde está el Palacio Municipal?", answer: "En Mitre y Alsina, en el centro de San Pedro de Jujuy. El marcador abre la sede del gobierno municipal. La plaza Belgrano tiene su propio punto en el mapa." },
      { question: "¿Qué detalles me ayudan a reconocer la fachada?", answer: "Tomá como referencia el balcón central y las tres ventanas circulares que se ven encima en la foto de 2012. Para ubicar el edificio aunque hayan cambiado detalles del frente, usá la esquina de Mitre y Alsina." },
      { question: "¿Desde dónde puedo sacar una foto del frente?", answer: "Para una vista amplia, probá desde la vereda de enfrente. Dejá libre el paso y, si necesitás cruzar, hacelo por la esquina." },
      { question: "¿Se puede recorrer el interior o ver el Salón de la Patria?", answer: "Para ver el exterior alcanza con llegar a la esquina. Si querés entrar al salón, consultá antes al municipio si hay una actividad pública o una visita autorizada." },
      { question: "¿En qué parte del circuito histórico queda el edificio?", answer: "Turismo municipal lo coloca al final del circuito. Si hacés solo el tramo del centro, podés pasar por la plaza Belgrano y seguir por Mitre hasta Alsina." },
      { question: "¿Es el primer edificio municipal que menciona el circuito?", answer: "El circuito distingue la primera sede, sobre Rogelio Leach, del Palacio Municipal actual. Para ver la fachada de esta guía, dirigite a Mitre y Alsina." },
    ],
  },
  en: {
    name: "San Pedro de Jujuy Town Hall",
    title: "San Pedro de Jujuy Town Hall: façade and map",
    description: "Find the town hall at Mitre and Alsina, identify its façade and include it on a walk through the historic center.",
    card: "Find the town hall at Mitre and Alsina and view the façade from the street.",
    home: "Home",
    languages: "Guide languages",
    intro: "The town hall is the final stop on San Pedro de Jujuy’s municipal heritage walk. It stands at the corner of Mitre and Alsina. The building houses the Salón de la Patria, a former council chamber where officials took their oaths after the return to democracy.",
    photoAlt: "Historical photograph of the town hall façade, with three round windows above a wooden balcony.",
    photoNote: "Historical photo taken April 11, 2012, resized.",
    directions: "How to recognize the building from the street",
    approach: "Go to Mitre and Alsina and look for the façade from the public sidewalk. The historical photo shows the central balcony, three round windows and the word Municipalidad above them. For a wider photograph, use the opposite sidewalk and cross at the corner.",
    map: "Open the town hall map",
    faq: "Frequently asked questions",
    nearby: "Another stop on the heritage walk",
    nearbyName: "Belgrano Square in San Pedro de Jujuy",
    sources: "Sources for this guide",
    routeSource: "Municipal tourism: heritage walk",
    provinceSource: "City report: history of the Salón de la Patria",
    operatorSource: "City notice: Mitre and Alsina location in 2026",
    questions: [
      { question: "Where is the town hall?", answer: "It stands at Mitre and Alsina in downtown San Pedro de Jujuy. This map pin opens the municipal building. Belgrano Square has its own pin." },
      { question: "Which details identify the façade?", answer: "Look for the central balcony and the three round windows shown above it in the 2012 photo. Use the Mitre and Alsina corner to find the building even if details of the frontage have changed." },
      { question: "Where can I take a photo of the front?", answer: "Try the opposite sidewalk for a broad view. Keep the sidewalk clear and cross at the corner if you need to change sides." },
      { question: "Can I go inside or see the Salón de la Patria?", answer: "You can view the façade from the corner. For the hall itself, ask the municipality whether a public event or an authorized visit is available before making plans." },
      { question: "Where does the town hall fit on the heritage walk?", answer: "Municipal tourism lists it as the last stop. For a shorter downtown walk, start at Belgrano Square and follow Mitre to Alsina." },
      { question: "Is this the first town hall mentioned on the walk?", answer: "The route distinguishes the first municipal building on Rogelio Leach from the current town hall. For the façade shown here, go to Mitre and Alsina." },
    ],
  },
  zh: {
    name: "圣佩德罗-德胡胡伊市政宫",
    title: "圣佩德罗-德胡胡伊市政宫外观与地图",
    description: "从米特雷街与阿尔西纳街路口辨认市政宫外立面，把这站加入历史城区步行路线。",
    card: "到米特雷街与阿尔西纳街路口，从街上看市政宫外立面。",
    home: "首页",
    languages: "本指南的语言版本",
    intro: "市政宫是圣佩德罗-德胡胡伊市府历史步行路线的最后一站，坐落在米特雷街与阿尔西纳街交会处。楼内的祖国厅曾是市议会的议事场所，恢复民主后也曾用于官员宣誓。",
    photoAlt: "市政宫历史外观照，木质阳台上方可见三扇圆窗。",
    photoNote: "历史照片摄于 2012 年 4 月 11 日，已缩小尺寸。",
    directions: "怎样从街上辨认市政宫",
    approach: "走到米特雷街与阿尔西纳街的路口，从公共人行道观察建筑正面。历史照片中，正面可见中央阳台、三扇圆窗和 Municipalidad 字样。想拍下较完整的立面，可以从路口过街，在对面人行道取景。",
    map: "打开市政宫地图",
    faq: "常见问题",
    nearby: "历史步行路线上的另一站",
    nearbyName: "圣佩德罗-德胡胡伊贝尔格拉诺广场",
    sources: "资料来源",
    routeSource: "市府旅游资料：历史步行路线",
    provinceSource: "市府报道：祖国厅的历史",
    operatorSource: "市府 2026 年公告：米特雷街与阿尔西纳街位置",
    questions: [
      { question: "市政宫在哪儿？", answer: "在圣佩德罗-德胡胡伊市中心的米特雷街与阿尔西纳街路口。地图标记指向市政建筑，贝尔格拉诺广场另有地图标记。" },
      { question: "外立面有哪些好认的细节？", answer: "2012 年的照片可见中央阳台和上方三扇圆窗。如果门面细节已经变化，就用米特雷街与阿尔西纳街路口确认位置。" },
      { question: "从哪里能拍到比较完整的正面？", answer: "可以在对面人行道取景，给其他行人留出通道。要换一侧时，从路口过街。" },
      { question: "可以进楼参观祖国厅吗？", answer: "在街角就能观看建筑外观。若想进祖国厅，出发前向市府核实是否有公开活动或获准的参观安排。" },
      { question: "市政宫在历史路线的哪一段？", answer: "市府旅游资料把它列为最后一站。如果只走市中心一段，可从贝尔格拉诺广场沿米特雷街走到阿尔西纳街。" },
      { question: "这是历史路线提到的第一座市政办公楼吗？", answer: "路线将罗赫略·莱亚奇街上的最早市政办公楼和现市政宫分别介绍。想看本页照片中的门面，请走到米特雷街与阿尔西纳街路口。" },
    ],
  },
  it: {
    name: "Palazzo municipale di San Pedro de Jujuy",
    title: "Palazzo municipale di San Pedro de Jujuy: facciata e mappa",
    description: "Trova il municipio all’angolo tra Mitre e Alsina, riconosci la facciata e aggiungilo alla passeggiata nel centro storico.",
    card: "Trova il municipio tra Mitre e Alsina e osserva la facciata dalla strada.",
    home: "Home",
    languages: "Lingue della guida",
    intro: "Il Palazzo municipale è l’ultima tappa del percorso storico proposto dal Comune di San Pedro de Jujuy. Sorge all’angolo tra Mitre e Alsina. Ospita il Salón de la Patria, già sede del consiglio comunale e luogo di giuramento dei funzionari dopo il ritorno alla democrazia.",
    photoAlt: "Foto storica della facciata comunale con tre finestre circolari sopra un balcone in legno.",
    photoNote: "Foto storica dell’11 aprile 2012, ridimensionata.",
    directions: "Come riconoscere il palazzo dalla strada",
    approach: "Raggiungi l’incrocio tra Mitre e Alsina e osserva la facciata dal marciapiede pubblico. Nella foto storica si riconoscono il balcone centrale, le tre finestre rotonde e la scritta Municipalidad. Per una foto più ampia, usa il marciapiede di fronte e attraversa all’incrocio.",
    map: "Apri la mappa del municipio",
    faq: "Domande frequenti",
    nearby: "Un’altra tappa del percorso storico",
    nearbyName: "Piazza Belgrano a San Pedro de Jujuy",
    sources: "Fonti della guida",
    routeSource: "Turismo comunale: percorso storico",
    provinceSource: "Comune: storia del Salón de la Patria",
    operatorSource: "Avviso comunale del 2026: posizione tra Mitre e Alsina",
    questions: [
      { question: "Dove si trova il Palazzo municipale?", answer: "All’incrocio tra Mitre e Alsina, nel centro di San Pedro de Jujuy. Il segnaposto punta al municipio. Piazza Belgrano ha un segnaposto a parte." },
      { question: "Quali dettagli aiutano a riconoscere la facciata?", answer: "La foto del 2012 mostra il balcone centrale e tre finestre tonde sopra di esso. Se qualche dettaglio è cambiato, usa l’incrocio tra Mitre e Alsina per trovare l’edificio." },
      { question: "Da dove posso fotografare la facciata?", answer: "Per una vista ampia prova il marciapiede di fronte. Lascia libero il passaggio e, se devi attraversare, fallo all’incrocio." },
      { question: "Si può entrare o vedere il Salón de la Patria?", answer: "L’esterno si può osservare dall’angolo. Per entrare nella sala, verifica prima con il Comune se è previsto un evento pubblico o se è possibile concordare una visita." },
      { question: "In quale punto del percorso storico si trova il municipio?", answer: "Il percorso comunale termina al palazzo. Per una passeggiata più breve, parti da piazza Belgrano e segui calle Mitre fino ad Alsina." },
      { question: "È il primo edificio comunale citato nel percorso?", answer: "Il percorso distingue la prima sede, in calle Rogelio Leach, dal municipio attuale. Per vedere la facciata di questa guida, vai all’incrocio tra Mitre e Alsina." },
    ],
  },
};
