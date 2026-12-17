import type { Localized } from './portrait-reading.ts';

export type SpokenMedium = 'video' | 'video-catalogue' | 'audio' | 'audio-catalogue'
  | 'interview-text' | 'edited-transcript' | 'talk-text' | 'recollection' | 'broadcast-script'
  | 'telephone-notes' | 'telephone-recording';

export type SpokenSource = Readonly<{
  id: string;
  people: readonly string[];
  year: number;
  date: string;
  medium: SpokenMedium;
  title: Localized;
  context: Localized;
  locator: Localized;
  observation: Localized;
  source: string;
  companion?: string;
  // IDs already present in the written dossiers, superseded in the source view only.
  existed?: readonly string[];
}>;

// Published archive links, not owned audio or voice references. A catalogue
// can confirm that something was recorded without claiming it plays online.
export const SPOKEN_SOURCES: readonly SpokenSource[] = [
  {
    "id": "arendt-gaus",
    "people": [
      "arendt"
    ],
    "year": 1964,
    "date": "1964-10-28",
    "medium": "video",
    "title": {
      "zh": "阿伦特与京特·高斯：《人物专访》",
      "en": "Hannah Arendt with Günter Gaus: Zur Person"
    },
    "context": {
      "zh": "西德电视二台节目；阿伦特和主持人用德语交谈。",
      "en": "German-language television interview with Günter Gaus, first broadcast on ZDF."
    },
    "locator": {
      "zh": "开场，关于她算不算哲学家的一问一答。",
      "en": "Opening exchange about whether she is a philosopher."
    },
    "observation": {
      "zh": "主持人给她一个身份，她先礼貌纠正，再把性别的追问转向她真正想分清的哲学和政治理论。",
      "en": "She corrects the interviewer’s label, then redirects his question about gender toward the distinction between philosophy and political theory."
    },
    "source": "https://www.zdf.de/video/interviews/zur-person-196/hannah-arendt-zeitgeschichte-archiv-zur-person-gaus-100",
    "companion": "https://www.rbb-online.de/zurperson/interview_archiv/arendt_hannah.html"
  },
  {
    "id": "foucault-chomsky",
    "people": [
      "foucault"
    ],
    "year": 1971,
    "date": "1971-11",
    "medium": "video",
    "title": {
      "zh": "福柯与乔姆斯基：人性与正义",
      "en": "Michel Foucault and Noam Chomsky: Human Nature and Justice"
    },
    "context": {
      "zh": "荷兰电视辩论，丰斯·埃尔德斯主持；福柯讲法语，乔姆斯基讲英语。",
      "en": "Dutch television debate moderated by Fons Elders; Foucault speaks French and Chomsky English."
    },
    "locator": {
      "zh": "前半段关于创造力的讨论；文字整理版比播出片段长。",
      "en": "The early discussion of creativity. The published transcript is longer than the broadcast."
    },
    "observation": {
      "zh": "福柯先承认对方说中的一小步，再把问题从某个人怎样创造，转到什么条件使一种说法能被承认为知识。",
      "en": "Foucault grants a limited point before moving from an individual creator to the conditions under which a claim is recognized as knowledge."
    },
    "source": "https://centremichelfoucault.com/item/on-human-nature-2/",
    "companion": "https://chomsky.info/1971xxxx/"
  },
  {
    "id": "beauvoir-sartre-1974",
    "people": [
      "beauvoir",
      "sartre"
    ],
    "year": 1974,
    "date": "1974-08 / 09",
    "medium": "edited-transcript",
    "title": {
      "zh": "波伏瓦与萨特的录音谈话整理",
      "en": "Beauvoir’s taped conversations with Sartre"
    },
    "context": {
      "zh": "1974 年在罗马、巴黎用法语录下；1981 年成书。链接是波伏瓦的编辑说明及之后的舞台朗读档案，不是原始录音。",
      "en": "Recorded in French in Rome and Paris, then published in 1981. The link presents Beauvoir’s editorial account and a later staged reading, not the original tapes."
    },
    "locator": {
      "zh": "波伏瓦前言，关于删节、重新编排和保留反复的部分。",
      "en": "Beauvoir’s preface on cutting, regrouping and retaining repetitions."
    },
    "observation": {
      "zh": "她让答非所问、绕回来和前后不一的地方保留在成书里。那也是两个人真的在聊；但具体停顿、语气不能从编辑稿倒推。",
      "en": "She leaves in tangents, repetitions, and contradictions. These traces show an exchange, but edited text cannot establish the original pauses or delivery."
    },
    "source": "https://www.festival-automne.com/fr/edition-2001/simone-beauvoir-entretiens-jeanpaul-sartre"
  },
  {
    "id": "beauvoir-bair-phone",
    "people": ["beauvoir"],
    "year": 1986,
    "date": "1986-02 / 03",
    "medium": "telephone-notes",
    "title": {
      "zh": "波伏瓦与传记作者迪尔德丽·贝尔的电话谈话笔记",
      "en": "Deirdre Bair’s notes on telephone conversations with Simone de Beauvoir"
    },
    "context": {
      "zh": "参与人是波伏瓦和她的传记作者贝尔。多布金馆藏把 1986 年 2 至 3 月间的两次见面与两次电话谈话记在同一卷宗。",
      "en": "Beauvoir spoke with her biographer Deirdre Bair. The Dobkin finding aid identifies one folder covering two in-person meetings and two telephone conversations in February and March 1986."
    },
    "locator": {
      "zh": "多布金女性主义文献馆藏，藏品 11227 a，访谈小节。",
      "en": "Dobkin Family Collection of Feminism, item 11227 a, under “interviews with Simone de Beauvoir.”"
    },
    "observation": {
      "zh": "可以确认馆藏记录里有两次通电话。公开的条目是笔记目录，不是逐字稿，也没有标为这两通电话的原声。这里不转述谈话内容，也不据此推断波伏瓦的语气。",
      "en": "The finding aid verifies that two calls are documented. It lists notes, not a verbatim transcript or original audio of these calls. This card does not retell their contents or infer her delivery."
    },
    "source": "https://www.dobkinfeminism.org/item/403A88A1-8BB9-6F4D-9607-23CCDD791AC4/"
  },
  {
    "id": "sartre-conversation-film",
    "people": [
      "sartre"
    ],
    "year": 1972,
    "date": "1972 → 1976",
    "medium": "video-catalogue",
    "title": {
      "zh": "《萨特自述》：镜头前的集体交谈",
      "en": "Sartre par lui-même: a filmed group conversation"
    },
    "context": {
      "zh": "1972 年冬季拍摄，1976 年公映；亚历山大·阿斯特吕克与米歇尔·孔塔执导，波伏瓦、安德烈·高兹等参与，法语。",
      "en": "Shot in winter 1972 and released in 1976. Directed by Alexandre Astruc and Michel Contat, with Beauvoir, André Gorz and others, in French."
    },
    "locator": {
      "zh": "法国国家图书馆馆藏条目及出场说明；没有核实全片开放播放。",
      "en": "BnF film catalogue and participant listing; open access to the full film has not been verified."
    },
    "observation": {
      "zh": "这是一群熟人向他提问的录像记录，不是他独自朗读自传，也不是 1974 年波伏瓦录制的另一组谈话。",
      "en": "This film records questions from people who know him, not a solitary reading of an autobiography or Beauvoir’s separate 1974 recordings."
    },
    "source": "https://catalogue.bnf.fr/ark:/12148/cb38486223g",
    "companion": "https://www.tenk.ca/fr/documentaires/grand-entretien/sartre-par-lui-meme-1-le-temps-de-la-reflexion"
  },
  {
    "id": "benjamin-radio-toys",
    "people": [
      "benjamin"
    ],
    "year": 1930,
    "date": "1930-03",
    "medium": "broadcast-script",
    "title": {
      "zh": "本雅明的广播稿：柏林玩具之旅",
      "en": "Walter Benjamin’s radio script: Berlin Toy Tour"
    },
    "context": {
      "zh": "写给德国广播里的小听众。纸本脚本留下来了，编者没有找到原播出时的录音。",
      "en": "Written for children listening to German radio. The script survives; the collection’s editor reports that the original broadcast audio has not been found."
    },
    "locator": {
      "zh": "听众与编者访谈里的 Berlin Toy Tour 条目；不是本人声音。",
      "en": "The Berlin Toy Tour item in the publisher’s discussion, not Benjamin’s own recorded voice."
    },
    "observation": {
      "zh": "与理论文章不同，它先绕进小听众摸得到的玩具，再从具体东西说起。能借鉴的是面对什么人组织叙述，不是语速或音色。",
      "en": "Instead of starting with theory, it starts from toys the young audience could handle. It offers a lesson in addressing listeners, not in reproducing his sound."
    },
    "source": "https://ump.transistor.fm/episodes/walter-benjamin-reimagined-through-the-forgotten-power-of-radio/transcript",
    "companion": "https://www.versobooks.com/blogs/news/2222-a-two-way-medium-radio-benjamin-editor-lecia-rosenthal-speaks-to-kester-john-richardson-dawes"
  },
  {
    "id": "mishima-ina-1966",
    "people": [
      "mishima"
    ],
    "year": 1966,
    "date": "1966",
    "medium": "video",
    "title": {
      "zh": "三岛由纪夫在法国电视谈《宴会之后》",
      "en": "Yukio Mishima on After the Banquet on French television"
    },
    "context": {
      "zh": "三岛在法国电视节目用法语答记者让·普拉斯托的提问。链接为 INA 的档案片段。",
      "en": "Mishima answers the journalist Jean Prasteau in French television footage; the link is INA’s archival clip."
    },
    "locator": {
      "zh": "片段中介绍小说《宴会之后》的问答；不把英文字幕当日文原声。",
      "en": "The exchange introducing After the Banquet. Subtitles are not the language he is speaking."
    },
    "observation": {
      "zh": "这是他现场向另一语种的观众介绍小说的方式。读他的文字译本，和看他自己怎样把作品讲给提问的人，是两种材料。",
      "en": "This is Mishima introducing the novel to another-language audience under questioning. A translation of his prose and the way he explains it to someone are different evidence."
    },
    "source": "https://www.youtube.com/watch?v=zYniAaelPAg",
    "companion": "https://www.criterionchannel.com/videos/mishima-on-mishima"
  },
  {
    "id": "calvino-pal-rai",
    "people": [
      "calvino"
    ],
    "year": 1983,
    "date": "1983",
    "medium": "video",
    "title": {
      "zh": "卡尔维诺在意大利电视谈《帕洛马尔》",
      "en": "Italo Calvino discusses Mr. Palomar on Italian television"
    },
    "context": {
      "zh": "意大利广播电视公司档案，卡洛·卡瓦利亚用意大利语采访。",
      "en": "Rai archive: Carlo Cavaglià interviews Calvino in Italian."
    },
    "locator": {
      "zh": "Rai 网页所列《帕洛马尔》访谈片段。",
      "en": "Rai’s catalogued Mr. Palomar interview excerpt."
    },
    "observation": {
      "zh": "面对采访者，他用『沉默里可以长出多少词』给读者一个很具体的听法。这里有本人被问到时的回答，不是从小说句法倒推话风。",
      "en": "Asked to explain the book, he gives the audience a concrete thread: how many words can emerge from silence. This is his response to a question, not a voice inferred from a novel."
    },
    "source": "https://www.rainews.it/archivio-rainews/media/Calvino-racconta-Palomar-Un-libro-su-quante-parole-possono-nascere-dal-silenzio-3df36cfe-47e6-4d91-9e8d-a6ba715e0f1b.html"
  },
  {
    "id": "zhangailing-radcliffe",
    "people": [
      "zhangailing"
    ],
    "year": 1969,
    "date": "1969-04-01",
    "medium": "audio-catalogue",
    "title": {
      "zh": "张爱玲在拉德克利夫谈中文翻译",
      "en": "Eileen Chang at Radcliffe: Chinese Translation"
    },
    "context": {
      "zh": "拉德克利夫学院研讨会，英语发言。记者柴静核对了档案录音和讲稿，并报告发言后有现场答问。",
      "en": "An English-language seminar at Radcliffe. Journalist Chai Jing checked the published manuscript against the archived tape and reported that audience questions followed."
    },
    "locator": {
      "zh": "施莱辛格图书馆的 Bunting Institute Seminars 馆藏；对照柴静的核档记录。听众问答未验证为公开完整版。",
      "en": "Schlesinger Library’s Bunting Institute Seminars catalogue; see Chai Jing’s account of identifying the tape. A full public copy of the audience Q&A has not been verified."
    },
    "observation": {
      "zh": "能确认的是她曾用英语面对听众讲翻译并答问。后来发表的讲稿不是现场问答全文，公开选段也不能代表整场。",
      "en": "We can establish that she addressed an audience in English and took questions. Neither the later manuscript nor public excerpts are a complete record of the exchange."
    },
    "source": "https://hollisarchives.lib.harvard.edu/catalog/sch01475_sch01475c00589",
    "companion": "https://chaijing.substack.com/p/767"
  },
  {
    "id": "sontag-moyers",
    "people": [
      "sontag"
    ],
    "year": 2003,
    "date": "2003-04-04",
    "medium": "interview-text",
    "title": {
      "zh": "桑塔格与比尔·莫耶斯谈萨拉热窝",
      "en": "Susan Sontag discusses Sarajevo with Bill Moyers"
    },
    "context": {
      "zh": "PBS《NOW》节目，莫耶斯主持，英语；这里链接节目公布的谈话文字。",
      "en": "English-language interview with Bill Moyers on PBS’s NOW; the link is the broadcast transcript."
    },
    "locator": {
      "zh": "开场及追问她到了萨拉热窝以后做了什么的一段。",
      "en": "The opening discussion and the follow-up on what she actually did in Sarajevo."
    },
    "observation": {
      "zh": "对方说她以记者身份前往，她马上纠正，再区别看画面和身体记得的恐惧。追问使她先说明『我做了什么』，而不是接下对方给她的身份。",
      "en": "She corrects the suggestion that she went as a journalist and distinguishes seeing footage from the fear remembered by the body. The follow-up brings the discussion back to what she did."
    },
    "source": "https://www.pbs.org/moyers/journal/archives/sontag_ts.html"
  },
  {
    "id": "borges-buckley",
    "people": [
      "borges"
    ],
    "year": 1977,
    "date": "1977-02-01",
    "medium": "video",
    "title": {
      "zh": "博尔赫斯与巴克利在布宜诺斯艾利斯对谈",
      "en": "Borges with William F. Buckley Jr. in Buenos Aires"
    },
    "context": {
      "zh": "Firing Line 节目，巴克利用英语采访；日期为档案列出的录制日期。",
      "en": "English-language Firing Line interview with William F. Buckley Jr.; this is the recorded date listed by the archive."
    },
    "locator": {
      "zh": "胡佛研究所节目 S0267，关于英语近义词来历的段落。",
      "en": "Hoover Institution program S0267, the discussion of where English near-synonyms come from."
    },
    "observation": {
      "zh": "他不只说两类词有什么差别，而是把两个词直接说出来，让听的人自己听见语感差别。",
      "en": "Instead of just defining the difference, he says the near-synonyms aloud so the audience can hear the contrast."
    },
    "source": "https://digitalcollections.hoover.org/objects/6445/",
    "companion": "https://www.youtube.com/watch?v=bNxzQSheCkc"
  },
  {
    "id": "kawabata-press-nobel",
    "people": [
      "kawabata"
    ],
    "year": 1968,
    "date": "1968-10-17",
    "medium": "video",
    "title": {
      "zh": "川端康成得知诺奖消息后答记者问",
      "en": "Kawabata answers reporters after the Nobel announcement"
    },
    "context": {
      "zh": "朝日电视台资料，日语；受访的是川端，记者姓名未见公开条目标明。",
      "en": "Japanese television archive at TV Asahi; Kawabata is the interviewee, and the reporters are not named in the public record."
    },
    "locator": {
      "zh": "提到三岛由纪夫的回答；只有川端向记者转述，没有核实到这通电话本身的录音。",
      "en": "The answer mentioning Mishima. It records Kawabata describing the call, not a verified recording of the call itself."
    },
    "observation": {
      "zh": "他面对反复追问，先说自己早些时候做了什么，再试探着猜评奖是否和资历有关。别把这个临场回答读成诺奖晚宴上的定稿。",
      "en": "Under repeated questions he says what he did earlier, then tentatively wonders whether seniority mattered. That differs from a prepared banquet statement."
    },
    "source": "https://news.tv-asahi.co.jp/news_society/articles/000231225.html"
  },
  {
    "id": "hemingway-harrys-dictation",
    "people": [
      "hemingway"
    ],
    "year": 1959,
    "date": "1950s",
    "medium": "audio-catalogue",
    "title": {
      "zh": "海明威口述一个威尼斯酒吧故事的构想",
      "en": "Hemingway talks through a story idea set in a Venice bar"
    },
    "context": {
      "zh": "海明威对便携录音机英语口述；没有受访对象。档案只给出年代区间。",
      "en": "Hemingway dictating in English into a pocket recorder, not speaking to an interviewer. The archive gives a period, not an exact date."
    },
    "locator": {
      "zh": "HarperAudio 目录中的 In Harry’s Bar in Venice；旧格式在线播放未验证。",
      "en": "HarperAudio, ‘In Harry’s Bar in Venice.’ Playback from the legacy files was not verified."
    },
    "observation": {
      "zh": "这个条目留的是正在讲的构想，像人在边说边找故事怎么走。不把它当完成稿朗读、访谈或电话。",
      "en": "It is a story taking shape aloud, not a reading of a finished work, an interview, or a telephone call."
    },
    "source": "https://town.hall.org/radio/HarperAudio/012494_harp_ITH.html"
  },
  {
    "id": "woolf-craftsmanship",
    "people": [
      "woolf"
    ],
    "year": 1937,
    "date": "1937-04-29",
    "medium": "audio",
    "title": {
      "zh": "伍尔夫的 BBC 广播：《手艺》",
      "en": "Virginia Woolf’s BBC radio talk: Craftsmanship"
    },
    "context": {
      "zh": "BBC 英语广播 Words Fail Me 系列；本人口播，链接仅为存世片段，没有采访人。",
      "en": "A prepared solo broadcast in the BBC’s English-language Words Fail Me series; only the surviving excerpt is linked."
    },
    "locator": {
      "zh": "档案号 M7060W BD1 / BBC 1328；片段结尾谈考试。",
      "en": "Archive M7060W BD1 / BBC 1328; the final section of the surviving excerpt turns to an examination."
    },
    "observation": {
      "zh": "她拿考试要求一个词只能有一个正确释义，反衬某个词又怎样把其他记忆和意思牵出来。",
      "en": "She contrasts the single meaning rewarded by an examination with all the associations a word carries in the mind."
    },
    "source": "https://vimeo.com/162114450",
    "companion": "https://virginiawoolfsociety.org.uk/resources/virginia-woolfs-broadcasts-and-her-recorded-voice/"
  },
  {
    "id": "tolstoy-school-phonograph",
    "people": [
      "tolstoy"
    ],
    "year": 1908,
    "date": "1908-02-21",
    "medium": "audio",
    "title": {
      "zh": "托尔斯泰给雅斯纳亚·波利亚纳学生录话",
      "en": "Tolstoy’s phonograph address to the pupils at Yasnaya Polyana"
    },
    "context": {
      "zh": "孩子来访要求看看留声机。托尔斯泰用俄语给他们录下一段单向致辞，不是对话。日期按博物馆的标法。",
      "en": "Visiting schoolchildren asked about the phonograph. Tolstoy recorded a short address to them in Russian, not a dialogue. Date follows the museum’s label."
    },
    "locator": {
      "zh": "伊利诺伊大学图书馆 Audio 区，录音 0:36。",
      "en": "University of Illinois library guide, Audio section, 0:36 school address."
    },
    "observation": {
      "zh": "他先谢孩子们常来看他，才请他们以后记得这位老人当面说过的话。这里能分清他正在对谁说，而不是从小说里找一种『托尔斯泰的声音』。",
      "en": "He thanks the children for visiting, then asks them to remember an old man’s advice. The recording shows whom he was addressing, rather than a voice inferred from a novel."
    },
    "source": "https://guides.library.illinois.edu/c.php?g=347068&p=2341850"
  },
  {
    "id": "marquez-castro-hjck",
    "people": [
      "marquez"
    ],
    "year": 1976,
    "date": "1976 → 1982",
    "medium": "audio",
    "title": {
      "zh": "马尔克斯与赫尔曼·卡斯特罗谈少年时第一次去波哥大",
      "en": "García Márquez with Germán Castro Caycedo: reaching Bogotá"
    },
    "context": {
      "zh": "1976 年西语采访，HJCK 于 1982 年重播。",
      "en": "Interview in Spanish recorded in 1976 and rebroadcast by HJCK in 1982."
    },
    "locator": {
      "zh": "哥伦比亚国家广播档案 HJCK-DGW-201888-01-SER001CPTDGW，公开片段 7 分 20 秒。",
      "en": "Colombian public broadcasting archive HJCK-DGW-201888-01-SER001CPTDGW; the excerpt is 7 minutes 20 seconds."
    },
    "observation": {
      "zh": "他回忆 1943 年为奖学金第一次到波哥大，不只交代结果，还慢慢带出船和火车两程。这里有采访人在听，不是他后来出版的回忆录。",
      "en": "He recalls first reaching Bogotá in 1943, following not just the result but two stretches of the trip, by boat and train. This is a reply to a journalist, not the later memoir."
    },
    "source": "https://www.senalmemoria.co/gabriel-garcia-marquez-llega-bogota"
  },
  {
    "id": "camus-nobel-stockholm",
    "people": [
      "camus"
    ],
    "year": 1957,
    "date": "1957-12-10",
    "medium": "audio-catalogue",
    "title": {
      "zh": "加缪在斯德哥尔摩的诺奖宴会致辞",
      "en": "Camus’s address at the Nobel banquet in Stockholm"
    },
    "context": {
      "zh": "法语公开致辞，听众是诺奖宴会来宾。录音选集区分 INA 保存的本人录音和其他篇章的现代代读。",
      "en": "A prepared address in French to the Nobel-banquet audience. The audio catalogue distinguishes the INA excerpt of Camus from modern readings of other talks."
    },
    "locator": {
      "zh": "Gallimard 条目中的 Le discours de Stockholm；亦可查法文讲稿。不是 12 月 14 日的乌普萨拉演讲，也不是访谈。",
      "en": "Gallimard’s Le discours de Stockholm entry; the French text is also available. This is neither the 14 December Uppsala lecture nor an interview."
    },
    "observation": {
      "zh": "他先说自己被获奖消息弄得不安，然后解释作者承担哪些义务。这是面对台下听众准备过的铺陈，不能替代自然交谈。",
      "en": "He starts with his unease about receiving the award before turning to the writer’s obligations. The progression belongs to a prepared address, not spontaneous talk."
    },
    "source": "https://www.cercle-enseignement.com/Ouvrages/Gallimard/Ecoutez-lire/Conferences-et-discours",
    "companion": "https://classiques.uqam.ca/classiques/camus_albert/discours_de_suede/discours_de_suede_texte.html"
  },
  {
    "id": "camus-dumayet-archive",
    "people": [
      "camus"
    ],
    "year": 1959,
    "date": "1959-01-27",
    "medium": "video-catalogue",
    "title": {
      "zh": "皮埃尔·迪马耶问加缪关于改编与剧场",
      "en": "Pierre Dumayet interviews Camus about adaptation and theatre"
    },
    "context": {
      "zh": "法国广播电视《为大家阅读》节目，法语。档案记录迪马耶的采访和剧场情境。",
      "en": "French RTF programme Lectures pour tous, with Pierre Dumayet interviewing Camus about his work in theatre."
    },
    "locator": {
      "zh": "法国国家图书馆的 Albert Camus 书目，第 13 页视听文献；网页为馆藏说明，不保证直接播放。",
      "en": "BnF’s Camus bibliography, p. 13, audiovisual section; a catalogue identification, not a promise of playback."
    },
    "observation": {
      "zh": "这个记录的价值是提问的人真的在场，话题很具体：怎么把作品交给舞台。不能只从馆藏说明推断他在每句里用了什么语气。",
      "en": "It documents someone asking him about the practical act of taking a work to the stage. A catalogue does not establish his tone on individual lines."
    },
    "source": "https://www.bnf.fr/sites/default/files/2019-07/biblio_albert_camus.pdf#page=13"
  },
  {
    "id": "indexed-gobeil-fiction",
    "people": [
      "beauvoir"
    ],
    "year": 1965,
    "date": "1965",
    "medium": "interview-text",
    "title": {
      "zh": "巴黎评论访谈：写作与经验",
      "en": "Paris Review Interview: Writing and Experience"
    },
    "context": {
      "zh": "玛德莱娜·戈贝伊采访；刊行版为《巴黎评论》英语问答。",
      "en": "Madeleine Gobeil’s interview, published in English as a Paris Review Q&A."
    },
    "locator": {
      "zh": "关于写小说时如何处理亲身经验。",
      "en": "The exchange about using lived experience in fiction."
    },
    "observation": {
      "zh": "她从亲历取材，但没有把小说等同于回忆录：小说可重组处境，让从未实际发生的关系变得可理解。",
      "en": "She draws on lived experience without equating fiction with memoir: fiction can rearrange situations to make relations intelligible that never literally happened."
    },
    "source": "https://www.theparisreview.org/interviews/4444/the-art-of-fiction-no-35-simone-de-beauvoir",
    "existed": [
      "gobeil-fiction"
    ]
  },
  {
    "id": "indexed-hemingway-iceberg",
    "people": [
      "hemingway"
    ],
    "year": 1958,
    "date": "1958",
    "medium": "interview-text",
    "title": {
      "zh": "《巴黎评论》写作访谈",
      "en": "The Paris Review: The Art of Fiction No. 21"
    },
    "context": {
      "zh": "乔治·普林顿采访；刊行稿经整理，并不意味着整段是即兴原声。",
      "en": "Interview by George Plimpton, edited for publication; not an unedited audio record."
    },
    "locator": {
      "zh": "关于省略的问答。",
      "en": "The question and answer on leaving things out."
    },
    "observation": {
      "zh": "他用冰山比方解释删略，但给了一个硬条件：作者得知道自己没有写出来的是什么。不知道而略过，留下的是缺口，而非深度。",
      "en": "His iceberg principle sets a hard condition on omission: the writer has to know what is being left out. Leaving out what one does not know creates a hole, not depth."
    },
    "source": "https://www.theparisreview.org/interviews/4825/the-art-of-fiction-no-21-ernest-hemingway",
    "existed": [
      "hemingway-iceberg"
    ]
  },
  {
    "id": "indexed-hemingway-banquet",
    "people": [
      "hemingway"
    ],
    "year": 1954,
    "date": "1954-12-10",
    "medium": "talk-text",
    "title": {
      "zh": "诺贝尔奖宴会致辞",
      "en": "Nobel Prize banquet speech"
    },
    "context": {
      "zh": "诺奖晚宴讲稿，现场由美国大使约翰·卡伯特代读。这不是海明威在宴会现场的声音。",
      "en": "Nobel banquet remarks read at the event by U.S. ambassador John C. Cabot, not Hemingway’s voice in the room."
    },
    "locator": {
      "zh": "1954 年宴会致辞的正文。",
      "en": "The 1954 banquet speech text."
    },
    "observation": {
      "zh": "他把写作说成独自承担的工作，认为名望看似能减轻孤独，却可能让写作本身变坏。他仍要求每一本书都像重新尝试未曾做到的东西。",
      "en": "Writing, he says, is work one does alone. Public recognition may ease loneliness while making the writing worse. Each book should still be an attempt at something not yet done."
    },
    "source": "https://www.encyclopedia.com/arts/culture-magazines/hemingway-banquet-speech",
    "existed": [
      "hemingway-banquet"
    ]
  },
  {
    "id": "indexed-borges-fiction",
    "people": [
      "borges"
    ],
    "year": 1966,
    "date": "1966–1967",
    "medium": "interview-text",
    "title": {
      "zh": "《巴黎评论》写作访谈",
      "en": "The Paris Review: The Art of Fiction No. 39"
    },
    "context": {
      "zh": "罗纳德·克里斯特 1966 年在布宜诺斯艾利斯采访，1967 年刊出英语版。",
      "en": "Ronald Christ interviewed Borges in Buenos Aires in 1966; published in English in 1967."
    },
    "locator": {
      "zh": "关于第一次尝试写小说的问答。",
      "en": "The exchange about his first attempt at fiction."
    },
    "observation": {
      "zh": "年轻时把自己当诗人，觉得贸然写小说像闯入别人的地盘；一次大病后，他才把写小说当作一次检验，试试看自己还能不能写。",
      "en": "As a young poet he felt that writing fiction would be trespassing. After a serious illness, he turned the unfamiliar form into a test of whether he could still write."
    },
    "source": "https://www.theparisreview.org/interviews/4331/the-art-of-fiction-no-39-jorge-luis-borges",
    "existed": [
      "borges-fiction"
    ]
  },
  {
    "id": "indexed-borges-blindness",
    "people": [
      "borges"
    ],
    "year": 1977,
    "date": "1977",
    "medium": "talk-text",
    "title": {
      "zh": "《失明》，收入《七夜》",
      "en": "Blindness, collected in Seven Nights"
    },
    "context": {
      "zh": "1977 年布宜诺斯艾利斯科利塞奥剧院的西语演讲；链接为后来整理成书的英译。",
      "en": "A Spanish lecture at Buenos Aires’s Teatro Coliseo in 1977; the link is to the later edited text in translation."
    },
    "locator": {
      "zh": "《七夜》里关于失明的演讲，区别不同颜色的段落。",
      "en": "The part of the Seven Nights lecture distinguishing colors."
    },
    "observation": {
      "zh": "讲到视力退化，他没有把失明简单说成全黑，而是分辨仍能感到的颜色。与此同时，他把学习古英语、靠耳朵复得语言，也算进这段经历。",
      "en": "He does not equate blindness with uniform blackness; he distinguishes the colors he can still perceive. He also makes learning Old English by ear part of the account."
    },
    "source": "https://static1.squarespace.com/static/5a6100b0f14aa191e1ab0947/t/5a6523f553450a34f4ed0331/1516577783090/borges_blindness.pdf",
    "existed": [
      "borges-blindness"
    ]
  },
  {
    "id": "indexed-kawabata-banquet",
    "people": [
      "kawabata"
    ],
    "year": 1968,
    "date": "1968-12-10",
    "medium": "talk-text",
    "title": {
      "zh": "诺贝尔奖宴会致辞",
      "en": "Nobel Prize banquet speech"
    },
    "context": {
      "zh": "诺奖宴会公开致辞；所链接为刊行英译，不是问答录像。",
      "en": "A prepared Nobel banquet address, linked in an English text, not a filmed Q&A."
    },
    "locator": {
      "zh": "致辞讨论译本怎样让一种文学被不同读者看见。",
      "en": "The passage on translation and how an unfamiliar literature reaches readers."
    },
    "observation": {
      "zh": "他不把得奖只当成自己的幸运，而把它看成对国际上少有人懂其语言的文学的一次注目。",
      "en": "He does not frame the prize as his good fortune alone. He sees it as attention paid to literatures written in languages little known internationally."
    },
    "source": "https://www.encyclopedia.com/arts/culture-magazines/kawabata-banquet-speech",
    "existed": [
      "kawabata-banquet"
    ]
  },
  {
    "id": "indexed-kawabata-japan",
    "people": [
      "kawabata"
    ],
    "year": 1968,
    "date": "1968-12-12",
    "medium": "talk-text",
    "title": {
      "zh": "《美丽的日本与我》",
      "en": "Japan, the Beautiful and Myself"
    },
    "context": {
      "zh": "诺奖演讲，日语；这里链接英译正文。不要与 10 月得知获奖后的答记者问混为一谈。",
      "en": "The Japanese Nobel lecture, linked in English translation. This is not the October press exchange."
    },
    "locator": {
      "zh": "关于茶具的例子，以及作者解释《千只鹤》的段落。",
      "en": "The tea objects and Kawabata’s explanation of Thousand Cranes."
    },
    "observation": {
      "zh": "他写茶室里的一朵花和湿润茶碗的微光，却又提醒读者，《千只鹤》并不是对茶道的赞美：小说写到了它的变质。",
      "en": "He describes a single flower and the soft sheen of a moistened tea bowl, yet warns against treating Thousand Cranes as praise of the tea ceremony; the book depicts its degeneration."
    },
    "source": "https://www.encyclopedia.com/arts/culture-magazines/kawabata-nobel-lecture-12-december-1968",
    "existed": [
      "kawabata-japan"
    ]
  },
  {
    "id": "indexed-student",
    "people": [
      "sartre"
    ],
    "year": 1945,
    "date": "1945",
    "medium": "talk-text",
    "title": {
      "zh": "存在主义是一种人道主义：学生的抉择",
      "en": "Existentialism Is a Humanism: The Student's Choice"
    },
    "context": {
      "zh": "1945 年公开讲演，现有链接是出版文本。示例里的对话不是当晚录音。",
      "en": "A public lecture from 1945, linked in its published form. The dialogue in its example is not a recording."
    },
    "locator": {
      "zh": "青年在照顾母亲和去参加自由法国之间如何决定的例子。",
      "en": "The example of a young man choosing between staying with his mother and joining the Free French."
    },
    "observation": {
      "zh": "学生要在照料母亲和离开去参加自由法国力量之间选。前者能立即帮到一个人，后者面向许多人，却不保证自己真能帮上；没有现成规则替他权衡。",
      "en": "A student must choose between caring for his mother and leaving to join the Free French. One offers immediate help to a particular person; the other has a wider aim but uncertain effects. No ready rule settles the balance."
    },
    "source": "https://www.marxists.org/reference/archive/sartre/works/exist/sartre.htm",
    "existed": [
      "student"
    ]
  },
  {
    "id": "indexed-husserl-vienna",
    "people": [
      "husserl"
    ],
    "year": 1935,
    "date": "1935",
    "medium": "talk-text",
    "title": {
      "zh": "维也纳演讲：哲学与欧洲人的危机",
      "en": "Vienna lecture: Philosophy and the Crisis of European Humanity"
    },
    "context": {
      "zh": "1935 年在维也纳对文化协会的公开演讲；这里是德语讲演的英译文本。",
      "en": "A public lecture for a Viennese cultural association, linked in English translation from the German."
    },
    "locator": {
      "zh": "区分自然科学的方式和精神生活的段落。",
      "en": "The discussion distinguishing natural science and the life of the mind."
    },
    "observation": {
      "zh": "尽管他追求严格的方法，演讲里却反对把自然科学的解释方式当成精神生活的唯一解释。",
      "en": "Although he pursues a rigorous method, here he rejects the idea that natural science alone can account for the life of the mind and culture."
    },
    "source": "https://www.bmccedd.org/c9/husserl_philcris.html",
    "existed": [
      "husserl-vienna"
    ]
  },
  {
    "id": "indexed-parrhesia",
    "people": [
      "foucault"
    ],
    "year": 1983,
    "date": "1983",
    "medium": "talk-text",
    "title": {
      "zh": "话语与真理：直言",
      "en": "Discourse and Truth: Parrhesia"
    },
    "context": {
      "zh": "在加州大学伯克利分校讲授的英语讲座；链接为整理文本，不标为公开原录音。",
      "en": "Lectures given in English at UC Berkeley; the link is a prepared text edition, not an original recording link."
    },
    "locator": {
      "zh": "第一部分，直言如何牵涉风险。",
      "en": "The opening discussion of why frank speech involves risk."
    },
    "observation": {
      "zh": "直言不只是语气爽快：说话者因为在意真话而承担风险，尤其是向有能力惩罚自己的人指出问题时。",
      "en": "Frank speech is more than bluntness: the speaker takes a risk for what they hold true, especially in addressing someone able to punish them."
    },
    "source": "https://www.foucault.info/parrhesia/",
    "existed": [
      "parrhesia"
    ]
  },
  {
    "id": "indexed-luxun-nora",
    "people": [
      "luxun"
    ],
    "year": 1923,
    "date": "1923-12-26",
    "medium": "talk-text",
    "title": {
      "zh": "娜拉走后怎样",
      "en": "What Happens After Nora Leaves Home?"
    },
    "context": {
      "zh": "在北京女子高等师范学校的讲演，链接为中文讲稿，不是本人录音。",
      "en": "A talk to the Beijing Women’s Higher Normal School; the linked Chinese text is not a recording."
    },
    "locator": {
      "zh": "从《玩偶之家》结尾转到娜拉出门以后怎么生活。",
      "en": "The shift from the ending of A Doll’s House to how Nora would live after leaving."
    },
    "observation": {
      "zh": "鲁迅沿着易卜生《玩偶之家》的结尾往下问：娜拉已经出门，但她靠什么过日子？他把目光转到她能不能掌握钱和谋生的条件。",
      "en": "Lu Xun takes the ending of Ibsen’s A Doll’s House as his starting point: Nora has left, but what will she live on? He turns to money and the conditions that let her support herself."
    },
    "source": "https://zh.wikisource.org/wiki/娜拉走後怎樣",
    "existed": [
      "luxun-nora"
    ]
  },
  {
    "id": "indexed-poe-poetic",
    "people": [
      "poe"
    ],
    "year": 1848,
    "date": "1848",
    "medium": "talk-text",
    "title": {
      "zh": "诗歌原理",
      "en": "The Poetic Principle"
    },
    "context": {
      "zh": "1848 年已有讲演记录；链接为 1850 年身后刊出的文本，不能当作现场逐字稿。",
      "en": "Documented as a lecture in 1848; the text was published in 1850 after Poe’s death and is not an on-the-spot transcript."
    },
    "locator": {
      "zh": "讨论诗不必先确定教训、情绪不能无限保持的部分。",
      "en": "The passages on moral lessons and how long a poetic effect can last."
    },
    "observation": {
      "zh": "坡追求强烈的诗歌效果，却反对先替诗定一道教训；他也怀疑一首长诗能让同一种激动一直持续下去。",
      "en": "Poe wants a strong poetic effect but resists assigning poetry a moral lesson in advance. He also doubts that a long poem can keep a single excitement going without interruption."
    },
    "source": "https://www.eapoe.org/works/essays/poetprnb.htm",
    "existed": [
      "poe-poetic"
    ]
  },
  {
    "id": "indexed-marquez-paris-review",
    "people": [
      "marquez"
    ],
    "year": 1981,
    "date": "1981",
    "medium": "interview-text",
    "title": {
      "zh": "《巴黎评论》访谈",
      "en": "The Paris Review interview"
    },
    "context": {
      "zh": "彼得·H. 斯通采访，1981 年刊出的英语问答。",
      "en": "Peter H. Stone’s interview, published as an English Q&A in 1981."
    },
    "locator": {
      "zh": "问他何时开始写小说的一段；是后来回忆，不是当年的现场记录。",
      "en": "The question about how he started writing fiction; this is a later recollection."
    },
    "observation": {
      "zh": "他回忆祖母讲离奇故事时神色不变。他写升天场面时，又靠晒着的床单给那个不可能的场景一个可信的起点。",
      "en": "He remembers his grandmother telling improbable stories without changing expression. Writing an ascension himself, he used drying sheets to give the impossible scene an ordinary starting point."
    },
    "source": "https://www.theparisreview.org/interviews/3196/the-art-of-fiction-no-69-gabriel-garcia-marquez",
    "existed": [
      "marquez-paris-review"
    ]
  },
  {
    "id": "indexed-marquez-nobel",
    "people": [
      "marquez"
    ],
    "year": 1982,
    "date": "1982-12-08",
    "medium": "talk-text",
    "title": {
      "zh": "拉丁美洲的孤独",
      "en": "The Solitude of Latin America"
    },
    "context": {
      "zh": "诺奖西语演讲。当前出处为德州大学公开的文本资料，不是口语访谈。",
      "en": "Spanish Nobel lecture, linked as a text resource from the University of Texas, not an interview."
    },
    "locator": {
      "zh": "讲到为什么真实发生的事也难以让听众相信。",
      "en": "The section on making an audience believe things that have actually happened."
    },
    "observation": {
      "zh": "他把早期旅行记里的奇观和近代流亡、失踪、暴力的事实放在一起，指出棘手的事并非找一个离奇情节，而是让别人相信现实已经如此。",
      "en": "He puts marvels from early travel writing beside modern facts of exile, disappearances, and violence. The difficulty is not inventing a strange plot but making listeners believe what has already happened."
    },
    "source": "https://www.laits.utexas.edu/africa/ads/1344.html",
    "existed": [
      "marquez-nobel"
    ]
  },
  {
    "id": "indexed-marquez-best-job",
    "people": [
      "marquez"
    ],
    "year": 1996,
    "date": "1996-10-07",
    "medium": "talk-text",
    "title": {
      "zh": "世界上最好的行当",
      "en": "Journalism: The Best Job in the World"
    },
    "context": {
      "zh": "向美洲报业协会发表的西语演讲，基金会保存正文。",
      "en": "Spanish speech to the Inter American Press Association; Fundación Gabo publishes the text."
    },
    "locator": {
      "zh": "他向新闻行业听众说起编辑部怎样教人采访。",
      "en": "The section on what a newsroom used to teach reporters."
    },
    "observation": {
      "zh": "他说录音机能把话一字不落地收进去，却不能替记者听懂眼前的人。逐字记录也不替你判断哪些话该怎么写。",
      "en": "A recorder can capture every word, he says, but it cannot listen to the person in front of you on your behalf. A verbatim record does not decide how those words should be reported."
    },
    "source": "https://fundaciongabo.org/es/recursos/discursos/el-mejor-oficio-del-mundo-discurso-de-gabriel-garcia-marquez-ante-la-sip",
    "existed": [
      "marquez-best-job"
    ]
  },
  {
    "id": "indexed-two-hands",
    "people": [
      "calvino"
    ],
    "year": 1985,
    "date": "≤1985",
    "medium": "interview-text",
    "title": {
      "zh": "《巴黎评论》访谈：动笔与抄写",
      "en": "The Paris Review interview: composing and copying"
    },
    "context": {
      "zh": "生前访谈，威廉·韦弗与达米恩·佩蒂格鲁采访；1992 年刊出。这个日期不是录音日期。",
      "en": "Interviewed in his lifetime by William Weaver and Damien Pettigrew; published in 1992, not recorded then."
    },
    "locator": {
      "zh": "问他拿到纸后怎样写，而非问抽象的写作观念。",
      "en": "The question about what he physically does at the page, not a general theory of writing."
    },
    "observation": {
      "zh": "他给采访者区分了抄写或已有把握时的笔迹，与起草时的笔迹。并非先有一张完美蓝图，落笔时的迟疑也有可见的形状。",
      "en": "He distinguishes the handwriting he uses when copying or sure of himself from his drafting hand. There is no need to imagine a perfect blueprint first: hesitation has a visible shape."
    },
    "source": "https://www.theparisreview.org/interviews/2027/the-art-of-fiction-no-130-italo-calvino",
    "existed": [
      "two-hands"
    ]
  },
  {
    "id": "indexed-world-words",
    "people": [
      "calvino"
    ],
    "year": 1983,
    "date": "1983-05-12",
    "medium": "talk-text",
    "title": {
      "zh": "《书写的与未书写的世界》",
      "en": "The Written and the Unwritten Word"
    },
    "context": {
      "zh": "面向纽约听众的公开演说，现有链接为 1983 年出版稿。",
      "en": "A public address to an audience in New York, linked in a 1983 published text."
    },
    "locator": {
      "zh": "开头说明在另一种语言里讲演的困难。",
      "en": "The opening of the address, on speaking to an audience in another language."
    },
    "observation": {
      "zh": "写作时文字像挡在身前的东西；换成用外语演讲，他却得问自己想到、说出、被听见的是不是一回事。精确并不等于信息一定能原样抵达。",
      "en": "Written language can be something to shelter behind. Lecturing in another language makes him ask whether what he thinks, says, and is heard to say are the same. Precision does not guarantee intact transmission."
    },
    "source": "https://www.nybooks.com/articles/1983/05/12/the-written-and-the-unwritten-word/",
    "existed": [
      "world-words"
    ]
  },
  {
    "id": "hegel-goethe-eckermann",
    "people": [
      "hegel"
    ],
    "year": 1827,
    "date": "1827-10-18",
    "medium": "recollection",
    "title": {
      "zh": "埃克曼记下的歌德与黑格尔茶谈",
      "en": "Eckermann’s account of Goethe and Hegel at tea"
    },
    "context": {
      "zh": "德语聊天，由在场的埃克曼后来写下；并非录音或保证逐字。",
      "en": "The conversation was in German and recorded in writing by Eckermann, who was present. It is neither audio nor guaranteed verbatim."
    },
    "locator": {
      "zh": "10 月 18 日的记录，《歌德谈话录》相应条目。",
      "en": "Eckermann’s entry for 18 October."
    },
    "observation": {
      "zh": "黑格尔解释何为辩证法，歌德顺势问它会不会也让假话显得可信。证据是有人记下的一次问答，不是可据以还原声调的材料。",
      "en": "Hegel explains dialectic and Goethe asks whether it could also make falsehood sound true. It is evidence of a remembered exchange, not of how it sounded."
    },
    "source": "https://www.eckermann.weblit.de/gespraech23.htm",
    "existed": [
      "goethe-asks-hegel-eckermann"
    ]
  }
];

