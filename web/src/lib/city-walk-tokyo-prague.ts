import type { WalkStop } from './city-walk-types';

const c = (zh: string, en: string) => ({ zh, en });
const tokyoSite = {label:c('千代田区观光协会 · 鹿鸣馆旧址','Chiyoda Tourism Association · Rokumeikan site'), detail:c('标出旧址石碑的位置，并介绍建于1883年的鹿鸣馆。','Locates the site marker and describes the Rokumeikan built in 1883.'), href:'https://visit-chiyoda.tokyo/app/en/spot/detail/61'};
const play = {label:c('新国立剧场 · 《鹿鸣馆》','New National Theatre, Tokyo · Rokumeikan'), detail:c('介绍三岛剧作及1956年首演；不是历史舞会的记录。','Documents Mishima’s play and its 1956 premiere, not an account of a historical ball.'), href:'https://www.nntt.jac.go.jp/english/opera/e20000196_opera.html'};

export const tokyoWalk = {
  id:'tokyo', name:c('东京','Tokyo'), title:c('跳舞的人从哪扇门进来','Which door do the dancers use?'),
  place:c('鹿鸣馆旧址','Rokumeikan site'), address:'東京都千代田区内幸町1-1-7', addressLang:'ja', addressEnglish:'1-1-7 Uchisaiwaicho, Chiyoda City, Tokyo',
  now:{short:c('路边只剩一块石碑。','A stone marker by the street.'),heading:c('先找石碑','Find the marker first'),detail:c('石碑在帝国饭店与相邻建筑的交界处。这里是旧址，不是当年的舞厅。','The marker stands where the Imperial Hotel meets the neighboring building. This is the site of the hall, not the hall itself.')},
  past:{era:c('明治时期 · 1880年代','Meiji era · 1880s'),short:c('鹿鸣馆建于1883年。','The Rokumeikan was built in 1883.'),heading:c('把石碑换成一扇门','Trade the marker for a door'),fact:c('鹿鸣馆用于外交社交与舞会。我们只借这个有据可查的用途，想象门口如何分出宾客和为舞会工作的人。','The Rokumeikan hosted diplomatic gatherings and balls. We use that documented function to imagine how the entrance might have separated guests from people working the event.')},
  example:{zh:{observation:'石碑旁的人先停下来整了整袖口。',question:'本来没人看，他为什么要整理衣服？'},en:{observation:'Someone beside the marker stops to straighten a cuff.',question:'Why fix it when nobody seems to be watching?'}},
  archiveLabel:c('鹿鸣馆旧址与舞台作品','The Rokumeikan site and the play'), sources:[tokyoSite,play], motif:'dancing',
  guides:[{
    id:'mishima',name:c('三岛由纪夫','Yukio Mishima'),role:c('后来写过这座舞厅的人','A playwright who wrote about the hall later'),kind:'guest',
    boundary:c('借1956年剧作回看1880年代；并非亲历明治时期的舞会。','A guest looking back through his 1956 play, not an eyewitness to a Meiji-era ball.'),
    source:play, introduction:c('不妨把袖口当成舞台提示。它还没告诉你这个人是谁，只告诉你他已经在为见某个人做准备。','Treat the cuff as a stage direction. It doesn’t tell you who this person is yet. It tells you they’re already preparing to meet somebody.'),
    followups:[
      {id:'cuff',prompt:c('没人在看，也算表演吗？','Is it a performance if no one is watching?'),reply:c('试着看他整理完以后望向哪里。也许观众还没来，他已经为那双眼睛留了一个位置。','Watch where he looks after straightening it. The audience may not have arrived, but he has already saved its eyes a place.')},
      {id:'hands',prompt:c('我可不可以不看跳舞的人？','What if I don’t watch the dancers?'),reply:c('好。找那双一直没腾出来的手。舞会给宾客安排了舞步，也给旁边的人安排了活。','Good. Look for the hands that are never free. A ball gives the guests steps to follow and the people beside them work to do.')}
    ],
    readings:{
      threshold:{note:c('名字决定门为谁开，衣着则先替人开口。','A guest list decides who gets in; clothing speaks even before a name is given.'),question:c('你走近门时，先希望别人看见什么？','As you approach the door, what do you want noticed first?'),look:c('回看袖口，再看那人的视线从哪里移开。','Look back at the cuff, then see where the person looks away from.')},
      staying:{note:c('能一直站在同一个位置，有时不是自在，而是在当值。','Staying in one spot can mean you’re on duty, not at ease.'),question:c('如果音乐停了，谁还不能休息？','If the music stops, who still can’t take a break?'),look:c('回到石碑旁，留意经过的人和留在原地的人。','Return to the marker and notice who passes and who stays put.')},
      returning:{note:c('建筑消失以后，地名还能留下它原来招待客人的方式。','Once a building is gone, its name can still recall how it used to receive people.'),question:c('不看石碑的话，你会把这里当成什么？','If you didn’t see the marker, what would you take this place for?'),look:c('退几步，再找一次石碑。看它从什么位置开始容易被错过。','Step back and find the marker again. Notice how easily it drops out of sight.')}
    },stageContext:c('东京内幸町鹿鸣馆旧址；介绍1883年建成的外交社交场所。三岛由纪夫只能作为后来写作《鹿鸣馆》（1956年首演）的跨时来客；不要暗示他见过1880年代的舞会。','At the Rokumeikan site in Uchisaiwaicho, Tokyo, revisiting a diplomatic social venue built in 1883. Yukio Mishima is a later guest through his play Rokumeikan (premiered 1956), not an eyewitness to the balls of the 1880s.')
  }]
} satisfies WalkStop;

