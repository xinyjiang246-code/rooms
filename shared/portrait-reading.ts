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
  kafka: {
    name: { zh: '弗兰茨·卡夫卡', en: 'Franz Kafka' },
    self: [
      {
        id: 'kafka-felice-1913',
        title: { zh: '致费莉丝·鲍尔的信', en: 'Letter to Felice Bauer' },
        date: '1913-01-08/09',
        context: { zh: '致费莉丝的私信。此处复述的是他对一次办公室会议的回忆。', en: 'A private letter to Felice recalling an office meeting.' },
        observation: { zh: '回忆上司听致谢辞时摆出的郑重姿势。他忍不住发笑，上司一抬头，他又害怕笑容被看见。', en: 'He recalls laughing at his superior’s solemn pose during a formal thank-you. When the man looked up, he was afraid he would be caught smiling.' },
        lens: { zh: '留意一件庄严的事里有点滑稽的动作；发笑并不表示不害怕。', en: 'Notice the stray ridiculous gesture inside a solemn scene. Laughter does not erase fear.' },
        terms: ['笑', '庄严', '姿势', '动作', '衣服', '场面', '办公室', 'laughter', 'laugh', 'formal', 'gesture', 'office', 'solemn', 'pose'],
        sourceUrl: 'https://www.nybooks.com/articles/1973/10/04/kafkas-love-letters/',
      },
      {
        id: 'kafka-father-1919',
        title: { zh: '致父亲的信', en: 'Letter to the Father' },
        date: '1919',
        context: { zh: '一封最终没有送到父亲手里的信；是卡夫卡自己对这段关系的叙述。', en: 'A letter that never reached his father; this is Kafka’s own account of their relationship.' },
        observation: { zh: '父亲问他为什么害怕，他写道，恰恰是这份害怕让他当面说不出来。信接着试着从父亲的角度重述他们的关系。', en: 'Asked why he was afraid of his father, he writes that the fear itself made it hard to answer in person. He then attempts to give his father’s version of their relationship.' },
        lens: { zh: '先看谁在问、谁有余地回答；把对方的理由讲清楚，也不等于接受对方的结论。', en: 'Ask who gets to pose the question and who has room to answer. Represent the other side without having to accept its conclusion.' },
        terms: ['父亲', '害怕', '问', '答', '关系', '信', '通知', '电报', '说不出', 'father', 'fear', 'afraid', 'question', 'answer', 'letter', 'telegram', 'permission'],
        sourceUrl: 'https://penguinrandomhousehighereducation.com/book/?isbn=9780804150750',
      },
    ],
  },
  camus: {
    name: { zh: '阿尔贝·加缪', en: 'Albert Camus' },
    self: [
      {
        id: 'camus-tipasa-1954',
        title: { zh: '重返提帕萨', en: 'Return to Tipasa' },
        date: '1954',
        context: { zh: '收入散文集《夏天》的版本，写回到提帕萨旧地。', en: 'Collected in Summer (1954), this essay describes a return to Tipasa.' },
        observation: { zh: '重返熟悉的海边没有还给他旧日的生活；他写到，自然里的美和喜悦能让人带着力气重新回到对正义的追求里。', en: 'Returning to a familiar shore does not restore his earlier life. He writes of finding strength in natural beauty and joy that he can carry back to the work of justice.' },
        lens: { zh: '悲伤或义务不必吞掉眼前真实存在的光线、身体感受和喜悦。留住它们，而不是急着替它们总结。', en: 'Grief or obligation need not eclipse the actual light, sensation or joy in the scene. Notice what remains before drawing a conclusion.' },
        terms: ['海', '光', '太阳', '快乐', '喜悦', '正义', '感官', '风', '回到', '重返', 'sun', 'light', 'shore', 'joy', 'beauty', 'justice', 'return', 'sea'],
        sourceUrl: 'https://revoltlib.com/anarchism/the-myth-of-sisyphus-and-other-essays-camus-albert/part-5-return-to-tipasa/view.php',
      },
      {
        id: 'camus-preface-1955',
        title: { zh: '《局外人》美国版序言', en: 'Preface to the American edition of The Stranger' },
        date: '1955',
        context: { zh: '加缪后来为《局外人》写的序言，说明他自己怎样理解默尔索。', en: 'A later preface to the novel, setting out Camus’s own reading of Meursault.' },
        observation: { zh: '他把默尔索的拒绝说谎解释为不装作感受得比实际上更多，也不说得比事实更多。', en: 'He describes Meursault’s refusal to lie as refusing to claim more than he feels or more than the facts warrant.' },
        lens: { zh: '分清确知、实际感受和旁人希望听到的说法；不替一句犹豫填上确定答案。', en: 'Separate what is known, what is felt and what others expect to hear. Leave an honest uncertainty intact.' },
        terms: ['也许', '不知道', '确定', '事实', '诚实', '说谎', '局外人', '默尔索', '电报', 'maybe', 'perhaps', 'certain', 'truth', 'lie', 'stranger', 'meursault', 'telegram'],
        sourceUrl: 'https://pedagogie-archive.ac-orleans-tours.fr/fileadmin/user_upload/lettres/EAF_Doublants/Etranger/Etranger_preface.pdf#page=1',
      },
    ],
  },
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
  "woolf": {
    "name": {
      "zh": "伍尔夫",
      "en": "Virginia Woolf"
    },
    "self": [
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
  }
};
