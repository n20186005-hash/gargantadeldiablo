import type { Locale } from '../i18n/config';

export const yrigoyenSlug = 'plaza-hipolito-yrigoyen-jujuy';
export const yrigoyenPhoto = '/nearby/plaza-hipolito-yrigoyen-jujuy.jpg';
export const yrigoyenPhotoSource = 'https://commons.wikimedia.org/wiki/File:Los_leones_de_Lola_Mora.jpg';
export const yrigoyenTour = 'https://turismo.sansalvadordejujuy.gob.ar/recorridos-free-tour/';
export const yrigoyenBooking = 'https://forms.gle/rK5Fwc2RAyUeXkZF8';
export const yrigoyenWorks = 'https://www.sansalvadordejujuy.gob.ar/mejoras-en-el-equipamiento-en-la-plaza-hipolito-yrigoyen/';
export const yrigoyenReplicas = 'https://prensa.jujuy.gob.ar/ciudad-nieva-tiene-sus-leones-n121408';
export const yrigoyenMuseum = 'https://cclm.jujuy.gob.ar/';
export const yrigoyenFair = 'https://turismo.sansalvadordejujuy.gob.ar/arte-y-cultura-ferias-y-festivales-artisticos/';
export const yrigoyenTransit = 'https://turismo.sansalvadordejujuy.gob.ar/asistencia-y-datos-generales/';
export const yrigoyenMap = 'https://www.google.com/maps/place/Hip%C3%B3lito+Yrigoyen+Plaza/@-24.1865809,-65.3165645,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b0f3dc6b139a7:0xe93fff2d15325092!8m2!3d-24.1865809!4d-65.3165645!16s%2Fg%2F11c3k68r9z';

interface YrigoyenCopy {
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
  nearby: string;
  sources: string;
  tourSource: string;
  worksSource: string;
  replicasSource: string;
  museumSource: string;
  fairSource: string;
  transitSource: string;
}

