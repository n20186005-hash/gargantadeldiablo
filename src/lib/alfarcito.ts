import type { Locale } from '../i18n/config';

export const alfarcitoSlug = 'san-francisco-de-alfarcito';
export const alfarcitoPhoto = '/nearby/san-francisco-de-alfarcito.jpg';
export const alfarcitoPhotoSource = 'https://commons.wikimedia.org/wiki/File:Amanecer_,_SAN_FRANCISCO_DE_ALFARCITO.jpg';
export const alfarcitoMap = 'https://www.google.com/maps/place/San+Francisco+de+Alfarcito/@-23.3196979,-65.9737743,394m/data=!3m2!1e3!4b1!4m6!3m5!1s0x940360b706df3e5d:0xd10eacfefa51bb25!8m2!3d-23.3195429!4d-65.9737734!16s%2Fg%2F1trxlcb1';
export const alfarcitoNational = 'https://www.argentina.gob.ar/jefatura/turismo/best-tourism-villages-argentina/san-francisco-de-alfarcito-jujuy';
export const alfarcitoRoute = 'https://vivealfarcito.org/como-llegar/';
export const alfarcitoWalk = 'https://vivealfarcito.org/actividad/caminata-por-el-pueblo/';

interface VillageCopy {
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
  nationalSource: string;
  communitySource: string;
  routeSource: string;
  walkSource: string;
}

export const alfarcitoCommunity = 'https://vivealfarcito.org/';

