import type { Copy, WalkStop } from './city-walk-types';

const c = (zh:string,en:string): Copy => ({zh,en});
const residence = {
  label:c('西城区：北京鲁迅旧居','Xicheng District: Lu Xun’s former Beijing home'),
  detail:c('今天的馆址是宫门口二条19号；故居原址称宫门口西三条21号。1924年购买和改建；北房后接的小屋兼作卧室和工作室，俗称「老虎尾巴」。','The museum’s current address is No. 19 Gongmenkou Second Lane; the house was formerly No. 21 West Third Lane. Lu Xun bought and remodelled it in 1924. The small annex behind the north room served as bedroom and study.'),
  href:'https://www.bjxch.gov.cn/xcfw/whfw/xxxq/pnidpv736413.html',
};
const window = {
  label:c('北京城市门户：旧居与后窗','Beijing municipal portal: the home and its rear window'),
  detail:c('宫门口西三条段记述「老虎尾巴」朝北开窗，与后院相接。文章收有故居旧照，但这里的插画不是历史照片。','The Gongmenkou West Third Lane section describes the north window of the Tiger’s Tail looking into the rear yard. It includes an older photograph; our illustration is not that photograph.'),
  href:'https://www.beijing.gov.cn/renwen/zt/ydbj/lbt/202110/t20211021_2517255.html',
};
const autumn = {
  label:c('鲁迅：《秋夜》，1924年9月15日','Lu Xun: “Autumn Night,” 15 September 1924'),
  detail:c('开头写从后园能看见墙外两株枣树；末段转回屋里，写飞虫撞上窗玻璃和灯罩。这是散文诗，不拿它鉴定今天的哪两株树。','The opening places two jujube trees beyond the garden wall. The closing turns indoors to insects striking the window and lampshade. This is a prose poem, not evidence identifying any trees visible today.'),
  href:'https://zh.wikisource.org/zh-hans/%E7%A7%8B%E5%A4%9C_(%E9%AD%AF%E8%BF%85)',
};

