import type { Locale } from '../i18n/config';

export const sagradoldSlug = 'iglesia-sagrado-corazon-de-jesus-libertador';
export const sagradoldPhoto = '/nearby/iglesia-sagrado-corazon-de-jesus-libertador.jpg';
export const sagradoldPhotoSource = 'https://commons.wikimedia.org/wiki/File:Main_catholic_church_in_Libertador_General_San_Mart%C3%ADn.JPG';
export const sagradoldMap = 'https://www.google.com/maps/place/Sacred+Heart+of+Jesus+Church/@-23.8147501,-64.7934092,786m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941ac19a26398279:0x88f08107b7a99714!8m2!3d-23.8147501!4d-64.7934092!16s%2Fg%2F1tdfpby0';
export const sagradoldDiocese = 'https://obispadodejujuy.org.ar/parroquias#sagrado-corazon-de-jesus-ramal';
export const sagradoldFootprint = 'https://mapcarta.com/es/W513207395';
export const sagradoldPhone = 'tel:+543886423263';

interface ParishCopy {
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
  footprintSource: string;
}

export const sagradoldCopy: Record<Locale, ParishCopy> = {
  es: {
    name: 'Iglesia del Sagrado Corazón de Jesús de Libertador',
    title: 'Sagrado Corazón de Jesús en Libertador General San Martín',
    description: 'Ubicá la iglesia frente a la plaza central de Libertador y consultá al Obispado por misas, secretaría y acceso al templo.',
    card: 'Encontrá la iglesia de calle Jujuy 350 y consultá los horarios de misa y la secretaría parroquial.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La iglesia del Sagrado Corazón de Jesús está en el centro de Libertador General San Martín, frente a la plaza San Martín. Su torre escalonada, coronada por una cruz, se distingue desde la calle Jujuy. El Obispado de Jujuy publica los horarios de misa y el contacto de la parroquia.',
    photoAlt: 'Fachada y torre escalonada de la iglesia del Sagrado Corazón de Jesús sobre calle Jujuy',
    photoNote: 'Foto de abril de 2012, redimensionada',
    directions: 'Cómo llegar a la iglesia',
    approach: 'La dirección que publica el Obispado es calle Jujuy 350, Libertador General San Martín, Jujuy. Desde la plaza central, cruzá la calle Jujuy hacia la torre con la cruz. El mapa señala el edificio de la iglesia.',
    map: 'Abrir el mapa de la iglesia',
    faq: 'Preguntas para organizar la visita',
    questions: [
      { question: '¿Cómo elijo la iglesia correcta en el mapa?', answer: 'Buscá Sagrado Corazón de Jesús en Libertador General San Martín, provincia de Jujuy, y comprobá que el punto esté sobre la calle Jujuy frente a la plaza San Martín. Hay parroquias con el mismo nombre en otras localidades.' },
      { question: '¿Hay misa los martes?', answer: 'El horario habitual publicado por el Obispado indica que el martes no hay misa. El sábado la primera figura a las 9:00. Revisá la ficha parroquial y confirmá con la secretaría si pensás asistir en una fecha especial.' },
      { question: '¿Puedo entrar fuera del horario de misa?', answer: 'La ficha del Obispado enumera horarios de misa y de secretaría. Consultá por teléfono cuándo es posible visitar el interior y acordá un momento tranquilo si querés ver el templo sin interrumpir una celebración.' },
      { question: '¿Cómo consulto por teléfono o en persona?', answer: 'El Obispado publica el teléfono (03886) 423263 y la atención habitual de secretaría de lunes a viernes, de 18:00 a 21:00. Si vas en un feriado, confirmá la atención antes de acercarte.' },
      { question: '¿Cómo confirmo si hay una entrada sin escalones?', answer: 'La foto histórica muestra escalones en la entrada principal. Si necesitás un acceso sin escalones, preguntá a la secretaría si hay otro ingreso disponible ese día y por qué calle se llega.' },
      { question: '¿Qué puedo ver si el templo está cerrado?', answer: 'Desde la vereda de enfrente se ven la torre escalonada, los ventanales de arco y la cruz. Podés continuar a pie por la plaza San Martín, justo enfrente.' },
    ],
    phone: 'Llamar a la secretaría parroquial',
    nearby: 'Otra parada en el centro de Libertador',
    sources: 'Fuentes para la visita',
    dioceseSource: 'Obispado de Jujuy: ficha parroquial, misas y secretaría',
    footprintSource: 'Mapa del edificio de la iglesia en la calle Jujuy',
  },
  en: {
    name: 'Sacred Heart of Jesus Church in Libertador',
    title: 'Sacred Heart of Jesus Church in Libertador General San Martín',
    description: 'Find the church across from Libertador’s central square and check with the diocese for Mass times, parish office hours and access.',
    card: 'Find the church at Jujuy 350 and check Mass times and parish office details.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Sacred Heart of Jesus Church stands across from San Martín Square in Libertador General San Martín. Its stepped tower and cross are easy to spot from Calle Jujuy. The Diocese of Jujuy publishes Mass times and parish contact details.',
    photoAlt: 'Façade and stepped tower of Sacred Heart of Jesus Church on Calle Jujuy',
    photoNote: 'Photographed in April 2012, resized',
    directions: 'Getting to the church',
    approach: 'The diocese lists the address as Calle Jujuy 350, Libertador General San Martín, Jujuy. From the central square, cross Calle Jujuy toward the tower with the cross. The pin identifies the church building.',
    map: 'Open the church location on the map',
    faq: 'Planning a visit',
    questions: [
      { question: 'How do I find the right church on the map?', answer: 'Search for Sacred Heart of Jesus Church in Libertador General San Martín, Jujuy. Confirm the pin is on Calle Jujuy opposite San Martín Square. Churches in other towns share the name.' },
      { question: 'Is there Mass on Tuesdays?', answer: 'The diocese’s regular schedule shows no Tuesday Mass. The first Saturday service is listed at 9 am. Check the parish listing and call the office for a special date.' },
      { question: 'Can I go inside outside Mass times?', answer: 'The diocese lists Mass times and parish office hours. Call to ask when the church interior is open and arrange a quieter time if you want to look inside without interrupting a service.' },
      { question: 'How can I reach the parish office?', answer: 'The diocese lists (03886) 423263 and regular office hours of 6–9 pm, Monday to Friday. If you are visiting on a public holiday, check before going to the office.' },
      { question: 'How can I check for step-free access?', answer: 'Steps at the main entrance appear in the historic photograph. If you need step-free access, ask the parish office whether another entrance is available on the day and how to reach it.' },
      { question: 'What can I see if the church is closed?', answer: 'From the opposite pavement you can see the stepped tower, tall arched windows and cross. Continue on foot into San Martín Square directly opposite the church.' },
    ],
    phone: 'Call the parish office',
    nearby: 'Another stop in central Libertador',
    sources: 'Visitor sources',
    dioceseSource: 'Diocese of Jujuy: parish listing, Mass and office hours',
    footprintSource: 'Map of the church building on Calle Jujuy',
  },
  zh: {
    name: '解放者圣马丁市耶稣圣心堂',
    title: '胡胡伊解放者圣马丁市耶稣圣心堂参观指南',
    description: '找到解放者圣马丁市中心广场对面的耶稣圣心堂，向胡胡伊教区查询弥撒、堂区办公室及入内参观信息。',
    card: '找到 Jujuy 街 350 号的耶稣圣心堂，查询弥撒时间和堂区联络方式。',
    home: '首页',
    languages: '语言',
    intro: '耶稣圣心堂位于解放者圣马丁市中心，正对圣马丁广场。从 Jujuy 街可以看到逐级收窄的塔楼和塔顶十字架。胡胡伊教区公布了弥撒安排与堂区联系方式。',
    photoAlt: 'Jujuy 街上的耶稣圣心堂正立面与逐级收窄的塔楼',
    photoNote: '拍摄于 2012 年 4 月，已缩放',
    directions: '如何抵达教堂',
    approach: '教区公布的地址是胡胡伊省解放者圣马丁市 Jujuy 街 350 号。从市中心广场跨过 Jujuy 街，朝有十字架的塔楼走。地图标记落在教堂建筑上。',
    map: '打开教堂地图',
    faq: '到访常见问题',
    questions: [
      { question: '怎样在地图上区分同名教堂？', answer: '搜索 Sagrado Corazón de Jesús，加上城市名 Libertador General San Martín 和省名 Jujuy。核对标记是否在圣马丁广场对面的 Jujuy 街。' },
      { question: '周二有弥撒吗？', answer: '教区公布的常规安排里，周二没有弥撒，周六首场列为 9:00。若要参加节日弥撒，请查看堂区条目并向办公室确认当天安排。' },
      { question: '弥撒以外的时间可以进去吗？', answer: '教区公布了弥撒和办公室时段。想安静参观内堂，可以提前打电话询问可入内的时间，避开正在举行的礼仪。' },
      { question: '怎样联系堂区办公室？', answer: '教区列出的电话是 (03886) 423263，办公室常规接待时间为周一至周五 18:00–21:00。遇到节假日请先确认当天是否接待。' },
      { question: '可以从无台阶的入口进入吗？', answer: '历史实照可见正门前有台阶。若需要无台阶通道，请先问堂区办公室当天是否另有入口，以及应从哪条街前往。' },
      { question: '教堂关门时还能看到什么？', answer: '从街对面可以看到塔楼、细长的拱窗和塔顶十字架。教堂正对圣马丁广场，可以接着在广场散步。' },
    ],
    phone: '致电堂区办公室',
    nearby: '解放者圣马丁市中心的另一处景点',
    sources: '到访信息来源',
    dioceseSource: '胡胡伊教区的堂区、弥撒与办公室信息',
    footprintSource: '查看 Jujuy 街上的教堂建筑地图',
  },
  it: {
    name: 'Chiesa del Sacro Cuore di Gesù a Libertador',
    title: 'Chiesa del Sacro Cuore di Gesù a Libertador General San Martín',
    description: 'Trova la chiesa di fronte alla piazza centrale di Libertador e consulta la diocesi per le messe, la segreteria e l’accesso.',
    card: 'Trova la chiesa in calle Jujuy 350 e consulta gli orari delle messe e della segreteria.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'La chiesa del Sacro Cuore di Gesù si affaccia su piazza San Martín, a Libertador General San Martín. Dalla calle Jujuy si riconoscono la torre a gradoni e la croce. La diocesi di Jujuy pubblica gli orari delle messe e i recapiti della parrocchia.',
    photoAlt: 'Facciata e torre a gradoni della chiesa del Sacro Cuore di Gesù in calle Jujuy',
    photoNote: 'Foto di aprile 2012, ridimensionata',
    directions: 'Come raggiungere la chiesa',
    approach: 'L’indirizzo pubblicato dalla diocesi è calle Jujuy 350, Libertador General San Martín, Jujuy. Dalla piazza centrale attraversa calle Jujuy in direzione della torre con la croce. Il segnaposto indica l’edificio della chiesa.',
    map: 'Apri la posizione della chiesa sulla mappa',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Come trovo la chiesa giusta sulla mappa?', answer: 'Cerca «Sagrado Corazón de Jesús» a Libertador General San Martín, in provincia di Jujuy. Verifica che il segnaposto sia sulla calle Jujuy, di fronte a piazza San Martín. Altre parrocchie portano lo stesso nome.' },
      { question: 'C’è la messa il martedì?', answer: 'L’orario ordinario pubblicato dalla diocesi non prevede messe il martedì. La prima del sabato è indicata alle 9:00. Per una data particolare, consulta la scheda e chiedi conferma in segreteria.' },
      { question: 'Posso entrare fuori dall’orario delle messe?', answer: 'La diocesi pubblica gli orari delle messe e della segreteria. Telefona per sapere quando si può visitare l’interno e concorda un momento tranquillo per non interrompere una celebrazione.' },
      { question: 'Come contatto la segreteria parrocchiale?', answer: 'La diocesi indica il numero (03886) 423263 e l’orario ordinario dal lunedì al venerdì, dalle 18:00 alle 21:00. Per i giorni festivi, verifica prima di recarti alla segreteria.' },
      { question: 'Come verifico se c’è un ingresso senza gradini?', answer: 'Nella foto storica si vedono gradini all’ingresso principale. Se ti serve un accesso senza gradini, chiedi alla segreteria se è disponibile un altro ingresso e come raggiungerlo.' },
      { question: 'Che cosa posso vedere se la chiesa è chiusa?', answer: 'Dal marciapiede di fronte si vedono la torre a gradoni, le alte finestre ad arco e la croce. Puoi proseguire a piedi nella piazza San Martín, proprio di fronte alla chiesa.' },
    ],
    phone: 'Chiama la segreteria parrocchiale',
    nearby: 'Un’altra tappa nel centro di Libertador',
    sources: 'Fonti per la visita',
    dioceseSource: 'Diocesi di Jujuy: parrocchia, messe e segreteria',
    footprintSource: 'Mappa dell’edificio della chiesa in calle Jujuy',
  },
};
