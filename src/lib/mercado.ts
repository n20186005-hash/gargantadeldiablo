import type { Locale } from '../i18n/config';

export const mercadoSlug = 'mercado-municipal-tilcara';
export const mercadoPhoto = '/nearby/mercado-municipal-tilcara.jpg';
export const mercadoPhotoSource = 'https://commons.wikimedia.org/wiki/File:March%C3%A9_de_Tilcara_02.jpg';
export const mercadoMap = 'https://www.google.com/maps/search/?api=1&query=Mercado+municipal+de+Tilcara%2C+Bol%C3%ADvar+375%2C+Y4624AGG+Tilcara%2C+Jujuy%2C+Argentina&query_place_id=ChIJ6WFzykLLBJQR2hraxZjQRG0';
export const mercadoTourism = 'https://culturayturismo.jujuy.gob.ar/2024/06/04/tilcara-habilito-la-casilla-de-informacion-turistica/';
export const mercadoOrdinance = 'https://hcdtilcara.gob.ar/documentos/pdf/152/#page=17';
export const mercadoCleaning = 'https://hcdtilcara.gob.ar/media/documentos_legislativos/ORDENANZA_N%C2%BA_02.pdf#page=3';

interface MercadoCopy {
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
  stalls: string;
  stallText: string;
  ordinance: string;
  faq: string;
  hoursQuestion: string;
  hoursAnswer: string;
  tourism: string;
  foodQuestion: string;
  foodAnswer: string;
  cleaning: string;
  nearby: string;
}