export const beijingWalk:WalkStop = {
  id:'beijing', name:c('北京','Beijing'), title:c('北京，窗外还有一面墙','Beijing, a wall beyond the window'),
  place:c('鲁迅北京故居 · 宫门口','Lu Xun’s former home · Gongmenkou'), address:'宫门口二条19号（旧址称宫门口西三条21号）', addressLang:'zh', addressEnglish:'No. 19 Gongmenkou Second Lane (formerly No. 21 West Third Lane)',
  now:{
    short:c('从胡同看进去','Looking in from the lane'),
    heading:c('留意你在墙的哪一边','Notice which side of the wall you’re on'),
    detail:c('站在胡同里，先找一处墙只挡住一半的地方。不在北京也可以：一扇窗、一段围墙，或者一个被遮住的声音，都可以带进这次散步。','From the lane, look for something a wall only partly hides. If you’re not in Beijing, you can bring a window, a stretch of wall, or a sound you hear but can’t see.'),
  },
  past:{
    era:c('1924年秋','Autumn 1924'), short:c('到书房后窗','At the study’s rear window'),
    heading:c('「老虎尾巴」里的一张书桌','A desk in the Tiger’s Tail'),
    fact:c('鲁迅在1924年购下并改建了这座小四合院。北屋后接的小房作卧室兼书房，窗朝北看向后院。同年写成的《秋夜》，开头却把目光越过墙，落在外面。','Lu Xun bought and remodelled this small courtyard house in 1924. The annex behind the north rooms served as both bedroom and study; its north window faced the back yard. “Autumn Night,” dated that year, begins by looking beyond a wall.'),
  },
  example:{
    zh:{observation:'隔壁院子的声音听得清楚，墙那边是谁，我却看不见。',question:'为什么明明就在旁边，我却觉得自己不属于那里？'},
    en:{observation:'I can hear the courtyard next door clearly, but the wall hides who’s there.',question:'Why can I be right beside a place and still feel I don’t belong there?'},
  },
  archiveLabel:c('打开档案：故居、后窗和《秋夜》','Open the archive: the house, the rear window, and “Autumn Night”'),
  sources:[residence,window,autumn],
  guides:[{
    id:'luxun',name:c('鲁迅','Lu Xun'), kind:'documented', role:c('曾在这里生活和写作','Lived and wrote at this address'),
    boundary:c('故居与窗的朝向有资料可查；两株枣树来自文本。这段对话不是鲁迅回忆的某一夜，当下看到的树也不当作原树。','The house and the window’s orientation are documented. The two trees are from the text. This isn’t a recollection of one particular night, and no tree visible today is identified as an original.'),
    source:autumn,
    introduction:c('先别急着认那两棵树。你站到这扇窗边，看清墙遮了什么、又漏出什么。写到后头，我倒回到屋里听飞虫撞玻璃了。墙外很远，窗上那一点声音又很近。','Don’t hurry to identify the two trees. Stand at the window and see what the wall hides and what it lets through. Later in the piece I go back indoors and hear insects strike the glass. Beyond the wall is far away; that small noise is close.'),
    followups:[
      {id:'trees',prompt:c('为什么要把枣树数两遍？','Why name the jujube tree twice?'),reply:c('一开头就说「两棵枣树」，它们马上成了一个数。分开写，你得再朝墙外看一眼。至于长得是不是一样，那句里没说。','Say “two jujube trees” at once and they become a number. Name them separately and you have to look past the wall again. The sentence doesn’t tell you they look the same.')},
      {id:'glass',prompt:c('为什么最后又回了屋里？','Why go back inside at the end?'),reply:c('在院里能写到很高的天，进屋却能听见虫子碰玻璃。换个站的地方，先前排在后面的东西就响了起来。','The yard gives you a very high sky. Indoors, you can hear insects against the glass. Move a little and the thing you hardly noticed becomes the loudest thing there.')},
    ],
    readings:{
      threshold:{note:c('墙没把外面全部关上。原文把两株树分开写，像要让眼睛在墙外多停一会儿。','The wall doesn’t close off everything beyond it. Naming each tree separately holds your eye on the other side a little longer.'),question:c('你想进去的究竟是那个院子，还是想有人从那边也看见你？','Do you want to enter the yard, or do you want someone on that side to notice you?'),look:c('找一个从你这边听得见、却看不见的动作。','Find one action you can hear from your side but can’t see.')},
      staying:{note:c('原来的小房既是卧室又是书房。一个人有地方可睡，和有一块地方能把事情做完，并不总是同一件事。','The small annex was both bedroom and study. Having somewhere to sleep is not always the same as having somewhere to finish your work.'),question:c('如果你能住在这里，却没有半个不被打断的钟头，那算真的留得下来吗？','If you could live here but never have half an hour uninterrupted, would that be enough to stay?'),look:c('看一眼你在住处会把没做完的事搁在哪里。那里明天还归你用吗？','Look at where you leave something unfinished at home. Will there be room for it tomorrow?')},
      returning:{note:c('现在的树不替书里的树作证。反过来，书也不必替今天这条胡同说明一切。','The trees here now can’t vouch for the ones in the book. Nor does the book have to account for everything in the lane today.'),question:c('如果只剩下墙的高度差不多，你回来的时候还想找什么？','If only the height of the wall felt familiar, what would you still be looking for when you came back?'),look:c('从同一面墙退两步，看看先前没入眼的东西。','Take two steps back from the same wall and see what you missed.')},
    },
    stageContext:c('从预写北京时空散步续来。地点：宫门口鲁迅旧居，1924年秋。小屋兼作卧室和书房，北窗面向后院；《秋夜》写墙外的枣树，以及室内窗玻璃与灯罩上的飞虫。作品不是某晚可逐项核验的实录，不推断现存树木与当年同一，不编造原话或当代亲历。','Continue the scripted Beijing walk at Lu Xun’s Gongmenkou home in autumn 1924. The small annex was both bedroom and study, looking into the rear yard. “Autumn Night” places trees beyond a wall and insects at the window and lamp. Do not treat the prose poem as a literal record of one night, identify surviving trees with the text, or invent quotations or present-day memories.'),
  }],
  motif:'desk',
};
