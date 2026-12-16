import type { Hotspot, Scene, Seat, Stop } from './types';

function spot(
  id: string, x: number, y: number, label: string, prompt: string,
  enLabel: string, enPrompt: string, touch: Hotspot['touch'],
): Hotspot {
  return { id, x, y, r: 5, zh: { label, prompt }, en: { label: enLabel, prompt: enPrompt }, touch };
}

// Each city has its own places to stand. A seat is a spot in the drawing with
// room for a name card — the chair, the sill, the lane — so a guest who is
// invited walks into the picture instead of joining a list beside it.
function place(x: number, y: number, scale: number, tilt = 0): Seat {
  return { x, y, scale, tilt };
}

function street(
  cityId: string, zh: string, en: string, hotspots: Hotspot[],
  seats: Seat[], prefer: Record<string, number>, you: Seat, stops: Stop[],
) {
  return {
    cityId, title: { zh, en }, image: `/scenes/${cityId}-paper.jpg`,
    aspect: 1672 / 941, hotspots, layers: [], tint: 'transparent',
    seats, prefer, you, stops,
  } satisfies Scene;
}

// Three places to stand in each street. You do not drift between them: you
// choose one and the view settles there, so the picture has a near end and a
// far end instead of being a poster you lean on.
function stand(id: string, x: number, y: number, zh: string, en: string): Stop {
  return { id, x, y, zh, en };
}