export const yrigoyenCopy: Record<Locale, YrigoyenCopy> = {
  es: {
    name: 'Plaza Hipólito Yrigoyen, Ciudad de Nieva',
    title: 'Plaza Hipólito Yrigoyen de Jujuy | Los Leones y visita guiada',
    description: 'Ubicá la Plaza de los Leones en Ciudad de Nieva, conocé la historia de sus esculturas y consultá el paseo municipal y la feria.',
    card: 'Encontrá la Plaza de los Leones y el punto de encuentro del paseo por Ciudad de Nieva.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La plaza Hipólito Yrigoyen es un espacio público del barrio Ciudad de Nieva. Las figuras de los leones que la identifican volvieron a su fuente en 2025 en forma de réplicas.',
    photoAlt: 'Los leones originales de Lola Mora sobre el pedestal de la fuente de Plaza Hipólito Yrigoyen, antes de su traslado',
    photoNote: 'foto de abril de 2025, anterior al traslado de los originales, redimensionada',
    directions: 'Cómo encontrar la plaza',
    approach: 'Buscá Plaza Hipólito Yrigoyen sobre calle Libertad, en Ciudad de Nieva. El mismo lugar se conoce como Plaza de los Leones. El mapa marca esa plaza de San Salvador de Jujuy.',
    map: 'Ver la Plaza de los Leones de Ciudad de Nieva en Google Maps',
    faq: 'Preguntas para organizar el paseo',
    questions: [
      { question: '¿Qué leones se ven hoy en la plaza?', answer: 'En la fuente vas a encontrar las réplicas instaladas en 2025. Mirá el conjunto desde dos lados para distinguir los dos leones sobre el pedestal. La foto muestra el lugar antes del traslado de las esculturas originales.' },
      { question: '¿Dónde puedo ver las esculturas originales?', answer: 'Los originales de Lola Mora se trasladaron al Centro Cultural Lola Mora, en Víctor Hugo 51, Alto La Viña. Si también querés verlos, consultá en ese centro los horarios y las entradas de tu fecha.' },
      { question: '¿A qué hora sale el paseo guiado por Ciudad de Nieva?', answer: 'El formulario municipal indica domingos a las 17. El grupo se reúne en el puesto de Turismo de esta plaza. Pedí lugar y esperá la confirmación con las indicaciones antes de ir.' },
      { question: '¿Cómo confirmo cuándo funciona la feria de la plaza?', answer: 'Turismo municipal identifica Las Manos Hacen como la feria de emprendedores de esta plaza. Consultá la ficha oficial y comprobá que haya feria en tu fecha antes de salir, sobre todo si tu visita coincide con un feriado.' },
      { question: '¿Hay dónde sentarse cerca de la fuente?', answer: 'La municipalidad renovó los bancos y la iluminación de la fuente. Si querés hacer una pausa en el paseo por el barrio, buscá los bancos junto a los senderos de la plaza. El funcionamiento de los chorros y las luces puede variar.' },
      { question: '¿Qué necesito si voy en colectivo urbano?', answer: 'Para los colectivos urbanos la ciudad indica usar tarjeta SUBE. Usá la plaza de calle Libertad como destino y comprobá el recorrido de ida y la parada de vuelta para la fecha en que vas.' },
    ],
    booking: 'Reservar el paseo municipal por Ciudad de Nieva',
    nearby: 'Otro paseo en San Salvador de Jujuy',
    sources: 'Información oficial para la visita',
    tourSource: 'Turismo municipal · Paseo por Ciudad de Nieva',
    worksSource: 'Municipalidad · Bancos, fuente e iluminación',
    replicasSource: 'Provincia · Reinstalación de los leones',
    museumSource: 'Centro Cultural Lola Mora · Originales y entradas',
    fairSource: 'Turismo municipal · Feria Las Manos Hacen',
    transitSource: 'Turismo municipal · Transporte urbano',
  },
  en: {
    name: 'Hipólito Yrigoyen Square, Ciudad de Nieva',
    title: 'Hipólito Yrigoyen Square, Jujuy | The Lions and city tour',
    description: 'Find the Lions Square in Ciudad de Nieva, learn where to see Lola Mora’s originals, and check the city tour and local market.',
    card: 'Find the Lions Square and the meeting point for the Ciudad de Nieva walk.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Hipólito Yrigoyen Square is a public space in the Ciudad de Nieva neighbourhood. Replicas of the lions that give the square its nickname returned to its fountain in 2025.',
    photoAlt: 'Lola Mora’s original lions on the fountain pedestal in Hipólito Yrigoyen Square before they were moved',
    photoNote: 'photo taken in April 2025 before the originals moved, resized',
    directions: 'Finding the square',
    approach: 'Look for Plaza Hipólito Yrigoyen on Libertad in Ciudad de Nieva. The same place is locally called Plaza de los Leones. The pin marks the square in San Salvador de Jujuy.',
    map: 'Find Hipólito Yrigoyen Square in Ciudad de Nieva on Google Maps',
    faq: 'Questions to plan your visit',
    questions: [
      { question: 'Which lions are on display in the square today?', answer: 'The fountain has the replicas installed in 2025. Look at the sculpture from two sides to see both lions on the pedestal. The photograph shows the square before the original sculptures were moved.' },
      { question: 'Where can I see the original sculptures?', answer: 'Lola Mora’s originals were moved to the Centro Cultural Lola Mora at Víctor Hugo 51, Alto La Viña. If you are visiting both sites, check the centre’s hours and tickets for your date.' },
      { question: 'When does the Ciudad de Nieva walking tour leave?', answer: 'The city booking form lists Sunday departures at 5 pm. Meet at the tourism stand in this square. Request a place through the form and wait for the confirmation and meeting instructions.' },
      { question: 'How do I check when the square’s market is on?', answer: 'The city lists Las Manos Hacen as the local makers’ market in this square. Check the official listing for your date before setting out, particularly if you are visiting on a public holiday.' },
      { question: 'Is there somewhere to sit by the fountain?', answer: 'The city renewed the benches and the fountain lighting. If you need a break on your walk around the neighbourhood, look for benches along the square’s paths. The jets and lights may operate at different times.' },
      { question: 'What do I need to take a city bus there?', answer: 'The city advises using the SUBE card for urban buses. Set the square on Libertad as your destination and confirm the outbound route and return stop for your day of travel.' },
    ],
    booking: 'Book the city’s Ciudad de Nieva walk',
    nearby: 'Another walk in San Salvador de Jujuy',
    sources: 'Official visitor information',
    tourSource: 'City tourism · Ciudad de Nieva walk',
    worksSource: 'City government · Benches, fountain and lighting',
    replicasSource: 'Jujuy Province · Return of the lions',
    museumSource: 'Centro Cultural Lola Mora · Original works and tickets',
    fairSource: 'City tourism · Las Manos Hacen market',
    transitSource: 'City tourism · Urban transport',
  },
  zh: {
    name: '涅瓦区伊里戈延广场',
    title: '胡胡伊伊里戈延广场｜狮子雕塑、导览和市集',
    description: '查看胡胡伊省会涅瓦区狮子广场的位置，了解洛拉·莫拉雕塑原作的去处，并查询导览和市集。',
    card: '找准涅瓦区的狮子广场和街区徒步导览集合点。',
    home: '首页',
    languages: '语言',
    intro: '伊里戈延广场是圣萨尔瓦多德胡胡伊涅瓦区的一处公共广场。以狮子闻名的喷泉在 2025 年重新装上了这组雕塑的复制品。',
    photoAlt: '迁移前的洛拉·莫拉双狮原作，位于伊里戈延广场喷泉的底座上',
    photoNote: '摄于 2025 年 4 月，原作迁移前，已调整尺寸',
    directions: '如何找到狮子广场',
    approach: '在涅瓦区（Ciudad de Nieva）的 Libertad 街找伊里戈延广场（Plaza Hipólito Yrigoyen），当地也叫它狮子广场（Plaza de los Leones）。地图标记指向这座广场。',
    map: '在 Google 地图上查看涅瓦区伊里戈延广场',
    faq: '行前常见问题',
    questions: [
      { question: '现在广场上看到的是哪组狮子？', answer: '喷泉里是 2025 年安装的复制品。可以从底座两侧观察两头狮子。这张实照拍摄于原作迁走之前。' },
      { question: '洛拉·莫拉的原作现在在哪里？', answer: '原作已搬到 Alto La Viña 的洛拉·莫拉文化中心，地址是 Víctor Hugo 51 号。如果打算两处都去，请先在文化中心官网核对当天的时段和门票。' },
      { question: '涅瓦区徒步导览何时出发？', answer: '市政府表单列出周日 17:00，从广场上的旅游咨询点集合。请先预约并等候确认，再按通知前往。' },
      { question: '怎么查广场市集当天是否举办？', answer: '市旅游局把 Las Manos Hacen 列为这座广场的手作市集。出发前先查市旅游局的官方资料，确认到访当天有市集，节假日尤其值得核实。' },
      { question: '喷泉旁边有地方坐吗？', answer: '市政府翻修时更换了长椅，也更新了喷泉照明。逛街区途中如果想休息，可沿广场步道找座位。水柱和灯光会随实际运行安排而变化。' },
      { question: '搭市区公交过去要准备什么？', answer: '市旅游局提示乘市区公交使用 SUBE 卡。规划路线时把 Libertad 街上的广场设为目的地，并提前核对去程路线和返程上车点。' },
    ],
    booking: '预约市政府涅瓦区徒步导览',
    nearby: '胡胡伊省会的另一处散步地点',
    sources: '官方参观资料',
    tourSource: '市旅游局 · 涅瓦区徒步导览',
    worksSource: '市政府 · 长椅、喷泉和照明',
    replicasSource: '胡胡伊省政府 · 双狮复制品就位',
    museumSource: '洛拉·莫拉文化中心 · 原作与门票',
    fairSource: '市旅游局 · Las Manos Hacen 手作市集',
    transitSource: '市旅游局 · 市区交通',
  },
  it: {
    name: 'Plaza Hipólito Yrigoyen, Ciudad de Nieva',
    title: 'Plaza Hipólito Yrigoyen a Jujuy | I leoni e la visita guidata',
    description: 'Trova la piazza dei leoni a Ciudad de Nieva, scopri dove vedere gli originali di Lola Mora e informati su visite e mercatino.',
    card: 'Trova la piazza dei leoni e il punto di ritrovo della passeggiata a Ciudad de Nieva.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Plaza Hipólito Yrigoyen è uno spazio pubblico del quartiere Ciudad de Nieva. Nel 2025 sono tornati nella fontana i leoni che danno alla piazza il suo soprannome, sotto forma di repliche.',
    photoAlt: 'I leoni originali di Lola Mora sul piedistallo della fontana di Plaza Hipólito Yrigoyen prima del trasferimento',
    photoNote: 'foto di aprile 2025, prima del trasferimento degli originali, ridimensionata',
    directions: 'Come trovare la piazza',
    approach: 'Cerca Plaza Hipólito Yrigoyen in via Libertad, a Ciudad de Nieva. È conosciuta anche come Plaza de los Leones. La mappa indica la piazza di San Salvador de Jujuy.',
    map: 'Vedi Plaza Hipólito Yrigoyen a Ciudad de Nieva su Google Maps',
    faq: 'Domande per organizzare la visita',
    questions: [
      { question: 'Quali leoni si vedono oggi in piazza?', answer: 'Nella fontana si trovano le repliche installate nel 2025. Osserva il piedistallo da due lati per distinguere entrambi i leoni. La foto mostra la piazza prima del trasferimento degli originali.' },
      { question: 'Dove si vedono le sculture originali?', answer: 'Gli originali di Lola Mora sono stati trasferiti al Centro Cultural Lola Mora, in Víctor Hugo 51, ad Alto La Viña. Se vuoi visitare entrambe le sedi, verifica gli orari e i biglietti del centro per la tua data.' },
      { question: 'Quando parte la passeggiata guidata di Ciudad de Nieva?', answer: 'Il modulo comunale indica partenze la domenica alle 17. Il ritrovo è al punto informazioni turistiche della piazza. Chiedi un posto e aspetta la conferma con le indicazioni.' },
      { question: 'Come faccio a sapere quando c’è il mercatino?', answer: 'L’ufficio turistico indica Las Manos Hacen come il mercatino di artigiani e produttori di questa piazza. Consulta la scheda ufficiale per la data che ti interessa, soprattutto nei giorni festivi.' },
      { question: 'Ci sono posti a sedere vicino alla fontana?', answer: 'Il Comune ha rinnovato le panchine e l’illuminazione della fontana. Per una pausa durante la passeggiata, cerca le panchine lungo i vialetti. I getti d’acqua e le luci possono funzionare in orari diversi.' },
      { question: 'Che cosa serve per arrivare in autobus?', answer: 'Per gli autobus urbani, il Comune indica la tessera SUBE. Imposta come destinazione la piazza in via Libertad e verifica il percorso di andata e la fermata per il ritorno.' },
    ],
    booking: 'Prenota la passeggiata comunale a Ciudad de Nieva',
    nearby: 'Un’altra passeggiata a San Salvador de Jujuy',
    sources: 'Informazioni ufficiali per la visita',
    tourSource: 'Ufficio turistico comunale · Passeggiata a Ciudad de Nieva',
    worksSource: 'Comune · Panchine, fontana e illuminazione',
    replicasSource: 'Provincia di Jujuy · Ritorno dei leoni',
    museumSource: 'Centro Cultural Lola Mora · Originali e biglietti',
    fairSource: 'Ufficio turistico comunale · Mercatino Las Manos Hacen',
    transitSource: 'Ufficio turistico comunale · Trasporto urbano',
  },
};
