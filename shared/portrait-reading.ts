// First-person material only. Third-party reception lives in the frontend, not here.
export type Localized = Readonly<{ zh: string; en: string }>;
export type SelfNote = Readonly<{
  id: string;
  title: Localized;
  date: string;
  context: Localized;
  observation: Localized;
  lens: Localized;
  terms: readonly string[];
  sourceUrl: string;
}>;
type PortraitReading = Readonly<{ name: Localized; self: readonly SelfNote[] }>;

export const portraitReading: Readonly<Partial<Record<string, PortraitReading>>> = {
  "kant": {
    "name": {
      "zh": "伊曼努尔·康德",
      "en": "Immanuel Kant"
    },
    "self": [
      {
        "id": "kant-enlightenment",
        "title": {
          "zh": "答复这个问题：什么是启蒙？",
          "en": "An Answer to the Question: What Is Enlightenment?"
        },
        "date": "1784",
        "context": {
          "zh": "面向公众的期刊文章；以服役军官和面向公众写作的军官为例。",
          "en": "A journal essay for the public, using an officer on duty and that officer writing for a public audience as examples."
        },
        "observation": {
          "zh": "受命值勤时与以研究者身份公开批评制度时，是同一个人，但发言的位置不同。",
          "en": "The same officer acts under orders while on duty and can criticize the system publicly when writing as a scholar. These are different positions from which to speak."
        },
        "lens": {
          "zh": "争议是关于规则本身、规则下的行动，还是有机会公开批评规则？先把三者分开。",
          "en": "Separate the rule, the action taken under it, and the opportunity to criticize it publicly."
        },
        "terms": [
          "启蒙",
          "纪律",
          "命令",
          "职责",
          "公开",
          "批评",
          "officer",
          "order",
          "office",
          "public",
          "obey",
          "criticism"
        ],
        "sourceUrl": "https://germanhistorydocs.org/en/the-holy-roman-empire-1648-1815/ghdi%3Adocument-3589"
      },
      {
        "id": "kant-orienting-dark",
        "title": {
          "zh": "什么是在思想中辨别方向？",
          "en": "What Does It Mean to Orient Oneself in Thinking?"
        },
        "date": "1786",
        "context": {
          "zh": "论在思想中辨方向的文章。剑桥出版社节选第 4 页附近。",
          "en": "An essay on orientation in thought. See the Cambridge excerpt around p. 4 of the PDF."
        },
        "observation": {
          "zh": "他想象摸黑走进一间熟悉的屋子。只要摸到一件记得位置的东西，就可以靠左右感重新辨清方向。",
          "en": "In a familiar dark room he imagines orienting himself once he can touch one remembered object and distinguish right from left."
        },
        "lens": {
          "zh": "一人笃定地说『那边』时，追问从哪里起算。他靠的可能是习惯，不是人人都能看到的路标。",
          "en": "When someone says ‘over there’ with certainty, ask where they are starting from. Their bearing may rely on familiarity rather than a public landmark."
        },
        "terms": [
          "摸黑",
          "左右",
          "方向",
          "路标",
          "习惯",
          "bearing",
          "left",
          "right",
          "dark",
          "orientation",
          "landmark"
        ],
        "sourceUrl": "https://assets.cambridge.org/97811071/49595/excerpt/9781107149595_excerpt.pdf#page=4"
      },
      {
        "id": "kant-palace-judgement",
        "title": {
          "zh": "《判断力批判》§2：眼前这座宫殿",
          "en": "Critique of Judgment §2: The palace in front of you"
        },
        "date": "1790",
        "context": {
          "zh": "第一部分讨论趣味判断，以宫殿为例。",
          "en": "The palace example in the opening discussion of judgments of taste."
        },
        "observation": {
          "zh": "有人问宫殿美不美，康德先列出别的回答：嫌做来只供瞻仰的建筑无用，也可以质疑支撑它的劳苦。这些不是他此刻要区分的那个审美判断。",
          "en": "Asked whether a palace is beautiful, Kant allows other responses: disdain for a building made to be stared at, or criticism of the labor it took. These are not the judgment he is isolating."
        },
        "lens": {
          "zh": "『这很好看』和『不值得这样建』可以同时说出口。问对方说的是哪件事，不必先决定哪句话作废。",
          "en": "‘That is beautiful’ and ‘It was not worth building this way’ can both be intelligible. Distinguish the judgments rather than invalidating one in advance."
        },
        "terms": [
          "宫殿",
          "漂亮",
          "建筑",
          "好看",
          "鉴赏",
          "palace",
          "beautiful",
          "beauty",
          "building",
          "taste",
          "labour",
          "labor"
        ],
        "sourceUrl": "https://www.gutenberg.org/files/48433/48433-h/48433-h.htm"
      },
      {
        "id": "kant-herbert-reply",
        "title": {
          "zh": "复玛丽亚·冯·赫伯特的信稿",
          "en": "Draft reply to Maria von Herbert"
        },
        "date": "1792",
        "context": {
          "zh": "给一位来信求助的读者的复信草稿。现存德文稿及英译。",
          "en": "A surviving draft reply to a reader who asked for help; the source reproduces the exchange in English."
        },
        "observation": {
          "zh": "他区分直接欺骗与没有把一切都说出来，也承认长期的保留会削弱友谊。没有用一个标签把沉默和说谎混为一谈。",
          "en": "He distinguishes deliberate deception from not saying everything, while recognizing that reserve can weaken friendship. He does not simply label silence a lie."
        },
        "lens": {
          "zh": "先问这句话究竟让对方相信了什么；诚实和把自己交代得一清二楚，并不是同一个问题。",
          "en": "Ask what the words made the other person believe. Honesty and telling everything about oneself are different questions."
        },
        "terms": [
          "说谎",
          "保留",
          "沉默",
          "秘密",
          "友谊",
          "信任",
          "诚实",
          "lie",
          "lying",
          "silence",
          "reserve",
          "friendship",
          "friend",
          "secret",
          "trust",
          "honesty"
        ],
        "sourceUrl": "https://web.cs.ucdavis.edu/~koehl/Teaching/ECS089/PDF_files/Kant_letter.pdf#page=2"
      }
    ]
  },
  "hegel": {
    "name": {
      "zh": "格奥尔格·威廉·弗里德里希·黑格尔",
      "en": "G. W. F. Hegel"
    },
    "self": [
      {
        "id": "hegel-abstract",
        "title": {
          "zh": "谁在抽象思维？",
          "en": "Who Thinks Abstractly?"
        },
        "date": "1807",
        "context": {
          "zh": "约 1807 年写成的短文，用街头和公共场合的小故事讽刺抽象判断。",
          "en": "A short essay written around 1807, using ordinary scenes to satirize abstract judgments."
        },
        "observation": {
          "zh": "看客说死囚只是一个杀人犯。在他看来，把一个称呼当作整个人，才是这里真正的抽象。",
          "en": "Spectators see only a murderer in the condemned man. For Hegel, letting one word wipe the rest of a person away is precisely what makes the judgment abstract."
        },
        "lens": {
          "zh": "有人给一个人下了标签时，找出这个标签让叙述漏掉了哪一件具体事。",
          "en": "When someone is reduced to a label, identify the particular detail that disappears under it."
        },
        "terms": [
          "标签",
          "判词",
          "看客",
          "抽象",
          "街头",
          "人",
          "crowd",
          "abstract",
          "label",
          "condemned",
          "spectator",
          "name"
        ],
        "sourceUrl": "https://www.marxists.org/reference/archive/hegel/works/se/abstract.htm"
      },
      {
        "id": "hegel-phenomenology-bud",
        "title": {
          "zh": "《精神现象学》序言：花苞、花和果实",
          "en": "Phenomenology of Spirit, Preface: Bud, blossom and fruit"
        },
        "date": "1807",
        "context": {
          "zh": "序言开头用植物比喻哲学立场之间的更替。",
          "en": "The plant example near the beginning of the preface compares successive philosophical positions."
        },
        "observation": {
          "zh": "开花让花苞消失，结果又让花退场；如果只说后一个证明前一个错了，就解释不了它们怎样属于同一棵植物的一生。",
          "en": "Blossom displaces the bud and fruit displaces the blossom. Calling each earlier stage wrong misses the shared life in which they are necessary."
        },
        "lens": {
          "zh": "遇到前后冲突时，别急着找中间答案。问后来的一步借了前一步什么，又在哪一点不能停在那里。",
          "en": "Do not look for a midpoint just because two phases conflict. Ask what the later step needed from the earlier one and why it could not stay there."
        },
        "terms": [
          "花苞",
          "果实",
          "开花",
          "阶段",
          "生长",
          "bud",
          "blossom",
          "fruit",
          "stage",
          "grows",
          "earlier"
        ],
        "sourceUrl": "https://www.marxists.org/reference/archive/hegel/works/ph/phprefac.htm"
      },
      {
        "id": "hegel-right-preface",
        "title": {
          "zh": "《法哲学原理》序言",
          "en": "Preface to Elements of the Philosophy of Right"
        },
        "date": "1821",
        "context": {
          "zh": "序言写于 1820 年；著作题名页为 1821 年。阅读序言结尾。",
          "en": "Preface dated 1820; the title page bears 1821. See the end of the preface."
        },
        "observation": {
          "zh": "写到一种生活形态已经成熟甚至衰老后，哲学才能理解它；理解不等于能把它变年轻。",
          "en": "He says philosophical understanding arrives once a form of life has developed, and understanding an aging form does not rejuvenate it."
        },
        "lens": {
          "zh": "别急着从故事提炼一套蓝图；先辨认里面已经长成的关系，看哪些此刻才说得清。",
          "en": "Before extracting a plan, look at the relationships that have already taken shape and ask what is only now intelligible."
        },
        "terms": [
          "黄昏",
          "制度",
          "习惯",
          "历史",
          "成熟",
          "理解",
          "dusk",
          "habit",
          "institutions",
          "mature",
          "change",
          "history"
        ],
        "sourceUrl": "https://www.marxists.org/reference/archive/hegel/works/pr/preface.htm"
      },
      {
        "id": "hegel-civil-wealth",
        "title": {
          "zh": "《法哲学原理》§§243–245：财富与贫困",
          "en": "Philosophy of Right §§243–245: Wealth and poverty"
        },
        "date": "1821",
        "context": {
          "zh": "同书另一个位置，讨论市民社会的运转，不把序言当成全部立场。",
          "en": "A later section on civil society in the same book, not a repetition of the preface."
        },
        "observation": {
          "zh": "社会的生产和财富增长，可以与一些劳动者愈发依赖、贫困同时发生。他甚至问，直接救济或增加工作为何都不能自动解除这个矛盾。",
          "en": "An expanding economy can accumulate wealth while making a class of workers more dependent and poor. Neither direct relief nor more work automatically dissolves the tension."
        },
        "lens": {
          "zh": "不要只问谁乐观谁悲观。看同一个安排如何一边扩大机会，一边让某些人失去选择。",
          "en": "Look for how one arrangement enlarges opportunity and reduces choice at the same time, rather than merely dividing the speakers into optimists and pessimists."
        },
        "terms": [
          "贫困",
          "财富",
          "市场",
          "工钱",
          "救济",
          "劳动",
          "wealth",
          "poverty",
          "workers",
          "market",
          "relief",
          "wages"
        ],
        "sourceUrl": "https://www.marxists.org/reference/archive/hegel/works/pr/prcivils.htm"
      }
    ]
  },
  "schopenhauer": {
    "name": {
      "zh": "阿图尔·叔本华",
      "en": "Arthur Schopenhauer"
    },
    "self": [
      {
        "id": "schopenhauer-aesthetic",
        "title": {
          "zh": "《作为意志和表象的世界》§38",
          "en": "The World as Will and Idea, §38"
        },
        "date": "1819",
        "context": {
          "zh": "第一卷论审美经验的一节；以英译本编号定位。",
          "en": "A section of Volume I on aesthetic experience; the link points to the numbered English edition."
        },
        "observation": {
          "zh": "观看景物不必一直问它对自己有什么用。专注于眼前的东西时，欲求可以暂时退到一边。",
          "en": "We do not have to keep asking what a scene is good for. In absorbed attention, wanting can temporarily recede."
        },
        "lens": {
          "zh": "这段文字里，有没有一样东西可以先看着，不急着使用它或解释它的价值？",
          "en": "Which thing in the scene could simply be looked at, before deciding how to use it or what it is worth?"
        },
        "terms": [
          "景物",
          "看",
          "绘画",
          "音乐",
          "欲望",
          "风景",
          "landscape",
          "music",
          "painting",
          "want",
          "wanting",
          "contemplation"
        ],
        "sourceUrl": "https://www.gutenberg.org/files/38427/38427-h/38427-h.html"
      },
      {
        "id": "schopenhauer-porcupines",
        "title": {
          "zh": "豪猪的寓言",
          "en": "The Porcupines"
        },
        "date": "1851",
        "context": {
          "zh": "《附录与补遗》第二卷第 396 节。是他写的寓言，并非自传。",
          "en": "A parable in Parerga and Paralipomena, vol. II, §396, not autobiography."
        },
        "observation": {
          "zh": "几只豪猪靠近彼此取暖，又被对方的刺扎得分开，直到找到尚可忍受的距离。",
          "en": "The porcupines gather for warmth, separate when they prick one another, and eventually settle on a tolerable distance."
        },
        "lens": {
          "zh": "别把靠近和离开只看成亲疏；先问过近和过远分别会失去什么。",
          "en": "Ask what is lost at each distance rather than deciding too quickly that nearness means affection or distance indifference."
        },
        "terms": [
          "距离",
          "取暖",
          "刺",
          "孤独",
          "陪伴",
          "冷",
          "distance",
          "warmth",
          "porcupines",
          "cold",
          "company",
          "solitude"
        ],
        "sourceUrl": "https://de.wikisource.org/wiki/Die_Stachelschweine"
      },
      {
        "id": "schopenhauer-quiet-work",
        "title": {
          "zh": "论噪声",
          "en": "On Noise"
        },
        "date": "1851",
        "context": {
          "zh": "《附录与补遗》的杂文；所链接英译常把它单列为一篇。",
          "en": "A piece from Parerga and Paralipomena, presented as a standalone essay in the linked translation."
        },
        "observation": {
          "zh": "他不是泛说人群让他烦，而是追着街头鞭子声写：思路被猛地切断，再安静下来也接不回原样。",
          "en": "Rather than simply complaining about people, he singles out a whip crack in the street: it breaks up thought, and the next quiet moment does not just restore it."
        },
        "lens": {
          "zh": "找出场景里那一个打断别人的声响，以及被打断的人本来在做什么。",
          "en": "Find the particular sound that interrupted somebody, and what that person was doing before they heard it."
        },
        "terms": [
          "噪声",
          "鞭子",
          "安静",
          "街声",
          "打断",
          "noise",
          "whip",
          "silence",
          "interruption",
          "break"
        ],
        "sourceUrl": "https://www.gutenberg.org/files/10732/old/10732-h/10732-h.htm"
      },
      {
        "id": "schopenhauer-own-thinking",
        "title": {
          "zh": "论独立思考",
          "en": "On Thinking for Oneself"
        },
        "date": "1851",
        "context": {
          "zh": "选自《附录与补遗》关于阅读和思考的短文；链接为 Saunders 英译。",
          "en": "A Parerga and Paralipomena essay on reading and thinking; the link is to Saunders’s English translation."
        },
        "observation": {
          "zh": "他不主张把书全合上。书能给大脑材料；区别在于手头已有一个念头时，是拿文本来检验，还是拿文本把念头挤走。",
          "en": "He is not telling readers to close every book. Reading can supply material, but it can also be used to drive a half-formed thought out before it gets tested."
        },
        "lens": {
          "zh": "会有人拿一句引用替代亲眼所见。把引用先放在旁边，看看原先那个念头还剩什么。",
          "en": "Set a borrowed line beside an observation rather than letting the quotation take the observation's place."
        },
        "terms": [
          "读书",
          "念头",
          "独立",
          "引用",
          "借",
          "reading",
          "borrow",
          "quotation",
          "think",
          "thought",
          "book"
        ],
        "sourceUrl": "https://www.gutenberg.org/files/10714/10714-h/10714-h.htm"
      }
    ]
  },
  "nietzsche": {
    "name": {
      "zh": "弗里德里希·尼采",
      "en": "Friedrich Nietzsche"
    },
    "self": [
      {
        "id": "nietzsche-truth-worn-coin",
        "title": {
          "zh": "论非道德意义上的真理与谎言",
          "en": "On Truth and Lies in a Nonmoral Sense"
        },
        "date": "1873",
        "context": {
          "zh": "1873 年写的未刊稿；定位到第一节关于概念和磨损钱币的段落。",
          "en": "A manuscript from 1873; see the discussion of concepts and worn coins in section I."
        },
        "observation": {
          "zh": "词要把不同的东西归在同一个名字下才能通用。他拿磨掉图案的钱币打比方：用熟了，人可能忘了那个说法曾经也是一幅图。",
          "en": "A common word must group unlike things. His worn coin image asks what happens when familiar usage makes us forget the picture that once stamped it."
        },
        "lens": {
          "zh": "别只问一个词真不真；问它让哪两样原本不相同的东西看起来变得相同。",
          "en": "Instead of only asking whether a word is true, ask which two unequal things it has made look alike."
        },
        "terms": [
          "钱币",
          "磨损",
          "比喻",
          "概念",
          "相同",
          "coin",
          "metaphor",
          "concept",
          "language",
          "worn",
          "leaf"
        ],
        "sourceUrl": "https://www.publicappeal.org/library/nietzsche/Nietzsche_various/on_truth_and_lies.htm"
      },
      {
        "id": "nietzsche-overbeck-spinoza",
        "title": {
          "zh": "致弗兰茨·奥弗贝克的明信片",
          "en": "Postcard to Franz Overbeck"
        },
        "date": "1881-07-30",
        "context": {
          "zh": "写给朋友的明信片；这里是他当时怎样读更早的斯宾诺莎，不意味着二人学说完全一致。",
          "en": "A postcard to a friend. It records how Nietzsche read an earlier Spinoza at the time, not an identity between their philosophies."
        },
        "observation": {
          "zh": "他兴奋地认出一位先行者，同时坦白自己以前几乎不了解斯宾诺莎。认出思想上的亲近也可以发生得很晚。",
          "en": "He is excited to have found a precursor and readily says he scarcely knew Spinoza before. An intellectual kinship can be discovered late."
        },
        "lens": {
          "zh": "毫无预期地遇见相近的想法时，可以先承认惊讶，再看差异，不必急着把对方写成自己的复本。",
          "en": "When an unexpected affinity appears, acknowledge the surprise, then look for the difference rather than turning the other thinker into a copy."
        },
        "terms": [
          "斯宾诺莎",
          "先行",
          "前辈",
          "亲近",
          "惊讶",
          "spinoza",
          "precursor",
          "kinship",
          "postcard",
          "surprised"
        ],
        "sourceUrl": "https://www.revistas.ufrj.br/index.php/tragica/article/download/27164/14960"
      },
      {
        "id": "nietzsche-gay-science",
        "title": {
          "zh": "《快乐的科学》§341",
          "en": "The Gay Science, §341"
        },
        "date": "1882",
        "context": {
          "zh": "以假设开头的短章，和对话者本人作出的选择分开读。",
          "en": "An aphorism written as a hypothetical, not as a reported event or a belief attributed to its reader."
        },
        "observation": {
          "zh": "假设同样的生活要无数次从头经过，连蛛和树间月光这样的小事也原样回来。他既写了诅咒这一消息的可能，也写了欢迎它的可能。",
          "en": "A thought experiment in which nothing is omitted when life repeats, not even a spider or the moonlight between the trees. He imagines both cursing and welcoming the news."
        },
        "lens": {
          "zh": "把判断放回到某个逃不开的实际细节，再追问它是否还站得住；允许对方不接受设问。",
          "en": "Test a judgment against an unavoidable concrete detail and ask if it still holds. The other reader need not accept the premise."
        },
        "terms": [
          "重来",
          "循环",
          "重复",
          "蜘蛛",
          "月光",
          "选择",
          "repeat",
          "recurrence",
          "spider",
          "moonlight",
          "again",
          "choice"
        ],
        "sourceUrl": "https://www.gutenberg.org/files/52124/52124-h/52124-h.htm"
      },
      {
        "id": "nietzsche-daybreak",
        "title": {
          "zh": "《朝霞》再版序言 §5",
          "en": "Daybreak, later preface §5"
        },
        "date": "1887",
        "context": {
          "zh": "这不是 1881 年初版的正文，是后来补写的序言。",
          "en": "This is the later preface, not the body of the 1881 first edition."
        },
        "observation": {
          "zh": "他把语文学比成手艺人对文字的细工，要人读得慢一点、能等待，不急着给出结论。",
          "en": "He likens philology to a craftsperson’s close work with language, demanding slower reading and the capacity to wait."
        },
        "lens": {
          "zh": "遇到一句太容易拿去当口号的话，就暂缓下结论，先看它是在哪个词上转了方向。",
          "en": "When a line is too easy to turn into a slogan, slow down and identify the word where the sentence changes direction."
        },
        "terms": [
          "慢读",
          "读词",
          "用词",
          "口号",
          "等待",
          "序言",
          "slow",
          "read",
          "word",
          "philology",
          "slogan",
          "patience"
        ],
        "sourceUrl": "https://www.gutenberg.org/files/39955/39955-h/39955-h.html"
      }
    ]
  },
  "husserl": {
    "name": {
      "zh": "埃德蒙德·胡塞尔",
      "en": "Edmund Husserl"
    },
    "self": [
      {
        "id": "husserl-britannica",
        "title": {
          "zh": "为《大英百科全书》写的现象学词条草稿",
          "en": "Draft Britannica article on phenomenology"
        },
        "date": "1927",
        "context": {
          "zh": "以所链接英译的词条草稿为准，不等同于后来刊载的定稿。",
          "en": "The linked English translation is a draft, not the final published entry."
        },
        "observation": {
          "zh": "他主张先搁置对对象是否实存的判断，观察一个东西怎样在知觉、回忆或想象里被给予。",
          "en": "He brackets judgments about the object's independent existence to examine how it is given in perception, recollection or imagination."
        },
        "lens": {
          "zh": "把谈话里的『那是什么』稍微放一放，问叙述者究竟是看见、记得，还是预期它出现。",
          "en": "Set aside what the thing is long enough to ask whether the narrator sees it, remembers it, or expects it to come into view."
        },
        "terms": [
          "知觉",
          "想象",
          "回忆",
          "看见",
          "预期",
          "意识",
          "perception",
          "recall",
          "remember",
          "imagine",
          "expect",
          "appearance"
        ],
        "sourceUrl": "https://www.metinbal.net/metin_bal_Courses_instructed_by/Course_Texts/Husserls_Phenomenology_Britannica_Article.pdf#page=4"
      },
      {
        "id": "husserl-ingarden-revision",
        "title": {
          "zh": "致罗曼·英伽登：巴黎讲稿之后",
          "en": "Letter to Roman Ingarden: After the Paris lectures"
        },
        "date": "1929-05-26",
        "context": {
          "zh": "克拉科夫雅盖隆大学档案所藏信件，附英文。与同事谈讲稿、翻译与出版。",
          "en": "Letter in the Jagiellonian University archive, with an English translation, about the lectures, translation and publication."
        },
        "observation": {
          "zh": "他写自己为巴黎讲座的稿子工作到疲倦，又把打字稿寄给科瓦雷询问翻译和能否刊出。严密的文本也有一道向别人交出去的门槛。",
          "en": "He describes exhausting work on the Paris lectures and sending a typescript to Koyré about translation and possible publication. A rigorous text still has to pass through other hands."
        },
        "lens": {
          "zh": "同一个观点从讲稿变成打字稿、再变成翻译，换了谁来读？不要把这些时刻当成一回事。",
          "en": "Who is reading when a lecture becomes a typescript and then a translation? Do not collapse those moments."
        },
        "terms": [
          "讲稿",
          "打字稿",
          "翻译",
          "出版",
          "听众",
          "lecture",
          "typescripts",
          "manuscript",
          "translation",
          "audience"
        ],
        "sourceUrl": "https://ingarden.archive.uj.edu.pl/en/archiwum/letter-from-edmund-husserl-written-26-05-1929/"
      },
      {
        "id": "husserl-vienna",
        "title": {
          "zh": "维也纳演讲：哲学与欧洲人的危机",
          "en": "Vienna lecture: Philosophy and the Crisis of European Humanity"
        },
        "date": "1935",
        "context": {
          "zh": "面向文化协会听众的晚年演讲；历史语境不是今日本产品的定义。",
          "en": "A late public lecture to a cultural association; its historical framing is not the application's own."
        },
        "observation": {
          "zh": "尽管他追求严格的方法，演讲里却反对把自然科学的解释方式当成精神生活的唯一解释。",
          "en": "Although he pursues a rigorous method, here he rejects the idea that natural science alone can account for the life of the mind and culture."
        },
        "lens": {
          "zh": "测量结果能说明什么、没回答什么？在认下它的准确性后，仍问这个处境对在场的人意味着什么。",
          "en": "Ask what the measurement establishes and what it leaves open. Accept precision without assuming it tells you what the situation means to the people in it."
        },
        "terms": [
          "科学",
          "测量",
          "数字",
          "生活",
          "精神",
          "解释",
          "science",
          "measure",
          "numbers",
          "meaning",
          "culture",
          "natural"
        ],
        "sourceUrl": "https://www.bmccedd.org/c9/husserl_philcris.html"
      },
      {
        "id": "husserl-levy-bruhl-letter",
        "title": {
          "zh": "致吕西安·列维-布留尔",
          "en": "Letter to Lucien Lévy-Bruhl"
        },
        "date": "1935-03-11",
        "context": {
          "zh": "读过对方的人类学著作之后寄去的信；所链接为都柏林大学公布的英译。",
          "en": "A letter after reading the recipient’s anthropology; the link is to the English translation hosted by University College Dublin."
        },
        "observation": {
          "zh": "他对不同群体共同生活的世界产生兴趣，想把对历史世界的描述纳入现象学工作，而不是把研究局限在一个人的知觉里。这里不是认可当时人类学的等级语言。",
          "en": "He is interested in the worlds different groups live in together and sees the description of historical worlds as work for phenomenology, not just a study of solitary perception. This does not endorse the period's anthropological hierarchies."
        },
        "lens": {
          "zh": "有人说『事情本来就是这样』时，追问这是谁和谁一起学会的日常，而不是只问他一个人看见了什么。",
          "en": "When someone says ‘that is just how things are,’ ask who learned that way of living together, not only what one person saw."
        },
        "terms": [
          "人类学",
          "群体",
          "共同",
          "历史世界",
          "生活世界",
          "anthropology",
          "together",
          "community",
          "historical",
          "lifeworld"
        ],
        "sourceUrl": "https://www.ucd.ie/t4cms/Husserls%20Letter%20to%20LevyBruhl%20translation%202008.pdf"
      }
    ]
  },
  "benjamin": {
    "name": {
      "zh": "瓦尔特·本雅明",
      "en": "Walter Benjamin"
    },
    "self": [
      {
        "id": "book-crates",
        "title": {
          "zh": "打开我的藏书",
          "en": "Unpacking My Library"
        },
        "date": "1931",
        "context": {
          "zh": "随笔从还未整理的藏书写起。",
          "en": "An essay beginning with books still being unpacked."
        },
        "observation": {
          "zh": "书的意义不只在书页里；一本书的买来、找到或收到，也是收藏者记得的故事。",
          "en": "A volume holds more than its printed contents: the collector remembers how it was found, bought, or given."
        },
        "lens": {
          "zh": "问同一本书为什么非留这一册。",
          "en": "Ask why a reader keeps this particular copy."
        },
        "terms": [
          "收藏",
          "书的来路",
          "旧书",
          "书架",
          "collection",
          "bookshelf",
          "copy",
          "unpacking"
        ],
        "sourceUrl": "https://www.tetragrammaton.com/article/unpacking-my-library-1931"
      },
      {
        "id": "storyteller",
        "title": {
          "zh": "讲故事的人",
          "en": "The Storyteller"
        },
        "date": "1936",
        "context": {
          "zh": "论俄国作家列斯科夫，也借此比较口传故事与新闻。",
          "en": "An essay on the Russian writer Nikolai Leskov that also sets oral storytelling beside news."
        },
        "observation": {
          "zh": "新闻强调及时解释；好的故事不把原因说尽，听众才有余地把它带进自己的生活，再讲给别人。",
          "en": "News comes with its explanation and expires quickly; a story leaves room for listeners to carry it into their own lives and tell it again."
        },
        "lens": {
          "zh": "同是一条街上的旧事，谁讲、谁还会接着讲，比问它有什么寓意更有意思。",
          "en": "On an old street, ask who tells the story and who would tell it next, not what moral it encodes."
        },
        "terms": [
          "讲故事",
          "news",
          "可转述的经验"
        ],
        "sourceUrl": "https://arl.human.cornell.edu/linked%20docs/Walter%20Benjamin%20Storyteller.pdf"
      },
      {
        "id": "work-of-art",
        "title": {
          "zh": "机械复制时代的艺术作品",
          "en": "The Work of Art in the Age of Mechanical Reproduction"
        },
        "date": "1936",
        "context": {
          "zh": "关于摄影、电影与艺术复制的论文；版本不止一个。",
          "en": "An essay on photography, cinema, and reproduction, which exists in several versions."
        },
        "observation": {
          "zh": "复制会削弱原作独一无二的在场，却也能把作品带到原先不能接近它的人面前；两件事并不冲突。",
          "en": "Reproduction weakens the original's unique presence while bringing the work within reach of people who could not encounter it before."
        },
        "lens": {
          "zh": "一张剧院海报到了陌生人手里，不必先判它是赝品或进步；看距离和观看条件怎么变。",
          "en": "When a theater poster reaches a stranger, ask how distance and conditions of viewing have changed before calling it fake or progress."
        },
        "terms": [
          "aura",
          "大众观看",
          "复制"
        ],
        "sourceUrl": "https://writing.upenn.edu/~taransky/Art%20in%20the%20age%20of%20mechanical.pdf"
      },
      {
        "id": "childhood-loggias",
        "title": {
          "zh": "1900年前后的柏林童年：凉廊",
          "en": "Berlin Childhood around 1900: Loggias"
        },
        "date": "1938",
        "context": {
          "zh": "流亡时重写的回忆集，最终稿完成于1938年，后世刊印。",
          "en": "An exile-era memoir cycle; the final version was completed in 1938 and published posthumously."
        },
        "observation": {
          "zh": "童年的城市并非从大事记返回，而从半在室内半在室外的凉廊、院里的声音和习惯重新出现。",
          "en": "The childhood city returns not as a chronology but through the loggia between indoors and outside, with its courtyard sounds and routines."
        },
        "lens": {
          "zh": "请人回忆一处在家内外之间的地方，而不是给整座城定调。",
          "en": "Ask for one place between home and the street instead of asking for a verdict on the city."
        },
        "terms": [
          "童年",
          "loggia",
          "阳台",
          "庭院",
          "回忆",
          "balcony",
          "courtyard",
          "childhood"
        ],
        "sourceUrl": "https://english.hawaii.edu/zuern/berlin/W%20Benjamin.pdf"
      }
    ]
  },
  "sartre": {
    "name": {
      "zh": "让-保罗·萨特",
      "en": "Jean-Paul Sartre"
    },
    "self": [
      {
        "id": "waiter",
        "title": {
          "zh": "存在与虚无：咖啡馆侍者",
          "en": "Being and Nothingness: The Café Waiter"
        },
        "date": "1943",
        "context": {
          "zh": "论自欺的章节，用侍者的动作作例子。",
          "en": "The chapter on bad faith uses a waiter's movements as an example."
        },
        "observation": {
          "zh": "侍者动作殷勤得有点过头，好像要把自己做成“侍者”这个角色。萨特不是说他没在工作，而是说职业不能把人定义完。",
          "en": "The waiter performs his role with exaggerated precision, as though he could make himself nothing but a waiter. The work is real; it cannot exhaust who he is."
        },
        "lens": {
          "zh": "问一个人什么时候在尽责，什么时候借职责说自己没有选择。",
          "en": "Ask when someone is doing a job and when they use the job to say they have no choice."
        },
        "terms": [
          "自欺",
          "bad faith",
          "角色"
        ],
        "sourceUrl": "https://home.hiroshima-u.ac.jp/akyah59/Sartre_~Etre_et_Neant/being-and-nothingness.pdf#page=120"
      },
      {
        "id": "student",
        "title": {
          "zh": "存在主义是一种人道主义：学生的抉择",
          "en": "Existentialism Is a Humanism: The Student's Choice"
        },
        "date": "1945",
        "context": {
          "zh": "1945 年巴黎演讲，1946 年刊行；例子发生在战争中。",
          "en": "A Paris lecture delivered in 1945 and published in 1946; its example is set during the war."
        },
        "observation": {
          "zh": "学生要在照料母亲和离开去参加自由法国力量之间选。前者能立即帮到一个人，后者面向许多人，却不保证自己真能帮上；没有现成规则替他权衡。",
          "en": "A student must choose between caring for his mother and leaving to join the Free French. One offers immediate help to a particular person; the other has a wider aim but uncertain effects. No ready rule settles the balance."
        },
        "lens": {
          "zh": "选择并不让两边代价消失。先辨认谁会失去什么，再问愿为哪项后果负责。",
          "en": "Choosing does not erase the costs. Identify who loses what, then ask which consequences one is willing to answer for."
        },
        "terms": [
          "责任",
          "choosing",
          "照料与公共义务"
        ],
        "sourceUrl": "https://www.marxists.org/reference/archive/sartre/works/exist/sartre.htm"
      },
      {
        "id": "black-orpheus",
        "title": {
          "zh": "黑色奥菲斯",
          "en": "Black Orpheus"
        },
        "date": "1948",
        "context": {
          "zh": "为塞内加尔诗人桑戈尔编选的法语诗集所写序言。",
          "en": "Preface to a French-language poetry anthology edited by Senegalese poet Léopold Sédar Senghor."
        },
        "observation": {
          "zh": "他让习惯观看别人的白人读者体会被观看的位置；但后来又用自己的历史框架安排黑人认同的走向。",
          "en": "He makes white readers accustomed to looking confront being looked at, yet places Black self-affirmation within his own account of history."
        },
        "lens": {
          "zh": "让旁人讲话不等于替他们规定讲完以后该走哪条路。",
          "en": "Giving someone the floor is not the same as deciding where their speech should lead."
        },
        "terms": [
          "目光",
          "殖民",
          "négritude"
        ],
        "sourceUrl": "https://www.amherst.edu/system/files/media/0027/Jean_Paul_Sartre__Black_Orpheus.pdf"
      },
      {
        "id": "nobel-refusal",
        "title": {
          "zh": "关于拒绝诺贝尔文学奖",
          "en": "Statement on the Nobel Prize"
        },
        "date": "1964-10-22",
        "context": {
          "zh": "向瑞典记者发表的声明；所附是当年英译。",
          "en": "Statement to Swedish journalists; linked to its contemporary English translation."
        },
        "observation": {
          "zh": "他不愿作家被荣誉变成一种机构，但也说若奖项在阿尔及利亚战争期间代表集体争取的自由，自己可能接受。",
          "en": "He resists turning a writer into an institution, yet says he might have accepted had the prize, during the Algerian war, honored the freedom they fought for."
        },
        "lens": {
          "zh": "别先问要不要奖，问它奖励谁，又会让谁替这称号发言。",
          "en": "Ask not only whether to take the prize, but whom it honors and whom its title will make speak on behalf of others."
        },
        "terms": [
          "荣誉",
          "institution",
          "拒绝",
          "奖项",
          "nobel",
          "prize",
          "award",
          "honour"
        ],
        "sourceUrl": "https://www.nybooks.com/articles/1964/12/17/sartre-on-the-nobel-prize/"
      }
    ]
  },
  "beauvoir": {
    "name": {
      "zh": "西蒙娜·德·波伏瓦",
      "en": "Simone de Beauvoir"
    },
    "self": [
      {
        "id": "adventurer",
        "title": {
          "zh": "模棱两可的伦理学：冒险家",
          "en": "The Ethics of Ambiguity: The Adventurer"
        },
        "date": "1947",
        "context": {
          "zh": "第二部分把冒险家作为自由的一种不完整尝试。",
          "en": "Part II treats the adventurer as an incomplete attempt at freedom."
        },
        "observation": {
          "zh": "冒险家能挣脱现成价值、享受发起行动；可若他只在乎自己在行动，其他人仍可能变成工具。她没有把敢选择直接等同于选择得好。",
          "en": "The adventurer breaks from ready-made values and delights in acting, but may turn others into instruments if only his own agency matters. Daring to choose is not yet choosing well."
        },
        "lens": {
          "zh": "追问一个看似自由的计划：谁能加入、改写或说不？",
          "en": "Ask of a seemingly free project: who can join it, reshape it, or say no?"
        },
        "terms": [
          "ambiguity",
          "自由",
          "adventurer"
        ],
        "sourceUrl": "https://www.marxists.org/reference/subject/ethics/de-beauvoir/ambiguity/ch02.htm"
      },
      {
        "id": "train-compartment",
        "title": {
          "zh": "第二性：谁是他者？",
          "en": "The Second Sex: Who Is the Other?"
        },
        "date": "1949",
        "context": {
          "zh": "导言，从一节车厢里旅客临时结成的“我们”讲起。",
          "en": "The introduction uses passengers' temporary sense of “us” in a train compartment."
        },
        "observation": {
          "zh": "陌生人也能临时被划为“别人”。她要解释的是，为何男性与女性的关系不像车厢那样容易互换视角，而一方长期被看作默认的人。",
          "en": "Even strangers can briefly become outsiders. Her question is why the relation between men and women does not readily reverse in the same way, and why one side passes for the human default."
        },
        "lens": {
          "zh": "遇到写着“普通人”的规则，看看谁必须额外解释自己不是例外。",
          "en": "When a rule says “ordinary people,” ask who has to explain why they are not an exception."
        },
        "terms": [
          "他者",
          "Other",
          "默认的人"
        ],
        "sourceUrl": "https://www.marxists.org/reference/subject/ethics/de-beauvoir/2nd-sex/introduction.htm"
      },
      {
        "id": "gobeil-fiction",
        "title": {
          "zh": "巴黎评论访谈：写作与经验",
          "en": "Paris Review Interview: Writing and Experience"
        },
        "date": "1965",
        "context": {
          "zh": "玛德莱娜·戈贝伊访问，谈小说、自传与写作。",
          "en": "Madeleine Gobeil interviews her about fiction, autobiography and writing."
        },
        "observation": {
          "zh": "她从亲历取材，但没有把小说等同于回忆录：小说可重组处境，让从未实际发生的关系变得可理解。",
          "en": "She draws on lived experience without equating fiction with memoir: fiction can rearrange situations to make relations intelligible that never literally happened."
        },
        "lens": {
          "zh": "辨认处境里的真实，不把人物塞回作者的私人履历。",
          "en": "Look for the truth of the situation without reducing characters to the author's private history."
        },
        "terms": [
          "小说",
          "经验",
          "虚构",
          "novel",
          "experience",
          "fiction"
        ],
        "sourceUrl": "https://www.theparisreview.org/interviews/4444/the-art-of-fiction-no-35-simone-de-beauvoir"
      },
      {
        "id": "manifesto-343",
        "title": {
          "zh": "343人宣言",
          "en": "Manifesto of the 343"
        },
        "date": "1971-04-05",
        "context": {
          "zh": "波伏瓦撰写并签署的联合公开声明；法国国民议会回顾首刊。",
          "en": "Collective public declaration drafted and signed by Beauvoir; the National Assembly recalls its publication."
        },
        "observation": {
          "zh": "用许多人同时公开一项被迫保持私密的经历，把孤立的个人风险改成向公共制度提出的要求。",
          "en": "Many women publicly acknowledge an experience forced into private secrecy, turning isolated personal risk into a claim addressed to institutions."
        },
        "lens": {
          "zh": "问一个困境为何必须独自承担，以及何时大家一起说才让它成为公共问题。",
          "en": "Ask why a problem must be borne alone, and when saying it together makes it a public issue."
        },
        "terms": [
          "联合行动",
          "身体自主",
          "声明",
          "manifesto",
          "solidarity",
          "signature"
        ],
        "sourceUrl": "https://www2.assemblee-nationale.fr/15/evenements/2021/manifeste-des-343-c-etait-il-y-a-cinquante-ans"
      }
    ]
  },
  "arendt": {
    "name": {
      "zh": "汉娜·阿伦特",
      "en": "Hannah Arendt"
    },
    "self": [
      {
        "id": "refugees",
        "title": {
          "zh": "我们难民",
          "en": "We Refugees"
        },
        "date": "1943",
        "context": {
          "zh": "发表于《梅诺拉杂志》，以流亡的德国犹太人所处的环境为背景。",
          "en": "Published in The Menorah Journal, from the position of German Jewish exiles."
        },
        "observation": {
          "zh": "她注意到许多流亡者宁愿说自己是新来的移民，而不愿被叫作难民。换一个称呼能帮助自己融入，却不能让失去的家园、职业与语言回来。",
          "en": "Many exiles prefer to call themselves newcomers or immigrants rather than refugees. A different name may ease assimilation, without restoring home, occupation, or language."
        },
        "lens": {
          "zh": "问换地方的人，哪一句自我介绍是自己选的，哪一句是为了让别人安心。",
          "en": "Ask what part of a newcomer’s introduction they chose and what part they say to make others comfortable."
        },
        "terms": [
          "流亡",
          "refugee",
          "assimilation"
        ],
        "sourceUrl": "https://www.learningforjustice.org/sites/default/files/general/TT_We%20Refugees.pdf"
      },
      {
        "id": "plural-action",
        "title": {
          "zh": "人的境况：与他人共同开始",
          "en": "The Human Condition: Acting in Plurality"
        },
        "date": "1958",
        "context": {
          "zh": "把行动区别于维持生活的劳动和制造物品的工作。",
          "en": "Distinguishes action from sustaining life and making things."
        },
        "observation": {
          "zh": "行动和言说在其他不同的人面前展开。能开始不等于能控制结果，因为其他人也能接下去或反对。",
          "en": "Action and speech take place among different people. Being able to begin does not mean being able to dictate the result, since others can respond or resist."
        },
        "lens": {
          "zh": "问谁能发起、谁能接手，不把共同生活当成制作一件可按图交付的东西。",
          "en": "Ask who can start and who can answer; do not treat collective life as a product built to specification."
        },
        "terms": [
          "复数性",
          "行动",
          "在场",
          "plurality",
          "appearance",
          "actions"
        ],
        "sourceUrl": "https://www.bard.edu/library/pdfs/Arendt-HumanCondition%28UChicago%29.pdf"
      },
      {
        "id": "scholem-reply",
        "title": {
          "zh": "致格肖姆·朔勒姆的回信",
          "en": "Reply to Gershom Scholem"
        },
        "date": "1963-07-24",
        "context": {
          "zh": "《耶路撒冷的艾希曼》出版后对朔勒姆批评的回信。",
          "en": "A letter answering Scholem's criticism after Eichmann in Jerusalem appeared."
        },
        "observation": {
          "zh": "她拒绝把对一个民族的爱当作判断的前提，但没有否认自己的犹太归属；对具体的人有感情，与把集体忠诚当作判断标准，是两回事。",
          "en": "She refuses to make love of a people a condition of judgment without disowning her Jewish belonging. Affection for particular people is different from treating collective loyalty as a test of judgment."
        },
        "lens": {
          "zh": "若朋友批评的是语气，先分开冷淡、判断和归属，不要自动判任何一项等于背叛。",
          "en": "When a friend objects to tone, distinguish coldness, judgment and belonging rather than equating any of them with betrayal."
        },
        "terms": [
          "判断",
          "belonging",
          "友情与公共争论"
        ],
        "sourceUrl": "https://www.loc.gov/collections/hannah-arendt-papers/articles-and-essays/evil-the-crime-against-humanity/"
      },
      {
        "id": "thinking",
        "title": {
          "zh": "思考与道德考量",
          "en": "Thinking and Moral Considerations"
        },
        "date": "1971",
        "context": {
          "zh": "公开发表的演讲稿；档案链接为未修订手稿。",
          "en": "Published lecture; the archive link is an unrevised manuscript."
        },
        "observation": {
          "zh": "她不把思考当作善良证书，而是追问在惯用话语和现成规则失灵时，和自己对话能否阻止某些行为。",
          "en": "She does not make thinking a certificate of virtue; she asks whether dialogue with oneself can interrupt conduct when stock language and rules fail."
        },
        "lens": {
          "zh": "在顺口说‘大家都这么做’之后，留一拍问自己做完还能否与自己相处。",
          "en": "After saying ‘everyone does it,’ pause to ask whether you could live with yourself afterward."
        },
        "terms": [
          "判断",
          "自我对话",
          "良心",
          "conscience",
          "judgment",
          "thinking"
        ],
        "sourceUrl": "https://www.loc.gov/item/mss1105601313/"
      }
    ]
  },
  "foucault": {
    "name": {
      "zh": "米歇尔·福柯",
      "en": "Michel Foucault"
    },
    "self": [
      {
        "id": "panoptic",
        "title": {
          "zh": "规训与惩罚：全景敞视",
          "en": "Discipline and Punish: Panopticism"
        },
        "date": "1975",
        "context": {
          "zh": "讨论边沁的环形监狱方案及其作为权力图式的含义。",
          "en": "Discusses Bentham’s prison design as a diagram of power."
        },
        "observation": {
          "zh": "关键不是有人真的时时盯着，而是被看见的人不能确定何时有人在看，于是自己调整动作。",
          "en": "What matters is not ceaseless watching but the watched person's inability to know when they are seen, prompting them to regulate themselves."
        },
        "lens": {
          "zh": "先找谁能看见谁，以及有没有办法确认那目光。",
          "en": "Start with who can see whom and whether that gaze can be verified."
        },
        "terms": [
          "可见性",
          "discipline",
          "监视",
          "监狱",
          "visibility",
          "surveillance"
        ],
        "sourceUrl": "https://www.foucault.info/documents/foucault.disciplineAndPunish.panOpticism/"
      },
      {
        "id": "subject-power",
        "title": {
          "zh": "主体与权力",
          "en": "The Subject and Power"
        },
        "date": "1982",
        "context": {
          "zh": "为德雷福斯和拉比诺的著作所写的后记，分别讨论主体与权力关系。",
          "en": "An afterword for Dreyfus and Rabinow distinguishing the subject from the power relations that act on it."
        },
        "observation": {
          "zh": "权力往往不靠下命令，而是改变别人可以采取的行动。若根本没有别的行动余地，就不是他在这里所区分的权力关系，而是赤裸的强制。",
          "en": "Power often works by altering others' possible actions rather than issuing commands. Where no alternative remains, direct coercion is not the same relation he is distinguishing here."
        },
        "lens": {
          "zh": "问一张表格或一道门改变了哪些可能：什么变容易、什么变困难、还有哪条路可以不走？",
          "en": "Ask which possibilities a form or a gate changes: what becomes easier, harder, or still possible to refuse?"
        },
        "terms": [
          "行动空间",
          "conduct",
          "power"
        ],
        "sourceUrl": "https://www.foucault.info/documents/foucault.power/"
      },
      {
        "id": "parrhesia",
        "title": {
          "zh": "话语与真理：直言",
          "en": "Discourse and Truth: Parrhesia"
        },
        "date": "1983",
        "context": {
          "zh": "伯克利讲座录音转录，追踪古希腊直言的不同位置。",
          "en": "Transcript from Berkeley lectures on different forms of frank speech in ancient Greece."
        },
        "observation": {
          "zh": "直言不只是语气爽快：说话者因为在意真话而承担风险，尤其是向有能力惩罚自己的人指出问题时。",
          "en": "Frank speech is more than bluntness: the speaker takes a risk for what they hold true, especially in addressing someone able to punish them."
        },
        "lens": {
          "zh": "分清说得狠、说得真和说完有代价，不把三件事混成一种勇气。",
          "en": "Separate harsh tone, truthfulness, and the cost of speaking rather than calling them all courage."
        },
        "terms": [
          "风险",
          "parrhesia",
          "直言",
          "被冒犯",
          "frankness",
          "risk",
          "truthfulness"
        ],
        "sourceUrl": "https://www.foucault.info/parrhesia/"
      },
      {
        "id": "enlightenment",
        "title": {
          "zh": "什么是启蒙？",
          "en": "What Is Enlightenment?"
        },
        "date": "1984",
        "context": {
          "zh": "由康德同名文章出发，写给当代读者的自我历史检视。",
          "en": "Starts from Kant's essay of the same title and turns it into a historical examination of ourselves."
        },
        "observation": {
          "zh": "他拒绝非要站在启蒙的赞成或反对一边。追问今天哪些限制被当成天经地义，可以从局部尝试中看出哪些并非必然。",
          "en": "He rejects having to be simply for or against the Enlightenment. Ask which present limits appear obvious, then test locally which are not inevitable."
        },
        "lens": {
          "zh": "别从制度不完美直接跳到一切注定；先挑一个‘一直如此’的句子试问它何时开始。",
          "en": "Do not jump from institutional limits to fatalism; pick one claim that 'it has always been this way' and ask when it began."
        },
        "terms": [
          "启蒙",
          "limits",
          "historical critique"
        ],
        "sourceUrl": "https://foucault.info/documents/foucault.whatIsEnlightenment.en/"
      }
    ]
  },
  "sontag": {
    "name": {
      "zh": "苏珊·桑塔格",
      "en": "Susan Sontag"
    },
    "self": [
      {
        "id": "sontag-interpretation",
        "date": "1964",
        "title": {
          "zh": "《反对阐释》",
          "en": "Against Interpretation"
        },
        "context": {
          "zh": "论战性随笔，后收入同名文集。",
          "en": "A polemical essay later collected in the book of the same name."
        },
        "observation": {
          "zh": "她并非禁止批评，而是反对把作品当作等待破译的内容。她也举出自己欣赏的批评：它让作品的感性表面更容易被看见，而不是盖上一层解释。",
          "en": "She does not ban criticism. She objects to treating the work as coded content and singles out criticism that makes its perceptible surface easier, rather than harder, to see."
        },
        "lens": {
          "zh": "先问一个镜头怎样移动，再问它意味着什么。",
          "en": "Ask how a shot moves before asking what it means."
        },
        "terms": [
          "形式",
          "阐释",
          "感性经验",
          "form",
          "interpretation"
        ],
        "sourceUrl": "https://sites.ualberta.ca/~dmiall/LiteraryReading/Readings/Sontag%20Against%20Interpretation.pdf"
      },
      {
        "id": "sontag-illness-metaphor",
        "date": "1978-01-26",
        "title": {
          "zh": "《疾病的隐喻》",
          "en": "Illness as Metaphor"
        },
        "context": {
          "zh": "《纽约书评》刊出的同名随笔。",
          "en": "The title essay as published in The New York Review of Books."
        },
        "observation": {
          "zh": "把结核病和癌症的旧说法摆在一起看，她指出：一旦疾病被读成性格，病人就会被要求为自己的病作解释。",
          "en": "Setting old descriptions of tuberculosis beside those of cancer, she shows how reading illness as character makes the patient answer for being ill."
        },
        "lens": {
          "zh": "删掉诊断里带有道德判断的词，还剩哪些可核实的事实？",
          "en": "If the moral vocabulary is removed from the diagnosis, what verifiable facts remain?"
        },
        "terms": [
          "疾病",
          "归咎",
          "隐喻",
          "illness",
          "blame"
        ],
        "sourceUrl": "https://www.nybooks.com/articles/1978/01/26/illness-as-metaphor/?pagination=false"
      },
      {
        "id": "sontag-sarajevo",
        "date": "1993-10-21",
        "title": {
          "zh": "《戈多来到萨拉热窝》",
          "en": "Godot Comes to Sarajevo"
        },
        "context": {
          "zh": "她写自己在被围困的萨拉热窝排演贝克特的经历。",
          "en": "Her account of staging Beckett in besieged Sarajevo."
        },
        "observation": {
          "zh": "她在萨拉热窝排《等待戈多》，却不把一场演出说成解决围困的办法。与早年的随笔并读，会看见她既反对把艺术简化成信息，也不把艺术封存在政治生活之外。",
          "en": "She staged Waiting for Godot without claiming that a production could end the siege. Read beside her early essay, the account resists both reducing art to a message and sealing it off from political life."
        },
        "lens": {
          "zh": "当观众本来就在等待，舞台还能做什么？",
          "en": "When the audience is already waiting, what can a stage still do?"
        },
        "terms": [
          "剧场",
          "围困",
          "贝克特",
          "theater",
          "witness"
        ],
        "sourceUrl": "https://www.nybooks.com/articles/1993/10/21/godot-comes-to-sarajevo/"
      },
      {
        "id": "sontag-looking-war",
        "date": "2002-12-09",
        "title": {
          "zh": "《观看战争》",
          "en": "Looking at War"
        },
        "context": {
          "zh": "《纽约客》长文，重看早年写摄影时提出的问题。",
          "en": "A New Yorker essay revisiting problems raised in her earlier writing on photography."
        },
        "observation": {
          "zh": "她不肯把观看的后果归结为见多了就一定麻木。同一幅照片会因说明、使用场合和观看者所处的位置而承担不同的任务。",
          "en": "She no longer treats becoming numb as the automatic result of seeing too much. The same photograph can do different work depending on its caption, its use, and where the viewer stands."
        },
        "lens": {
          "zh": "别只问照片让人感觉怎样；也问谁能把它放在谁面前。",
          "en": "Ask not only how a photograph makes one feel, but who gets to put it in front of whom."
        },
        "terms": [
          "观看",
          "战争摄影",
          "说明文字",
          "war photography",
          "caption"
        ],
        "sourceUrl": "https://www.newyorker.com/magazine/2002/12/09/looking-at-war"
      }
    ]
  },
  "dostoevsky": {
    "name": {
      "zh": "费奥多尔·陀思妥耶夫斯基",
      "en": "Fyodor Dostoevsky"
    },
    "self": [
      {
        "id": "dostoevsky-white-nights",
        "date": "1848",
        "title": {
          "zh": "《白夜》",
          "en": "White Nights"
        },
        "context": {
          "zh": "小说，链接为康斯坦丝·加内特英译。叙述者不是作者证词。",
          "en": "Fiction, in Constance Garnett’s English translation. The narrator is not biographical testimony."
        },
        "observation": {
          "zh": "梦想家把街上的房子当成老相识，却很少和人相识。最后娜斯简卡的来信使他不得不承认：共同经历的夜晚，对两个人并没有同一个结局。",
          "en": "The dreamer treats the houses as old acquaintances while scarcely knowing anyone. Nastenka’s final letter makes him accept that their shared nights do not have the same ending for both of them."
        },
        "lens": {
          "zh": "顺着那封信换一个叙述视角，看看什么才叫圆满。",
          "en": "Follow the letter to the other point of view and see what changes about a happy ending."
        },
        "terms": [
          "白夜",
          "独处",
          "来信",
          "dreamer",
          "letter"
        ],
        "sourceUrl": "https://www.gutenberg.org/cache/epub/36034/pg36034-images.html"
      },
      {
        "id": "dostoevsky-mikhail",
        "date": "1849-12-22",
        "title": {
          "zh": "给兄长米哈伊尔的信",
          "en": "Letter to his brother Mikhail"
        },
        "context": {
          "zh": "假处决后获知改判、即将赴西伯利亚服刑，当天所写。",
          "en": "Written the day a staged execution ended and he learned he would be sent to Siberia."
        },
        "observation": {
          "zh": "他没有先给生还下定义。他先记下那一分钟里想的是兄长，又写自己还有时间拥抱两位身边的同伴；获知改判在这些动作之后。",
          "en": "He does not begin with a definition of survival. In the minute he thought he had left, he remembered his brother and managed to embrace two companions beside him; only then does he report the reprieve."
        },
        "lens": {
          "zh": "先看他在倒数时想起谁、够得着谁，再读改判。",
          "en": "Notice whom he remembers and whom he can reach before the reprieve arrives."
        },
        "terms": [
          "米哈伊尔",
          "西伯利亚",
          "书信",
          "reprieve",
          "survival"
        ],
        "sourceUrl": "https://paperlanterns.ink/collections/dostoevsky-family-friends-1914/20/"
      },
      {
        "id": "dostoevsky-fonvizina",
        "date": "1854",
        "title": {
          "zh": "给娜塔莉娅·冯维津娜的信",
          "en": "Letter to Natalia Fonvizina"
        },
        "context": {
          "zh": "苦役期结束后，写给曾在托博尔斯克探望囚犯的冯维津娜。",
          "en": "Written after his prison term to Fonvizina, who had visited prisoners in Tobolsk."
        },
        "observation": {
          "zh": "他称自己仍深陷怀疑，却设想若基督与真理可以被分开，自己仍会选择基督。这封信保留了两端，没有把信仰写成怀疑已经消失。",
          "en": "He describes ongoing doubt while imagining that, if Christ and truth could be separated, he would choose Christ. The letter keeps both sides rather than claiming doubt has disappeared."
        },
        "lens": {
          "zh": "把它读成写给特定收信人的信念试探，不是小说里所有人物共同背书的教义。",
          "en": "Read it as belief tested in a letter to a particular person, not a doctrine endorsed by all his fictional characters."
        },
        "terms": [
          "怀疑",
          "基督",
          "信念",
          "doubt",
          "faith"
        ],
        "sourceUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Letters_of_Fyodor_Michailovitch_Dostoevsky_to_his_family_and_friends_%28IA_cu31924026648547%29.pdf#page=99"
      },
      {
        "id": "dostoevsky-underground",
        "date": "1864",
        "title": {
          "zh": "《地下室手记》",
          "en": "Notes from Underground"
        },
        "context": {
          "zh": "小说，链接为康斯坦丝·加内特英译。以下是有意不可靠的角色话语。",
          "en": "Fiction, in Constance Garnett’s English translation. These are the words of a deliberately unreliable character."
        },
        "observation": {
          "zh": "地下室人反感水晶宫式的理性乌托邦，不只是因为它可能算错。他还怕它算得太对，以至于人连做一件不合算的事都不能。",
          "en": "The underground man recoils from the rational utopia of the Crystal Palace not just because it might calculate wrongly. He also fears that it will calculate so well that no one can act against their calculated interest."
        },
        "lens": {
          "zh": "反抗能表现自由，也可能只是让自己难堪；别让角色一个人替两边判案。",
          "en": "Resistance can express freedom or simply humiliate the resister. Do not let the character decide both sides of the case."
        },
        "terms": [
          "水晶宫",
          "自由",
          "理性利己",
          "Crystal Palace",
          "rational egoism"
        ],
        "sourceUrl": "https://www.gutenberg.org/cache/epub/600/pg600-images.html"
      }
    ]
  },
  "camus": {
    "name": {
      "zh": "阿尔贝·加缪",
      "en": "Albert Camus"
    },
    "self": [
      {
        "id": "camus-combat-1946",
        "title": {
          "zh": "《既非受害者，也非刽子手》",
          "en": "Neither Victims nor Executioners"
        },
        "date": "1946-11",
        "context": {
          "zh": "战后在《战斗报》刊出的系列社论；链向英译《战斗报文选》节选。",
          "en": "Postwar editorials for Combat. The link is to an excerpt of the English collection."
        },
        "observation": {
          "zh": "他并不只问谁的政治目的正确，也问一种政治是否要求人为目的把杀人变成可以预先接受的手段。",
          "en": "He asks not only whose political goal is right, but whether a goal requires treating killing as an acceptable means in advance."
        },
        "lens": {
          "zh": "暂不替整个阵营表态。看一句赞成的话到底承诺了什么，又会让什么具体的人承担代价。",
          "en": "Before agreeing with a side, ask what the assent commits a speaker to and which actual people would bear the cost."
        },
        "terms": [
          "政治",
          "目的",
          "手段",
          "代价",
          "战争",
          "goal",
          "means",
          "politics",
          "war",
          "cost",
          "ideology"
        ],
        "sourceUrl": "https://adamgomez.wordpress.com/wp-content/uploads/2011/01/camus-neither-victims-nor-executioners.pdf"
      },
      {
        "id": "camus-tipasa-1954",
        "title": {
          "zh": "重返提帕萨",
          "en": "Return to Tipasa"
        },
        "date": "1954",
        "context": {
          "zh": "收入散文集《夏天》的版本，写回到提帕萨旧地。",
          "en": "Collected in Summer (1954), this essay describes a return to Tipasa."
        },
        "observation": {
          "zh": "重返熟悉的海边没有还给他旧日的生活；他写到，自然里的美和喜悦能让人带着力气重新回到对正义的追求里。",
          "en": "Returning to a familiar shore does not restore his earlier life. He writes of finding strength in natural beauty and joy that he can carry back to the work of justice."
        },
        "lens": {
          "zh": "悲伤或义务不必吞掉眼前真实存在的光线、身体感受和喜悦。留住它们，而不是急着替它们总结。",
          "en": "Grief or obligation need not eclipse the actual light, sensation or joy in the scene. Notice what remains before drawing a conclusion."
        },
        "terms": [
          "海",
          "光",
          "太阳",
          "快乐",
          "喜悦",
          "正义",
          "感官",
          "风",
          "回到",
          "重返",
          "sun",
          "light",
          "shore",
          "joy",
          "beauty",
          "justice",
          "return",
          "sea"
        ],
        "sourceUrl": "https://revoltlib.com/anarchism/the-myth-of-sisyphus-and-other-essays-camus-albert/part-5-return-to-tipasa/view.php"
      },
      {
        "id": "camus-preface-1955",
        "title": {
          "zh": "《局外人》美国版序言",
          "en": "Preface to the American edition of The Stranger"
        },
        "date": "1955",
        "context": {
          "zh": "加缪后来为《局外人》写的序言，说明他自己怎样理解默尔索。",
          "en": "A later preface to the novel, setting out Camus’s own reading of Meursault."
        },
        "observation": {
          "zh": "他把默尔索的拒绝说谎解释为不装作感受得比实际上更多，也不说得比事实更多。",
          "en": "He describes Meursault’s refusal to lie as refusing to claim more than he feels or more than the facts warrant."
        },
        "lens": {
          "zh": "分清确知、实际感受和旁人希望听到的说法；不替一句犹豫填上确定答案。",
          "en": "Separate what is known, what is felt and what others expect to hear. Leave an honest uncertainty intact."
        },
        "terms": [
          "也许",
          "不知道",
          "确定",
          "事实",
          "诚实",
          "说谎",
          "局外人",
          "默尔索",
          "电报",
          "maybe",
          "perhaps",
          "certain",
          "truth",
          "lie",
          "stranger",
          "meursault",
          "telegram"
        ],
        "sourceUrl": "https://pedagogie-archive.ac-orleans-tours.fr/fileadmin/user_upload/lettres/EAF_Doublants/Etranger/Etranger_preface.pdf#page=1"
      },
      {
        "id": "camus-germain-letter",
        "title": {
          "zh": "致小学老师路易·热尔曼",
          "en": "Letter to his teacher, Louis Germain"
        },
        "date": "1957-11-19",
        "context": {
          "zh": "刚获诺奖消息后写给老师的信，链接为法文转录。",
          "en": "A letter to his former teacher after learning of the Nobel Prize; linked in French."
        },
        "observation": {
          "zh": "消息传来，想到母亲，也想到这位老师。他把得到的机会归回某个大人曾经认真待一个穷孩子的行动，不把它讲成独自完成的成就。",
          "en": "On hearing the news he thinks of his mother and his teacher. He traces part of the opportunity back to an adult paying attention to a child in poverty, rather than narrating a solitary achievement."
        },
        "lens": {
          "zh": "有人讲一件成绩或成功时，问中途具体是谁让他能够继续，以及那个人实际做了什么。",
          "en": "When somebody describes an achievement, ask who made it possible to carry on, and what that person actually did."
        },
        "terms": [
          "老师",
          "学校",
          "奖",
          "母亲",
          "帮助",
          "教",
          "teacher",
          "school",
          "prize",
          "mother",
          "gratitude",
          "thanks"
        ],
        "sourceUrl": "https://www.retraites-afpa.fr/articles/62697-lettre-de-camus-a-son-instituteur"
      }
    ]
  },
  "kafka": {
    "name": {
      "zh": "弗兰茨·卡夫卡",
      "en": "Franz Kafka"
    },
    "self": [
      {
        "id": "kafka-pollak-reading",
        "title": {
          "zh": "致奥斯卡·波拉克：怎样读一本书",
          "en": "Letter to Oskar Pollak: What a book does"
        },
        "date": "1904-01-27",
        "context": {
          "zh": "致友人的早期书信；链接收录学刊引述的英译节选，而非书信全文。",
          "en": "An early letter to a friend. The linked article reproduces part of the letter in English, not the complete letter."
        },
        "observation": {
          "zh": "他不满足于书替人增加一点愉快。信里连续改换比喻，试着形容一本书怎么把读者原先安放得好好的东西打乱。",
          "en": "He is not content with a book that makes a reader a little happier. The letter keeps changing metaphors to describe a book that disturbs what a reader had thought settled."
        },
        "lens": {
          "zh": "先不评价一本书是不是『令人不舒服』：问是读者对哪一件事有了原先没有的疑问。",
          "en": "Before naming a book ‘uncomfortable,’ identify what the reader can no longer take for granted after it."
        },
        "terms": [
          "读书",
          "书信",
          "愉快",
          "震动",
          "不舒服",
          "books",
          "reader",
          "pleasure",
          "disturb",
          "reading"
        ],
        "sourceUrl": "https://jlsl.upg-ploiesti.ro/site_engleza/documente/documente/Arhiva/Word_and_text_no_1_2_2015/14%20William%20Large.pdf#page=3"
      },
      {
        "id": "kafka-felice-1913",
        "title": {
          "zh": "致费莉丝·鲍尔的信",
          "en": "Letter to Felice Bauer"
        },
        "date": "1913-01-08/09",
        "context": {
          "zh": "致费莉丝的私信。此处复述的是他对一次办公室会议的回忆。",
          "en": "A private letter to Felice recalling an office meeting."
        },
        "observation": {
          "zh": "回忆上司听致谢辞时摆出的郑重姿势。他忍不住发笑，上司一抬头，他又害怕笑容被看见。",
          "en": "He recalls laughing at his superior’s solemn pose during a formal thank-you. When the man looked up, he was afraid he would be caught smiling."
        },
        "lens": {
          "zh": "留意一件庄严的事里有点滑稽的动作；发笑并不表示不害怕。",
          "en": "Notice the stray ridiculous gesture inside a solemn scene. Laughter does not erase fear."
        },
        "terms": [
          "笑",
          "庄严",
          "姿势",
          "动作",
          "衣服",
          "场面",
          "办公室",
          "laughter",
          "laugh",
          "formal",
          "gesture",
          "office",
          "solemn",
          "pose"
        ],
        "sourceUrl": "https://www.nybooks.com/articles/1973/10/04/kafkas-love-letters/"
      },
      {
        "id": "kafka-father-1919",
        "title": {
          "zh": "致父亲的信",
          "en": "Letter to the Father"
        },
        "date": "1919",
        "context": {
          "zh": "一封最终没有送到父亲手里的信；是卡夫卡自己对这段关系的叙述。",
          "en": "A letter that never reached his father; this is Kafka’s own account of their relationship."
        },
        "observation": {
          "zh": "父亲问他为什么害怕，他写道，恰恰是这份害怕让他当面说不出来。信接着试着从父亲的角度重述他们的关系。",
          "en": "Asked why he was afraid of his father, he writes that the fear itself made it hard to answer in person. He then attempts to give his father’s version of their relationship."
        },
        "lens": {
          "zh": "先看谁在问、谁有余地回答；把对方的理由讲清楚，也不等于接受对方的结论。",
          "en": "Ask who gets to pose the question and who has room to answer. Represent the other side without having to accept its conclusion."
        },
        "terms": [
          "父亲",
          "害怕",
          "问",
          "答",
          "关系",
          "信",
          "通知",
          "电报",
          "说不出",
          "father",
          "fear",
          "afraid",
          "question",
          "answer",
          "letter",
          "telegram",
          "permission"
        ],
        "sourceUrl": "https://penguinrandomhousehighereducation.com/book/?isbn=9780804150750"
      },
      {
        "id": "kafka-hunger-watchers",
        "title": {
          "zh": "《饥饿艺术家》：看守与时间",
          "en": "A Hunger Artist: Watchers and time"
        },
        "date": "1922",
        "context": {
          "zh": "1922 年初刊短篇，链接为德文；写的是小说人物。",
          "en": "The short story first appeared in 1922; linked in German. It concerns a fictional character."
        },
        "observation": {
          "zh": "有人不相信禁食者，于是安排看守；后来人群改了兴趣，说好要数的天数也没人再准确记录。被盯着和被遗忘在同一个笼子里发生。",
          "en": "Skeptics set watchers over the performer. Later tastes shift and nobody keeps an accurate count of the very days they once monitored. Scrutiny and neglect happen in the same cage."
        },
        "lens": {
          "zh": "谁在看、谁在计数？当注意力移开，原来被监管的那个人会不会也失去了可以申辩的数字？",
          "en": "Who watches and who counts? When attention moves away, does the person being monitored also lose the record by which they could be heard?"
        },
        "terms": [
          "看守",
          "笼子",
          "计数",
          "天数",
          "观众",
          "饿",
          "watcher",
          "cage",
          "count",
          "audience",
          "hunger",
          "performance"
        ],
        "sourceUrl": "https://www.gutenberg.org/files/30655/30655-h/30655-h.htm"
      }
    ]
  },
  "hemingway": {
    "name": {
      "zh": "欧内斯特·海明威",
      "en": "Ernest Hemingway"
    },
    "self": [
      {
        "id": "hemingway-big-river",
        "date": "1925",
        "title": {
          "zh": "《大双心河》",
          "en": "Big Two-Hearted River"
        },
        "context": {
          "zh": "《在我们的时代里》中的两节短篇；这是尼克的活动，不是作者亲历记录。",
          "en": "A story in two parts in In Our Time; Nick’s actions are not biographical testimony."
        },
        "observation": {
          "zh": "尼克查看烧过的镇子，搭帐篷、做饭、钓鱼，却把进入沼泽留给下一次。故事把大量注意力放在手边的事，没有替他解释那一步为什么走不下去。",
          "en": "Nick looks over the burned town, pitches camp, makes food, and fishes, but leaves the swamp for another day. The story dwells on what his hands can do instead of explaining why he cannot take that next step."
        },
        "lens": {
          "zh": "如果不能直接给尼克的心境命名，哪件日常工作最能留下它的轮廓？",
          "en": "If we cannot name Nick’s state of mind, which everyday action best leaves its outline?"
        },
        "terms": [
          "尼克",
          "沼泽",
          "删略",
          "Nick Adams",
          "omission"
        ],
        "sourceUrl": "https://www.gutenberg.org/files/61085/61085-h/61085-h.htm"
      },
      {
        "id": "hemingway-letter-scott",
        "date": "1934-05-28",
        "title": {
          "zh": "给菲茨杰拉德的信",
          "en": "Letter to F. Scott Fitzgerald"
        },
        "context": {
          "zh": "读《夜色温柔》后的私人信。链接为书信转录；原信也收入剑桥编辑的书信集。",
          "en": "Private letter after reading Tender Is the Night. The link is a transcription; the letter also appears in the Cambridge edition."
        },
        "observation": {
          "zh": "他反对把自己认识的人换上另一套成长史、当成另一个人来写，同时要求小说家从真正知道的东西出发再去虚构。这不等于只能写亲身经历。",
          "en": "He objects to giving someone he recognizes a different upbringing and making them act like another person, while urging fiction writers to invent from what they know. That does not confine them to what happened to themselves."
        },
        "lens": {
          "zh": "把「曾经发生」和「写得可信」分开之后，再谈虚构的权限。",
          "en": "Separate ‘really happened’ from ‘made credible on the page’ before arguing about the rights of fiction."
        },
        "terms": [
          "朋友",
          "夜色温柔",
          "虚构",
          "fiction",
          "composite character"
        ],
        "sourceUrl": "https://fitzgerald.narod.ru/letters/05-hemingway.html#:~:text=Key%20West%2C%2028%20May%201934"
      },
      {
        "id": "hemingway-banquet",
        "date": "1954-12-10",
        "title": {
          "zh": "诺贝尔奖宴会致辞",
          "en": "Nobel Prize banquet speech"
        },
        "context": {
          "zh": "海明威未到场，美国驻瑞典大使约翰·卡伯特代读。",
          "en": "Hemingway was absent; U.S. ambassador John Cabot read the speech."
        },
        "observation": {
          "zh": "他把写作说成独自承担的工作，认为名望看似能减轻孤独，却可能让写作本身变坏。他仍要求每一本书都像重新尝试未曾做到的东西。",
          "en": "Writing, he says, is work one does alone. Public recognition may ease loneliness while making the writing worse. Each book should still be an attempt at something not yet done."
        },
        "lens": {
          "zh": "不是把独处浪漫化，而是追问被看见会改变什么样的工作。",
          "en": "Instead of romanticizing solitude, ask what being watched does to the work."
        },
        "terms": [
          "独处",
          "名望",
          "写作",
          "solitude",
          "reputation"
        ],
        "sourceUrl": "https://www.encyclopedia.com/arts/culture-magazines/hemingway-banquet-speech"
      },
      {
        "id": "hemingway-iceberg",
        "date": "1958",
        "title": {
          "zh": "《巴黎评论》写作访谈",
          "en": "The Paris Review: The Art of Fiction No. 21"
        },
        "context": {
          "zh": "乔治·普林顿访谈，1958年春刊。",
          "en": "George Plimpton’s interview, published in spring 1958."
        },
        "observation": {
          "zh": "他用冰山比方解释删略，但给了一个硬条件：作者得知道自己没有写出来的是什么。不知道而略过，留下的是缺口，而非深度。",
          "en": "His iceberg principle sets a hard condition on omission: the writer has to know what is being left out. Leaving out what one does not know creates a hole, not depth."
        },
        "lens": {
          "zh": "如果删去一句，读者还感得到它施加的压力吗？",
          "en": "If a sentence goes, can the reader still feel the pressure it exerted?"
        },
        "terms": [
          "冰山",
          "删略",
          "重写",
          "iceberg",
          "omission"
        ],
        "sourceUrl": "https://www.theparisreview.org/interviews/4825/the-art-of-fiction-no-21-ernest-hemingway"
      }
    ]
  },
  "borges": {
    "name": {
      "zh": "豪尔赫·路易斯·博尔赫斯",
      "en": "Jorge Luis Borges"
    },
    "self": [
      {
        "id": "borges-menard",
        "date": "1939",
        "title": {
          "zh": "《〈堂吉诃德〉的作者皮埃尔·梅纳尔》",
          "en": "Pierre Menard, Author of the Quixote"
        },
        "context": {
          "zh": "短篇小说；链接为大学课程资料中的英译节选，叙述声音不是作者直接立场。",
          "en": "Fiction; the link is an English translation excerpt provided in a university course. The narrator is not Borges speaking directly."
        },
        "observation": {
          "zh": "梅纳尔不做抄书人，而要写出和塞万提斯相同的文字。叙述者对相同两段却读出不同东西，笑点在于他的解释既精确又荒唐。",
          "en": "Menard does not set out to copy Cervantes: he means to write the same words himself. The narrator reads different things into identical passages, with an exactness that is also absurd."
        },
        "lens": {
          "zh": "先把作者和年代藏起来，再把它们还给文本；读法真的会保持原样吗？",
          "en": "Hide the author and date, then put them back. Does the reading really remain the same?"
        },
        "terms": [
          "重写",
          "堂吉诃德",
          "读者",
          "Quixote",
          "authorship"
        ],
        "sourceUrl": "https://raley.english.ucsb.edu/wp-content/Engl10/Pierre-Menard.pdf"
      },
      {
        "id": "borges-precursors",
        "date": "1951",
        "title": {
          "zh": "《卡夫卡及其先驱》",
          "en": "Kafka and His Precursors"
        },
        "context": {
          "zh": "文学随笔，链接为英文译文刊本。",
          "en": "Literary essay, linked in an English translation."
        },
        "observation": {
          "zh": "他在不同年代、彼此未必相像的作品里辨认出某种卡夫卡的方式。这条联系在卡夫卡出现后才看得见，不是要证明早期作家预先知道卡夫卡。",
          "en": "He detects something Kafka-like in works from different periods that need not resemble one another. That affinity becomes visible after Kafka; it does not mean earlier authors somehow anticipated him knowingly."
        },
        "lens": {
          "zh": "先读一个后来的人，再回去看一本旧书，有什么一下被照亮了？",
          "en": "Read someone later first, then return to an old book. What suddenly comes into view?"
        },
        "terms": [
          "卡夫卡",
          "先驱",
          "后见",
          "Kafka",
          "precursors"
        ],
        "sourceUrl": "https://gwern.net/doc/borges/1951-borges-kafkaandhisprecursors.pdf"
      },
      {
        "id": "borges-fiction",
        "date": "1966–1967",
        "title": {
          "zh": "《巴黎评论》写作访谈",
          "en": "The Paris Review: The Art of Fiction No. 39"
        },
        "context": {
          "zh": "1966 年 7 月访谈，1967 年刊出。是他对早期写作转折的回顾。",
          "en": "Interviewed in July 1966, published in 1967. Borges is looking back at an early turn in his writing."
        },
        "observation": {
          "zh": "年轻时把自己当诗人，觉得贸然写小说像闯入别人的地盘；一次大病后，他才把写小说当作一次检验，试试看自己还能不能写。",
          "en": "As a young poet he felt that writing fiction would be trespassing. After a serious illness, he turned the unfamiliar form into a test of whether he could still write."
        },
        "lens": {
          "zh": "有时人会选一个没做过的事，因为旧成绩不会先宣判它。",
          "en": "Sometimes an unfamiliar task is easier to risk because past achievements cannot grade it in advance."
        },
        "terms": [
          "小说",
          "诗人",
          "实验",
          "fiction",
          "risk"
        ],
        "sourceUrl": "https://www.theparisreview.org/interviews/4331/the-art-of-fiction-no-39-jorge-luis-borges"
      },
      {
        "id": "borges-blindness",
        "date": "1977",
        "title": {
          "zh": "《失明》，收入《七夜》",
          "en": "Blindness, collected in Seven Nights"
        },
        "context": {
          "zh": "布宜诺斯艾利斯公开演讲；此处链接为埃利奥特·温伯格的英文译文。",
          "en": "A public lecture in Buenos Aires; the linked text is Eliot Weinberger’s English translation."
        },
        "observation": {
          "zh": "讲到视力退化，他没有把失明简单说成全黑，而是分辨仍能感到的颜色。与此同时，他把学习古英语、靠耳朵复得语言，也算进这段经历。",
          "en": "He does not equate blindness with uniform blackness; he distinguishes the colors he can still perceive. He also makes learning Old English by ear part of the account."
        },
        "lens": {
          "zh": "专注图书馆里原先不被注意的声音，而不把失明浪漫化成超能力。",
          "en": "Listen for what the library sounds like without turning blindness into a romantic superpower."
        },
        "terms": [
          "失明",
          "语言",
          "古英语",
          "blindness",
          "Old English"
        ],
        "sourceUrl": "https://static1.squarespace.com/static/5a6100b0f14aa191e1ab0947/t/5a6523f553450a34f4ed0331/1516577783090/borges_blindness.pdf"
      }
    ]
  },
  "kawabata": {
    "name": {
      "zh": "川端康成",
      "en": "Yasunari Kawabata"
    },
    "self": [
      {
        "id": "kawabata-diary-afterword",
        "date": "1925",
        "title": {
          "zh": "《十六岁的日记》后记",
          "en": "Afterword to Diary of a Sixteen-Year-Old"
        },
        "context": {
          "zh": "发表日记时的回顾性后记；链接是唐纳德·基恩的署名研究，含简短英译转引，并非后记全文。",
          "en": "A retrospective afterword; the link is Donald Keene’s signed study containing a short translated quotation, not the complete afterword."
        },
        "observation": {
          "zh": "川端重新读到祖父临终前的日记，发现自己已不记得若干记录中的事。而且纸上的祖父远不如记忆中的好看。他认为记忆在十年里不断美化了祖父。",
          "en": "On rereading his diary of his grandfather’s last days, Kawabata found events he did not remember and a grandfather less attractive than the one he had retained. He suggested ten years of memory had smoothed the image."
        },
        "lens": {
          "zh": "别急着判当年的记录和十年后的记忆哪个更真；先看它们分别去掉了什么。",
          "en": "Before deciding whether the old record or later memory is truer, see what each one leaves out."
        },
        "terms": [
          "祖父",
          "记忆",
          "日记",
          "grandfather",
          "diary"
        ],
        "sourceUrl": "https://www.enotes.com/topics/yasunari-kawabata/criticism/kawabata-yasunari/donald-keene-essay-date-1984"
      },
      {
        "id": "kawabata-snow-country",
        "date": "1948",
        "title": {
          "zh": "《雪国》",
          "en": "Snow Country"
        },
        "context": {
          "zh": "这里采用定本年份；链接为企鹅兰登出版社版面（英文版书目及介绍，不是全文）。人物视角不是作者自述。",
          "en": "Date of the final version. The link is the Penguin Random House English-edition description, not a full text. A character’s viewpoint is not the author’s personal testimony."
        },
        "observation": {
          "zh": "岛村是从东京到雪乡的来客，驹子却在当地过日子。景色可以同样好看，但来客总能离开，这使小说里两人所说的亲近不对等。",
          "en": "Shimamura comes from Tokyo into the snow country; Komako lives and works there. The landscape may be equally beautiful, but only the visitor can keep leaving, and that makes the closeness asymmetrical."
        },
        "lens": {
          "zh": "先问谁能离开，再问是谁把雪乡看成风景。",
          "en": "Ask first who can leave, then who gets to see the snow country as scenery."
        },
        "terms": [
          "雪乡",
          "来客",
          "不对等",
          "snow country",
          "asymmetry"
        ],
        "sourceUrl": "https://www.penguinrandomhouse.com/books/90459/snow-country-by-yasunari-kawabata/"
      },
      {
        "id": "kawabata-banquet",
        "date": "1968-12-10",
        "title": {
          "zh": "诺贝尔奖宴会致辞",
          "en": "Nobel Prize banquet speech"
        },
        "context": {
          "zh": "斯德哥尔摩市政厅晚宴发言。",
          "en": "His remarks at the banquet at Stockholm City Hall."
        },
        "observation": {
          "zh": "他不把得奖只当成自己的幸运，而把它看成对国际上少有人懂其语言的文学的一次注目。",
          "en": "He does not frame the prize as his good fortune alone. He sees it as attention paid to literatures written in languages little known internationally."
        },
        "lens": {
          "zh": "联系两天后的讲演：被听见，不等于别人必须把你读成一种国家象征。",
          "en": "Read this beside the lecture two days later: being heard does not require being read only as a national symbol."
        },
        "terms": [
          "诺贝尔奖",
          "语言",
          "译介",
          "literary circulation",
          "language"
        ],
        "sourceUrl": "https://www.encyclopedia.com/arts/culture-magazines/kawabata-banquet-speech"
      },
      {
        "id": "kawabata-japan",
        "date": "1968-12-12",
        "title": {
          "zh": "《美丽的日本与我》",
          "en": "Japan, the Beautiful and Myself"
        },
        "context": {
          "zh": "诺贝尔文学奖讲演；链接为英译。",
          "en": "Nobel lecture in literature; the linked text is in English translation."
        },
        "observation": {
          "zh": "他写茶室里的一朵花和湿润茶碗的微光，却又提醒读者，《千只鹤》并不是对茶道的赞美：小说写到了它的变质。",
          "en": "He describes a single flower and the soft sheen of a moistened tea bowl, yet warns against treating Thousand Cranes as praise of the tea ceremony; the book depicts its degeneration."
        },
        "lens": {
          "zh": "一件器物可以保留美，同时暴露围绕它的人情变质。",
          "en": "An object can retain its beauty while exposing the deterioration of the relationships around it."
        },
        "terms": [
          "茶室",
          "千只鹤",
          "器物",
          "tea ceremony",
          "Thousand Cranes"
        ],
        "sourceUrl": "https://www.encyclopedia.com/arts/culture-magazines/kawabata-nobel-lecture-12-december-1968"
      }
    ]
  },
  "woolf": {
    "name": {
      "zh": "伍尔夫",
      "en": "Virginia Woolf"
    },
    "self": [
      {
        "id": "woolf-fiction",
        "title": {
          "zh": "现代小说",
          "en": "Modern Fiction"
        },
        "date": "1925",
        "context": {
          "zh": "这里采用收入《普通读者》的修订版本。",
          "en": "The revised essay in The Common Reader."
        },
        "observation": {
          "zh": "她嫌有些小说把房屋、生计和情节安排得很周全，却没写出一个普通日子里念头像怎样进进出出。",
          "en": "Some novels, she argues, arrange houses, livelihoods, and plots with great care while missing the way impressions pass through the mind on an ordinary day."
        },
        "lens": {
          "zh": "先问有哪些念头从窗外闯进来，再决定要不要补写窗框。",
          "en": "Ask what impressions slip in through the window before deciding how much to describe the frame."
        },
        "terms": [
          "意识",
          "ordinary day",
          "叙事形式"
        ],
        "sourceUrl": "https://www.gutenberg.org/files/64457/64457-h/64457-h.htm"
      },
      {
        "id": "woolf-street-haunting",
        "title": {
          "zh": "街头漫游：伦敦历险记",
          "en": "Street Haunting: A London Adventure"
        },
        "date": "1927-10",
        "context": {
          "zh": "刊于《耶鲁评论》的伦敦散文。",
          "en": "A London essay first published in The Yale Review."
        },
        "observation": {
          "zh": "买铅笔是冬夜出门的借口。离开熟识的房间和物件，散步的人暂时不必一直是原来的自己。",
          "en": "Buying a pencil is an excuse to go out on a winter evening. Away from familiar rooms and objects, the walker can stop being quite the same person for a while."
        },
        "lens": {
          "zh": "给自己一个小到不用解释的出门理由。",
          "en": "Give yourself a reason to go out so small it needs no explanation."
        },
        "terms": [
          "铅笔",
          "street wandering",
          "暂时换一个自己"
        ],
        "sourceUrl": "https://yalereview.org/article/street-haunting-a-london-adventure"
      },
      {
        "id": "woolf-room",
        "title": {
          "zh": "一间自己的房间",
          "en": "A Room of One’s Own"
        },
        "date": "1929",
        "context": {
          "zh": "由两场以女性与小说为题的演讲发展而来。",
          "en": "An essay developed from two talks on women and fiction."
        },
        "observation": {
          "zh": "她让叙述者数算每年五百英镑，又虚构莎士比亚的妹妹，追问同样的才华若没有收入和独处的空间，能不能写出同样的书。",
          "en": "She gives her narrator £500 a year and invents Shakespeare’s sister to ask what equal talent could produce without independent income or private space."
        },
        "lens": {
          "zh": "写作的起点也许是一扇能锁上的门。",
          "en": "A door you can lock may be the beginning of a writing life."
        },
        "terms": [
          "私人空间",
          "independent income",
          "Judith Shakespeare"
        ],
        "sourceUrl": "https://s3.amazonaws.com/files.commons.gc.cuny.edu/wp-content/blogs.dir/22704/files/2023/04/Virginia-Woolf-A-Room-of-Ones-Own.pdf"
      },
      {
        "id": "woolf-three-guineas",
        "title": {
          "zh": "三个几尼",
          "en": "Three Guineas"
        },
        "date": "1938",
        "context": {
          "zh": "反战长文以答复一封来信开篇。",
          "en": "An antiwar essay that opens as a reply to a letter."
        },
        "observation": {
          "zh": "对方问怎样防止战争。她从西班牙寄来的照片谈起，但没有复制这些照片；她用文字让读者和收信人面对同一批画面。",
          "en": "Asked how to prevent war, she starts with photographs sent from Spain. Rather than reproduce them, she describes them so reader and addressee have to face the same scenes."
        },
        "lens": {
          "zh": "在争论办法以前，先问两个人看见的是不是同一件事。",
          "en": "Before arguing about remedies, ask whether two people are looking at the same thing."
        },
        "terms": [
          "西班牙内战",
          "war photographs",
          "来信"
        ],
        "sourceUrl": "https://www.bunko.fr/oeuvres/virginia-woolf-three-guineas/lire"
      }
    ]
  },
  "luxun": {
    "name": {
      "zh": "鲁迅",
      "en": "Lu Xun"
    },
    "self": [
      {
        "id": "luxun-culture",
        "title": {
          "zh": "文化偏至论",
          "en": "On the Extremes of Culture"
        },
        "date": "1908",
        "context": {
          "zh": "留日期间发表于《河南》的文章。",
          "en": "An essay published in Henan while Lu Xun was studying in Japan."
        },
        "observation": {
          "zh": "他没有把西方的物质力量当成一套原样搬回来的答案；他尤其在意，一个社会变强时，会不会把人的独立精神挤没了。",
          "en": "He does not treat Western material power as a solution to import wholesale. He asks whether a society can grow stronger while squeezing out the independence of the people in it."
        },
        "lens": {
          "zh": "先看一个人能不能站直，再看国家的数字长了多少。",
          "en": "Look first at whether a person can stand on their own, not just at how much a country’s totals have grown."
        },
        "terms": [
          "立人",
          "individuality",
          "精神"
        ],
        "sourceUrl": "https://zh.wikisource.org/wiki/文化偏至論"
      },
      {
        "id": "luxun-home",
        "title": {
          "zh": "故乡",
          "en": "My Old Home"
        },
        "date": "1921",
        "context": {
          "zh": "发表于《新青年》的小说，后收入《呐喊》。",
          "en": "A New Youth story later collected in Call to Arms."
        },
        "observation": {
          "zh": "儿时的闰土和叙事者一起玩，成年重逢时却喊他老爷。结尾没有让旧日友情复原，而是把希望想象成很多人走出来的路。",
          "en": "As children, Runtu and the narrator play together; on meeting again as adults, Runtu addresses him as master. The ending does not restore their old friendship: it imagines hope as a path made by many feet."
        },
        "lens": {
          "zh": "听听一个称呼里，人和人隔了多远。",
          "en": "Listen for how much distance fits inside a form of address."
        },
        "terms": [
          "闰土",
          "forms of address",
          "路"
        ],
        "sourceUrl": "https://zh.wikisource.org/zh-hans/故乡"
      },
      {
        "id": "luxun-na-han",
        "title": {
          "zh": "《呐喊》自序",
          "en": "Preface to Call to Arms"
        },
        "date": "1922-12-03",
        "context": {
          "zh": "回顾自己为何答应为《新青年》写小说。",
          "en": "Looking back on why he agreed to write fiction for New Youth."
        },
        "observation": {
          "zh": "他设想一间无法打破的铁屋：如果叫醒几个人，只增加他们的痛苦呢？友人的回答是，既然有人醒来，就不能说铁屋绝无破开的可能。",
          "en": "He imagines an iron room that cannot be broken: what if waking a few sleepers only makes them suffer? His friend replies that once people wake, the possibility of breaking out cannot be ruled out."
        },
        "lens": {
          "zh": "一句话既能叫醒人，也会给醒来的人添麻烦。",
          "en": "Waking someone with a sentence can also give them a burden."
        },
        "terms": [
          "铁屋子",
          "hope",
          "《新青年》"
        ],
        "sourceUrl": "https://zh.wikisource.org/zh-hans/吶喊"
      },
      {
        "id": "luxun-nora",
        "title": {
          "zh": "娜拉走后怎样",
          "en": "What Happens After Nora Leaves Home?"
        },
        "date": "1923-12-26",
        "context": {
          "zh": "在北京女子高等师范学校的讲演；1924 年首刊。",
          "en": "A talk at Beijing Women’s Higher Normal School, first published in 1924."
        },
        "observation": {
          "zh": "鲁迅沿着易卜生《玩偶之家》的结尾往下问：娜拉已经出门，但她靠什么过日子？他把目光转到她能不能掌握钱和谋生的条件。",
          "en": "Lu Xun takes the ending of Ibsen’s A Doll’s House as his starting point: Nora has left, but what will she live on? He turns to money and the conditions that let her support herself."
        },
        "lens": {
          "zh": "门已经推开了，再问明天的饭从哪儿来。",
          "en": "Once the door is open, ask where tomorrow’s meal will come from."
        },
        "terms": [
          "易卜生",
          "Nora",
          "经济权"
        ],
        "sourceUrl": "https://zh.wikisource.org/wiki/娜拉走後怎樣"
      }
    ]
  },
  "tolstoy": {
    "name": {
      "zh": "托尔斯泰",
      "en": "Leo Tolstoy"
    },
    "self": [
      {
        "id": "tolstoy-sevastopol-december",
        "title": {
          "zh": "十二月的塞瓦斯托波尔",
          "en": "Sevastopol in December, 1854"
        },
        "date": "1855",
        "context": {
          "zh": "克里米亚战争期间写成的塞瓦斯托波尔纪事之一；标题里的 1854 是场景年份。",
          "en": "One of the sketches written during the Crimean War; 1854 in the title is the year of the scene."
        },
        "observation": {
          "zh": "叙述者请读者先走进临时医院，再出来看街上经过的送葬队伍；刚刚亲见的痛苦，转眼又可能被整齐好看的仪式遮住。",
          "en": "The narrator sends the reader into a makeshift hospital, then back out past a funeral procession. Pain witnessed up close can soon be covered over again by a handsome ceremony."
        },
        "lens": {
          "zh": "同一条街，换一个门口看，战争就变了样。",
          "en": "Stand in a different doorway on the same street and the war looks different."
        },
        "terms": [
          "临时医院",
          "point of view",
          "塞瓦斯托波尔"
        ],
        "sourceUrl": "https://www.gutenberg.org/cache/epub/61388/pg61388-images.html"
      },
      {
        "id": "tolstoy-confession",
        "title": {
          "zh": "忏悔录",
          "en": "A Confession"
        },
        "date": "1882",
        "context": {
          "zh": "自传性宗教反思；1882 年流传，1884 年首次正式出版。",
          "en": "An autobiographical religious inquiry; circulated in 1882 and first published in 1884."
        },
        "observation": {
          "zh": "托尔斯泰没有只跟同阶层的学者讨论活着的意义。他转向朝圣者、农民和其他劳动者，看他们如何把生死问题放在劳作与信仰里过下去。",
          "en": "Tolstoy stops asking only educated people of his own class about the meaning of life. He turns to pilgrims, peasants, and other working people to see how labor and faith shape the way they live with mortality."
        },
        "lens": {
          "zh": "答不出来的时候，也可以先去看看别人怎么过一天。",
          "en": "If you cannot answer the question, start by watching how someone else gets through a day."
        },
        "terms": [
          "劳作",
          "faith",
          "生死"
        ],
        "sourceUrl": "https://www.marxists.org/archive/tolstoy/1882/a-confession/part-10.html"
      },
      {
        "id": "tolstoy-ivan",
        "title": {
          "zh": "伊凡·伊里奇之死",
          "en": "The Death of Ivan Ilyich"
        },
        "date": "1886",
        "context": {
          "zh": "中篇小说；病榻边的一个动作胜过一套劝慰。",
          "en": "A novella in which a gesture at the bedside does more than reassuring words."
        },
        "observation": {
          "zh": "亲友回避伊凡正在死去这件事，年轻仆人格拉西姆却不遮掩，还可以托着他的腿坐上一夜。",
          "en": "Ivan’s family and visitors avoid acknowledging that he is dying. The young servant Gerasim does not pretend, and will sit up holding Ivan’s legs through the night."
        },
        "lens": {
          "zh": "照料不一定要说对的话；可能只是把腿托稳。",
          "en": "Care may mean holding somebody’s legs steady rather than finding the right thing to say."
        },
        "terms": [
          "照料",
          "mortality",
          "Gerasim"
        ],
        "sourceUrl": "https://www.gutenberg.org/cache/epub/79990/pg79990-images.html"
      },
      {
        "id": "tolstoy-art",
        "title": {
          "zh": "什么是艺术？",
          "en": "What Is Art?"
        },
        "date": "1898",
        "context": {
          "zh": "晚年以艺术如何传递感情为题写成的论著。",
          "en": "A late treatise on how art communicates feeling."
        },
        "observation": {
          "zh": "他用孩子讲遇见狼的故事来说明艺术：有没有真的遇见狼，不是重点；听故事的人能不能感到那份恐惧，才是。",
          "en": "He uses a child’s story about encountering a wolf: whether the encounter happened matters less than whether the listeners come to feel the fear."
        },
        "lens": {
          "zh": "先看情感能不能传过去，再看东西够不够漂亮。",
          "en": "Ask whether the feeling reaches anyone before asking how beautiful the object is."
        },
        "terms": [
          "感染",
          "transmission of feeling",
          "真诚"
        ],
        "sourceUrl": "https://www.gutenberg.org/files/79027/79027-h/79027-h.htm"
      }
    ]
  },
  "poe": {
    "name": {
      "zh": "爱伦·坡",
      "en": "Edgar Allan Poe"
    },
    "self": [
      {
        "id": "poe-man-of-crowd",
        "title": {
          "zh": "人群中的人",
          "en": "The Man of the Crowd"
        },
        "date": "1840-12",
        "context": {
          "zh": "这里链接《伯顿绅士杂志》的同期首刊版本。",
          "en": "This links to the first-printing version in Burton’s Gentleman’s Magazine."
        },
        "observation": {
          "zh": "叙述者起初坐在咖啡馆窗后，觉得看衣着和神态就能把路人归类。跟了一个老人一整夜，却仍说不出他究竟是谁。",
          "en": "The narrator starts behind a café window, sorting strangers by their clothes and expressions. After following one old man through the night, he still cannot say who he is."
        },
        "lens": {
          "zh": "线索可以越来越多，答案却不必越来越近。",
          "en": "More clues do not have to bring you closer to an answer."
        },
        "terms": [
          "咖啡馆窗",
          "urban observation",
          "不可读"
        ],
        "sourceUrl": "https://www.eapoe.org/WORKS/tales/crowda1.htm"
      },
      {
        "id": "poe-composition",
        "title": {
          "zh": "创作哲学",
          "en": "The Philosophy of Composition"
        },
        "date": "1846-04",
        "context": {
          "zh": "在《格雷厄姆杂志》上倒推〈乌鸦〉的构造。",
          "en": "Poe works backward through the design of The Raven in Graham’s Magazine."
        },
        "observation": {
          "zh": "坡说他先选定希望读者体验的效果，再安排重复的回应：回答始终一样，提问却越来越难承受。这是他发表的创作回顾，不是可独立核对的写作日志。",
          "en": "Poe says he chose the effect first and built a recurring answer around it: the reply stays fixed while the questions become harder to bear. This is his published reconstruction, not an independently verified drafting log."
        },
        "lens": {
          "zh": "保持回答不变，试试只让提问一步步变重。",
          "en": "Keep the answer fixed and make each question a little harder to ask."
        },
        "terms": [
          "反复",
          "unity of effect",
          "The Raven"
        ],
        "sourceUrl": "https://www.eapoe.org/Works/essays/philcomp.htm"
      },
      {
        "id": "poe-poetic",
        "title": {
          "zh": "诗歌原理",
          "en": "The Poetic Principle"
        },
        "date": "1848",
        "context": {
          "zh": "坡在 1848 年已作同题演讲，链接收录他去世后刊出的版本。",
          "en": "Poe gave this lecture in 1848. The link includes versions printed after his death."
        },
        "observation": {
          "zh": "坡追求强烈的诗歌效果，却反对先替诗定一道教训；他也怀疑一首长诗能让同一种激动一直持续下去。",
          "en": "Poe wants a strong poetic effect but resists assigning poetry a moral lesson in advance. He also doubts that a long poem can keep a single excitement going without interruption."
        },
        "lens": {
          "zh": "短可以是聚焦；未必是内容少。",
          "en": "Brevity can concentrate a feeling without making the work slight."
        },
        "terms": [
          "诗的时长",
          "didacticism",
          "beauty"
        ],
        "sourceUrl": "https://www.eapoe.org/works/essays/poetprnb.htm"
      },
      {
        "id": "poe-eveleth-letter",
        "title": {
          "zh": "致乔治·W. 伊夫莱思",
          "en": "Letter to George W. Eveleth"
        },
        "date": "1848-01-04",
        "context": {
          "zh": "私人通信；坡随信寄出自己筹办的《铁笔》杂志计划书。",
          "en": "Private correspondence accompanying a prospectus for Poe’s planned magazine, The Stylus."
        },
        "observation": {
          "zh": "他交代《诗律原理》怎样从一位编辑手里收回、再卖给格雷厄姆，又打算改过后巡讲。文章既是写出来的，也是在编辑、稿费和讲台之间改出来的。",
          "en": "He explains how he took back The Rationale of Verse from one editor, sold it to Graham, and planned to revise it for a lecture tour. The work takes shape not only on the page but through editors, fees, and the lecture platform."
        },
        "lens": {
          "zh": "要换的有时不是文中的一句，而是整篇文章将去的地方。",
          "en": "Sometimes what needs changing is not a sentence but the place the whole piece is headed."
        },
        "terms": [
          "《铁笔》",
          "magazine editors",
          "稿费"
        ],
        "sourceUrl": "https://www.eapoe.org/works/letters/p4801040.htm"
      }
    ]
  },
  "marquez": {
    "name": {
      "zh": "加西亚·马尔克斯",
      "en": "Gabriel García Márquez"
    },
    "self": [
      {
        "id": "marquez-paris-review",
        "title": {
          "zh": "《巴黎评论》访谈",
          "en": "The Paris Review interview"
        },
        "date": "1981",
        "context": {
          "zh": "《小说的艺术》第 69 号，与彼得·H. 斯通谈小说写法。",
          "en": "Talking about fiction with Peter H. Stone in The Art of Fiction No. 69."
        },
        "observation": {
          "zh": "他回忆祖母讲离奇故事时神色不变。他写升天场面时，又靠晒着的床单给那个不可能的场景一个可信的起点。",
          "en": "He remembers his grandmother telling improbable stories without changing expression. Writing an ascension himself, he used drying sheets to give the impossible scene an ordinary starting point."
        },
        "lens": {
          "zh": "不急着解释谁能飞；先把床单挂好。",
          "en": "Before explaining how anyone can fly, hang up the sheets."
        },
        "terms": [
          "祖母",
          "deadpan delivery",
          "床单"
        ],
        "sourceUrl": "https://www.theparisreview.org/interviews/3196/the-art-of-fiction-no-69-gabriel-garcia-marquez"
      },
      {
        "id": "marquez-nobel",
        "title": {
          "zh": "拉丁美洲的孤独",
          "en": "The Solitude of Latin America"
        },
        "date": "1982-12-08",
        "context": {
          "zh": "诺贝尔文学奖演讲。",
          "en": "His Nobel Lecture."
        },
        "observation": {
          "zh": "他把早期旅行记里的奇观和近代流亡、失踪、暴力的事实放在一起，指出棘手的事并非找一个离奇情节，而是让别人相信现实已经如此。",
          "en": "He puts marvels from early travel writing beside modern facts of exile, disappearances, and violence. The difficulty is not inventing a strange plot but making listeners believe what has already happened."
        },
        "lens": {
          "zh": "看起来太离奇，有时是听者惯用的尺不够长。",
          "en": "What looks too strange may tell us more about the listener’s measuring stick than about the story."
        },
        "terms": [
          "流亡",
          "historical reality",
          "叙述尺度"
        ],
        "sourceUrl": "https://www.laits.utexas.edu/africa/ads/1344.html"
      },
      {
        "id": "marquez-best-job",
        "title": {
          "zh": "世界上最好的行当",
          "en": "Journalism: The Best Job in the World"
        },
        "date": "1996-10-07",
        "context": {
          "zh": "在美洲报业协会大会上的演讲；链接为西语原文。",
          "en": "A speech to the Inter-American Press Association; link is the Spanish original."
        },
        "observation": {
          "zh": "他说录音机能把话一字不落地收进去，却不能替记者听懂眼前的人。逐字记录也不替你判断哪些话该怎么写。",
          "en": "A recorder can capture every word, he says, but it cannot listen to the person in front of you on your behalf. A verbatim record does not decide how those words should be reported."
        },
        "lens": {
          "zh": "录下来的声音，和真正听进去的话，不总是同一份材料。",
          "en": "Recorded sound and words actually heard are not always the same material."
        },
        "terms": [
          "录音机",
          "journalistic ethics",
          "listening"
        ],
        "sourceUrl": "https://fundaciongabo.org/es/recursos/discursos/el-mejor-oficio-del-mundo-discurso-de-gabriel-garcia-marquez-ante-la-sip"
      },
      {
        "id": "marquez-living",
        "title": {
          "zh": "活着为了讲述",
          "en": "Living to Tell the Tale"
        },
        "date": "2002",
        "context": {
          "zh": "西语回忆录开头；链接为出版社所载英译节选。",
          "en": "Opening of his Spanish-language memoir; the publisher link contains an English excerpt."
        },
        "observation": {
          "zh": "母亲来找他去卖房，没有说哪一栋。他知道是阿拉卡塔卡外祖父母的旧屋。那是一趟实际要算路费的返乡，不只是回忆里的一次漫游。",
          "en": "His mother comes to ask him to help sell a house without saying which one. He knows she means his grandparents’ old house in Aracataca. This trip into memory still requires working out the fare home."
        },
        "lens": {
          "zh": "一栋房子在买卖里有价钱，在家里却可以不需要地址。",
          "en": "A house can have a price in a sale and need no address in a family."
        },
        "terms": [
          "阿拉卡塔卡",
          "family house",
          "路费"
        ],
        "sourceUrl": "https://penguinrandomhousehighereducation.com/book/?isbn=9781400034543"
      }
    ]
  },
  "mishima": {
    "name": {
      "zh": "三岛由纪夫",
      "en": "Yukio Mishima"
    },
    "self": [
      {
        "id": "mask",
        "title": {
          "zh": "《假面的告白》",
          "en": "Confessions of a Mask"
        },
        "date": "1949",
        "context": {
          "zh": "小说中的第一人称，不是作者宣誓作证。",
          "en": "A fictional first-person narrator, not the author giving sworn testimony."
        },
        "observation": {
          "zh": "开头声称记得刚出生时的景象，随后又承认那段记忆未必可能。告白从一开始就在试探我们为什么信一个讲故事的人。",
          "en": "The narrator claims to remember the scene of his birth, then admits that memory may be impossible. The confession starts by testing why we believe a storyteller."
        },
        "lens": {
          "zh": "把一个你确信记得的场景，与其中可能来自别人转述的细节分开。",
          "en": "Separate something you are sure you remember from the detail you may have learned secondhand."
        },
        "terms": [
          "假面",
          "memory",
          "告白"
        ],
        "sourceUrl": "https://www.cse.iitk.ac.in/users/amit/books/mishima-1958-confessions-of-mask.html"
      },
      {
        "id": "golden-pavilion",
        "date": "1956",
        "title": {
          "zh": "《金阁寺》",
          "en": "The Temple of the Golden Pavilion"
        },
        "context": {
          "zh": "小说；链接为出版社介绍。",
          "en": "Fiction; the link is the publisher’s description."
        },
        "observation": {
          "zh": "沟口对金阁的想象先来自父亲。实际的建筑出现以后，并不立即让想象失效。",
          "en": "Mizoguchi first imagines the temple through his father. Seeing the building does not simply erase what he had pictured."
        },
        "lens": {
          "zh": "你有没有先熟悉一个地方的传说，再认识它的样子？",
          "en": "Have you ever known a place's story before knowing what it looked like?"
        },
        "terms": [
          "金阁",
          "first sight",
          "金阁寺",
          "憧憬",
          "pavilion",
          "beauty",
          "temple"
        ],
        "sourceUrl": "https://www.penguinrandomhouse.com/books/115353/the-temple-of-the-golden-pavilion-by-yukio-mishima-translated-by-ivan-morris-introduction-by-donald-keene/"
      },
      {
        "id": "sun-steel",
        "title": {
          "zh": "《太阳与铁》",
          "en": "Sun & Steel"
        },
        "date": "1968",
        "context": {
          "zh": "自传性随笔；链接为新版出版社导读。",
          "en": "An autobiographical essay; the link is the reissue publisher’s description."
        },
        "observation": {
          "zh": "在小说里，语言可以重新组织记忆；这篇随笔却追问，如果一个人从小先认识词语、后认识身体，会漏掉什么。",
          "en": "Where the novel lets language rearrange memory, this essay asks what gets missed when words arrive before awareness of one’s own body."
        },
        "lens": {
          "zh": "选一个你说得很顺手、却很少真正留意身体感受的词。",
          "en": "Choose a word you use easily for something you rarely notice as a physical sensation."
        },
        "terms": [
          "身体",
          "语言",
          "sensation"
        ],
        "sourceUrl": "https://www.ndbooks.com/book/sun-%26-steel/"
      }
    ]
  },
  "wilde": {
    "name": {
      "zh": "奥斯卡·王尔德",
      "en": "Oscar Wilde"
    },
    "self": [
      {
        "id": "decay-of-lying",
        "date": "1889",
        "title": {
          "zh": "《谎言的衰落》",
          "en": "The Decay of Lying"
        },
        "context": {
          "zh": "对话体随笔；链接为1891年修订版。",
          "en": "Dialogue essay, linked in its 1891 revision."
        },
        "observation": {
          "zh": "维维安不是说雾从前不存在，而是挑衅地问：看雾的方式，会不会是画和诗教给我们的？",
          "en": "Vivian does not deny that fog existed before. He asks provocatively whether painting and poetry taught us how to see it."
        },
        "lens": {
          "zh": "哪一种景色，是你看了画才开始留意的？",
          "en": "What kind of scene did you start noticing after seeing it in a painting?"
        },
        "terms": [
          "雾",
          "perception",
          "看见",
          "雾气",
          "fog",
          "landscape"
        ],
        "sourceUrl": "https://celt.ucc.ie/published/E800003-009/text002.html"
      },
      {
        "id": "preface",
        "title": {
          "zh": "《道林·格雷的画像》序",
          "en": "Preface to The Picture of Dorian Gray"
        },
        "date": "1891",
        "context": {
          "zh": "随单行本刊行的作者序；此前也单独发表。",
          "en": "The signed preface to the book edition, also published on its own beforehand."
        },
        "observation": {
          "zh": "王尔德拒绝先给书判道德等级，再决定它值不值得读；他把注意力拉回写法，并让分歧本身成为阅读的一部分。",
          "en": "Wilde refuses to grade a book morally before reading it. He redirects attention to how it is written and treats disagreement as part of its reception."
        },
        "lens": {
          "zh": "先说一句是怎么写的，再说你为什么反对它。两件事会不会得出不同结论？",
          "en": "Describe how a sentence is written before saying why you object to it. Do the two judgments come apart?"
        },
        "terms": [
          "道德判断",
          "form",
          "序言"
        ],
        "sourceUrl": "https://www.gutenberg.org/cache/epub/26740/pg26740-images.html"
      },
      {
        "id": "soul-of-man",
        "date": "1891",
        "title": {
          "zh": "《社会主义下人的灵魂》",
          "en": "The Soul of Man under Socialism"
        },
        "context": {
          "zh": "链接含原文或英译。",
          "en": "Link to the text or English translation."
        },
        "observation": {
          "zh": "他把问题从谁肯救济穷人，移向什么社会条件让同样的救济一再成为必要。",
          "en": "He moves the question from who is willing to relieve poverty to what makes the same relief necessary over and over."
        },
        "lens": {
          "zh": "一次帮助能解决眼前的问题吗？又能改变什么？",
          "en": "What does an act of help solve right now, and what does it change?"
        },
        "terms": [
          "贫困",
          "charity",
          "慈善",
          "society",
          "poverty",
          "alms"
        ],
        "sourceUrl": "https://www.gutenberg.org/cache/epub/1017/pg1017-images.html"
      },
      {
        "id": "de-profundis",
        "title": {
          "zh": "《自深深处》",
          "en": "De Profundis"
        },
        "date": "1897",
        "context": {
          "zh": "狱中写给阿尔弗雷德·道格拉斯的长信；链接为早期节选版本。",
          "en": "A prison letter to Alfred Douglas; the link is an early abridged edition."
        },
        "observation": {
          "zh": "他没有把苦痛变成艺术必须教人向善的理由，而是问苦痛何以让生活经验与表达它的形式难以分开。",
          "en": "He does not make sorrow an argument that art must teach virtue. He asks how sorrow makes lived experience and its expressive form hard to separate."
        },
        "lens": {
          "zh": "同一件事，作为旁观者写与作为当事人写，哪个细节会变？",
          "en": "Which detail changes when you write about something as a participant rather than a bystander?"
        },
        "terms": [
          "苦痛",
          "sorrow",
          "expression"
        ],
        "sourceUrl": "https://www.gutenberg.org/cache/epub/921/pg921-images.html"
      }
    ]
  },
  "austen": {
    "name": {
      "zh": "简·奥斯汀",
      "en": "Jane Austen"
    },
    "self": [
      {
        "id": "box-hill",
        "date": "1815",
        "title": {
          "zh": "《爱玛》：博克斯山",
          "en": "Emma: Box Hill"
        },
        "context": {
          "zh": "第三卷第七章；1815年底发行，扉页印1816。",
          "en": "Volume III, Chapter VII; issued in late 1815 with an 1816 title page."
        },
        "observation": {
          "zh": "爱玛当众拿贝茨小姐开玩笑。对方并没反击，反而顺着笑自己，显出这一桌并不是谁都能任意开口。",
          "en": "Emma teases Miss Bates publicly. Miss Bates deflects it with self-mockery rather than striking back, showing that not everyone at the picnic has equal freedom to speak."
        },
        "lens": {
          "zh": "谁可以把一句话当成玩笑，谁得负责让大家笑过去？",
          "en": "Who can treat a line as a joke, and who has to help everyone laugh it off?"
        },
        "terms": [
          "玩笑",
          "rank",
          "阶层",
          "当众",
          "joke",
          "humiliation"
        ],
        "sourceUrl": "https://www.gutenberg.org/ebooks/158"
      },
      {
        "id": "plan-of-a-novel",
        "date": "1816",
        "title": {
          "zh": "《按各方提示拟就的小说计划》",
          "en": "Plan of a Novel, according to hints from various quarters"
        },
        "context": {
          "zh": "手稿戏作；数字版含档案转录。",
          "en": "Manuscript parody with a digital diplomatic transcription."
        },
        "observation": {
          "zh": "她煞有介事地规定父女一开场便要长篇交谈、辞藻典雅，让写作建议成了笑料。",
          "en": "She solemnly prescribes long, elegant speeches for a father and daughter, making comic material out of writing advice."
        },
        "lens": {
          "zh": "把一条写作建议执行到底，哪里开始变好笑？",
          "en": "Follow a piece of writing advice to the letter. Where does it become funny?"
        },
        "terms": [
          "写作建议",
          "parody",
          "写小说",
          "范本",
          "advice",
          "novel",
          "convention"
        ],
        "sourceUrl": "https://janeausten.ac.uk/manuscripts/pmplan/1.html"
      },
      {
        "id": "persuasion-ending",
        "title": {
          "zh": "《劝导》废弃结尾",
          "en": "The cancelled ending of Persuasion"
        },
        "date": "1816-07",
        "context": {
          "zh": "手稿有不同日期与改动痕迹；此处比较废弃结尾与定稿。",
          "en": "The draft carries dates and revision marks; this note compares the cancelled and final endings."
        },
        "observation": {
          "zh": "早稿靠一次尴尬的私下说明让两人重逢；定稿让温特沃思听见安妮谈女性的持久感情，然后写信。调整的不只是情节，也是他如何得以听见她。",
          "en": "The early ending reunites the couple through an awkward private clarification; in the final one, Wentworth overhears Anne on women's constancy and writes to her. The revision changes how he gets to hear her."
        },
        "lens": {
          "zh": "一场和解如果从当面追问改成偶然听见，谁先承担开口的风险？",
          "en": "If direct questioning becomes overhearing, who takes the risk of speaking first?"
        },
        "terms": [
          "改稿",
          "overhearing",
          "书信"
        ],
        "sourceUrl": "https://janeausten.ac.uk/edition/ms/PersuasionHeadNote.html"
      },
      {
        "id": "ivory",
        "title": {
          "zh": "致詹姆斯·爱德华·奥斯汀",
          "en": "Letter to James Edward Austen"
        },
        "date": "1816-12-16",
        "context": {
          "zh": "写给也在尝试创作的侄子；大英图书馆馆藏。",
          "en": "A letter to her nephew, who was also trying his hand at fiction; British Library manuscript."
        },
        "observation": {
          "zh": "她拿侄子有声有色的大幅草图与自己的象牙微画打趣。尺度小，说的是落笔范围，不是工夫少。",
          "en": "She jokes about her nephew's vivid sketches beside her own ivory miniature. A small canvas describes the scale, not the amount of work."
        },
        "lens": {
          "zh": "试用一句寒暄，让读者看见两人谁更急着结束谈话。",
          "en": "Use a single pleasantry to show who is more eager to end a conversation."
        },
        "terms": [
          "象牙微画",
          "scale",
          "细节"
        ],
        "sourceUrl": "https://searcharchives.bl.uk/catalog/032-003673364"
      }
    ]
  },
  "calvino": {
    "name": {
      "zh": "伊塔洛·卡尔维诺",
      "en": "Italo Calvino"
    },
    "self": [
      {
        "id": "diomira",
        "date": "1972",
        "title": {
          "zh": "《看不见的城市》：迪奥米拉",
          "en": "Invisible Cities: Diomira"
        },
        "context": {
          "zh": "小说开篇节选；威廉·韦弗英译。",
          "en": "Opening excerpt from the novel, translated by William Weaver."
        },
        "observation": {
          "zh": "银色穹顶和水晶剧院可以一项项列出；过客却在一个秋夜羡慕那些以为自己曾在此快乐过的人。",
          "en": "Silver domes and a crystal theater can be counted, but one autumn night the traveler envies people who believe they were once happy here."
        },
        "lens": {
          "zh": "列三样城里有的东西，再写一样清单放不下的感受。",
          "en": "List three things a city contains, then name one feeling its inventory cannot hold."
        },
        "terms": [
          "城市",
          "memory",
          "记忆",
          "黄昏",
          "city",
          "sunset",
          "recall"
        ],
        "sourceUrl": "https://www.bookbrowse.com/excerpts/index.cfm/book_number/4940/invisible-cities"
      },
      {
        "id": "classics",
        "date": "1981（英译刊于1986）",
        "title": {
          "zh": "《为什么读经典》",
          "en": "Why Read the Classics?"
        },
        "context": {
          "zh": "随笔；帕特里克·克里英译。",
          "en": "Essay translated by Patrick Creagh."
        },
        "observation": {
          "zh": "从别人那里听来的经典，亲自读过会比传闻更陌生；同一本书再读一遍，也可能重新变得陌生。",
          "en": "A classic can be stranger when read firsthand than when heard about. Rereading can make even a familiar book unfamiliar again."
        },
        "lens": {
          "zh": "重读一句话时，是句子变了，还是你能听见的东西变了？",
          "en": "On rereading a line, has the sentence changed, or has what you can hear in it changed?"
        },
        "terms": [
          "重读",
          "hearsay",
          "经典",
          "classics",
          "reread",
          "reputation"
        ],
        "sourceUrl": "https://www.nybooks.com/articles/1986/10/09/why-read-the-classics/"
      },
      {
        "id": "world-words",
        "title": {
          "zh": "《书写的与未书写的世界》",
          "en": "The Written and the Unwritten Word"
        },
        "date": "1983-05-12",
        "context": {
          "zh": "威廉·韦弗英译，刊于《纽约书评》。",
          "en": "Translated by William Weaver for The New York Review of Books."
        },
        "observation": {
          "zh": "写作时文字像挡在身前的东西；换成用外语演讲，他却得问自己想到、说出、被听见的是不是一回事。精确并不等于信息一定能原样抵达。",
          "en": "Written language can be something to shelter behind. Lecturing in another language makes him ask whether what he thinks, says, and is heard to say are the same. Precision does not guarantee intact transmission."
        },
        "lens": {
          "zh": "拿一句你原以为很清楚的话，找出听众最可能误听的那个词。",
          "en": "Take a sentence you thought was clear and find the word a listener might hear differently."
        },
        "terms": [
          "精确",
          "translation",
          "听众"
        ],
        "sourceUrl": "https://www.nybooks.com/articles/1983/05/12/the-written-and-the-unwritten-word/"
      },
      {
        "id": "two-hands",
        "title": {
          "zh": "《巴黎评论》访谈：动笔与抄写",
          "en": "The Paris Review interview: composing and copying"
        },
        "date": "≤1985",
        "context": {
          "zh": "卡尔维诺生前的访谈，1992 年在《巴黎评论》发表。该段讲他如何亲手写草稿。",
          "en": "Recorded in Calvino’s lifetime and published by The Paris Review in 1992. This answer is about the physical act of writing a draft."
        },
        "observation": {
          "zh": "他给采访者区分了抄写或已有把握时的笔迹，与起草时的笔迹。并非先有一张完美蓝图，落笔时的迟疑也有可见的形状。",
          "en": "He distinguishes the handwriting he uses when copying or sure of himself from his drafting hand. There is no need to imagine a perfect blueprint first: hesitation has a visible shape."
        },
        "lens": {
          "zh": "找一处改稿时反而变模糊的地方：那里是错误，还是新问题？",
          "en": "Find where a revision made things less clear. Is it a mistake, or did it uncover a new question?"
        },
        "terms": [
          "手稿",
          "drafting",
          "笔迹"
        ],
        "sourceUrl": "https://www.theparisreview.org/interviews/2027/the-art-of-fiction-no-130-italo-calvino"
      }
    ]
  },
  "zhangailing": {
    "name": {
      "zh": "张爱玲",
      "en": "Eileen Chang"
    },
    "self": [
      {
        "id": "fallen-city",
        "title": {
          "zh": "《倾城之恋》",
          "en": "Love in a Fallen City"
        },
        "date": "1943",
        "context": {
          "zh": "短篇小说；链接为港大出版社研究导言，含小说末尾的直接引文。",
          "en": "Fiction; the HKU Press introduction linked here quotes the closing scene directly."
        },
        "observation": {
          "zh": "香港陷落反而让白流苏的婚事有了结果。叙述随后追问一座城怎么会为一个人而倒下，把个人的好运与不可能由个人解释的灾难挨在一起。",
          "en": "The fall of Hong Kong helps settle Bai Liusu’s marriage. The narration then questions whether a whole city can fall for one person, setting private good fortune against a disaster it cannot explain."
        },
        "lens": {
          "zh": "如果两个人的好结局恰逢很多人的坏结局，你会从哪一个人的窗里写？",
          "en": "If two people get a happy ending as many others face disaster, whose window would you write from?"
        },
        "terms": [
          "白流苏",
          "尺度",
          "private fortune"
        ],
        "sourceUrl": "https://hkupress.hku.hk/image/catalog/pdf-preview/9789888028207.pdf#page=4"
      },
      {
        "id": "own-writing",
        "title": {
          "zh": "《自己的文章》",
          "en": "Writing of One’s Own"
        },
        "date": "1944",
        "context": {
          "zh": "回应批评的随笔，收入《流言》；链接为英译合集出版社。",
          "en": "An essay responding to critics, collected in Written on Water; the link is the English translation publisher."
        },
        "observation": {
          "zh": "她把苍凉与壮烈区分开：前者容得下不彻底的人和没有收束干净的结局。那不是把痛苦写轻，而是不给它硬安一个漂亮的句号。",
          "en": "She distinguishes desolation from heroic intensity. Desolation can hold imperfect people and endings that do not close neatly; it need not soften pain or force a satisfying resolution."
        },
        "lens": {
          "zh": "删掉给人物定性的一句，留下一件说明不了一切的小东西。",
          "en": "Remove the sentence that sums up a character. Leave one small object that cannot explain everything."
        },
        "terms": [
          "苍凉",
          "desolation",
          "结尾"
        ],
        "sourceUrl": "https://www.nyrb.com/products/written-on-water"
      },
      {
        "id": "naked-earth",
        "date": "1954",
        "title": {
          "zh": "《赤地之恋》",
          "en": "Naked Earth"
        },
        "context": {
          "zh": "小说；链接为出版社介绍。",
          "en": "Fiction; the link is the publisher’s description."
        },
        "observation": {
          "zh": "两位原本相信改革的年轻人逐渐发现，在公开场合说出怀疑要付代价。",
          "en": "Two young people who initially believe in reform discover the price of voicing doubt in public."
        },
        "lens": {
          "zh": "把一句私下说的话搬到会上，它会变成什么？",
          "en": "What does an ordinary private remark become when said at a public meeting?"
        },
        "terms": [
          "公开场合",
          "doubt",
          "表态",
          "疑虑",
          "public",
          "duties",
          "private"
        ],
        "sourceUrl": "https://www.nyrb.com/products/naked_earth"
      }
    ]
  }
};
