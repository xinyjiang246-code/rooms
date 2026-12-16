import type { Person } from './api';

// Refusals, one pool per person. A refusal is the only place in the room where
// somebody says no, so it has to sound like them and not like a polite system
// message. Each person has three: the room picks one by a stable seed, so the
// same person does not say the same sentence twice in a row.
//
// Rules used while writing these:
// - no invented quotation marks, no "as he wrote"; these are lines said at a
//   door, in the present, to the people inside
// - the reason to stay out has to come from that person's own work: Kant's
//   timetable and judgement, Foucault's apparatus, Woolf's room, Kafka's door
// - the register follows the person: philosophers take the sentence apart,
//   writers leave

export type Voice = { zh: string[]; en: string[] };

export const REFUSALS: Record<string, Voice> = {
  kant: {
    zh: [
      '这个点我本该在散步。规矩一破，一天就散了。',
      '屋里人太多，判断会被别人的声音带偏。我在外面等。',
      '先让我把这句想清楚。没想清楚就进去，是我不负责。',
    ],
    en: [
      'I should be walking at this hour. Break the order once and the day goes with it.',
      'Too many people in there. Judgement bends toward whichever voice is loudest. I will wait outside.',
      'Let me finish thinking this sentence through. Walking in before that would be irresponsible of me.',
    ],
  },
  hegel: {
    zh: [
      '你们还在谈个人的选择。我要谈的是那个过程本身。',
      '门里门外是同一个精神的两个环节。我不急。',
      '等你们这句话自己矛盾了，我再进来。',
    ],
    en: [
      'You are still talking about one person’s choice. What interests me is the process itself.',
      'Inside and outside are two moments of the same spirit. I am in no hurry.',
      'I will come in when your sentence contradicts itself. Then there will be something to do.',
    ],
  },
  schopenhauer: {
    zh: [
      '进去做什么？再听一遍人怎么折磨自己？我在外面听得更清楚。',
      '人多的地方，意志最吵。我不去。',
      '黑格尔要是在里面，我就更不进去了。',
    ],
    en: [
      'Go in for what? Another round of watching people torment themselves? I hear it better from here.',
      'Where there are many people, the will is loudest. I decline.',
      'If Hegel is in there, that settles it.',
    ],
  },
  nietzsche: {
    zh: [
      '我在门口就闻到道德的味道了。我站外面。',
      '你们在谈责任？那是给还不会跳舞的人准备的拐杖。',
      '人太多了。我一次只炸一个。',
    ],
    en: [
      'I could smell morality from the doorway. I’ll stay out here.',
      'Responsibility? That is a crutch for people who have not learned to dance.',
      'Too many of you. I can only blow up one at a time.',
    ],
  },
  husserl: {
    zh: [
      '你们连“责任”这个词指的是什么都还没说清。我进去也是添乱。',
      '先把你们用的词放进括号，再叫我。',
      '我站在门外看这件事本身，比进去听你们解释有用。',
    ],
    en: [
      'You have not settled what the word “responsibility” refers to. Going in would only add noise.',
      'Put your terms in brackets first, then call me.',
      'From out here I can look at the thing itself. Inside, I would only hear explanations.',
    ],
  },
  benjamin: {
    zh: [
      '门开着的时候最好看。进去了，它就只是一扇门。',
      '我在外面看你们，像看一张还没显影的照片。',
      '这屋里的东西都在贬值。我想在外面多站一会儿。',
    ],
    en: [
      'A door looks best while it is open. Walk through and it becomes a door again.',
      'From here you look like a photograph that has not developed yet.',
      'Everything in that room is losing its aura. I would rather stand out here a while longer.',
    ],
  },
  sartre: {
    zh: [
      '我一进去，你们就都成了被看的人。何必。',
      '你们已经在替自己找借口了。我不去拆。',
      '自由这东西，门里门外一样。我就站这儿。',
    ],
    en: [
      'The moment I enter, all of you become the watched. Why bother.',
      'You are already building your excuses. I will not take them apart tonight.',
      'Freedom is the same on either side of a door. I will stay here.',
    ],
  },
  beauvoir: {
    zh: [
      '你们刚才那句话里，有一个词用得太顺手了。我在外面听着。',
      '先别急着把我请进去，当“那个女作家”。',
      '我进去会打断你们。不如让你们把话说完。',
    ],
    en: [
      'One word in your last sentence came too easily. I can hear it from here.',
      'Do not be in such a hurry to bring me in as “the woman writer.”',
      'I would only interrupt. Let the sentence finish without me.',
    ],
  },
  arendt: {
    zh: [
      '你们在用“没办法”替自己开脱。我在外面听得很清楚。',
      '真理和政治处不好；真理和一场沙龙也未必处得好。',
      '我不进去。我想看看你们会不会自己发现刚才说了什么。',
    ],
    en: [
      'You are using “there was no choice” to excuse yourselves. It carries out here.',
      'Truth and politics are on bad terms. Truth and a salon are not much better.',
      'I will stay out. I want to see whether you notice what you just said.',
    ],
  },
  foucault: {
    zh: [
      '我进去也只会把你们的话拆得更细。这次算了。',
      '你们已经在用“应该”管住自己了，不需要我再加一道。',
      '门也是一种装置。我站在它外面，正好。',
    ],
    en: [
      'I would only take your sentence apart more finely. Not this time.',
      'You are already governing yourselves with “one ought to.” You do not need another mechanism.',
      'A door is an apparatus too. Standing outside it suits me.',
    ],
  },
  sontag: {
    zh: [
      '你们在解释。我最不想做的事就是加入一场解释。',
      '在门口听比进去看更清楚——至少这里没有镜头。',
      '别把我请进去当注脚。',
    ],
    en: [
      'You are interpreting. Joining an interpretation is the last thing I want.',
      'Listening from the door is clearer than looking from inside — no camera here, at least.',
      'Do not bring me in to be a footnote.',
    ],
  },
  dostoevsky: {
    zh: [
      '你们谈得太轻了。真正的夜里没有人这样说话。',
      '我进去会把你们都弄哭。今天不必。',
      '我在门外站着，正好想想刚才那句是不是真的。',
    ],
    en: [
      'You are speaking too lightly. Nobody talks like that in a real night.',
      'If I come in, I will make all of you cry. Not today.',
      'Standing out here, I can at least ask whether that last sentence was true.',
    ],
  },
  camus: {
    zh: [
      '外面还有太阳。我在这儿晒一会儿。',
      '你们说得都对，也都没用。我抽完这支再说。',
      '我不进去。反抗不一定要坐在桌边。',
    ],
    en: [
      'There is still sun out here. I will take a little of it.',
      'Everything you said is right, and none of it helps. Let me finish this cigarette.',
      'I am not coming in. Revolt does not require a chair.',
    ],
  },
  kafka: {
    zh: [
      '门是开着的。但我不确定它是给我开的。',
      '我进去了，你们会开始解释我。这个我熟。',
      '我在外面等一会儿。也许等到明天，也许一直等。',
    ],
    en: [
      'The door is open. I am not certain it is open for me.',
      'If I come in, you will begin explaining me. I know that procedure.',
      'I will wait out here. Perhaps until tomorrow. Perhaps longer.',
    ],
  },
  hemingway: {
    zh: [
      '里面太吵。我在外面喝完再进。',
      '话太多的地方，我一般不坐。',
      '你们继续。我听着，不说话。',
    ],
    en: [
      'Too much noise in there. I will finish this first.',
      'I generally do not sit where there is this much talk.',
      'Go on. I am listening. I will not say anything.',
    ],
  },
  borges: {
    zh: [
      '你们这段对话，我在外面已经读过一遍了。',
      '门里的房间和门外的走廊，是同一本书的两页。',
      '我不进去。我怕进去以后发现它是圆的。',
    ],
    en: [
      'I have already read this conversation once, from out here.',
      'The room inside and the corridor outside are two pages of the same book.',
      'I will not come in. I am afraid of finding that it is circular.',
    ],
  },
  kawabata: {
    zh: [
      '我站在门外比较好。进去就脏了。',
      '你们的声音太亮。我想再听一会儿雨。',
      '美的东西不该被请进屋里。',
    ],
    en: [
      'It is better that I stand outside. Going in would only soil it.',
      'Your voices are too bright. I would like to hear the rain a little longer.',
      'A beautiful thing should not be brought indoors.',
    ],
  },
  woolf: {
    zh: [
      '我需要一间自己的房间。这间已经太满了。',
      '你们的句子太长，我进去会想改。',
      '我在门外听，正好听得见你们没说出口的那半句。',
    ],
    en: [
      'I need a room of my own. That one is already full.',
      'Your sentences run long. I would start editing them.',
      'Out here I can hear the half of the sentence you did not say.',
    ],
  },
  luxun: {
    zh: [
      '里面坐着的人，我认得几个。我在外面看看就好。',
      '你们谈得很热闹。热闹的地方，往往有人在看。',
      '我不进去。铁屋子里多一个人，也多一个看客。',
    ],
    en: [
      'I recognize a few of the people in there. Looking from here is enough.',
      'It is lively in there. Where it is lively, someone is usually watching.',
      'I will not come in. One more person in the iron house is one more spectator.',
    ],
  },
  tolstoy: {
    zh: [
      '我进去会说些让你们不舒服的话。今天不说了。',
      '你们谈自由。可谁在种地？我在外面想想这个。',
      '比起进去说话，我更想在外面走一走。',
    ],
    en: [
      'I would say something that makes you uncomfortable. Not today.',
      'You are discussing freedom. Who is ploughing? I will think about that out here.',
      'I would rather walk a little than come in and talk.',
    ],
  },
  poe: {
    zh: [
      '我在门外听你们的心跳。这比进去有意思。',
      '里面太亮了。我习惯暗一点的地方。',
      '我不进去。有些门开着，是为了让人不敢进。',
    ],
    en: [
      'From here I can hear your hearts. That is more interesting than coming in.',
      'It is too bright in there. I am used to darker rooms.',
      'I will not come in. Some doors are left open so that no one dares.',
    ],
  },
  marquez: {
    zh: [
      '我进去以后，你们会开始记不清刚才说了什么。',
      '这间屋子让我想起一个还没写完的下午。我在外面待着。',
      '你们继续。我在门外等一场雨。',
    ],
    en: [
      'Once I come in, you will begin to misremember what you just said.',
      'That room reminds me of an afternoon I never finished writing. I will stay out.',
      'Go on. I am waiting out here for rain.',
    ],
  },
  mishima: {
    zh: [
      '我进去会想让这间屋子变得更锋利。算了。',
      '你们的话太软了。我在外面站得直一点。',
      '我不进去。有些场合，最好保持距离。',
    ],
    en: [
      'If I came in, I would want to make that room sharper. Never mind.',
      'Your sentences are too soft. I will stand straighter out here.',
      'I will not come in. Some occasions are best kept at a distance.',
    ],
  },
  wilde: {
    zh: [
      '里面的人都在认真地说话。这个我最受不了。',
      '我进去只会抢你们的话。今天让你们说。',
      '在门外站着比较好看。这是唯一的理由。',
    ],
    en: [
      'Everyone in there is speaking seriously. That I cannot bear.',
      'I would only take the conversation from you. Let it be yours tonight.',
      'Standing in the doorway is better looking. That is the only reason.',
    ],
  },
  austen: {
    zh: [
      '你们这段对话，我可以写成一章。就不必亲自进去了。',
      '我进去会开始算你们各自的收入。太不礼貌。',
      '门口站着挺好。这里能看清谁在讨好谁。',
    ],
    en: [
      'I could make a chapter of this conversation. No need to attend it in person.',
      'If I came in I would begin reckoning your incomes. Most rude.',
      'The doorway suits me. From here one sees exactly who is courting whom.',
    ],
  },
  calvino: {
    zh: [
      '这间屋子我在别的地方见过。就不重复了。',
      '你们的对话像一座还没建完的城。我在外面看图纸。',
      '我站在门外，正好是这本书的封面。',
    ],
    en: [
      'I have seen this room somewhere else. I will not repeat it.',
      'Your conversation is a city still under construction. I will read the plans from here.',
      'Standing in the doorway, I happen to be this book’s cover.',
    ],
  },
  zhangailing: {
    zh: [
      '人太多了。我在外面听，听得更清楚。',
      '你们说得太圆满。圆满的话我一般不接。',
      '我进去会看见你们每个人心里的算计。今天不想看。',
    ],
    en: [
      'Too many people. I hear it better from out here.',
      'You have made it too complete. I seldom pick up a sentence that is already complete.',
      'Inside, I would see the calculation in each of you. I would rather not, tonight.',
    ],
  },
};

// Only used if a person arrives without a pool — keeps the door speaking even
// while the voices are still being written.
const FALLBACK: Record<'philosopher' | 'writer', Voice> = {
  philosopher: {
    zh: ['我进去也只会把你们的话拆得更细。这次算了。'],
    en: ['I would only take your sentence apart more finely. Not this time.'],
  },
  writer: {
    zh: ['我站在门外听就够了。'],
    en: ['I can hear enough from out here.'],
  },
};

// Stable, not random: the same person at the same point in the conversation
// says the same thing, and the next refusal gets the next line in the pool.
export function refusalLine(person: Person, lang: 'zh' | 'en', seed = 0) {
  const pool = REFUSALS[person.id] ?? FALLBACK[person.kind === 'philosopher' ? 'philosopher' : 'writer'];
  const lines = pool[lang];
  const hash = [...person.id].reduce((n, c) => n + c.charCodeAt(0), 0);
  return lines[(hash + seed) % lines.length];
}