export type WalkLang = 'zh' | 'en';
export type Era = 'now' | 'past';
export type Guide = 'sartre' | 'kafka';
export type Lens = 'threshold' | 'staying' | 'returning';
type Local = { zh: string; en: string };
type Source = { label: Local; detail: Local; href: string };
type Entry = { note: Local; question: Local; look: Local };
export const PARIS_WALK_ROUTE = '/cities/paris/time-walk';
export const PARIS_WALK_HREF = PARIS_WALK_ROUTE+'?skip=1';

export const WALK_LENSES: readonly Lens[] = ['threshold','staying','returning'];
export const lensLabels: Record<Lens,Local> = {
  threshold:{zh:'谁觉得能进去',en:'Who feels free to enter'},
  staying:{zh:'什么让人留下',en:'What lets someone stay'},
  returning:{zh:'回来时在找什么',en:'What we look for on returning'},
};

export const address = '172 boulevard Saint-Germain';
export const WALK_SOURCES = {
  postcard: {
    label:{zh:'卡纳瓦莱博物馆：花神咖啡馆明信片',en:'Musée Carnavalet: Café de Flore postcard'},
    detail:{zh:'馆藏 2018.5.1756。门面、遮阳篷与露台入镜；馆方将制作年代标为约 1940 年，背面的 1946 年 9 月邮戳不是拍摄日期。',
      en:'Object 2018.5.1756 shows the frontage, awning and terrace. The museum dates the postcard to around 1940; the September 1946 postmark is not the date of the view.'},
    href:'https://www.parismuseescollections.paris.fr/fr/musee-carnavalet/oeuvres/cafe-de-flore-172-boulevard-saint-germain-paris',
  },
  heat: {
    label:{zh:'巴黎市：沿着波伏瓦的足迹',en:'Ville de Paris: In Simone de Beauvoir’s footsteps'},
    detail:{zh:'巴黎市的步行资料把这个地址列为波伏瓦与萨特常去的地方，并说明店里在战时仍有暖气。并非对某一天的现场记录。',
      en:'The city’s walking account lists this address as a place Beauvoir and Sartre frequented, and says it stayed heated during the war. It is not a record of a particular day.'},
    href:'https://www.paris.fr/pages/sur-les-pas-de-simone-de-beauvoir-ecrivaine-et-feministe-emblematique-de-paris-21516',
  },
  sartrerecall: {
    label:{zh:'花神咖啡馆：店方转载的萨特回忆',en:'Café de Flore: Sartre’s recollection, reproduced by the café'},
    detail:{zh:'店史写到室内有炉子，并转载萨特对自己日常的回忆：早上在这里工作，下午回来和朋友交谈。这里转述其内容，不给回忆硬配一个日期。',
      en:'The house history describes a stove and reproduces Sartre recalling his routine: working here in the morning and returning in the afternoon to speak with friends. Paraphrased here; it is not assigned to a particular date.'},
    href:'https://cafedeflore.fr/dans-les-coulisses-dun-cafe-culte/',
  },
  kafka: {
    label:{zh:'卡夫卡：《在法的门前》原刊影印',en:'Kafka: Before the Law, facsimile of the original printing'},
    detail:{zh:'1915 年刊行。门开着，守门人说现在不能进去，又给来人一张凳子，让他坐在门边。这是小说中的场景，不是卡夫卡的巴黎见闻。',
      en:'Published in 1915. The gate is open, but the keeper says the man cannot enter now; he gives him a stool beside it. This is a scene from fiction, not a Paris recollection.'},
    href:'https://de.wikisource.org/wiki/Seite:De_Kafka_Vor_dem_Gesetz_2a.jpg',
  },
} as const satisfies Record<string, Source>;

export const guides: Record<Guide,{name:Local; role:Local; source:Source}> = {
  sartre: {
    name:{zh:'萨特',en:'Sartre'},
    role:{zh:'这个地址的常客 · 留有回忆',en:'A regular at this address · published recollection'},
    source:WALK_SOURCES.sartrerecall,
  },
  kafka: {
    name:{zh:'卡夫卡',en:'Kafka'},
    role:{zh:'跨时代的访客 · 不可能见过这个年代',en:'A guest across time · not a witness to this era'},
    source:WALK_SOURCES.kafka,
  },
};

export const envelopeExample: Record<WalkLang, {observation:string; question:string}> = {
  zh:{observation:'玻璃那边有一张空桌。门开着，我却站在外面。',question:'门没锁，为什么我还是觉得自己不能进去？'},
  en:{observation:'There is an empty table behind the glass. The door is open, but I am still standing outside.',question:'If the door is open, why do I still feel like I can’t go in?'},
};
export type Carry = Readonly<{ observation: string; question: string; lens: Lens; sample: boolean }>;

