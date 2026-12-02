import type { Locale } from '../i18n/config';

export const viejaSlug = 'centro-cultural-manuel-belgrano-jujuy';
export const viejaPhoto = '/nearby/centro-cultural-manuel-belgrano-jujuy.jpg';
export const viejaPhotoSource = 'https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_trenes_de_Jujuy_(Belgrano).jpg';
export const viejaVenue = 'https://cultura.sansalvadordejujuy.gob.ar/centro-cultural-manuel-belgrano/';
export const viejaTour = 'https://turismo.sansalvadordejujuy.gob.ar/recorridos-free-tour/';
export const viejaBooking = 'https://forms.gle/WRrLJwd2eJtenHmz9';
export const viejaInfo = 'https://turismo.sansalvadordejujuy.gob.ar/asistencia-y-datos-generales/';
export const viejaDirectory = 'https://cultura.sansalvadordejujuy.gob.ar/institucional/';
export const viejaRail = 'https://trensolar.com.ar/';
export const viejaContact = 'tel:+543884020149';
export const viejaMap = 'https://www.google.com/maps/place/Complejo+Cultural+Vieja+Estacion/@-24.183424,-65.2991387,17z/data=!4m6!3m5!1s0x941b0f42c1a382d5:0xc2dfd3c95ee976ff!8m2!3d-24.183424!4d-65.2991387!16s%2Fg%2F1tdh4z44';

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
  venueSource: string;
  tourSource: string;
  infoSource: string;
  directorySource: string;
  railSource: string;
}

