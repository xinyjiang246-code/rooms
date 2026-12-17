import type { WalkSource, WalkStop } from './city-walk-types';

const archive: WalkSource = {
  label: { zh: '上海市政府 · 常德公寓档案介绍', en: 'Shanghai municipal archive feature · Changde Apartments' },
  detail: {
    zh: '引述档案记载：张爱玲1942年返沪后与姑母在这里同住，至1947年9月；并说明楼体立线、横向阳台及入口雨篷的设计。',
    en: 'Cites archive records for Chang’s return in 1942 and residence with her aunt through September 1947; describes the vertical façade lines, horizontal balconies, and entrance canopy.',
  },
  href: 'https://service.shanghai.gov.cn/sheninfo/featuredetail.aspx?Id=d4e8f623-23ca-4e54-b6cf-94cf60c58e65',
};
const restoration: WalkSource = {
  label: { zh: '上海静安 · 常德公寓沿革与修缮', en: 'Jing’an district · history and restoration' },
  detail: {
    zh: '核对常德路195号、1936年建成及2008年修缮；区政府资料记载修缮恢复了钢窗和阳台的旧貌。',
    en: 'Confirms 195 Changde Road, completion in 1936, and the restoration of the steel windows and balconies in 2008.',
  },
  href: 'https://www.jingan.gov.cn/rmtzx/003001/20190219/bd6bb6da-64a8-401c-aba2-df9de886ee6c.html',
};