export const SCENES: Record<string, ReturnType<typeof street>> = {
  paris: street('paris', '街角的咖啡馆', 'The corner café', [
    spot('coffee', 34.5, 83, '咖啡杯', '咖啡喝完了，你还不想走。上一次这样坐着，是在哪儿？',
      'Coffee cup', 'The coffee is gone, but you’re still sitting there. Where did that last happen?', 'ceramic'),
    spot('book', 66, 86, '翻开的书', '有没有一句话，隔了几年再读，你才知道它在说什么？',
      'Open book', 'Was there a line you only understood when you read it again years later?', 'paper'),
    spot('street', 75.5, 32, '街牌', '你住过的地方，有没有一条街，绕远也想从那里走？',
      'Street sign', 'Is there a street you used to take even though it was the long way home?', 'metal'),
    spot('bike', 82, 63, '红自行车', '要是今天下午借你这辆车，你想骑到哪儿去？',
      'Red bicycle', 'If you could borrow this bike for the afternoon, where would you go?', 'metal'),
  ], [
    place(19, 80, 1.0, -2),    // the cane chair, at the table
    place(63.5, 74, 1.0, 1.4), // the pavement, clear of the bollard
    place(83, 56, 0.86, 1.8),  // the lane under the street sign
    place(22.5, 41, 0.78, -1), // the window with the flowers
    place(93, 52, 0.8, 2),     // the dark bookshop front
    place(52, 60, 0.82, -1.6), // the sidewalk, halfway out
  ], {
    camus: 0, luxun: 1, nietzsche: 2, kant: 3, benjamin: 4, sartre: 5,
  }, place(46, 81, 1, -2.5), [
    stand('window', 22, 46, '窗里', 'By the window'),
    stand('table', 47, 76, '桌前', 'At the table'),
    stand('corner', 80, 55, '街口', 'Out on the corner'),
  ]),

  beijing: street('beijing', '冬日胡同口', 'Winter in the hutong', [
    spot('window', 18, 29, '老花窗', '从你小时候的窗户往外看，能看见什么？',
      'Lattice window', 'What could you see from your window as a child?', 'wood'),
    spot('mug', 24.5, 71, '搪瓷缸', '你家里有哪样东西，磕掉了一个角，大家还在用？',
      'Enamel mug', 'What chipped or broken thing does your family still use?', 'ceramic'),
    spot('shadow', 76, 50, '红墙上的树影', '你在哪儿住过，光看一眼墙上的太阳，就知道几点了？',
      'Tree shadow', 'Where have you lived long enough to tell the time by the sun on the wall?', 'cloth'),
    spot('scooter', 88, 69, '挡风被', '天一冷，你最先翻出来的那件旧东西是什么？',
      'Scooter quilt', 'What’s the first old thing you dig out when the weather turns cold?', 'cloth'),
  ], [
    place(18, 76, 1.02, -1.5), // the small table, by the mug
    place(40, 91, 1.05, 1.2),  // the wooden stool
    place(52, 70, 0.86, 1.6),  // the lane
    place(30, 50, 0.8, -2),    // the red wall, by the broom
    place(73, 61, 0.86, 1.8),  // the lane on the right
    place(87, 75, 0.92, -1),   // beside the scooter
  ], {
    luxun: 0, tolstoy: 1, kafka: 2, zhangailing: 3, calvino: 4, poe: 5,
  }, place(56, 86, 1, -2), [
    stand('window', 24, 44, '窗下', 'Under the window'),
    stand('gate', 40, 72, '门口', 'In the gateway'),
    stand('lane', 82, 58, '胡同口', 'Down the hutong'),
  ]),

  tokyo: street('tokyo', '雨停后的小巷', 'The lane after rain', [
    spot('drinks', 15, 48, '自动贩卖机', '下班很晚的时候，你会给自己买点什么？',
      'Vending machine', 'What do you buy for yourself after a late shift?', 'metal'),
    spot('train', 42, 55, '路过的电车', '回家的路上，看到什么你才觉得快到了？',
      'Passing train', 'What sight on the way home tells you you’re almost there?', 'metal'),
    spot('lantern', 90, 26, '红灯笼', '有没有一家店，你每天从门口过，却一次也没进去过？',
      'Red lantern', 'Is there a place you pass every day but have never gone inside?', 'paper'),
    spot('umbrella', 86, 75, '透明伞', '你还记得上一次跟谁挤在一把伞下吗？',
      'Clear umbrella', 'Do you remember the last person you shared an umbrella with?', 'cloth'),
  ], [
    place(33, 76, 1, -1.5),   // beside the vending machine
    place(50, 89, 1.06, 1.2), // the lane, by the puddle
    place(67, 80, 0.96, 1.6), // by the bicycle
    place(79, 70, 0.9, -2),   // the shop front, by the flowers
    place(88, 87, 1, 1.4),    // by the clear umbrella
    place(44, 54, 0.8, -1),   // further up the lane
  ], {
    kawabata: 0, mishima: 1, woolf: 2, calvino: 3, borges: 4, poe: 5,
  }, place(23, 92, 1, -2), [
    stand('vend', 30, 58, '贩卖机旁', 'By the vending machine'),
    stand('lane', 55, 66, '巷心', 'Mid-lane'),
    stand('lantern', 82, 42, '灯笼下', 'Under the lantern'),
  ]),

  "shanghai": street("shanghai", "晒衣服的弄堂", "The lane with the laundry", [
    spot("laundry", 77, 34, "晾衣杆", "有哪件衣服，你每次把它晾起来，都会想起同一个夏天？",
      "Laundry pole", "What piece of clothing takes you back to the same summer every time you hang it out?", "cloth"),
    spot("gate", 32, 48, "石库门", "有哪扇门，你以前推门就进，现在却会先敲一下？",
      "Shikumen gateway", "What door did you once push open without thinking, but would knock on now?", "wood"),
    spot("stool", 63, 79, "竹凳", "门口那张小凳子，通常是谁坐？你小时候有偷偷坐过吗？",
      "Bamboo stool", "Who usually took the little stool outside? Did you ever sneak a turn on it as a child?", "wood"),
    spot("basin", 83, 79, "搪瓷盆", "家里有没有一件东西，邻居借来借去，后来没人记得是谁的？",
      "Enamel basin", "What thing passed between neighbours until nobody remembered who owned it?", "ceramic"),
  ], [
    place(13, 83, 1.04, -1.5),
    place(40, 81, 1, 1.1),
    place(50, 70, 0.91, -1.3),
    place(64, 58, 0.85, 1.5),
    place(75, 93, 1.06, -1.5),
    place(93, 71, 0.86, 1.4),
  ], {
    zhangailing: 0, luxun: 1, woolf: 2, benjamin: 3, kawabata: 4, austen: 5,
  }, place(43, 93, 1, -2), [
    stand("at-gate", 32, 51, "门洞里", "In the gateway"),
    stand("under-laundry", 73, 40, "晾衣杆下", "Under the laundry"),
    stand("at-threshold", 73, 75, "门槛旁", "By the threshold"),
  ]),

  "buenos-aires": street("buenos-aires", "巴勒莫的街角", "A Palermo street corner", [
    spot("mate", 41, 83, "马黛茶杯", "轮到你递杯子了。你会递给刚到的人，还是一直没开口的那位？",
      "Mate gourd", "It’s your turn to pass the mate. Who gets it: the newcomer, or the one who hasn’t spoken?", "ceramic"),
    spot("book", 23, 90, "翻开的书", "如果只能给一条街留下一页，又不能写街名，你会写哪一幕？",
      "Open book", "If you could leave one page about a street without naming it, what scene would you write?", "paper"),
    spot("street-plate", 73, 25, "蓝搪瓷街牌", "你记得最牢的那个路口，街牌换了，你还会认得吗？",
      "Blue street plaque", "Would you know the corner you remember best if someone changed the street sign?", "metal"),
    spot("threshold", 88, 84, "花砖门槛", "有哪次走到别人家门口，你差一点没进去？后来是什么让你迈了过去？",
      "Tiled doorstep", "When did you almost turn away at someone’s door? What got you over the threshold?", "ceramic"),
  ], [
    place(14, 71, 0.98, -1.6),
    place(33, 66, 0.96, 1.5),
    place(55, 78, 0.95, -1.3),
    place(70, 65, 0.86, 1.6),
    place(80, 91, 1.01, -1.5),
    place(94, 73, 0.9, 1.1),
  ], {
    borges: 0, marquez: 1, calvino: 2, poe: 3, woolf: 4, camus: 5,
  }, place(51, 93, 1, -2), [
    stand("at-table", 30, 80, "桌前", "By the table"),
    stand("at-corner", 62, 43, "街角", "On the corner"),
    stand("at-door", 84, 67, "门前", "At the door"),
  ]),

  "new-york": street("new-york", "散场后的电影院", "The cinema after the show", [
    spot("marquee", 34, 38, "电影灯牌", "有哪场电影你早就忘了情节，却记得散场以后是跟谁一起走的？",
      "Cinema marquee", "What film have you forgotten the plot of, even though you remember who walked home with you afterward?", "metal"),
    spot("newspaper", 15, 85, "一叠晚报", "有没有哪条小新闻，让你突然觉得自己熟悉的这座城已经变了？",
      "Stack of evening papers", "Has a small item in the paper ever made you realise a city you knew had changed?", "paper"),
    spot("coffee", 36.6, 85, "外带咖啡", "你上一次捧着还烫的咖啡走得很慢，是哪一天？",
      "Takeaway coffee", "When did you last walk slowly while your coffee was still too hot to drink?", "paper"),
    spot("cab", 77.5, 56.5, "黄色出租车", "如果拦下这辆车，你会先说一个地址，还是先说自己想离开哪里？",
      "Yellow cab", "If you hailed this cab, would you give an address first, or say what you wanted to get away from?", "metal"),
  ], [
    place(15, 71, 0.92, -1.5),
    place(27, 73, 0.94, 1.3),
    place(48, 91, 1.06, -1.5),
    place(59, 79, 0.94, 1.2),
    place(74, 85, 0.96, -1.8),
    place(89, 71, 0.88, 1.7),
  ], {
    sontag: 0, arendt: 1, hemingway: 2, benjamin: 3, woolf: 4, camus: 5,
  }, place(61, 94, 1, -2), [
    stand("at-kiosk", 22, 70, "报摊旁", "By the newsstand"),
    stand("at-cinema", 35, 56, "灯牌下", "Under the marquee"),
    stand("at-curb", 78, 75, "街沿上", "At the curb"),
  ]),

  "prague": street("prague", "冬夜的电车站", "The tram stop on a winter night", [
    spot("tram", 78, 64, "红白电车", "哪条路你坐过太多次，后来有一天却突然不认得窗外？",
      "Red-and-cream tram", "What route did you ride so often that one day you were surprised not to recognise the view?", "metal"),
    spot("lamp", 26.5, 18, "站灯", "你在哪一盏灯下面等过一个人，后来经过那里还会抬头看？",
      "Tram stop lamp", "Is there a lamp where you once waited for someone, and still look up whenever you pass?", "metal"),
    spot("timetable", 25, 61.5, "时刻表", "你哪一次看着时刻表，突然决定不赶下一班了？",
      "Timetable", "When did you look at a timetable and decide you didn’t have to catch the next one?", "paper"),
    spot("rails", 59, 87, "弯进街里的铁轨", "你有没有跟着一条很熟的路走，走到一半才决定改个方向？",
      "Bend in the tracks", "Have you started down a familiar route and changed your mind halfway there?", "metal"),
  ], [
    place(14, 84, 0.98, -1.6),
    place(26, 76, 0.94, 1.4),
    place(40, 84, 1, -1.3),
    place(50, 70, 0.88, 1.2),
    place(67, 75, 0.93, -1.5),
    place(90, 87, 0.96, 1.5),
  ], {
    kafka: 0, benjamin: 1, dostoevsky: 2, camus: 3, nietzsche: 4, calvino: 5,
  }, place(44, 94, 1, -2), [
    stand("under-lamp", 25, 53, "站灯下", "Under the lamp"),
    stand("at-timetable", 44, 66, "站牌边", "Beside the stop"),
    stand("at-bend", 76, 70, "转弯处", "At the bend"),
  ]),
};