const term: Record<Lens, RegExp> = {
  threshold: /门|进|座|坐不|空桌|属于|资格|允许|等候|\b(?:door|threshold|enter|allowed|belong|seat|permission|invited?)\b/iu,
  staying: /冷|热|炉|取暖|留下|停留|工作|写作|消费|赶走|账单|\b(?:cold|warm(?:th)?|heat|stove|stay|staying|write|writing|work(?:ing)?|buy|afford|bill|linger|leave)\b/iu,
  returning: /回来|回去|变了|一样|过去|记得|想念|怀念|旧照|\b(?:return|returned|miss(?:ing)?|remember|back|changed|used to|same|before|again|lost)\b/iu,
};
const footing = /租金|房租|续租|租约|租不起|搬走|住房|被迫搬|房东|\b(?:rents?|housing|leases?|landlord|eviction|displaced|priced out)\b/iu;
export function pickLens(observation:string,question:string):Lens {
  if (footing.test(question) || footing.test(observation)) return 'staying';
  return WALK_LENSES.find(l=>term[l].test(question))
    ?? WALK_LENSES.find(l=>term[l].test(observation))
    ?? 'threshold';
}
export function makeCarry(observation:string,question:string,sample=false):Carry|null {
  const o=observation.trim().slice(0,220), q=question.trim().slice(0,180);
  return o&&q?{observation:o,question:q,lens:pickLens(o,q),sample}:null;
}

const WRITING: Record<Guide, Record<Lens,Entry>> = {
  sartre: {
    threshold:{
      note:{zh:'炉子让人有理由进门，可一张桌子留不留得住人，还要看店里容许人在那儿做什么。先别只数空椅子。',
        en:'The stove gave people a reason to step inside. Whether a table let them stay depended on what they could do there. Don’t just count the empty chairs.'},
      question:{zh:'走进一间店以后，谁还能不解释自己来做什么，就把那张椅子坐热？',
        en:'Once inside, who could warm a chair without having to explain what they came to do?'},
      look:{zh:'回到门外，再看人们进门后做的第一件事：等候、点单，还是坐下。',en:'Back at the door, notice what people do first when they enter: wait, order, or sit.'},
    },
    staying:{
      note:{zh:'那张桌子不是一直在做同一份工作：早上用来写，下午用来谈。炉子留住的不光是体温，也是不用在路上赶时间的几个钟头。',
        en:'The table didn’t do the same work all day: in the morning it held pages, later a conversation. The stove offered not only warmth but hours you didn’t have to spend moving on.'},
      question:{zh:'哪怕门一直开着，谁还负担得起住在附近，能在这里把一件事从上午做到下午？',
        en:'Even with the door open, who can still afford to live nearby and finish something they started here in the morning?'},
      look:{zh:'只记一个细节：有人说完一句后，是马上起身，还是还能坐一会儿？',en:'Notice one detail: does someone get up as soon as they finish speaking, or can they sit a little longer?'},
    },
    returning:{
      note:{zh:'你也许找的是上午能写作、下午有人回来接话的那段时间，不只是旧门面的样子。照片留得住一个门口，留不住一天怎么被过完。',
        en:'Perhaps you’re looking for the hours when work gave way to friends coming back to talk. A photograph can keep the doorway, not the way a day was spent.'},
      question:{zh:'如果门面和桌子都没有变，却再也不能在这里过一整个下午，你还觉得它是原来的地方吗？',
        en:'If the doorway and the table stayed the same but you could no longer spend an afternoon here, would it still be the same place?'},
      look:{zh:'别急着找同一张桌子。先找一个现在的人还会停下来的理由。',en:'Before you look for the same table, look for one reason someone still stops here today.'},
    },
  },
  kafka: {
    threshold:{
      note:{zh:'那篇小说里，门开着，人也得到一张凳子。只是凳子在门边；坐下来并不等于进去。',
        en:'In that story the gate is open, and the man is given a stool. But the stool is beside the gate. Sitting down and being admitted are different things.'},
      question:{zh:'如果有人给你一张椅子，你怎么知道那是邀请，不是请你在门边继续等？',
        en:'If someone offers you a chair, how do you tell an invitation from a request to keep waiting by the door?'},
      look:{zh:'比较门里和门外的座位。哪把椅子一坐下，就要继续朝门口看？',en:'Compare the chairs inside and out. From which one would you still have to watch the door?'},
    },
    staying:{
      note:{zh:'有人把凳子递给他，等待就有了形状。这样的体贴也会让人晚一点发觉，自己原来还在等许可。',
        en:'Once he is given a stool, the wait has a shape. The kindness can delay the moment he notices that he is still waiting for permission.'},
      question:{zh:'想在这里多待一会儿，和怕下一次就轮到自己，这两种等待从哪里看得出不同？',
        en:'What would tell you whether someone stays because they want to, or because they fear missing their turn?'},
      look:{zh:'留意一个人把椅子朝哪里挪：朝着同桌的人，还是朝着下一扇门。',en:'Watch which way someone moves their chair: toward a person, or toward the next door.'},
    },
    returning:{
      note:{zh:'门如果和上次一样开着，也不保证今天会有不同的回答。那张凳子的用处，在于让每次等待都像快有结果。',
        en:'A door that is open just as it was last time may still give you the same answer. The stool makes each wait feel nearly over.'},
      question:{zh:'你是在回来确认地方变了，还是还在等那句上次没等到的话？',
        en:'Did you come back to see whether the place had changed, or to hear the answer you never got last time?'},
      look:{zh:'找一个与门无关的变化：谁愿意离开，甚至没有回头。',en:'Look for a change that has nothing to do with the door: someone willing to leave without looking back.'},
    },
  },
};
export function guideReading(guide: Guide, lens: Lens, lang: WalkLang) {
  const copy=WRITING[guide][lens];
  return {note:copy.note[lang], question:copy.question[lang], look:copy.look[lang], source:guides[guide].source};
}