export const shanghaiWalk: WalkStop = {
  id: 'shanghai',
  name: { zh: '上海', en: 'Shanghai' },
  title: { zh: '把窗框留在画面里', en: 'Keep the Window Frame in the Picture' },
  place: { zh: '常德公寓外 · 原爱林登公寓', en: 'Outside Changde Apartments · formerly Eddington House' },
  address: '上海市静安区常德路195号 · 195 Changde Road, Jing’an, Shanghai',
  now: {
    short: { zh: '站在街上，不必进去', en: 'Stay on the street' },
    heading: { zh: '先顺着雨篷的边看', en: 'Start at the edge of the canopy' },
    detail: {
      zh: '从公共人行道看，入口雨篷和阳台都向横里伸，楼身的线条却向上走。选一扇从街面可见的窗，只看窗框，不看住户。我们在街上读这栋楼，不把私人住处当展室。',
      en: 'From the public pavement, the canopy and balconies stretch sideways while the façade lines rise. Choose one window visible from the street and look at its frame, not its occupants. Read the building from outside rather than treating a home as an exhibit.',
    },
  },
  past: {
    era: { zh: '1942—1947年9月', en: '1942–September 1947' },
    short: { zh: '这曾是一处住家，也是写作的地方', en: 'A home and a place to write' },
    heading: { zh: '同一个地址，可以有两种用途', en: 'One address can do two jobs' },
    fact: {
      zh: '上海市政府的档案介绍记载，张爱玲1942年回到上海后与姑母住在爱林登公寓，并在这段居住时期从事自由写作。楼在1936年建成；眼前的窗也有后来修缮的历史。',
      en: 'Shanghai’s municipal archive feature records that Eileen Chang returned in 1942 and shared an apartment here with her aunt while working as a freelance writer. The building was completed in 1936; the windows visible now also have a later restoration history.',
    },
  },
  example: {
    zh: { observation: '雨篷给门口留出一小截干地，人站在那里像进了楼，又还没有进去。', question: '什么地方让你觉得可以停一下，却不必解释为什么来？' },
    en: { observation: 'The canopy leaves a dry strip at the door. A person standing there seems both inside and not quite in.', question: 'What gives you permission to stop somewhere without explaining why you came?' },
  },
  archiveLabel: { zh: '档案说明 · 对谈是演绎', en: 'Archive notes · dialogue is imagined' },
  sources: [archive, restoration],
  guides: [{
    id: 'zhangailing',
    name: { zh: '张爱玲', en: 'Eileen Chang' },
    role: { zh: '有档案记录的旧住户', en: 'Documented former resident' },
    kind: 'documented',
    boundary: {
      zh: '居住与写作关系有档案支持。下面的对话是文学演绎，不是原话、回忆录摘录或某次会面的复原。',
      en: 'The residential and writing connection is documented. The dialogue below is literary invention, not a quotation, memoir excerpt, or reconstruction of a meeting.',
    },
    source: archive,
    introduction: {
      zh: '别急着抬头找我从哪一扇窗往外看。你站在下面，只看得见一截玻璃；楼上人看见的，又未必就是同一条街。',
      en: 'Don’t be in a hurry to pick the window I looked out of. From down here you get a slice of glass; whoever is upstairs may be looking at an entirely different street.',
    },
    followups: [
      {
        id: 'window-crop',
        prompt: { zh: '窗框遮掉的东西也值得写吗？', en: 'Is what the window frame cuts off worth writing about?' },
        reply: {
          zh: '不妨先记下来，不必硬把它写回来。窗里只看得到一只手，不知道它把门拉开了，还是刚刚关上。这两件事隔着的是一整个人。',
          en: 'Make a note of it, but don’t force it back into the picture. The window shows a hand; you don’t know whether it has opened the door or just shut it. There’s a whole person between those two possibilities.',
        },
      },
      {
        id: 'restored-steel',
        prompt: { zh: '修过的窗，还能让人想过去吗？', en: 'Can a restored window still make you think about the past?' },
        reply: {
          zh: '可以。先把那层新漆也写进去。窗是怎样留到今天的，和它当年长什么样，并不是一回事。',
          en: 'Yes. Start by putting the new paint in the sentence too. How a window came to be here today is a different story from what it once looked like.',
        },
      },
    ],
    readings: {
      threshold: {
        note: {
          zh: '雨篷和窗框都划边界，做的事却相反：一处让脚步停一下，一处只让眼光过去。',
          en: 'The canopy and the window both draw a boundary. One gives feet somewhere to pause; the other lets only the eye through.',
        },
        question: { zh: '如果只能留下一个边界，你会留下哪一个？', en: 'If you could keep only one of those boundaries, which would you keep?' },
        look: {
          zh: '回看入口雨篷的下沿：它的影子在哪里落到人行道上？',
          en: 'Return to the underside of the entrance canopy: where does its shadow meet the pavement?',
        },
      },
      staying: {
        note: {
          zh: '写作地也是住家。为了从一扇窗看见街景，你不必先把生活里的其他东西从房间里清空。',
          en: 'A place to write is also a home. Seeing the street from a window does not require emptying the room of ordinary life first.',
        },
        question: { zh: '在同一个房间里，哪两件事可以并存，不必分出谁耽误了谁？', en: 'What two things can share a room without one having to be the other’s interruption?' },
        look: {
          zh: '回看一段空阳台：在不猜测住户的前提下，想想这道窄窄的外沿给一间房多出了什么。',
          en: 'Return to an unoccupied balcony: without guessing anything about the residents, notice what that narrow ledge adds to a room.',
        },
      },
      returning: {
        note: {
          zh: '旧样式和旧材料不是一回事。窗框让人记起过去，也留着后来有人动手修过它这件事。',
          en: 'An old design is not the same as old material. The frame points backward and keeps a trace of later care as well.',
        },
        question: { zh: '如果你从同一位置再拍一张照片，要怎样让人看得出这是今天？', en: 'If you took another photograph from the same spot, what would tell someone it was taken today?' },
        look: {
          zh: '从你记住的那扇窗向街边移开视线，找出一个显然属于今天的物件。',
          en: 'Move your eye away from the window you remembered and find one unmistakably present-day object at street level.',
        },
      },
    },
    stageContext: {
      zh: '上海常德路195号、原爱林登公寓，从公共人行道看雨篷、横向阳台和钢窗。可核实：张爱玲1942年返沪后和姑母住在这里，至1947年9月；楼于1936年建成并曾修缮。不把任一扇可见窗指认为她的窗，不虚构实际到访、室内陈设、当日天气、作者原话或意图；演绎围绕取景、家与工作、修缮三点。',
      en: 'Street-level view of the canopy, balconies and steel windows at former Eddington House, 195 Changde Road, Shanghai. Verified: Chang returned and lived here with her aunt from 1942 to September 1947; the building opened in 1936 and was later restored. Do not identify any visible window as hers or invent a real visit, actual furnishings, weather on a historic day, genuine quotations or private intentions. Explore framing, living and writing, and restoration as literary readings.',
    },
  }],
  motif: 'window',
};