export function spokenFor(personId: string) {
  return SPOKEN_SOURCES.filter(source => source.people.includes(personId))
    .sort((a,b) => a.year - b.year || a.date.localeCompare(b.date));
}

export type DossierSource = { id: string; date: string; sourceUrl: string };
type Own<T> = T & { title: Localized };
type Outside<T> = T & { author: Localized };

// This is an index, not an exhibition of personal correspondence. In
// particular the result has no letter text, excerpts, observations or lenses.
const writtenBy = new Set<string>(["kant-herbert-reply","nietzsche-overbeck-spinoza","husserl-ingarden-revision","husserl-levy-bruhl-letter","scholem-reply","dostoevsky-mikhail","dostoevsky-fonvizina","camus-germain-letter","kafka-pollak-reading","kafka-felice-1913","kafka-father-1919","hemingway-letter-scott","poe-eveleth-letter","de-profundis","ivory"]);
const writtenTo = new Set<string>(["herbert-to-kant","tolstoy-reads-schopenhauer","adorno-baudelaire-letter","scholem-critique","dostoevsky-tolstoy","casares-reads-camus-rehearsal","hemingway-fitzgerald","poe-graham-defense","guiton"]);
export function isCorrespondence(id: string) {
  return writtenBy.has(id) || writtenTo.has(id);
}

export function splitDossierSources<S extends DossierSource, V extends DossierSource>(
  id: string, self: readonly Own<S>[], others: readonly Outside<V>[],
) {
  const spoken = spokenFor(id);
  const newlyLocated = new Set(spoken.flatMap(source => source.existed ?? []));
  const correspondents = [
    ...self.filter(n=>writtenBy.has(n.id)).map(n=>({id:n.id, label:n.title,date:n.date,url:n.sourceUrl})),
    ...others.filter(n=>writtenTo.has(n.id)).map(n=>({id:n.id, label:n.author,date:n.date,url:n.sourceUrl})),
  ].sort((a,b)=>a.date.localeCompare(b.date));
  return {
    spoken,
    writings: self.filter(n=>!writtenBy.has(n.id)&&!newlyLocated.has(n.id)),
    views: others.filter(n=>!writtenTo.has(n.id)&&!newlyLocated.has(n.id)),
    correspondents,
  };
}
