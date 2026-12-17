import type { Guide, WalkLang } from './paris-time-walk';
type Local = { zh: string; en: string };
type Question = { id:string; prompt:Local; reply:Local };

export const walkIntroductions: Record<Guide, Local> = {
  sartre: {
    zh:'先进来，到炉边看看。这里有一张桌子，上午可以摊开几页稿子，下午还有地方让朋友拉一把椅子。我想带你看的不是谁坐过，是一张桌子怎么让一天慢下来。',
    en:'Come in and look by the stove. There’s a table you could spread pages on in the morning and still pull up a chair for a friend in the afternoon. I don’t want to show you who sat where, but how a table can slow a day down.',
  },
  kafka: {
    zh:'我认不得这个年代的店，也说不出谁坐过这里。我倒能从故事里借一张凳子来。你先帮我看，它是朝着同桌的人，还是朝着门？',
    en:'I don’t know the café in this era, or who sat here. I can borrow a stool from a story, though. Tell me where you would put it: facing someone at the table, or facing the door?',
  },
};

export const walkFollowups: Record<Guide, readonly [Question, Question]> = {
  sartre: [
    {
      id:'stove',
      prompt:{zh:'炉边为什么坐得住？',en:'What made it possible to stay by the stove?'},
      reply:{
        zh:'战时还能取暖，的确让这里不同。可有暖气不等于人人都留得下。你可以接着看：一个人得有什么，才能把靠炉子的半小时变成一个能写东西的上午？',
        en:'Being able to get warm during the war did make this place different. But a heated room isn’t a guarantee that anyone can stay. What would it take to turn half an hour by the stove into a morning you could write in?',
      },
    },
    {
      id:'table',
      prompt:{zh:'这张桌子上午和下午有什么不同？',en:'How was the table different in the morning and afternoon?'},
      reply:{
        zh:'桌面没变，是来的人改变了它的用处。纸铺开时，它是书桌；有人回来接着聊时，先要给别人让一块地方。',
        en:'The surface stayed the same, but people changed what it was for. With pages spread across it, it was a desk. When someone returned to talk, you made a space for them.',
      },
    },
  ],
  kafka: [
    {
      id:'gate',
      prompt:{zh:'门没关，人就能进去吗？',en:'If the door is open, can you go in?'},
      reply:{
        zh:'故事里的门开着，回答却是现在不行。不要只看锁，也听听那个「现在」有没有说到什么时候为止。',
        en:'The gate in the story is open, but the answer is not now. Look past the lock and listen to that “now”: does it have an end?',
      },
    },
    {
      id:'stool',
      prompt:{zh:'有人给我一张椅子，这算欢迎吗？',en:'If someone offers me a chair, does that mean I’m welcome?'},
      reply:{
        zh:'不妨先看椅子被放在哪里。在我那则故事里，来人有了凳子，却还是坐在门边。被招待和被允许进去，原来可以同时是两件事。',
        en:'Look first at where they put it. The man in my story is given a stool, but he is still sitting by the gate. Hospitality and admission don’t have to be the same thing.',
      },
    },
  ],
};

export function walkStageContext(guide: Guide, lang: WalkLang): string {
  if (lang==='zh') return guide==='sartre'
    ? '由预写的巴黎时空散步续来。地点：圣日耳曼花神咖啡馆，德占时期情境。巴黎市资料讲到战时供暖，店史转述萨特早上工作、下午回来交谈。只把这些当作可查史料；不编当天时间、座位、私人见闻或当代亲历。'
    : '由预写的巴黎时空散步续来。地点：圣日耳曼花神咖啡馆，德占时期情境。卡夫卡在此只是一位跨时代读者，不能回忆这个时期或这家店。可用他1915年小说《在法的门前》门开着但守门人只给门外的凳子的场景来阅读问题。';
  return guide==='sartre'
    ? 'Continue the scripted Paris time walk. The topic is Café de Flore in Saint-Germain during the Occupation. The city records wartime heating, and the house reproduces Sartre recalling morning work and afternoon conversation. Use only these as documented context; do not invent a dated visit, seat, private memory, or contemporary first-hand knowledge.'
    : 'Continue the scripted Paris time walk. The topic is Café de Flore in Saint-Germain during the Occupation. Kafka is a fictional guest, not a witness to this café or time. Use the open gate and stool at the threshold in his 1915 fiction Before the Law as a reading, not biography.';
}