export const viejaCopy: Record<Locale, StationCopy> = {
  es: {
    name: 'Centro Cultural Manuel Belgrano',
    title: 'Centro Cultural Manuel Belgrano | Visitar la Vieja Estación de Jujuy',
    description: 'Encontrá la Vieja Estación de San Salvador de Jujuy, reservá el recorrido histórico municipal y consultá cómo entrar a las actividades.',
    card: 'Visitá la antigua estación de la capital y encontrá el punto de partida del recorrido histórico.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La antigua estación ferroviaria de San Salvador de Jujuy funciona hoy como Centro Cultural Manuel Belgrano. La fachada forma parte del circuito histórico municipal y el predio reúne ferias y actividades culturales.',
    photoAlt: 'Fachada de la antigua estación ferroviaria de Jujuy, actual Centro Cultural Manuel Belgrano',
    photoNote: 'foto de marzo de 2026, redimensionada',
    directions: 'Cómo llegar a la Vieja Estación',
    approach: 'Buscá el Centro Cultural Manuel Belgrano en General Justo José de Urquiza 410, a una cuadra de la plaza General Belgrano. En el mapa también aparece como Complejo Cultural Vieja Estación.',
    map: 'Ver la Vieja Estación en Google Maps',
    faq: 'Preguntas para organizar la visita',
    questions: [
      { question: '¿Puedo ver la estación por mi cuenta?', answer: 'Podés ver la fachada desde la calle Urquiza y seguir a pie hacia la plaza General Belgrano. Si te interesa entrar a una sala o a otro sector del predio, consultá primero qué actividad está abierta al público.' },
      { question: '¿Cuándo sale el recorrido histórico gratuito?', answer: 'El formulario municipal anuncia salidas de lunes a viernes a las 10 y a las 17. La Vieja Estación está en el itinerario. Pedí lugar en el formulario y verificá la salida de tu fecha, sobre todo si llueve.' },
      { question: '¿Dónde se reúne el grupo del recorrido?', answer: 'El punto de encuentro es la Oficina de Información Turística del Paseo de Artesanos, en Urquiza 410. Buscá el mostrador de informes al llegar. El municipio publica atención todos los días de 8 a 20 para esa oficina.' },
      { question: '¿Dónde averiguo horarios y entradas de una feria?', answer: 'Llamá al centro cultural con el nombre y la fecha de la actividad. Confirmá el horario, en qué sector se realiza y si hay que sacar entrada o inscribirse antes de ir.' },
      { question: '¿Cómo consulto por un acceso sin escalones?', answer: 'Turismo municipal identifica como accesible la oficina del Paseo de Artesanos. Si vas a una sala, feria o visita guiada, preguntá por el acceso sin escalones y el trayecto hasta el sector concreto de tu actividad.' },
      { question: '¿Desde acá sale el Tren Solar de la Quebrada?', answer: 'La Vieja Estación funciona como centro cultural. Si compraste un pasaje del Tren Solar, revisá en el boleto y en el sitio del operador la estación de embarque, como Volcán o Tilcara.' },
    ],
    booking: 'Reservar el recorrido histórico municipal',
    contact: 'Llamar al Centro Cultural Manuel Belgrano',
    nearby: 'Otra parada del circuito histórico',
    sources: 'Información oficial para la visita',
    venueSource: 'Municipalidad · Centro Cultural Manuel Belgrano',
    tourSource: 'Turismo municipal · Recorrido histórico gratuito',
    infoSource: 'Turismo municipal · Oficina del Paseo de Artesanos',
    directorySource: 'Dirección de Cultura · Contacto del centro',
    railSource: 'Tren Solar de la Quebrada · Estaciones y pasajes',
  },
  en: {
    name: 'Manuel Belgrano Cultural Centre',
    title: 'Manuel Belgrano Cultural Centre | Visit Jujuy’s old station',
    description: 'Find the former railway station in San Salvador de Jujuy, book the city’s historic walking tour and check how to attend an event.',
    card: 'See the city’s former railway station and find the start of the historic walking tour.',
    home: 'Home',
    languages: 'Languages',
    intro: 'San Salvador de Jujuy’s former railway station is now the Manuel Belgrano Cultural Centre. The façade is a stop on the city’s historic route, and the site hosts fairs and cultural events.',
    photoAlt: 'Façade of Jujuy’s former railway station, now the Manuel Belgrano Cultural Centre',
    photoNote: 'photo taken in March 2026, resized',
    directions: 'Getting to the old railway station',
    approach: 'Find the centre at General Justo José de Urquiza 410, one block from Plaza General Belgrano. On Google Maps it is listed as Complejo Cultural Vieja Estacion.',
    map: 'Find the old railway station on Google Maps',
    faq: 'Questions to plan your visit',
    questions: [
      { question: 'Can I see the station on my own?', answer: 'You can see the façade from Urquiza and carry on to Plaza General Belgrano on foot. If you want to enter an event hall or another part of the site, first check which activities are open to the public.' },
      { question: 'When does the free historic walking tour run?', answer: 'The city’s booking form lists tours Monday to Friday at 10 am and 5 pm. The old station is on the route. Request a place through the form and check the departure for your date, especially if rain is expected.' },
      { question: 'Where do I meet the guide?', answer: 'Meet at the Paseo de Artesanos tourist information office at Urquiza 410. Look for the information desk when you arrive. The city lists daily hours for this office from 8 am to 8 pm.' },
      { question: 'How do I check the hours and admission for a fair?', answer: 'Call the cultural centre with the name and date of the event. Ask when it opens, which part of the site hosts it and whether you need a ticket or advance registration.' },
      { question: 'What if I need step-free access?', answer: 'The city lists the Paseo de Artesanos tourist information office as accessible. For an event or tour, ask about a step-free entrance and the route to the specific area you plan to visit.' },
      { question: 'Does the Tren Solar de la Quebrada leave from here?', answer: 'The old station operates as a cultural centre. If you booked the Tren Solar, check your ticket and the train operator’s site for your boarding station, such as Volcán or Tilcara.' },
    ],
    booking: 'Book the city’s historic walking tour',
    contact: 'Call the Manuel Belgrano Cultural Centre',
    nearby: 'Another stop on the historic route',
    sources: 'Official visitor information',
    venueSource: 'City culture department · Manuel Belgrano Cultural Centre',
    tourSource: 'City tourism office · Free historic walking tour',
    infoSource: 'City tourism office · Paseo de Artesanos information desk',
    directorySource: 'City culture department · Cultural centre contact',
    railSource: 'Tren Solar de la Quebrada · Stations and tickets',
  },
  zh: {
    name: '曼努埃尔·贝尔格拉诺文化中心',
    title: '曼努埃尔·贝尔格拉诺文化中心｜参观胡胡伊旧火车站',
    description: '查看圣萨尔瓦多德胡胡伊旧火车站的位置，预约市政府历史街区导览，并查清场内活动的入场方式。',
    card: '看看胡胡伊省会的旧火车站，找准历史街区徒步导览的集合点。',
    home: '首页',
    languages: '语言',
    intro: '圣萨尔瓦多德胡胡伊的旧火车站现在是曼努埃尔·贝尔格拉诺文化中心。车站立面是市政府历史街区路线的一站，场地也用来举办市集和文化活动。',
    photoAlt: '胡胡伊旧火车站的临街立面，现为曼努埃尔·贝尔格拉诺文化中心',
    photoNote: '摄于 2026 年 3 月，已调整尺寸',
    directions: '如何前往旧火车站',
    approach: '文化中心位于乌尔基萨大道（General Justo José de Urquiza）410 号，离贝尔格拉诺广场一个街区。Google 地图上显示为 Complejo Cultural Vieja Estacion。',
    map: '在 Google 地图上查看旧火车站',
    faq: '行前常见问题',
    questions: [
      { question: '可以自行参观旧火车站吗？', answer: '可以从乌尔基萨大道看车站立面，再步行到贝尔格拉诺广场。若想进展厅或场地的其他区域，请先确认哪些活动对公众开放。' },
      { question: '免费历史街区导览什么时候出发？', answer: '市政府预约表单列出周一至周五 10:00 和 17:00 两个时段，路线经过旧火车站。请用表单预约，遇雨时尤其要确认当天是否发团。' },
      { question: '参加导览在哪里集合？', answer: '集合点是乌尔基萨大道 410 号 Paseo de Artesanos 的游客咨询处，到达后找咨询柜台。市旅游局公布该咨询处每天 08:00–20:00 开放。' },
      { question: '怎么查市集的时间和入场方式？', answer: '打电话给文化中心，报上活动名称和日期，确认几点开始、在哪个区域举办，以及是否要买票或提前报名。' },
      { question: '需要无台阶通行时该问什么？', answer: '市旅游局将 Paseo de Artesanos 游客咨询处标为无障碍。若去展厅、市集或参加导览，请事先确认无台阶入口和到具体活动区域的路线。' },
      { question: '能从这里乘坐克夫拉达太阳能列车吗？', answer: '旧火车站现作文化中心使用。若已买 Tren Solar 的票，请以车票和运营方网站为准，确认在 Volcán、Tilcara 等哪一站上车。' },
    ],
    booking: '预约市政府历史街区导览',
    contact: '致电曼努埃尔·贝尔格拉诺文化中心',
    nearby: '历史街区路线的另一站',
    sources: '官方参观资料',
    venueSource: '市文化局 · 曼努埃尔·贝尔格拉诺文化中心',
    tourSource: '市旅游局 · 免费历史街区导览',
    infoSource: '市旅游局 · Paseo de Artesanos 游客咨询处',
    directorySource: '市文化局 · 文化中心联系方式',
    railSource: '克夫拉达太阳能列车 · 车站和车票',
  },
  it: {
    name: 'Centro culturale Manuel Belgrano',
    title: 'Centro culturale Manuel Belgrano | La vecchia stazione di Jujuy',
    description: 'Trova la vecchia stazione di San Salvador de Jujuy, prenota la visita guidata del centro storico e informati sull’accesso agli eventi.',
    card: 'Scopri la vecchia stazione della città e il punto di partenza della visita guidata del centro storico.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'La vecchia stazione ferroviaria di San Salvador de Jujuy ospita oggi il Centro culturale Manuel Belgrano. La facciata è una tappa dell’itinerario storico comunale e il complesso ospita fiere ed eventi culturali.',
    photoAlt: 'Facciata della vecchia stazione ferroviaria di Jujuy, oggi Centro culturale Manuel Belgrano',
    photoNote: 'foto di marzo 2026, ridimensionata',
    directions: 'Come arrivare alla vecchia stazione',
    approach: 'Il centro si trova in General Justo José de Urquiza 410, a un isolato da Plaza General Belgrano. Su Google Maps compare come Complejo Cultural Vieja Estacion.',
    map: 'Vedi la vecchia stazione su Google Maps',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Si può vedere la stazione in autonomia?', answer: 'Puoi osservare la facciata da via Urquiza e proseguire a piedi verso Plaza General Belgrano. Per entrare in una sala o in un’altra parte del complesso, verifica quali attività sono aperte al pubblico.' },
      { question: 'Quando parte la visita gratuita del centro storico?', answer: 'Il modulo comunale indica partenze dal lunedì al venerdì alle 10 e alle 17. La vecchia stazione è inclusa nell’itinerario. Chiedi un posto tramite il modulo e verifica la partenza nella data che ti interessa, soprattutto in caso di pioggia.' },
      { question: 'Dove trovo la guida?', answer: 'Il ritrovo è all’ufficio informazioni turistiche del Paseo de Artesanos, in Urquiza 410. Cerca il banco informazioni all’arrivo. Il Comune indica che l’ufficio è aperto tutti i giorni dalle 8 alle 20.' },
      { question: 'Come verifico orari e ingresso di una fiera?', answer: 'Chiama il centro culturale indicando nome e data dell’evento. Chiedi quando apre, in quale parte del complesso si svolge e se serve un biglietto o un’iscrizione anticipata.' },
      { question: 'Come verifico se c’è un ingresso senza gradini?', answer: 'Il Comune indica come accessibile l’ufficio informazioni del Paseo de Artesanos. Per una fiera o una visita guidata, chiedi quale ingresso è senza gradini e come raggiungere lo spazio dell’attività.' },
      { question: 'Il Tren Solar de la Quebrada parte da qui?', answer: 'La vecchia stazione ospita il centro culturale. Se hai un biglietto del Tren Solar, controlla sul biglietto e sul sito dell’operatore la stazione di partenza, per esempio Volcán o Tilcara.' },
    ],
    booking: 'Prenota la visita guidata comunale del centro storico',
    contact: 'Chiama il Centro culturale Manuel Belgrano',
    nearby: 'Un’altra tappa dell’itinerario storico',
    sources: 'Informazioni ufficiali per la visita',
    venueSource: 'Comune · Centro culturale Manuel Belgrano',
    tourSource: 'Ufficio turistico comunale · Visita gratuita del centro storico',
    infoSource: 'Ufficio turistico comunale · Punto informazioni del Paseo de Artesanos',
    directorySource: 'Ufficio cultura comunale · Contatti del centro',
    railSource: 'Tren Solar de la Quebrada · Stazioni e biglietti',
  },
};