const kafkaSite = {label:c('卡夫卡博物馆 · 布拉格住址','Kafka Museum · Prague residences'),detail:c('把黄金巷22号列在1916至1917年间的临时使用地点。','Lists No. 22 Golden Lane among Kafka’s temporary locations in 1916–17.'),href:'https://kafkamuseum.cz/en/prague-residences'};
const retreat = {label:c('歌德学院 · 黄金巷22号','Goethe-Institut · No. 22 Golden Lane'),detail:c('记载奥特拉租下小屋并让卡夫卡在那里写作。','Documents that Ottla rented the little house and let Kafka use it to write.'),href:'https://www.goethe.de/ins/cz/en/kul/the/kfk/25237193.html'};
const village = {label:c('卡夫卡 · 《邻村》德语原文','Kafka · “The Next Village,” German text'),detail:c('以祖父对短途旅程的疑虑来读距离与时间；不认定本篇写于22号。','A grandfather’s doubts about even a short journey offer a lens on distance and time. This is not proof it was written at No. 22.'),href:'https://de.wikisource.org/wiki/Das_n%C3%A4chste_Dorf'};

export const pragueWalk = {
  id:'prague',name:c('布拉格','Prague'),title:c('借来的安静','Borrowed quiet'),
  place:c('布拉格城堡 · 黄金巷22号','No. 22 Golden Lane, Prague Castle'),address:'Zlatá ulička 22, Praha 1',addressLang:'cs',motif:'lamp',
  now:{short:c('一扇临巷的小门。','A small door onto the lane.'),heading:c('站到22号门外','Stop outside No. 22'),detail:c('门紧挨着窄巷。先不读门牌，留意离它最近的声音。','The door opens onto a narrow lane. Before you read the sign, listen for the nearest sound.')},
  past:{era:c('1916—1917年冬','Winter 1916–17'),short:c('奥特拉租下小屋，让哥哥在这里写作。','Ottla rented the little house and let her brother write there.'),heading:c('一间不同于住处的写作室','A place to write away from home'),fact:c('卡夫卡在妹妹奥特拉租下的22号写作；他原先在城里的住处没有他需要的安静。','Kafka wrote at No. 22, rented by his sister Ottla. His accommodations in town didn’t give him the quiet he needed.')},
  example:{zh:{observation:'巷子很短，脚步声却跟了我一路。',question:'为什么已经离开那扇门，还觉得没走远？'},en:{observation:'The lane is short, but my footsteps follow me all the way down it.',question:'Why don’t I feel far away, even after leaving the door behind?'}},
  archiveLabel:c('黄金巷的地点记录与《邻村》','Golden Lane records and “The Next Village”'),sources:[kafkaSite,retreat,village],
  guides:[{
    id:'kafka',name:c('弗兰茨·卡夫卡','Franz Kafka'),role:c('在22号写作的人','A writer who worked at No. 22'),kind:'documented',
    boundary:c('有史料可查的是写作地点；下列对白为虚构。','The writing address is documented; the exchange below is imagined.'),
    source:village,introduction:c('我想先把那串脚步留着。从门到巷口只有几步；但如果你一直在等身后的门再响一次，那几步就很难走完。','I’d keep the footsteps in the account. It’s only a few paces from the door to the end of the lane. If you’re still listening for the door to open behind you, those few paces are hard to finish.'),
    followups:[
      {id:'key',prompt:c('有了钥匙，房间就算是自己的吗？','Does a key make the room yours?'),reply:c('试着把重点放在那个递钥匙的人身上。你今晚能把门合上，是因为有人先替你把它打开。','Look at the person handing you the key. You can close the door tonight because someone first opened it for you.')},
      {id:'near',prompt:c('地方这么近，为什么还要数脚步？','If it’s that close, why count the steps?'),reply:c('赶路的人数的是还剩几步；舍不得走的人数的，可能是已经走了几步。','Someone in a hurry counts the steps left. Someone reluctant to leave may count the steps already taken.')}
    ],
    readings:{
      threshold:{note:c('这道门把写作和住处暂时分开。让这道门可用的人是奥特拉。','This door separated writing from home for a time. Ottla made that separation possible.'),question:c('你能独处时，谁在替你守住那段时间？','When you get time alone, who helps keep it yours?'),look:c('回看门把手，想一想递出钥匙的人。','Look again at the handle, and picture the person passing over the key.')},
      staying:{note:c('静不是没有声音，而是不必对每个声音作答。','Quiet needn’t mean silence. It can mean not having to answer every sound.'),question:c('有什么声音响起来，你仍能继续写？','What sound could you hear and still keep writing?'),look:c('站在原处片刻，试着只记一个反复出现的声音。','Stay put for a moment and pick out one sound that repeats.')},
      returning:{note:c('《邻村》把近处写得很难抵达：祖父回望一生，竟觉得连骑到邻村也嫌时间不够。','In “The Next Village,” the nearby feels almost unreachable: looking back, a grandfather doubts a life is long enough to ride even to the next village.'),question:c('回去的时候，哪几步比来时更长？','On the way back, which steps feel longer than they did coming in?'),look:c('朝巷口走几步，再往回看。别用门牌来判断你走了多远。','Walk a few paces toward the end of the lane, then look back. Don’t use the number on the door to tell how far you’ve come.')}
    },stageContext:c('布拉格城堡黄金巷22号，1916—1917年冬；卡夫卡使用妹妹奥特拉租下的小屋写作。可用《邻村》解释距离与回望，但不能断言该篇写于此处，也不能让卡夫卡记得今天的陈设。','No. 22 Golden Lane at Prague Castle, winter 1916–17. Kafka used the little house rented by his sister Ottla to write. Use “The Next Village” as a lens on distance and recollection, without claiming it was written here or giving Kafka memories of today’s furnishings.')
  }]
} satisfies WalkStop;