export const mercadoCopy: Record<Locale, MercadoCopy> = {
  es: {
    name: 'Mercado Municipal de Tilcara',
    title: 'Mercado Municipal de Tilcara | Dónde queda y qué comprar',
    description: 'Encontrá el mercado de Bolívar 375, cerca de la plaza de Tilcara. Consultá qué puestos hay y cómo confirmar la apertura antes de ir.',
    card: 'Encontrá frutas, verduras y comidas regionales cerca de la plaza de Tilcara.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'Si estás en el centro de Tilcara, podés pasar por el Mercado Municipal a comprar fruta para el camino o buscar un puesto de comida regional. El mercado y su tinglado quedan cerca de la plaza Álvarez Prado.',
    photoAlt: 'Puestos y compradores bajo el techo de chapa del Mercado Municipal de Tilcara',
    imageChange: 'foto de 2012, redimensionada',
    directions: 'Cómo llegar al mercado',
    approach: 'Desde la plaza Álvarez Prado, seguí por Bolívar hacia Lavalle. El mercado figura en Bolívar 375. El mapa marca el mercado municipal.',
    map: 'Abrir el mapa del Mercado Municipal de Tilcara',
    stalls: 'Qué se vende en los puestos',
    stallText: 'La ordenanza municipal distingue puestos de verduras, carnicerías y venta de comidas regionales en el pasillo. En el tinglado también hay espacio para otros rubros. La oferta depende de qué puestos atiendan ese día.',
    ordinance: 'Ordenanza municipal de 2026 sobre los puestos del mercado',
    faq: 'Preguntas antes de ir',
    hoursQuestion: '¿Cómo confirmo si está abierto?',
    hoursAnswer: 'Consultá en la oficina de información turística de Tilcara si el mercado abre ese día. El municipio puede cerrarlo temporalmente por limpieza, en especial durante las jornadas trimestrales previstas para diciembre, marzo, junio y septiembre.',
    tourism: 'Información oficial de atención turística en Tilcara',
    foodQuestion: '¿Dónde busco comida dentro del mercado?',
    foodAnswer: 'Buscá los puestos de comidas regionales en el pasillo. Si vas a almorzar, preguntá qué platos preparan ese día y cuánto cuestan antes de pedir.',
    cleaning: 'Ordenanza municipal sobre cierres por limpieza',
    nearby: 'Otra parada en el centro de Tilcara',
  },
  en: {
    name: 'Tilcara Municipal Market',
    title: 'Tilcara Municipal Market | Location and What to Buy',
    description: 'Find Tilcara Municipal Market at Bolívar 375 near the main square, see what the stalls sell and learn how to check opening before you go.',
    card: 'Pick up fruit and vegetables or look for regional food near Tilcara’s main square.',
    home: 'Home',
    languages: 'Languages',
    intro: 'If you’re in central Tilcara, stop at the municipal market to pick up fruit for the road or find a stall serving regional food. The market and its covered hall are a short walk from Álvarez Prado Square.',
    photoAlt: 'Stalls and shoppers under the metal roof of Tilcara Municipal Market',
    imageChange: '2012 photograph, resized',
    directions: 'Getting to the market',
    approach: 'From Álvarez Prado Square, follow Bolívar Street toward Lavalle. The market is listed at Bolívar 375. The map opens the pin for the municipal market.',
    map: 'Open the Tilcara Municipal Market map',
    stalls: 'What you’ll find at the stalls',
    stallText: 'The 2026 municipal ordinance lists produce and butcher stalls, along with regional food stalls in the market passage. The covered hall also has space for other vendors. What you can buy depends on which stalls are open that day.',
    ordinance: '2026 municipal ordinance on market stalls',
    faq: 'Planning a market stop',
    hoursQuestion: 'How can I check whether the market is open?',
    hoursAnswer: 'Ask the Tilcara tourist information office about opening on the day you plan to go. The municipality can close the market temporarily for its quarterly cleaning, usually scheduled for December, March, June and September.',
    tourism: 'Official visitor information for Tilcara',
    foodQuestion: 'Where can I get food inside the market?',
    foodAnswer: 'Look for the regional food stalls in the market passage. If you’re stopping for lunch, ask what they’re serving that day and check the price before ordering.',
    cleaning: 'Municipal ordinance on cleaning closures',
    nearby: 'Another stop in central Tilcara',
  },
  zh: {
    name: '蒂尔卡拉市集',
    title: '蒂尔卡拉市集｜怎么走、买什么、如何确认营业',
    description: '查找蒂尔卡拉市集 Bolívar 街 375 号的地图，了解市集摊位及出发前确认营业的方法。',
    card: '到蒂尔卡拉中心广场附近买水果、蔬菜，或找一家本地小吃摊。',
    home: '首页',
    languages: '语言',
    intro: '在蒂尔卡拉镇中心，可以到市集买些路上吃的水果，也可以找卖本地餐食的摊位。市集和有顶棚的摊区离阿尔瓦雷斯·普拉多广场很近。',
    photoAlt: '蒂尔卡拉市集金属棚顶下的摊位和顾客',
    imageChange: '2012 年实拍，已缩放',
    directions: '怎么去市集',
    approach: '从阿尔瓦雷斯·普拉多广场沿 Bolívar 街往 Lavalle 街方向走。市集地址是 Bolívar 街 375 号，地图链接直达市集定位。',
    map: '打开蒂尔卡拉市集地图',
    stalls: '摊位卖什么',
    stallText: '2026 年市政条例列有蔬菜摊、肉铺，以及市集通道里的本地餐食摊。棚区也设有其他类别的摊位，具体能买到什么取决于当天有哪些摊位营业。',
    ordinance: '2026 年市集摊位市政条例',
    faq: '去市集前常见问题',
    hoursQuestion: '怎么确认市集当天营业？',
    hoursAnswer: '出发前可向蒂尔卡拉旅游咨询处确认。市政府可以为清洁消杀临时关闭市集，季度清洁通常安排在 12 月、3 月、6 月和 9 月。',
    tourism: '蒂尔卡拉官方旅游咨询信息',
    foodQuestion: '市集里哪里可以买到吃的？',
    foodAnswer: '沿市集通道找本地餐食摊。想在这里吃午饭，可以先问当天有哪些菜、各卖多少钱，再点餐。',
    cleaning: '市集清洁闭市条例',
    nearby: '蒂尔卡拉镇中心的另一站',
  },
  it: {
    name: 'Mercato municipale di Tilcara',
    title: 'Mercato municipale di Tilcara | Dove si trova e cosa comprare',
    description: 'Trova il mercato di Tilcara in via Bolívar 375, vicino alla piazza centrale. Scopri cosa vendono i banchi e come verificare l’apertura.',
    card: 'Compra frutta e verdura o cerca un banco di cucina regionale vicino alla piazza di Tilcara.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Se sei in centro a Tilcara, puoi passare al mercato municipale per comprare della frutta per il viaggio o cercare un banco di cucina regionale. Il mercato e la sua area coperta sono a poca distanza da piazza Álvarez Prado.',
    photoAlt: 'Banchi e clienti sotto il tetto in lamiera del mercato municipale di Tilcara',
    imageChange: 'foto del 2012, ridimensionata',
    directions: 'Come arrivare al mercato',
    approach: 'Da piazza Álvarez Prado segui via Bolívar verso via Lavalle. Il mercato è al civico 375 di via Bolívar. Il link apre la posizione del mercato municipale.',
    map: 'Apri la mappa del mercato di Tilcara',
    stalls: 'Cosa si trova tra i banchi',
    stallText: 'L’ordinanza municipale del 2026 elenca banchi di ortofrutta, macellerie e punti di vendita di piatti regionali nel corridoio del mercato. Nell’area coperta ci sono anche spazi per altri venditori. L’offerta dipende dai banchi aperti quel giorno.',
    ordinance: 'Ordinanza municipale del 2026 sui banchi del mercato',
    faq: 'Domande prima della visita',
    hoursQuestion: 'Come posso sapere se il mercato è aperto?',
    hoursAnswer: 'Chiedi all’ufficio turistico di Tilcara se il mercato è aperto il giorno della visita. Il comune può chiuderlo temporaneamente per la pulizia trimestrale, prevista di preferenza a dicembre, marzo, giugno e settembre.',
    tourism: 'Informazioni turistiche ufficiali su Tilcara',
    foodQuestion: 'Dove trovo qualcosa da mangiare nel mercato?',
    foodAnswer: 'Cerca i banchi di cucina regionale nel corridoio del mercato. Se ti fermi a pranzo, chiedi quali piatti sono disponibili quel giorno e quanto costano prima di ordinare.',
    cleaning: 'Ordinanza municipale sulle chiusure per pulizia',
    nearby: 'Un’altra tappa nel centro di Tilcara',
  },
};
