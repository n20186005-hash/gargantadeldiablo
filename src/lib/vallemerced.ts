import type { Locale } from '../i18n/config';

export const vallemercedSlug = 'iglesia-nuestra-senora-de-la-merced-valle-grande';
export const vallemercedPhoto = '/nearby/iglesia-nuestra-senora-de-la-merced-valle-grande.jpg';
export const vallemercedPhotoSource = 'https://commons.wikimedia.org/wiki/File:Iglesia_Nuestra_se%C3%B1ora_de_la_Merced,_Valle_Grande_Jujuy.jpg';
export const vallemercedMap = 'https://www.google.com/maps/place/Capilla+Nuestra+Se%C3%B1ora+De+La+Merced/@-23.4756651,-64.9470128,788m/data=!3m2!1e3!4b1!4m6!3m5!1s0x94052da98c1fc231:0x713698632f8e0e85!8m2!3d-23.4756651!4d-64.9470128!16s%2Fg%2F11gds0zk3l';
export const vallemercedPhone = 'tel:+543886650690';
export const vallemercedDiocese = 'https://obispadodejujuy.org.ar/parroquias';
export const vallemercedGuide = 'https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf#page=260';
export const vallemercedRoads = 'https://vialidad.jujuy.gob.ar/';
export const vallemercedCulture = 'https://culturayturismo.jujuy.gob.ar/2026/09/16/la-agenda-cultura-en-siete-dias-recorre-la-provincia-con-circo-teatro-musica-y-danza-en-jujuy/';
export const vallemercedRoute = 'https://sib.gob.ar/archivos/PLAN_GESTION_PN_CALILEGUA.pdf#page=86';

interface ChurchCopy {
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
  phone: string;
  nearby: string;
  sources: string;
  dioceseSource: string;
  guideSource: string;
  roadsSource: string;
  cultureSource: string;
  routeSource: string;
}

