import type { Locale } from '../i18n/config';

export const schuelSlug = 'parque-botanico-baron-schuel';
export const schuelPhoto = '/nearby/parque-botanico-baron-schuel.jpg';
export const schuelPhotoSource = 'https://commons.wikimedia.org/wiki/File:Parque_Bot%C3%A1nico_Bar%C3%B3n_Carlos_Mar%C3%ADa_Sch%C3%BCel_Mirador.jpg';
export const schuelMap = 'https://www.google.com/maps/place/Parque+Bot%C3%A1nico+Municipal+%22Bar%C3%B3n+Carlos+Mar%C3%ADa+Sch%C3%BCel%22/@-24.1659715,-65.3118454,784m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941b0f012a55f46f:0x11f816944c516ca3!8m2!3d-24.1659715!4d-65.3118454!16s%2Fg%2F11ckr4r6qn';
export const schuelOfficial = 'https://www.sansalvadordejujuy.gob.ar/parquebotanico/';
export const schuelBus = 'https://turismo.sansalvadordejujuy.gob.ar/transporte/';

interface SchuelCopy {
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
  bus: string;
  visit: string;
  hours: string;
  entry: string;
  official: string;
  trails: string;
  trailText: string;
}

export const schuelCopy: Record<Locale, SchuelCopy> = {
  es: {
    name: 'Parque Botánico Municipal Barón Carlos María Schüel',
    title: 'Parque Botánico Barón Schüel | Horarios, mapa y senderos',
    description: 'Visitá el Parque Botánico Barón Schüel en Los Perales. Ubicá la entrada y consultá los horarios de los senderos y el acceso en colectivo.',
    card: 'Ubicá la entrada en Los Perales y consultá los horarios de los senderos.',
    home: 'Inicio',
    languages: 'Idiomas',
    intro: 'El Parque Botánico Barón Schüel protege un sector de bosque nativo de las yungas en San Salvador de Jujuy. Sus senderos suben por las laderas de Los Perales hasta miradores sobre la ciudad.',
    photoAlt: 'Mirador del Parque Botánico Barón Schüel, con árboles y la ciudad de San Salvador de Jujuy al fondo',
    imageChange: 'foto de 2025, redimensionada',
    directions: 'Cómo llegar a la entrada',
    approach: 'El acceso está en la calle Caballito Criollo, cerca de la Plaza Reyes Magos, en el barrio Los Perales. Si vas en colectivo, la línea 18 para en la plaza. Desde allí seguí a pie hasta el parque.',
    map: 'Ubicar el parque en el mapa',
    bus: 'Información municipal sobre colectivos',
    visit: 'Horarios y entrada',
    hours: 'Según el municipio, el parque abre de martes a domingo de 8:00 a 19:00 y cierra los lunes. El último ingreso a los senderos es a las 16:30 en otoño e invierno y a las 17:00 en primavera y verano. Con lluvia se cierran los senderos.',
    entry: 'La entrada es arancelada. Antes de ir, consultá la tarifa vigente y el estado de los senderos con el parque. Los grupos educativos deben pedir turno.',
    official: 'Horarios, reglas y contacto del parque',
    trails: 'Qué esperar de los senderos',
    trailText: 'Los senderos de tierra están señalizados y tienen distintos niveles de dificultad. El circuito completo ronda los 3 km y lleva unas dos horas según el municipio. Elegí el tramo según tu tiempo y condición física, llevá agua y usá calzado con buen agarre.',
  },
  en: {
    name: 'Barón Carlos María Schüel Municipal Botanical Park',
    title: 'Barón Schüel Botanical Park | Hours, Map and Trails',
    description: 'Find the entrance to Barón Schüel Botanical Park in Los Perales, check trail entry times, and see how to get there by bus.',
    card: 'Find the park entrance in Los Perales and check trail hours.',
    home: 'Home',
    languages: 'Languages',
    intro: 'Barón Schüel Botanical Park protects native Yungas woodland in San Salvador de Jujuy. Its trails climb the slopes of Los Perales to viewpoints over the city.',
    photoAlt: 'A viewpoint in Barón Schüel Botanical Park with trees and San Salvador de Jujuy in the distance',
    imageChange: '2025 photograph, resized',
    directions: 'Getting to the entrance',
    approach: 'The entrance is on Calle Caballito Criollo, near Plaza Reyes Magos in the Los Perales neighbourhood. If you take bus 18, get off at the square and walk to the park from there.',
    map: 'Find the park on the map',
    bus: 'City bus information',
    visit: 'Hours and admission',
    hours: 'The city lists park hours as 8 a.m. to 7 p.m. from Tuesday to Sunday, with Mondays closed. Last trail entry is 4:30 p.m. in autumn and winter and 5 p.m. in spring and summer. The trails close when it rains.',
    entry: 'Admission is charged. Check the current rates and trail conditions with the park before setting out. Educational groups need to book ahead.',
    official: 'Park hours, rules and contact details',
    trails: 'What the trails are like',
    trailText: 'The marked dirt trails have several difficulty levels. The city puts the full circuit at about 3 km and two hours. Choose a section that suits your time and fitness, bring water and wear shoes with good grip.',
  },
  zh: {
    name: '卡洛斯·玛丽亚·舒埃尔市立植物园',
    title: '舒埃尔市立植物园 | 开放时间、地图与步道',
    description: '查找圣萨尔瓦多-德胡胡伊舒埃尔市立植物园的入口、公交和步道开放时间，了解雨天入园安排。',
    card: '查找洛斯佩拉莱斯区的植物园入口，核对步道入场时间。',
    home: '首页',
    languages: '语言',
    intro: '舒埃尔市立植物园（Parque Botánico Barón Schüel）保护着圣萨尔瓦多-德胡胡伊市的一片原生云雾林。步道沿洛斯佩拉莱斯区的山坡上行，观景台可俯瞰市区。',
    photoAlt: '舒埃尔市立植物园内的观景台、树木和远处的圣萨尔瓦多-德胡胡伊市区',
    imageChange: '2025 年照片，已缩放',
    directions: '如何到达入口',
    approach: '入口在洛斯佩拉莱斯区的 Caballito Criollo 街，靠近三王广场（Plaza Reyes Magos）。乘 18 路公交可在广场下车，再步行到园门。',
    map: '在地图上查看植物园位置',
    bus: '市政府公交信息',
    visit: '开放时间与门票',
    hours: '市政府公布的开放时间为周二至周日 8:00 至 19:00，周一闭园。步道秋冬最晚 16:30 入场，春夏最晚 17:00 入场。下雨时步道关闭。',
    entry: '入园收费。出发前请向园方查询现行票价和步道开放情况。教育团体须提前预约。',
    official: '园方开放时间、规定和联系方式',
    trails: '步道与观景',
    trailText: '园内土路有标识，分不同难度。市政府公布的完整环线约 3 公里，走完约需两小时。可按时间和体力选择路段，带上饮水并穿防滑鞋。',
  },
  it: {
    name: 'Parco botanico comunale Barón Carlos María Schüel',
    title: 'Parco botanico Barón Schüel | Orari, mappa e sentieri',
    description: 'Trova l’ingresso del Parco botanico Barón Schüel a Los Perales e consulta gli orari dei sentieri e le indicazioni per arrivare in autobus.',
    card: 'Trova l’ingresso a Los Perales e controlla gli orari dei sentieri.',
    home: 'Home',
    languages: 'Lingue',
    intro: 'Il Parco botanico Barón Schüel protegge una porzione di foresta nativa delle Yungas a San Salvador de Jujuy. I sentieri risalgono i pendii di Los Perales fino ai punti panoramici sulla città.',
    photoAlt: 'Punto panoramico nel parco botanico Barón Schüel, con alberi e la città sullo sfondo',
    imageChange: 'foto del 2025, ridimensionata',
    directions: 'Come raggiungere l’ingresso',
    approach: 'L’ingresso è in calle Caballito Criollo, vicino a Plaza Reyes Magos nel quartiere Los Perales. Con l’autobus 18 scendi alla piazza e prosegui a piedi fino al parco.',
    map: 'Vedi il parco sulla mappa',
    bus: 'Informazioni comunali sugli autobus',
    visit: 'Orari e biglietti',
    hours: 'Il comune indica l’apertura da martedì a domenica, dalle 8:00 alle 19:00, con chiusura il lunedì. L’ultimo ingresso ai sentieri è alle 16:30 in autunno e in inverno e alle 17:00 in primavera e in estate. Con la pioggia i sentieri chiudono.',
    entry: 'L’ingresso è a pagamento. Prima di partire chiedi al parco quali sono le tariffe vigenti e le condizioni dei sentieri. I gruppi educativi devono prenotare.',
    official: 'Orari, regole e contatti del parco',
    trails: 'Com’è il percorso',
    trailText: 'I sentieri sterrati sono segnalati e hanno diversi livelli di difficoltà. Secondo il comune, il giro completo è di circa 3 km e richiede due ore. Scegli il tratto adatto al tuo tempo e alla tua preparazione, porta acqua e indossa scarpe con una buona aderenza.',
  },
};
