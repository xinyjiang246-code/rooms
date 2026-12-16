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
};