export const vallemercedCopy: Record<Locale, ChurchCopy> = {
  es: {
    name: 'Iglesia Nuestra Señora de la Merced de Valle Grande',
    title: 'Iglesia de la Merced de Valle Grande: cómo visitarla',
    description: 'Encontrá la iglesia de Valle Grande en el Pasaje Girón, consultá cuándo entrar y revisá la Ruta Provincial 83 antes del viaje.',
    card: 'La iglesia del Pasaje Girón, con horarios de la parroquia y acceso por la RP 83.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La Iglesia Nuestra Señora de la Merced está en Valle Grande, en las Yungas jujeñas. El manual provincial de turismo la fecha en 1840. La parroquia sigue en actividad. Para visitar el interior fuera de una celebración, consultá con la secretaría.',
    photoAlt: 'Fachada blanca y campanario de ladrillo de la iglesia de Valle Grande',
    photoNote: 'Foto del 14 de mayo de 2018, redimensionada',
    directions: 'Cómo encontrar la iglesia',
    approach: 'Desde el sur, la Ruta Provincial 83 pasa por el Parque Nacional Calilegua y sigue hacia Valle Grande. Dentro del pueblo, buscá Pasaje Girón sin número y abrí el marcador de la capilla para el último tramo.',
    map: 'Abrir la iglesia de Valle Grande en Google Maps',
    faq: 'Preguntas para preparar la visita',
    questions: [
      { question: '¿Cuándo hay misa o celebración?', answer: 'El Obispado lista misa de martes a sábado a las 19:00. Para el domingo publica celebraciones de la Palabra a las 10:00 y 19:00, con confirmación previa con la comunidad.' },
      { question: '¿Cómo coordino una visita fuera de misa?', answer: 'Llamá antes de viajar. El directorio diocesano indica atención de secretaría de martes a domingo de 9:00 a 12:00 y de 16:00 a 18:30. Pedí confirmación del acceso al interior para tu fecha.' },
      { question: '¿Qué puedo ver si el interior está cerrado?', answer: 'Desde el acceso podés distinguir la fachada blanca y el campanario de ladrillo que aparecen en la foto. Dejá libre la entrada si coincide con la llegada de la comunidad.' },
      { question: '¿Qué tramo de ruta conviene verificar antes de salir?', answer: 'Si venís desde Libertador General San Martín, revisá los avisos de Vialidad para la RP 83 hacia San Francisco y Valle Grande. Confirmá el estado del tramo para el mismo día, sobre todo si ha llovido.' },
      { question: '¿Hay conciertos en este templo?', answer: 'La provincia anunció un concierto de Capillas Musicales en esta iglesia en septiembre de 2026. Si buscás otra función, consultá la agenda cultural para confirmar fecha, hora y sede.' },
      { question: '¿Es la iglesia que figura con el mismo nombre en La Mendieta?', answer: 'La guía es para la capilla del Pasaje Girón en Valle Grande. Hay otra parroquia de la Merced en La Mendieta. Al buscar indicaciones, verificá que el destino indique Valle Grande.' },
    ],
    phone: 'Llamar a la parroquia de Valle Grande',
    nearby: 'Otra parada sobre la RP 83',
    sources: 'Fuentes para la visita',
    dioceseSource: 'Obispado de Jujuy: parroquia, horarios y contacto',
    guideSource: 'Turismo de Jujuy: ficha histórica de Valle Grande',
    roadsSource: 'Vialidad Provincial: avisos de ruta',
    cultureSource: 'Ministerio de Cultura y Turismo: Capillas Musicales en Valle Grande',
    routeSource: 'Parques Nacionales: trazado de la RP 83',
  },
  en: {
    name: 'Our Lady of Mercy Church, Valle Grande',
    title: 'Our Lady of Mercy Church, Valle Grande: visitor guide',
    description: 'Find the church on Pasaje Girón, check when you can visit inside, and look up Provincial Route 83 before travelling.',
    card: 'The church on Pasaje Girón, with parish hours and directions from Provincial Route 83.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Our Lady of Mercy Church stands in Valle Grande in the Jujuy Yungas. The provincial tourism guide dates it to 1840. It remains an active parish. Ask the parish office about visiting inside outside service times.',
    photoAlt: 'White church front and brick bell tower in Valle Grande',
    photoNote: 'Photographed on 14 May 2018, resized',
    directions: 'Finding the church',
    approach: 'From the south, Provincial Route 83 passes through Calilegua National Park and continues toward Valle Grande. In the village, look for Pasaje Girón, where the church has no street number, and use the chapel’s map pin for the last stretch.',
    map: 'Open the Valle Grande church in Google Maps',
    faq: 'Planning your visit',
    questions: [
      { question: 'When are Mass and other services held?', answer: 'The diocese lists Mass at 7 pm from Tuesday to Saturday. On Sundays it lists celebrations of the Word at 10 am and 7 pm and asks visitors to confirm with the community first.' },
      { question: 'How can I arrange a visit outside Mass?', answer: 'Call before travelling. The diocesan directory lists parish office hours from Tuesday to Sunday, 9 am to noon and 4 to 6:30 pm. Ask whether you can go inside on your date.' },
      { question: 'What can I see if the church is closed?', answer: 'From the approach you can see the white front and brick bell tower shown in the photo. Keep the entrance clear if parishioners are arriving.' },
      { question: 'Which road section should I check first?', answer: 'If you are coming from Libertador General San Martín, check the provincial road notices for Route 83 toward San Francisco and Valle Grande. Confirm the condition of that section on the day, especially after rain.' },
      { question: 'Does the church host concerts?', answer: 'The province announced a Capillas Musicales concert at this church in September 2026. For another performance, check the cultural calendar for the date, time and venue.' },
      { question: 'Is this the same church as the one in La Mendieta?', answer: 'This chapel is on Pasaje Girón in Valle Grande. La Mendieta has a different Our Lady of Mercy parish. Check that your directions show Valle Grande as the destination.' },
    ],
    phone: 'Call the Valle Grande parish',
    nearby: 'Another stop on Provincial Route 83',
    sources: 'Visitor sources',
    dioceseSource: 'Diocese of Jujuy: parish services and contact details',
    guideSource: 'Jujuy Tourism: Valle Grande heritage entry',
    roadsSource: 'Provincial Highway Authority: road notices',
    cultureSource: 'Ministry of Culture and Tourism: Capillas Musicales in Valle Grande',
    routeSource: 'National Parks: Provincial Route 83',
  },
  zh: {
    name: '巴耶格兰德慈悲圣母教堂',
    title: '巴耶格兰德慈悲圣母教堂｜位置与参观',
    description: '查找 Pasaje Girón 的慈悲圣母教堂，了解礼仪和入内查询方式，出发前确认 83 号省道路况。',
    card: 'Pasaje Girón 的圣母教堂，可查堂区礼仪时间及 83 号省道入口路线。',
    home: '首页',
    languages: '切换语言',
    intro: '慈悲圣母教堂位于胡胡伊云雾林山区的巴耶格兰德。省旅游手册记载教堂始于 1840 年，堂区至今仍有礼仪活动。想在礼仪之外入内，请先向堂区秘书处确认。',
    photoAlt: '巴耶格兰德慈悲圣母教堂的白色正面和砖砌钟楼',
    photoNote: '摄于 2018 年 5 月 14 日，已调整尺寸',
    directions: '怎么找到教堂',
    approach: '从南边出发，83 号省道穿过卡利莱瓜国家公园后继续通往巴耶格兰德。到镇上后找 Pasaje Girón，教堂没有门牌号，最后一段可以用下方专属定位。',
    map: '在 Google 地图中打开教堂位置',
    faq: '参观前常见问题',
    questions: [
      { question: '弥撒和其他礼仪分别是什么时候？', answer: '教区目录列出周二至周六 19:00 的弥撒，以及周日 10:00 和 19:00 的圣道礼。周日安排请先向当地堂区确认。' },
      { question: '想在弥撒以外入内，怎么确认？', answer: '出发前可致电堂区。教区目录列出的秘书处办公时间为周二至周日 9:00–12:00 和 16:00–18:30。通话时请问到访当天是否可入内。' },
      { question: '如果教堂没开门，外面能看到什么？', answer: '从入口附近可以辨认照片中的白色正面与砖砌钟楼。如果碰到当地会众到场，请让出入口。' },
      { question: '从南面开车，出发前要查哪段路？', answer: '从利伯塔多尔-赫内拉尔圣马丁出发，查省公路部门关于 83 号省道往圣弗朗西斯科和巴耶格兰德方向的公告。尤其在下雨后，请以出发当天的通行信息为准。' },
      { question: '教堂会举办音乐会吗？', answer: '省文化部门曾公布 2026 年 9 月在此举行「Capillas Musicales」音乐会。想看其他场次，请在当期文化日历核对日期、时间和地点。' },
      { question: '这是 La Mendieta 那座同名教堂吗？', answer: '本页对应巴耶格兰德 Pasaje Girón 的教堂。La Mendieta 也有一座同名堂区。导航时请确认目的地是 Valle Grande。' },
    ],
    phone: '致电巴耶格兰德堂区',
    nearby: '83 号省道上的另一站',
    sources: '参观资料',
    dioceseSource: '胡胡伊教区的堂区、礼仪时间及联系方式',
    guideSource: '胡胡伊省旅游手册的巴耶格兰德条目',
    roadsSource: '省公路部门的通行公告',
    cultureSource: '省文化与旅游厅的巴耶格兰德音乐会公告',
    routeSource: '国家公园管理部门的 83 号省道路网资料',
  },
  it: {
    name: 'Chiesa di Nostra Signora della Mercede a Valle Grande',
    title: 'Chiesa della Mercede a Valle Grande: guida alla visita',
    description: 'Trova la chiesa in Pasaje Girón, chiedi quando puoi entrare e controlla la strada provinciale 83 prima di partire.',
    card: 'La chiesa di Pasaje Girón, con orari della parrocchia e accesso dalla strada provinciale 83.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'La chiesa di Nostra Signora della Mercede sorge a Valle Grande, nelle Yungas di Jujuy. Il manuale turistico provinciale la fa risalire al 1840. La parrocchia è attiva. Per entrare al di fuori delle funzioni, chiedi alla segreteria.',
    photoAlt: 'Facciata bianca e campanile in mattoni della chiesa di Valle Grande',
    photoNote: 'Scatto del 14 maggio 2018, ridimensionato',
    directions: 'Come trovare la chiesa',
    approach: 'Da sud, la strada provinciale 83 attraversa il Parco nazionale Calilegua e prosegue verso Valle Grande. In paese cerca Pasaje Girón, senza numero civico, e usa il segnaposto della cappella per l’ultimo tratto.',
    map: 'Apri la chiesa di Valle Grande in Google Maps',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Quando si tengono le messe e le altre funzioni?', answer: 'La diocesi indica la messa alle 19:00 da martedì a sabato. Per la domenica riporta celebrazioni della Parola alle 10:00 e alle 19:00, da confermare prima con la comunità.' },
      { question: 'Come posso entrare fuori dall’orario della messa?', answer: 'Telefona prima di partire. L’elenco diocesano indica la segreteria aperta da martedì a domenica, dalle 9:00 alle 12:00 e dalle 16:00 alle 18:30. Chiedi se puoi entrare il giorno della visita.' },
      { question: 'Che cosa posso vedere se la chiesa è chiusa?', answer: 'Dall’accesso puoi riconoscere la facciata bianca e il campanile in mattoni che appaiono nella foto. Lascia libero l’ingresso se stanno arrivando i fedeli.' },
      { question: 'Quale tratto stradale devo controllare prima di partire?', answer: 'Se vieni da Libertador General San Martín, consulta gli avvisi della viabilità provinciale per la strada 83 verso San Francisco e Valle Grande. Controlla la percorribilità il giorno stesso, soprattutto dopo la pioggia.' },
      { question: 'La chiesa ospita concerti?', answer: 'La Provincia ha annunciato un concerto di Capillas Musicales in questa chiesa nel settembre 2026. Per un altro appuntamento, verifica data, orario e sede nel calendario culturale.' },
      { question: 'È la stessa chiesa che si trova a La Mendieta?', answer: 'Questa cappella è in Pasaje Girón a Valle Grande. A La Mendieta si trova un’altra parrocchia della Mercede. Controlla che le indicazioni riportino Valle Grande come destinazione.' },
    ],
    phone: 'Chiama la parrocchia di Valle Grande',
    nearby: 'Un’altra tappa lungo la strada provinciale 83',
    sources: 'Fonti per la visita',
    dioceseSource: 'Diocesi di Jujuy: parrocchia, orari e contatti',
    guideSource: 'Turismo di Jujuy: scheda storica di Valle Grande',
    roadsSource: 'Viabilità provinciale: avvisi stradali',
    cultureSource: 'Ministero della Cultura e del Turismo: Capillas Musicales a Valle Grande',
    routeSource: 'Parchi nazionali: percorso della strada provinciale 83',
  },
};
