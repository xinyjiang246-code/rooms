import type { Localized } from '../../../shared/portrait-reading';

export type OutsideView = Readonly<{
  id: string;
  author: Localized;
  role: Localized;
  date: string;
  context: Localized;
  observation: Localized;
  sourceUrl: string;
}>;

// Display-only historical reception. Do not import this file into generation or memory.
export const portraitViews: Readonly<Partial<Record<string, readonly OutsideView[]>>> = {
  kafka: [
    {
      id: 'brod-kafka-1937',
      author: { zh: '马克斯·布罗德', en: 'Max Brod' },
      role: { zh: '朋友、遗稿执行人 · 亲历回忆', en: 'Friend and literary executor · firsthand recollection' },
      date: '1937',
      context: { zh: '传记于卡夫卡去世后出版；回忆的是生前向朋友朗读《审判》第一章的场合。链接为转录传记片段的文章。', en: 'The biography appeared after Kafka’s death, but the recalled reading took place in his lifetime. The linked essay reproduces the passage from the biography.' },
      observation: { zh: '布罗德记得，卡夫卡读到一半也笑起来，朋友更是笑得厉害。这里记录的是一个房间里听众的反应，不是对整部小说的定评。', en: 'Brod recalls that the friends laughed hard and that Kafka himself struggled to keep reading through his own laughter. It is a memory of one room, not a verdict on the novel.' },
      sourceUrl: 'https://www.nybooks.com/articles/2008/07/17/f-kafka-everyman/',
    },
    {
      id: 'benjamin-kafka-1934',
      author: { zh: '瓦尔特·本雅明', en: 'Walter Benjamin' },
      role: { zh: '评论家 · 身后文本解读', en: 'Critic · posthumous interpretation' },
      date: '1934',
      context: { zh: '卡夫卡逝世十周年的纪念文章，见英文版第 121–122 页。不是私人交往的见证。', en: 'An essay marking the tenth anniversary of Kafka’s death, pp. 121–122 in the linked English edition. It is not a personal recollection.' },
      observation: { zh: '本雅明从寓言入手，却不认为卡夫卡的故事能翻成一套现成的教义。这是他对作品形式的读法。', en: 'Benjamin finds something akin to parable in Kafka without treating the stories as a code for an available doctrine. This is a reading of their form.' },
      sourceUrl: 'https://figs.sas.upenn.edu/sites/default/files/BenjaminKafkaEssaysEnglish_0.pdf',
    },
  ],
  camus: [
    {
      id: 'sartre-camus-1960',
      author: { zh: '让-保罗·萨特', en: 'Jean-Paul Sartre' },
      role: { zh: '决裂后的旧友 · 悼文', en: 'Estranged former friend · obituary' },
      date: '1960-01-07',
      context: { zh: '写于加缪去世后，二人已分道扬镳。链接为悼文英译，文中另收两位作者的文章。', en: 'Written after Camus’s death, after the two had fallen out. The linked English issue includes pieces by two other authors as well.' },
      observation: { zh: '萨特把加缪放在法国道德观察者的传统里肯定，也没有回避他所理解的、加缪晚年的沉默。', en: 'Sartre places Camus in the French tradition of moral observers, without overlooking what he saw as the silence of Camus’s later years.' },
      sourceUrl: 'https://newleftreview.org/issues/i2/articles/claude-bourdet-roy-claude-jean-paul-sartre-tribute-to-camus',
    },
    {
      id: 'sontag-camus-1963',
      author: { zh: '苏珊·桑塔格', en: 'Susan Sontag' },
      role: { zh: '评论家 · 身后回顾', en: 'Critic · retrospective review' },
      date: '1963-09-26',
      context: { zh: '《纽约书评》的评论。不是对加缪私下想法的见证。', en: 'A review in The New York Review of Books, not evidence of Camus’s private thoughts.' },
      observation: { zh: '她肯定加缪参加抵抗运动、与共产党分道扬镳的勇气，也认为道德感受力并不自动带来清晰的政治判断，尤其在阿尔及利亚问题上。', en: 'She credits his courage in the Resistance and in breaking with the Communist Party, but argues that moral sensitivity did not automatically make for clear political judgment, especially on Algeria.' },
      sourceUrl: 'https://www.nybooks.com/articles/1963/09/26/the-ideal-husband/',
    },
  ],
  "kant": [
    {
      "id": "herbert-to-kant",
      "author": {
        "zh": "玛丽亚·冯·赫伯特",
        "en": "Maria von Herbert"
      },
      "role": {
        "zh": "来信读者 · 亲身交往",
        "en": "Reader and correspondent · first person"
      },
      "date": "1793-01",
      "context": {
        "zh": "读过康德的伦理著作后与他通信；这封回信讨论一次艰难的坦白。",
        "en": "She corresponded with Kant after reading his ethics; this follow-up describes a difficult disclosure."
      },
      "observation": {
        "zh": "她感谢康德用心答复，同时把书信里的原则放回生活：对朋友坦白不等于能拿回从前的亲近。信里也保留了她自己的判断。",
        "en": "She thanks Kant for his reply while returning the principle to lived experience: telling a friend the truth did not simply bring back their former closeness. Her own account remains distinct."
      },
      "sourceUrl": "https://web.cs.ucdavis.edu/~koehl/Teaching/ECS089/PDF_files/Kant_letter.pdf#page=3"
    }
  ],
  "hegel": [
    {
      "id": "marx-on-hegel",
      "author": {
        "zh": "卡尔·马克思",
        "en": "Karl Marx"
      },
      "role": {
        "zh": "后辈思想家 · 身后批评",
        "en": "Later thinker · posthumous critique"
      },
      "date": "1873",
      "context": {
        "zh": "《资本论》第一卷德文第二版跋；不是面对黑格尔的谈话。",
        "en": "Afterword to the second German edition of Capital, vol. I; not a conversation with Hegel."
      },
      "observation": {
        "zh": "马克思公开承认借重黑格尔的辩证法，同时认为自己把它的立足点倒转了。赞许的正是他要改造的方法，不是接受整套体系。",
        "en": "Marx claims a debt to Hegel’s dialectic while arguing that he reverses its starting point. He values the method he wants to transform, not the whole system."
      },
      "sourceUrl": "https://www.marxists.org/archive/marx/works/1867-c1/p3.htm"
    }
  ],
  "schopenhauer": [
    {
      "id": "nietzsche-on-schopenhauer",
      "author": {
        "zh": "弗里德里希·尼采",
        "en": "Friedrich Nietzsche"
      },
      "role": {
        "zh": "作品读者 · 身后读记",
        "en": "Reader of his work · posthumous essay"
      },
      "date": "1874",
      "context": {
        "zh": "《作为教育家的叔本华》；以作品结识他，不是私人相识。",
        "en": "Schopenhauer as Educator; Nietzsche encounters him through the work, not as a personal acquaintance."
      },
      "observation": {
        "zh": "尼采不只读出悲观，也读出诚实、喜悦和前后一致，认为作品能给读者一股原来没有的力。",
        "en": "Nietzsche finds honesty, joy and consistency, not only pessimism. He describes the work as giving the reader a strength they did not previously have."
      },
      "sourceUrl": "https://www.gutenberg.org/cache/epub/38226/pg38226-images.html"
    }
  ],
  "nietzsche": [
    {
      "id": "brandes-on-nietzsche",
      "author": {
        "zh": "格奥尔格·布兰德斯",
        "en": "Georg Brandes"
      },
      "role": {
        "zh": "批评家、通信者 · 公开讲演与评论",
        "en": "Critic and correspondent · public lectures and criticism"
      },
      "date": "1889",
      "context": {
        "zh": "布兰德斯在讲演后发表的评论；链接为后出的英译本，卷首也收有通信。",
        "en": "Published after Brandes’s lectures; the link is to a later English translation that also includes their correspondence."
      },
      "observation": {
        "zh": "他用贵族激进主义描述自己读到的思想方向。那是批评家提出的读法，不是尼采作品中自动适用于每一段话的自称。",
        "en": "Brandes describes what he reads as aristocratic radicalism. This is the critic’s framing, not a self-description that settles the meaning of every passage."
      },
      "sourceUrl": "https://www.gutenberg.org/files/47588/47588-h/47588-h.htm"
    }
  ],
  "husserl": [
    {
      "id": "merleau-ponty-on-husserl",
      "author": {
        "zh": "莫里斯·梅洛-庞蒂",
        "en": "Maurice Merleau-Ponty"
      },
      "role": {
        "zh": "后辈现象学家 · 身后诠释",
        "en": "Later phenomenologist · posthumous interpretation"
      },
      "date": "1945",
      "context": {
        "zh": "《知觉现象学》前言，从身处世界中的知觉出发重新读胡塞尔。",
        "en": "The preface to Phenomenology of Perception rereads Husserl from the standpoint of perception within the world."
      },
      "observation": {
        "zh": "他认为还原的一个关键教益恰恰是还原不可能彻底完成。这是对胡塞尔方法的继承和改写，不是说胡塞尔放弃了严格性。",
        "en": "He treats the impossibility of a complete reduction as one of reduction’s main lessons. This extends and recasts Husserl’s method rather than reporting that Husserl gave up rigor."
      },
      "sourceUrl": "https://www.classiques.uqam.ca/classiques/merleau_ponty_maurice/phonomenologie_de_la_perception/phonomenologie_de_la_perception_avant_propos.html"
    }
  ],
  "mishima": [
    {
      "id": "nathan",
      "author": {
        "zh": "约翰·内森",
        "en": "John Nathan"
      },
      "role": {
        "zh": "译者、传记作者；曾与三岛相识",
        "en": "Translator and biographer who knew Mishima"
      },
      "date": "2019-05-23",
      "context": {
        "zh": "《纽约书评》回顾，含作者本人回忆与后见判断。",
        "en": "A retrospective in The New York Review of Books, mixing firsthand recollection with hindsight."
      },
      "observation": {
        "zh": "内森并置三岛写过的大众爱情小说和对文字极端讲究的一面；只从生命终点回读，容易看漏他作为职业小说家的多面性。",
        "en": "Nathan places Mishima's popular romances beside his exacting literary ambitions. Reading everything backward from his death can obscure his range as a working novelist."
      },
      "sourceUrl": "https://www.nybooks.com/articles/2019/05/23/yukio-mishima-night-blood-death/"
    }
  ],
  "wilde": [
    {
      "id": "pater",
      "author": {
        "zh": "沃尔特·佩特",
        "en": "Walter Pater"
      },
      "role": {
        "zh": "英国散文家；同时代评论者",
        "en": "English essayist and contemporary reviewer"
      },
      "date": "1891-11",
      "context": {
        "zh": "《书人》评论；链接为早期文献汇编中的转载。",
        "en": "A review in The Bookman, reproduced in an early documentary collection."
      },
      "observation": {
        "zh": "佩特觉得书中的对话有生命，也从人和画像的双重生活读出代价。他的读法把伦理后果和形式上的成功放在同一页。",
        "en": "Pater finds the conversations genuinely alive and reads the double life of man and portrait as carrying consequences. For him, formal success and ethical stakes can share a page."
      },
      "sourceUrl": "https://www.gutenberg.org/files/33689/33689-h/33689-h.htm"
    }
  ],
  "austen": [
    {
      "id": "scott",
      "author": {
        "zh": "沃尔特·司各特",
        "en": "Walter Scott"
      },
      "role": {
        "zh": "同时代小说家；匿名书评作者",
        "en": "Contemporary novelist and anonymous reviewer"
      },
      "date": "1816-03",
      "context": {
        "zh": "《季刊评论》封面期号为1815年10月，实际在次年3月刊行。",
        "en": "The Quarterly Review issue was dated October 1815 but appeared in March 1816."
      },
      "observation": {
        "zh": "司各特认为，平常事件难写，正因为读者能拿自己的生活检验它；《爱玛》的趣味不用离奇事件撑起。",
        "en": "Scott argues that ordinary events are hard to write precisely because readers can check them against their own lives. Emma holds attention without extraordinary incidents."
      },
      "sourceUrl": "https://bookmarks.reviews/sir-walter-scotts-1815-review-of-jane-austens-emma/"
    }
  ],
  "calvino": [
    {
      "id": "leithauser",
      "author": {
        "zh": "布拉德·莱特豪泽",
        "en": "Brad Leithauser"
      },
      "role": {
        "zh": "诗人、小说家；身后书评作者",
        "en": "Poet and novelist reviewing Calvino posthumously"
      },
      "date": "1988-09-29",
      "context": {
        "zh": "《纽约书评》评论《新千年文学备忘录》等作品。",
        "en": "Reviews Six Memos for the Next Millennium and other work in The New York Review of Books."
      },
      "observation": {
        "zh": "他认为卡尔维诺极清楚自己的审美偏好，却恰恰不愿在一种写法里久留。与其急着归类，不如看他为什么换手法。",
        "en": "He sees a remarkably lucid understanding of aesthetic preferences alongside a refusal to stay in any one mode. The shift of method is more revealing than a label."
      },
      "sourceUrl": "https://www.nybooks.com/articles/1988/09/29/a-masters-legacy/"
    }
  ],
  "zhangailing": [
    {
      "id": "link",
      "author": {
        "zh": "林培瑞",
        "en": "Perry Link"
      },
      "role": {
        "zh": "现代中国文学研究者；英译本书评作者",
        "en": "Scholar of modern Chinese literature reviewing the English collection"
      },
      "date": "2006-11-16",
      "context": {
        "zh": "《纽约书评》评论《倾城之恋》英译选集；区分批评者解释与作家自述。",
        "en": "An NYRB review of the English collection; an interpretation, not Chang’s account of herself."
      },
      "observation": {
        "zh": "他指出，张爱玲的文体对一些大陆读者显得新鲜，部分因为它把被革命切断的文学传统重新带进了视野。新鲜感不一定来自从未出现过的东西。",
        "en": "He argues that Chang’s style felt new to mainland readers in part because it revived a literary tradition interrupted by revolution. Novelty can come from recovering something readers have lost."
      },
      "sourceUrl": "https://www.nybooks.com/articles/2006/11/16/chinese-shadows/"
    }
  ],
  "benjamin": [
    {
      "id": "arendt-pearl-diver",
      "author": {
        "zh": "汉娜·阿伦特",
        "en": "Hannah Arendt"
      },
      "role": {
        "zh": "旧识；英文选集编者",
        "en": "Acquaintance and editor of the English collection"
      },
      "date": "1968",
      "context": {
        "zh": "身后编选《启迪》时写的导言，末节以采珠人作比。",
        "en": "Posthumous introduction to Illuminations, ending with the figure of a pearl diver."
      },
      "observation": {
        "zh": "在她看来，本雅明没有试图把破碎的传统复原；他潜入过去，取出已变形、却还能进入当下的思想碎片。",
        "en": "She reads him as recovering transformed fragments from the past rather than trying to put a broken tradition back together."
      },
      "sourceUrl": "https://rtraba.com/wp-content/uploads/2016/03/benjamin-walter-illuminations.pdf#page=60"
    }
  ],
  "sartre": [
    {
      "id": "flynn-lecture",
      "author": {
        "zh": "托马斯·R. 弗林",
        "en": "Thomas R. Flynn"
      },
      "role": {
        "zh": "哲学史研究者；萨特传记作者",
        "en": "Historian of philosophy and Sartre biographer"
      },
      "date": "2014",
      "context": {
        "zh": "《萨特：哲学传记》前言，以 1945 年演讲为叙事起点。",
        "en": "Preface to Sartre: A Philosophical Biography, taking the October 1945 lecture as its starting point."
      },
      "observation": {
        "zh": "这篇演讲成了最常见的萨特入门，却也是他明确后悔付印的一篇；它的影响力和作为思想全貌的可靠性不是一回事。",
        "en": "The lecture became the standard gateway to Sartre, yet Flynn notes it is the one piece Sartre openly regretted publishing; influence is not the same as representativeness."
      },
      "sourceUrl": "https://www.cambridge.org/core/books/abs/sartre/preface/A45781178321AC9DF942AF6C714DDDAD"
    }
  ],
  "arendt": [
    {
      "id": "scholem-critique",
      "author": {
        "zh": "格肖姆·朔勒姆",
        "en": "Gershom Scholem"
      },
      "role": {
        "zh": "犹太神秘主义史学者、阿伦特的通信友人",
        "en": "Historian of Jewish mysticism and correspondent of Arendt"
      },
      "date": "1963-06-23",
      "context": {
        "zh": "读完《耶路撒冷的艾希曼》后寄信；英文通信刊于 1964 年。",
        "en": "Letter after reading Eichmann in Jerusalem; the English exchange appeared in 1964."
      },
      "observation": {
        "zh": "他认为她谈犹太人在灾难中的处境与行为时不够体恤，尤其反感她的语气。这是朋友的反对，不是中立的事实判决。",
        "en": "He found her handling of Jewish conduct under catastrophe insufficiently empathetic and objected especially to its tone. This is a friend's criticism, not a neutral factual verdict."
      },
      "sourceUrl": "https://tile.loc.gov/storage-services/service/mss/mss11056dig/mss11056dig-030170/030170.pdf#page=53"
    }
  ],
  "beauvoir": [
    {
      "id": "card-reception",
      "author": {
        "zh": "克劳迪娅·卡德",
        "en": "Claudia Card"
      },
      "role": {
        "zh": "道德哲学家；《波伏瓦剑桥指南》编者",
        "en": "Moral philosopher and editor of the Cambridge Companion"
      },
      "date": "2003",
      "context": {
        "zh": "指南导言回看 1950 年代美国课堂怎样把两人放在一起读。",
        "en": "The companion introduction looks back at how US classes in the 1950s taught the two thinkers."
      },
      "observation": {
        "zh": "卡德指出，《第二性》常被教成对萨特的应用；女性主义研究后来质疑了这种排法。同时《模棱两可的伦理学》早已展示一种不同的伦理可能。",
        "en": "Card notes that The Second Sex was often taught as an application of Sartre, a framing feminist scholarship later challenged. The Ethics of Ambiguity had already shown how Beauvoir took a different ethical direction."
      },
      "sourceUrl": "https://www.cambridge.org/core/books/abs/cambridge-companion-to-simone-de-beauvoir/introduction-beauvoir-and-the-ambiguity-of-ambiguity-in-ethics/6FBCA80DED188A8DE24B34AE489C54DD"
    }
  ],
  "foucault": [
    {
      "id": "deleuze-seminar",
      "author": {
        "zh": "吉尔·德勒兹",
        "en": "Gilles Deleuze"
      },
      "role": {
        "zh": "同时代法国哲学家；福柯研究课程主讲人",
        "en": "Contemporary French philosopher and lecturer on Foucault"
      },
      "date": "1986-01-07",
      "context": {
        "zh": "福柯去世之后的课程第九讲，从知识的层次转向权力。",
        "en": "Lecture nine of a posthumous seminar, turning from layers of knowledge to power."
      },
      "observation": {
        "zh": "德勒兹把福柯分析中能被看见的东西与能被说出的东西分开；二者彼此冲撞，不能把一边读成另一边的说明文字。",
        "en": "Deleuze distinguishes what can be seen from what can be said in Foucault. They struggle and interact; neither is simply a caption explaining the other."
      },
      "sourceUrl": "https://deleuze.cla.purdue.edu/lecture/lecture-09/"
    }
  ],
  "woolf": [
    {
      "id": "woolf-forster",
      "author": {
        "zh": "E. M. 福斯特",
        "en": "E. M. Forster"
      },
      "role": {
        "zh": "小说家、友人",
        "en": "Novelist and friend"
      },
      "date": "1941-05-29",
      "context": {
        "zh": "在剑桥大学作纪念伍尔夫的里德讲座。",
        "en": "Remembering Woolf in the Rede Lecture at Cambridge."
      },
      "observation": {
        "zh": "福斯特赞赏她不断换一种写法的胆量，也认为她有时把形式推到读者很难跟上的地方。",
        "en": "Forster admired her willingness to keep changing forms, while thinking that some of her experiments came close to leaving readers behind."
      },
      "sourceUrl": "https://dspace.nplg.gov.ge/bitstream/1234/134424/1/Kulturatashorisi_Komunikaciebi_2011_N15.pdf#page=118"
    }
  ],
  "luxun": [
    {
      "id": "luxun-zhou",
      "author": {
        "zh": "周作人",
        "en": "Zhou Zuoren"
      },
      "role": {
        "zh": "散文家、鲁迅的弟弟",
        "en": "Essayist and Lu Xun’s younger brother"
      },
      "date": "1954-04",
      "context": {
        "zh": "《鲁迅小说里的人物》逐篇回看小说里的乡土细节。",
        "en": "In Characters in Lu Xun’s Fiction, he revisits the stories’ local details one by one."
      },
      "observation": {
        "zh": "他把人物放回绍兴的风俗、方言和生活物件中辨认，也追索可能的人物原型。这个读法让熟悉的象征重新落到一个地方。",
        "en": "He reads the characters through Shaoxing dialect, customs, and everyday objects, and looks for possible real-life models. The familiar symbols acquire a specific address."
      },
      "sourceUrl": "https://www.xuges.com/xdmj/zzr/lxxs/index.htm"
    }
  ],
  "tolstoy": [
    {
      "id": "tolstoy-lenin",
      "author": {
        "zh": "列宁",
        "en": "Vladimir Lenin"
      },
      "role": {
        "zh": "革命者、政治评论者",
        "en": "Revolutionary and political commentator"
      },
      "date": "1908-09-24",
      "context": {
        "zh": "在《无产者报》发表；俄历为 9 月 11 日。",
        "en": "Published in Proletary; the Old Style date is September 11."
      },
      "observation": {
        "zh": "列宁把托尔斯泰对土地所有者和官方教会的尖锐批判，与他反对以暴力抗恶的主张并置，当成俄国农民运动自身矛盾的一面镜子。",
        "en": "Lenin juxtaposed Tolstoy’s attacks on landowners and the established church with his rejection of violent resistance, reading the contrast as a mirror of the peasant movement’s own tensions."
      },
      "sourceUrl": "https://www.marxists.org/archive/lenin/works/1908/sep/11.htm"
    }
  ],
  "poe": [
    {
      "id": "poe-baudelaire",
      "author": {
        "zh": "波德莱尔",
        "en": "Charles Baudelaire"
      },
      "role": {
        "zh": "法国诗人、坡的法语译者",
        "en": "French poet and Poe’s French translator"
      },
      "date": "1856",
      "context": {
        "zh": "为法译《奇异故事集》写的传记性导言。",
        "en": "Biographical introduction to his French translation collection Histoires extraordinaires."
      },
      "observation": {
        "zh": "波德莱尔把坡写成一个在讲求实用和成功的环境里难以立足的人。这也显露了译者怎样看待自己时代的社会。",
        "en": "Baudelaire portrays Poe as someone who struggled to find a place in a society devoted to utility and success. The portrait also reveals the translator’s attitude toward his own age."
      },
      "sourceUrl": "https://fr.wikisource.org/wiki/Edgar_Poe,_sa_vie_et_ses_%C5%93uvres"
    }
  ],
  "marquez": [
    {
      "id": "marquez-vargas",
      "author": {
        "zh": "马里奥·巴尔加斯·略萨",
        "en": "Mario Vargas Llosa"
      },
      "role": {
        "zh": "秘鲁小说家、评论家；曾为马尔克斯的文学同道",
        "en": "Peruvian novelist and critic; a literary peer of García Márquez"
      },
      "date": "1971",
      "context": {
        "zh": "博士论文扩展为《加西亚·马尔克斯：弑神史》。",
        "en": "His doctoral research became García Márquez: historia de un deicidio."
      },
      "observation": {
        "zh": "略萨把《百年孤独》作为创作分析的重心，详看作家的生平材料怎样进入小说，也把小说当成另有组织原则的一个世界。",
        "en": "Vargas Llosa puts One Hundred Years of Solitude at the center of his study, tracing how biographical material enters the fiction while treating the novel as a world with its own organizing rules."
      },
      "sourceUrl": "https://biblioteca.inci.gov.co/handle/inci/8063"
    }
  ],
  "sontag": [
    {
      "id": "sontag-castle",
      "date": "2019",
      "author": {
        "zh": "特里·卡斯尔",
        "en": "Terry Castle"
      },
      "role": {
        "zh": "文学批评家；曾与桑塔格交往",
        "en": "Literary critic and personal acquaintance of Sontag"
      },
      "context": {
        "zh": "卡斯尔在访谈里回顾自己如何成为写作者；访谈导言回溯她2005年写的桑塔格纪念文。",
        "en": "Castle recalls how she became a writer; the interview introduction also revisits her 2005 remembrance of Sontag."
      },
      "observation": {
        "zh": "她把桑塔格列进年轻时暗自想效仿的女性作家之中。这个视角解释了为何尖锐的私人回忆并没有取消长期的文学影响。",
        "en": "She places Sontag among the women stylists she secretly hoped to emulate when young. That helps explain why acid personal recollection did not cancel a durable literary influence."
      },
      "sourceUrl": "https://www.thewhitereview.org/feature/interview-terry-castle/"
    }
  ],
  "dostoevsky": [
    {
      "id": "dostoevsky-pritchett",
      "date": "1975-10-30",
      "author": {
        "zh": "V. S. 普里切特",
        "en": "V. S. Pritchett"
      },
      "role": {
        "zh": "小说家、书评人；重读其妻安娜的回忆录，并非当事见证",
        "en": "Novelist and reviewer reading Anna Dostoevskaya’s memoir, not a witness to the marriage"
      },
      "context": {
        "zh": "《纽约书评》〈陀思妥耶夫斯基夫妇〉。",
        "en": "The Dostoevskys, in The New York Review of Books."
      },
      "observation": {
        "zh": "他强调安娜的书不急于解释丈夫的天才，反倒留下亲戚争执、房东与典当行等细节。她的眼光把小说家放回一户需要维持的家庭。",
        "en": "He values that Anna does not rush to theorize her husband’s genius. Relatives, landlords and pawnshops instead put the novelist inside a household that had to be kept afloat."
      },
      "sourceUrl": "https://www.nybooks.com/articles/1975/10/30/the-dostoevskys/"
    }
  ],
  "hemingway": [
    {
      "id": "hemingway-plimpton",
      "date": "1958",
      "author": {
        "zh": "乔治·普林顿",
        "en": "George Plimpton"
      },
      "role": {
        "zh": "《巴黎评论》访谈者，观察过海明威的工作空间",
        "en": "Paris Review interviewer who observed Hemingway’s workspace"
      },
      "context": {
        "zh": "访问古巴住处后的访谈导言。",
        "en": "The interview introduction after a visit to Hemingway’s home in Cuba."
      },
      "observation": {
        "zh": "普林顿写到他多在卧室站着写，写得顺时才转到打字机。有些访谈答案也被他带到写字板上处理：看似即时的干脆，可能经过了编辑。",
        "en": "Plimpton describes him usually writing standing up in his bedroom and moving to the typewriter when the words were coming easily. He took some interview answers back to his writing board: an apparently spontaneous bluntness could be edited."
      },
      "sourceUrl": "https://www.theparisreview.org/interviews/4825/the-art-of-fiction-no-21-ernest-hemingway"
    }
  ],
  "borges": [
    {
      "id": "borges-christ",
      "date": "1967",
      "author": {
        "zh": "罗纳德·克里斯特",
        "en": "Ronald Christ"
      },
      "role": {
        "zh": "《巴黎评论》采访者，在国家图书馆访问博尔赫斯",
        "en": "Paris Review interviewer who met Borges at the National Library"
      },
      "context": {
        "zh": "1966年7月谈话的导言，1967年冬春合刊刊出。",
        "en": "Introduction to conversations held in July 1966, published in the winter–spring 1967 issue."
      },
      "observation": {
        "zh": "克里斯特刻意保留他用英语交谈的口语层次：对话有时俚俗，有时书卷气。这和读到那个仿佛只存在于精密书面迷宫里的博尔赫斯不太一样。",
        "en": "Christ tried to preserve the shifts in Borges’s spoken English, sometimes slangy, more often bookish. The result complicates the image of a writer who exists only inside finely constructed literary mazes."
      },
      "sourceUrl": "https://www.theparisreview.org/interviews/4331/the-art-of-fiction-no-39-jorge-luis-borges"
    }
  ],
  "kawabata": [
    {
      "id": "kawabata-taniguchi",
      "date": "2021-10-13",
      "author": {
        "zh": "谷口幸代",
        "en": "Sachiyo Taniguchi"
      },
      "role": {
        "zh": "日本近现代文学研究者；后来的档案与讲演解读者",
        "en": "Scholar of modern Japanese literature and later interpreter of the lecture and its archival context"
      },
      "context": {
        "zh": "Nippon.com 文章，考察川端1968年11月的茶会、陶艺家之访与给东山魁夷的信。",
        "en": "Nippon.com essay following Kawabata’s November 1968 tea gathering, visit to a potter, and letter to Kaii Higashiyama."
      },
      "observation": {
        "zh": "她把讲演中的茶碗接回川端获奖后亲眼所见的器物，特别是志野陶和鹤纹画卷。这样读，演讲不是泛泛概括日本美，而是带着近期触摸、观看和交谈的痕迹。",
        "en": "She traces the lecture back to objects Kawabata encountered after the award announcement, notably Shino ceramics and a crane scroll. This reads the lecture not as a general formula for Japanese beauty but as writing shaped by recent acts of looking and talking."
      },
      "sourceUrl": "https://www.nippon.com/en/articles/-/12703"
    }
  ]
};
