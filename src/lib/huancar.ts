import type { Locale } from '../i18n/config';

export const huancarSlug = 'cerro-huancar-abra-pampa';
export const huancarPhoto = '/nearby/cerro-huancar-abra-pampa.jpg';
export const huancarPhotoSource = 'https://commons.wikimedia.org/wiki/File:Huancar_,_Abra_Pampa_,_Jujuy,_Argentina.jpg';
export const huancarMap = 'https://www.google.com/maps/place/El+Huancar/@-22.7715964,-65.7201773,1175m/data=!3m1!1e3!4m6!3m5!1s0x94047a64b1eccffb:0x415bcd8df8fec33b!8m2!3d-22.7715964!4d-65.7201773!16s%2Fg%2F11g8pby5m7';
export const huancarTourism = 'https://www.argentina.travel/actividades/sandboard-en-abra-pampa';
export const huancarProvince = 'https://casadejujuy.jujuy.gob.ar/2020/10/26/serie-a-jujuy-siempre-se-vuelve-cap-20/';
export const huancarRoad = 'https://www.argentina.gob.ar/transporte/vialidad-nacional/estado-de-rutas';

interface DuneCopy {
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
  provinceSource: string;
  roadSource: string;
}

export const huancarCopy: Record<Locale, DuneCopy> = {
  es: {
    name: 'Cerro El Huancar',
    title: 'Cerro El Huancar en Abra Pampa: dunas, acceso y sandboard',
    description: 'Ubicá las dunas del Huancar cerca de Abra Pampa y prepará una visita a pie o una salida de sandboard.',
    card: 'Encontrá las dunas de Abra Pampa y prepará una caminata corta o una salida de sandboard.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'En el Cerro El Huancar, dunas de arena clara trepan por la ladera rocosa. Desde la parte baja se ve el contraste entre la arena y la llanura de la Puna. Es posible hacer una visita corta a pie o consultar en Abra Pampa cómo organizar una salida de sandboard.',
    photoAlt: 'Arena clara del Cerro El Huancar en primer plano, con la llanura de la Puna y cerros al fondo',
    photoNote: 'Foto de noviembre de 2019, redimensionada',
    directions: 'Cómo llegar a las dunas',
    approach: 'Buscá El Huancar a pocos kilómetros al sur de Abra Pampa. La RN 9 acerca a la zona y el tramo final sale de la ruta por un camino de ripio. El mapa marca las dunas. Para entrar en vehículo, confirmá en Abra Pampa el acceso habilitado al pie del cerro.',
    map: 'Abrir el mapa de El Huancar',
    faq: 'Preguntas para preparar la visita',
    questions: [
      { question: '¿Qué puedo ver sin subir a la cima?', answer: 'Desde el pie distinguís la arena clara sobre la ladera y el relieve de la Puna. Para un paseo corto, quedate en los sectores permitidos de la parte baja y elegí un tramo que puedas desandar con facilidad.' },
      { question: '¿Hasta dónde puedo llegar en vehículo?', answer: 'La referencia para manejar es el acceso habilitado al pie del cerro. El marcador de El Huancar señala la arena. Preguntá en Abra Pampa por el estado del ripio y seguí la señalización al estacionar.' },
      { question: '¿Qué debo confirmar si quiero hacer sandboard?', answer: 'Visit Argentina recomienda equipo específico. Consultá en Abra Pampa si hay un prestador disponible para tu fecha, si ofrece tabla y dónde se practica. Evitá compartir una línea de descenso con personas que estén caminando.' },
      { question: '¿Por qué se habla de arenas que cantan?', answer: 'El manual de guías de Jujuy describe un sonido parecido a un zumbido cuando se mueve la arena. Puede que no se oiga durante tu visita. La forma y el color de la duna se aprecian desde abajo.' },
      { question: '¿Qué conviene llevar a esta altura?', answer: 'La zona de Abra Pampa está a unos 3.500 metros. Llevá agua, abrigo y protección solar. La arena suelta puede hacer cansador el ascenso: caminá a tu ritmo y recortá el recorrido si te cuesta.' },
      { question: '¿Qué reviso antes de viajar si cambia el tiempo?', answer: 'Consultá el parte de Vialidad Nacional para la RN 9 y verificá en Abra Pampa el tramo final. Si hay viento fuerte, mala visibilidad o lluvia que afecte el acceso, dejá la visita para otro momento.' },
    ],
    nearby: 'Otra parada de la Puna por la RN 9',
    sources: 'Fuentes para preparar la visita',
    tourismSource: 'Visit Argentina: sandboard y equipo',
    provinceSource: 'Casa de Jujuy: Abra Pampa y el Huancar',
    roadSource: 'Vialidad Nacional: estado de rutas',
  },
  en: {
    name: 'Cerro El Huancar',
    title: 'Cerro El Huancar in Abra Pampa: dunes, access and sandboarding',
    description: 'Find the Huancar dunes near Abra Pampa and plan a short walk or a sandboarding trip.',
    card: 'Find Abra Pampa’s dunes and plan a short walk or a sandboarding trip.',
    home: 'Home',
    languages: 'Languages',
    intro: 'At Cerro El Huancar, pale dunes climb the rocky hillside. From the lower slopes you can see the sand against the Puna plain. Take a short walk or ask in Abra Pampa about arranging a sandboarding trip.',
    photoAlt: 'Pale sand on Cerro El Huancar in the foreground, with the Puna plain and hills beyond',
    photoNote: 'Photographed in November 2019, resized',
    directions: 'Getting to the dunes',
    approach: 'Look for El Huancar a few kilometres south of Abra Pampa. National Route 9 takes you towards it, then a gravel road leads off the highway. The map shows the dunes. If driving, ask in Abra Pampa which approach to the foot of the hill is open.',
    map: 'Open the El Huancar map',
    faq: 'Planning your visit',
    questions: [
      { question: 'What can I see without going to the top?', answer: 'From the foot of the hill you can see the pale sand on the hillside and the open Puna landscape. For a short walk, stay in permitted areas on the lower slopes and pick a stretch you can retrace easily.' },
      { question: 'How far can I drive?', answer: 'Aim for the open approach to the foot of the hill. The El Huancar pin marks the sand itself. Ask in Abra Pampa about the gravel road and follow posted instructions when parking.' },
      { question: 'What should I check before going sandboarding?', answer: 'Visit Argentina recommends specialist equipment. Ask in Abra Pampa whether a local operator is available, whether a board is provided and where the activity takes place. Keep runs clear of people walking on the slope.' },
      { question: 'Why are they called singing sands?', answer: 'Jujuy’s guide handbook describes a humming sound when the sand moves. You may hear nothing on your visit. You can see the dune’s shape and colour from below.' },
      { question: 'What should I bring at this altitude?', answer: 'The Abra Pampa area is about 3,500 metres above sea level. Bring water, warm layers and sun protection. Climbing loose sand can be tiring, so walk at your pace and shorten the visit if needed.' },
      { question: 'What should I check if the weather changes?', answer: 'Check the national road authority’s report for Route 9 and ask in Abra Pampa about the final stretch. Postpone the visit if strong wind, poor visibility or rain affects the approach.' },
    ],
    nearby: 'Another Puna stop on Route 9',
    sources: 'Sources for planning a visit',
    tourismSource: 'Visit Argentina: sandboarding and equipment',
    provinceSource: 'Casa de Jujuy: Abra Pampa and El Huancar',
    roadSource: 'National road authority: road status',
  },
  zh: {
    name: '乌安卡尔沙丘',
    title: '阿布拉潘帕乌安卡尔沙丘｜步行、滑沙与入口',
    description: '查看阿布拉潘帕附近乌安卡尔沙丘的位置，了解山脚步行、滑沙安排和进场路线。',
    card: '查找阿布拉潘帕的乌安卡尔沙丘，规划山脚步行或滑沙。',
    home: '首页',
    languages: '语言',
    intro: '浅色沙丘沿着乌安卡尔山的岩坡向上延伸。从低处就能看到沙坡和普纳高原平原的对比。可以在山脚短走，也可以先在阿布拉潘帕询问如何安排滑沙。',
    photoAlt: '前景是乌安卡尔山的浅色沙坡，远处是普纳高原的平原和山岭',
    photoNote: '拍摄于 2019 年 11 月，已缩放',
    directions: '怎么到沙丘',
    approach: '乌安卡尔位于阿布拉潘帕以南几公里。沿 9 号国道到附近，再转入碎石路。地图点标出沙丘本身。开车前先在阿布拉潘帕确认哪条路可以到山脚。',
    map: '打开乌安卡尔沙丘地图',
    faq: '出行常见问题',
    questions: [
      { question: '不到山顶能看什么？', answer: '从山脚就能看见覆盖岩坡的浅色沙丘，以及开阔的普纳高原。只想短走的话，可留在低处允许步行的范围内，挑一段方便原路返回的路。' },
      { question: '车可以开到哪里？', answer: '请以通往山脚的开放入口为目的地。乌安卡尔的地图点标的是沙坡。出发前向阿布拉潘帕当地确认碎石路是否可走，停车依现场标识。' },
      { question: '想滑沙要先确认什么？', answer: '阿根廷国家旅游部门建议使用专用装备。请先问当地出行服务方在出行当天是否运营、是否提供滑沙板以及活动区域。滑行时避开步行访客。' },
      { question: '为什么有人说这里的沙会唱歌？', answer: '胡胡伊省导游手册记载，沙子移动时可能发出类似嗡鸣的声响。到访时未必能听见，但从低处就能辨认沙丘的形状和颜色。' },
      { question: '到这个海拔要带什么？', answer: '阿布拉潘帕一带海拔约 3,500 米。带水、保暖衣和防晒用品。爬松软的沙坡比较费力，放慢脚步，觉得吃力就缩短行程。' },
      { question: '天气变了，出发前查什么？', answer: '先查阿根廷国家公路部门发布的 9 号国道路况，再向阿布拉潘帕当地确认最后一段路。如果强风、低能见度或降雨影响进场，就改天再去。' },
    ],
    nearby: '9 号国道上的另一处普纳高原停靠点',
    sources: '出行信息来源',
    tourismSource: '阿根廷国家旅游部门｜滑沙及装备',
    provinceSource: '胡胡伊省｜阿布拉潘帕与乌安卡尔',
    roadSource: '阿根廷国家公路部门｜路况',
  },
  it: {
    name: 'Cerro El Huancar',
    title: 'Cerro El Huancar ad Abra Pampa: dune, accesso e sandboard',
    description: 'Trova le dune del Huancar vicino ad Abra Pampa e prepara una passeggiata o un’uscita di sandboard.',
    card: 'Trova le dune di Abra Pampa e organizza una passeggiata breve o un’uscita di sandboard.',
    home: 'Pagina iniziale',
    languages: 'Lingue',
    intro: 'Sul Cerro El Huancar le dune di sabbia chiara risalgono il pendio roccioso. Dalla parte bassa si vede il contrasto con la pianura della Puna. Puoi fare una breve passeggiata o chiedere ad Abra Pampa come organizzare un’uscita di sandboard.',
    photoAlt: 'Sabbia chiara del Cerro El Huancar in primo piano, con la pianura della Puna e le montagne sullo sfondo',
    photoNote: 'Foto di novembre 2019, ridimensionata',
    directions: 'Come arrivare alle dune',
    approach: 'Cerca El Huancar pochi chilometri a sud di Abra Pampa. La Ruta Nacional 9 porta in zona, poi si imbocca uno sterrato. La mappa indica le dune. Se guidi, verifica ad Abra Pampa quale accesso ai piedi del colle è aperto.',
    map: 'Apri la mappa di El Huancar',
    faq: 'Come organizzare la visita',
    questions: [
      { question: 'Che cosa vedo senza salire in cima?', answer: 'Dai piedi del colle si vedono la sabbia chiara sul pendio e il paesaggio della Puna. Per una passeggiata breve resta nelle aree consentite della parte bassa e scegli un tratto da cui puoi tornare facilmente.' },
      { question: 'Fin dove posso arrivare in auto?', answer: 'Punta all’accesso aperto ai piedi del colle. Il punto sulla mappa indica la sabbia. Chiedi ad Abra Pampa com’è lo sterrato e segui le indicazioni sul posto per parcheggiare.' },
      { question: 'Che cosa verifico se voglio fare sandboard?', answer: 'Visit Argentina raccomanda un’attrezzatura specifica. Verifica ad Abra Pampa la disponibilità di un operatore, se fornisce la tavola e dove si svolge l’attività. Lascia libera la zona di discesa quando passano persone a piedi.' },
      { question: 'Perché si parla di sabbia che canta?', answer: 'Il manuale delle guide di Jujuy descrive un ronzio quando la sabbia si muove. Potresti non sentirlo durante la visita. La forma e il colore della duna si vedono anche dal basso.' },
      { question: 'Che cosa porto a questa quota?', answer: 'La zona di Abra Pampa si trova a circa 3.500 metri. Porta acqua, abiti caldi e protezione solare. Salire sulla sabbia smossa è faticoso: segui il tuo ritmo e accorcia il percorso se necessario.' },
      { question: 'Che cosa controllo se cambia il tempo?', answer: 'Consulta il bollettino della viabilità nazionale per la Ruta 9 e verifica ad Abra Pampa l’ultimo tratto. Rimanda la visita se vento forte, scarsa visibilità o pioggia rendono difficile l’accesso.' },
    ],
    nearby: 'Un’altra tappa nella Puna lungo la Ruta 9',
    sources: 'Fonti per organizzare la visita',
    tourismSource: 'Visit Argentina: sandboard e attrezzatura',
    provinceSource: 'Casa de Jujuy: Abra Pampa e il Huancar',
    roadSource: 'Ente nazionale delle strade: viabilità',
  },
};