export const alfarcitoCopy: Record<Locale, VillageCopy> = {
  es: {
    name: "San Francisco de Alfarcito",
    title: "San Francisco de Alfarcito, Jujuy | Cómo llegar y qué hacer",
    description: "Llegá por la RP 11 y prepará una caminata o una visita con la comunidad de Alfarcito.",
    card: "Ubicá el pueblo en la Puna y prepará una visita con la comunidad.",
    home: "Inicio",
    languages: "Idiomas",
    intro: "San Francisco de Alfarcito es una comunidad kolla del departamento de Cochinoca, en la Puna jujeña. La iglesia y su plaza sirven de inicio para conocer las calles de piedra y adobe. Las familias ofrecen recorridos, talleres textiles, comidas y hospedaje.",
    photoAlt: "Calle de San Francisco de Alfarcito al amanecer, entre casas bajas y cerros iluminados por el sol",
    photoNote: "Foto del 20 de noviembre de 2025, redimensionada",
    directions: "Cómo llegar a Alfarcito",
    approach: "Desde Tilcara seguí la RN 9, conectá con la RN 52 y tomá la RP 11 hacia el pueblo. Si partís de Salinas Grandes, la ruta de la comunidad también indica la RP 11. Abrí el punto de Cochinoca y consultá cómo está el último tramo antes de salir.",
    map: "Abrir el mapa de San Francisco de Alfarcito",
    faq: "Preguntas para preparar la visita",
    nearby: "Otra parada en la Puna jujeña",
    sources: "Fuentes para preparar la visita",
    routeSource: "Vive Alfarcito · Cómo llegar por la RP 11",
    walkSource: "Vive Alfarcito · Caminata guiada por el pueblo",
    nationalSource: "Turismo de Argentina · San Francisco de Alfarcito",
    communitySource: "Vive Alfarcito · Actividades, cocinas y hospedajes",
    questions: [
      { question: "¿Cuál es la ruta en auto desde Salinas Grandes?", answer: "La comunidad indica volver a la RN 52 y seguir por la RP 11. La ficha nacional calcula unos 40 km desde las salinas. Confirmá el estado de la RP 11 y guardá el mapa antes de salir." },
      { question: "¿Dónde empiezo si quiero conocer el pueblo a pie?", answer: "Buscá la iglesia y su plaza. Desde allí podés ver la arquitectura tradicional de las calles cercanas. Pedí permiso antes de fotografiar a los vecinos." },
      { question: "¿Qué incluye la caminata con guía local?", answer: "La comunidad anuncia unas dos horas y un encuentro en la iglesia. El recorrido pasa por el salón de artesanías, el centro de interpretación y un criadero familiar de truchas. Consultá el cupo y el precio antes de reservar." },
      { question: "¿Hay talleres de tejido?", answer: "Vive Alfarcito ofrece un taller de telar andino y una actividad sobre cómo se prepara e hila la lana de llama. Consultá qué experiencia está disponible durante tu visita." },
      { question: "¿Puedo organizar un almuerzo o pasar la noche?", answer: "La comunidad publica cocinas y hospedajes locales. Si tu viaje depende de una comida o una noche en Alfarcito, acordá el horario o la reserva directamente antes de llegar." },
      { question: "¿Qué conviene traer para la caminata?", answer: "El programa recomienda agua, protección solar y abrigo ligero. La caminata anunciada llega hasta unos 3.600 metros y hay tramos con piedras sueltas. Llevá calzado que agarre bien." },
    ],
  },
  en: {
    name: "San Francisco de Alfarcito",
    title: "San Francisco de Alfarcito, Jujuy | Driving and village walks",
    description: "Reach the village via Route 11 and plan a walk or an activity hosted by the Alfarcito community.",
    card: "Find the Puna village and plan a visit with the local community.",
    home: "Home",
    languages: "Languages",
    intro: "San Francisco de Alfarcito is a Kolla community in Cochinoca, in Jujuy’s Puna. Start by the church and its square to see the stone and adobe buildings along the village streets. Local families offer walks, weaving workshops, meals and accommodation.",
    photoAlt: "A street in San Francisco de Alfarcito at dawn, with low houses and sunlight on the hills",
    photoNote: "Photographed on 20 November 2025, resized",
    directions: "Getting to Alfarcito",
    approach: "From Tilcara, take National Route 9 and join National Route 52 before turning onto Provincial Route 11. The community’s directions from Salinas Grandes also use Route 11. Open the village pin in Cochinoca and check conditions on the final stretch before leaving.",
    map: "Open the San Francisco de Alfarcito map",
    faq: "Planning your visit",
    nearby: "Another stop in Jujuy’s Puna",
    sources: "Sources for planning a visit",
    routeSource: "Vive Alfarcito · Directions via Route 11",
    walkSource: "Vive Alfarcito · Guided village walk",
    nationalSource: "Argentina tourism office · San Francisco de Alfarcito",
    communitySource: "Vive Alfarcito · Activities, meals and places to stay",
    questions: [
      { question: "How do I drive from Salinas Grandes?", answer: "The community’s directions take you back to National Route 52, then along Provincial Route 11. The national tourism guide puts the village about 40 km from the salt flats. Check conditions on Route 11 and save the map before leaving." },
      { question: "Where should I start a walk around the village?", answer: "Head for the church and its square. From there you can see the traditional buildings on the nearby streets. Ask permission before photographing residents." },
      { question: "What is included in the community’s guided walk?", answer: "The advertised walk takes about two hours and meets at the church. It includes the craft hall, the interpretation centre and a family-run trout farm. Ask about availability and the price before booking." },
      { question: "Can I take a weaving workshop?", answer: "Vive Alfarcito lists an Andean loom workshop and an activity on preparing and spinning llama wool. Ask which experience is available during your visit." },
      { question: "Can I arrange lunch or stay overnight?", answer: "The community lists places to eat and local accommodation. If your plans depend on a meal or an overnight stay, confirm the time or book directly before travelling." },
      { question: "What should I bring for the walk?", answer: "The programme recommends water, sun protection and a light warm layer. The guided route reaches about 3,600 metres and has stretches of loose stones. Wear shoes with good grip." },
    ],
  },
  zh: {
    name: "圣弗朗西斯科德阿尔法西托村",
    title: "圣弗朗西斯科德阿尔法西托村｜自驾与社区导览",
    description: "沿 11 号省道到达村庄，了解步行路线、社区导览和预约方式。",
    card: "查找普纳高原上的阿尔法西托村，规划社区参观。",
    home: "首页",
    languages: "语言",
    intro: "圣弗朗西斯科德阿尔法西托是胡胡伊省普纳高原科奇诺卡地区的科亚族社区。可以从教堂和广场开始认识村里的石砌与土坯建筑。当地家庭也提供步行导览、纺织体验、餐食和住宿。",
    photoAlt: "清晨的阿尔法西托村街道，两边是低矮房屋，远处山坡被阳光照亮",
    photoNote: "拍摄于 2025 年 11 月 20 日，已缩放",
    directions: "怎么到阿尔法西托村",
    approach: "从蒂尔卡拉出发，沿 9 号国道接 52 号国道，再转 11 号省道。社区从大盐湖出发的路线也走 11 号省道。打开科奇诺卡的村庄地图点，出发前确认最后一段路况。",
    map: "打开阿尔法西托村地图",
    faq: "出行常见问题",
    nearby: "胡胡伊省普纳高原的另一站",
    sources: "出行信息来源",
    routeSource: "Vive Alfarcito｜11 号省道自驾路线",
    walkSource: "Vive Alfarcito｜村庄步行导览",
    nationalSource: "阿根廷国家旅游部门｜阿尔法西托村",
    communitySource: "Vive Alfarcito｜活动、餐食和住宿",
    questions: [
      { question: "从大盐湖怎么开车过去？", answer: "按社区路线先回到 52 号国道，再转入 11 号省道。阿根廷国家旅游资料标注村庄距盐湖约 40 公里。出发前查 11 号省道路况并保存地图。" },
      { question: "自己步行从哪儿开始？", answer: "先到教堂和广场，附近街道上能看到传统建筑。拍摄当地居民前请先征得同意。" },
      { question: "跟社区向导走能看到什么？", answer: "社区公布的导览约两小时，在教堂集合，途经手工艺展室、解说中心和家庭鳟鱼养殖场。预约前确认名额和费用。" },
      { question: "可以参加纺织体验吗？", answer: "社区公布了安第斯织机体验，以及学习整理和手纺羊驼毛的活动。出发前向社区确认你到访当天有哪些场次。" },
      { question: "可以在村里吃饭或住一晚吗？", answer: "社区网站列有经营餐食和住宿的家庭。如果行程依赖在村里用餐或过夜，请提前直接确认时间或预订。" },
      { question: "步行要带什么？", answer: "社区建议带水、防晒用品和轻便保暖衣。公布的路线最高约 3,600 米，有些路段有松散碎石，宜穿抓地力好的鞋。" },
    ],
  },
  it: {
    name: "San Francisco de Alfarcito",
    title: "San Francisco de Alfarcito, Jujuy | Come arrivare e cosa fare",
    description: "Raggiungi il paese dalla Ruta 11 e organizza una passeggiata o un’attività con la comunità.",
    card: "Trova il paese della Puna e organizza una visita con la comunità locale.",
    home: "Pagina iniziale",
    languages: "Lingue",
    intro: "San Francisco de Alfarcito è una comunità kolla di Cochinoca, nella Puna della provincia di Jujuy. Dalla chiesa e dalla piazza puoi partire alla scoperta delle case in pietra e adobe. Le famiglie locali propongono passeggiate, laboratori tessili, pasti e alloggi.",
    photoAlt: "Una strada di San Francisco de Alfarcito all’alba, tra case basse e colline illuminate dal sole",
    photoNote: "Foto del 20 novembre 2025, ridimensionata",
    directions: "Come arrivare ad Alfarcito",
    approach: "Da Tilcara prendi la Ruta Nacional 9, prosegui sulla Ruta Nacional 52 e imbocca la Ruta Provincial 11. Anche le indicazioni della comunità da Salinas Grandes passano per la Ruta 11. Apri il punto di Cochinoca e verifica le condizioni dell’ultimo tratto prima di partire.",
    map: "Apri la mappa di San Francisco de Alfarcito",
    faq: "Come organizzare la visita",
    nearby: "Un’altra tappa nella Puna di Jujuy",
    sources: "Fonti per organizzare la visita",
    routeSource: "Vive Alfarcito · Come arrivare dalla Ruta 11",
    walkSource: "Vive Alfarcito · Passeggiata guidata in paese",
    nationalSource: "Turismo argentino · San Francisco de Alfarcito",
    communitySource: "Vive Alfarcito · Attività, pasti e alloggi",
    questions: [
      { question: "Come arrivo in auto da Salinas Grandes?", answer: "Le indicazioni della comunità fanno tornare sulla Ruta Nacional 52 per poi imboccare la Ruta Provincial 11. La guida nazionale indica circa 40 km dalle saline. Verifica le condizioni della Ruta 11 e salva la mappa prima di partire." },
      { question: "Da dove parto per girare il paese a piedi?", answer: "Comincia dalla chiesa e dalla piazza. Nelle strade vicine puoi osservare le case tradizionali. Chiedi il permesso prima di fotografare gli abitanti." },
      { question: "Che cosa comprende la passeggiata guidata?", answer: "Il programma indica circa due ore, con ritrovo alla chiesa. Si passa dalla sala dell’artigianato, dal centro di interpretazione e da un allevamento familiare di trote. Verifica posti e prezzo prima di prenotare." },
      { question: "Ci sono laboratori di tessitura?", answer: "Vive Alfarcito propone un laboratorio al telaio andino e un’attività per imparare a preparare e filare la lana di lama. Chiedi quali esperienze sono disponibili durante la tua visita." },
      { question: "Posso organizzare un pranzo o un pernottamento?", answer: "La comunità pubblica un elenco di cucine e alloggi locali. Se conti di pranzare o dormire in paese, conferma direttamente l’orario o la prenotazione prima di partire." },
      { question: "Che cosa porto per la passeggiata?", answer: "Il programma raccomanda acqua, protezione solare e uno strato leggero per il freddo. Il percorso guidato arriva a circa 3.600 metri e ha tratti con pietre smosse. Indossa scarpe con una buona aderenza." },
    ],
  },
};
