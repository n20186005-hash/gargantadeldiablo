import type { Locale } from '../i18n/config';

export const candelariaSlug = 'capilla-nuestra-senora-de-la-candelaria-maimara';
export const candelariaPhoto = '/nearby/capilla-nuestra-senora-de-la-candelaria-maimara.jpg';
export const candelariaPhotoSource = 'https://commons.wikimedia.org/wiki/File:Iglesia_de_Maimar%C3%A1_(18893450463).jpg';
export const candelariaMap = 'https://www.google.com/maps/place/Church+of+Our+Lady+of+Candelaria/@-23.6243418,-65.4091913,787m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b34ea39bde065:0x619ffc1c6bf02002!8m2!3d-23.6243418!4d-65.4091913!16s%2Fg%2F1td4wc2d';
export const candelariaOfficial = 'https://www.turismomaimara.com.ar/capilla-nuestra-senora-de-la-candelaria';
export const candelariaProvince = 'https://culturayturismo.jujuy.gob.ar/2025/03/21/maimara-recibe-el-ciclo-capillas-musicales/';

interface CandelariaCopy {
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
  province: string;
  visit: string;
  entry: string;
  courtesy: string;
  official: string;
  history: string;
  historyText: string;
}

export const candelariaCopy: Record<Locale, CandelariaCopy> = {
  es: {
    name: 'Capilla Nuestra Señora de la Candelaria de Maimará',
    title: 'Capilla de la Candelaria en Maimará | Cómo visitarla',
    description: 'Encontrá la Capilla de la Candelaria frente a la plaza de Maimará y consultá cómo confirmar el acceso al interior.',
    card: 'Ubicá la capilla de Maimará y averiguá cómo confirmar el acceso al interior.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'La Capilla Nuestra Señora de la Candelaria se levanta frente a la plaza principal de Maimará, en la Quebrada de Humahuaca. Desde la calle se ven el pórtico, el campanario y el patio cercado.',
    photoAlt: 'Pórtico y campanario de la capilla de Maimará vistos a través de la reja',
    imageChange: 'imagen redimensionada',
    directions: 'Dónde queda',
    approach: 'Buscá la capilla sobre la calle San Martín, frente a la plaza General San Martín de Maimará. Para llegar desde la Ruta Nacional 9, entrá al pueblo y dirigite a la plaza.',
    map: 'Ver la capilla en el mapa',
    province: 'Ubicación publicada por Cultura y Turismo de Jujuy',
    visit: 'Cómo visitar el interior',
    entry: 'Si querés entrar, consultá antes con Turismo Maimará si la capilla estará abierta el día de tu visita. La ficha municipal incluye el WhatsApp de la oficina de turismo.',
    courtesy: 'Si hay un oficio religioso, respetá las indicaciones del templo y consultá antes de sacar fotos en el interior.',
    official: 'Ficha de la capilla y contacto de Turismo Maimará',
    history: 'Qué ver si está abierta',
    historyText: 'La capilla se inauguró en 1900, después de dos décadas de trabajo con aportes de los vecinos. Si podés entrar, fijate en el altar mayor de madera tallada en Potosí y en la imagen de la Virgen de la Candelaria, patrona del pueblo.',
  },
  en: {
    name: 'Our Lady of Candelaria Chapel, Maimará',
    title: 'Our Lady of Candelaria Chapel in Maimará | Visiting Guide',
    description: 'Find Our Lady of Candelaria Chapel across from Maimará’s main square and learn how to check whether you can go inside.',
    card: 'Find the chapel by Maimará’s main square and check how to visit the interior.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Our Lady of Candelaria Chapel stands opposite the main square in Maimará, in the Quebrada de Humahuaca. You can see its porch, bell tower and enclosed courtyard from the street.',
    photoAlt: 'Porch and bell tower of the Maimará chapel seen through the iron fence',
    imageChange: 'resized image',
    directions: 'Where to find it',
    approach: 'The chapel is on Calle San Martín, across from Plaza General San Martín in Maimará. From National Route 9, head into town and make for the square.',
    map: 'Find the chapel on the map',
    province: 'Location from the Jujuy Ministry of Culture and Tourism',
    visit: 'Visiting the interior',
    entry: 'If you want to go inside, ask Maimará Tourism ahead of time whether the chapel will be open on your chosen day. The local tourism office’s WhatsApp number is on the official chapel page.',
    courtesy: 'If a service is in progress, follow any instructions at the chapel. Ask before taking photographs inside.',
    official: 'Official chapel page and Maimará Tourism contact',
    history: 'What to look for inside',
    historyText: 'The chapel opened in 1900 after two decades of work supported by local residents. If you can go inside, look for the main wooden altar carved in Potosí and the image of Our Lady of Candelaria, the town’s patron saint.',
  },
  zh: {
    name: '迈马拉圣母礼拜堂',
    title: '迈马拉圣母礼拜堂 | 地图与参观方式',
    description: '查找迈马拉圣母礼拜堂的位置、当地旅游办公室联系方式，以及如何确认能否入内参观。',
    card: '查找迈马拉主广场对面的礼拜堂，了解如何确认入内参观。',
    home: '首页',
    languages: '语言',
    intro: '迈马拉圣母礼拜堂（Capilla Nuestra Señora de la Candelaria）位于乌马瓦卡山谷的迈马拉镇。从街上可以看到门廊、钟楼和围栏内的庭院。',
    photoAlt: '从铁栏外望向迈马拉礼拜堂的门廊和钟楼',
    imageChange: '图片已缩放',
    directions: '礼拜堂在哪里',
    approach: '礼拜堂在圣马丁街（Calle San Martín），正对迈马拉的圣马丁将军广场（Plaza General San Martín）。从 9 号国道进镇后，往主广场走即可。',
    map: '在地图上查看礼拜堂',
    province: '胡胡伊省文化与旅游部门公布的地点',
    visit: '如何入内参观',
    entry: '如果想入内，出发前可向迈马拉旅游办公室确认当日是否开放。市镇旅游网站的礼拜堂页面列有该办公室的 WhatsApp 联系方式。',
    courtesy: '遇到宗教仪式时请遵从现场指引。入内拍照前先征询许可。',
    official: '官方礼拜堂介绍与旅游办公室联系方式',
    history: '开放时可以看什么',
    historyText: '礼拜堂由当地居民出资出力兴建，历时约二十年，于 1900 年启用。若能入内，可留意在波托西雕刻的木制主祭坛，以及供奉当地守护圣母的圣像。',
  },
  it: {
    name: 'Cappella della Madonna della Candelaria a Maimará',
    title: 'Cappella della Candelaria a Maimará | Come visitarla',
    description: 'Trova la cappella davanti alla piazza principale di Maimará e scopri come verificare se è possibile visitare l’interno.',
    card: 'Trova la cappella di fronte alla piazza di Maimará e informati sulla visita all’interno.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'La cappella della Madonna della Candelaria si affaccia sulla piazza principale di Maimará, nella Quebrada de Humahuaca. Dalla strada si vedono il portico, il campanile e il cortile recintato.',
    photoAlt: 'Il portico e il campanile della cappella di Maimará visti attraverso la cancellata',
    imageChange: 'immagine ridimensionata',
    directions: 'Dove si trova',
    approach: 'La cappella è in calle San Martín, di fronte a Plaza General San Martín a Maimará. Dalla strada nazionale 9, entra in paese e dirigiti verso la piazza.',
    map: 'Vedi la cappella sulla mappa',
    province: 'Posizione pubblicata dal Ministero di Cultura e Turismo di Jujuy',
    visit: 'Come visitare l’interno',
    entry: 'Se vuoi entrare, chiedi prima all’ufficio turistico di Maimará se la cappella sarà aperta il giorno della visita. Il numero WhatsApp dell’ufficio è riportato nella scheda ufficiale.',
    courtesy: 'Se è in corso una funzione, segui le indicazioni sul posto. Chiedi il permesso prima di fotografare l’interno.',
    official: 'Scheda della cappella e contatti dell’ufficio turistico',
    history: 'Cosa vedere all’interno',
    historyText: 'La cappella fu inaugurata nel 1900 dopo circa vent’anni di lavori sostenuti dagli abitanti. Se puoi entrare, osserva l’altare maggiore in legno intagliato a Potosí e l’immagine della Madonna della Candelaria, patrona del paese.',
  },
};
