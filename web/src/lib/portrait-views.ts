import type { Localized } from '../../../shared/portrait-reading';

export type OutsideView = Readonly<{
  id: string;
  author: Localized;
  role: Localized;
  date: string;
  context: Localized;
  observation: Localized;
  sourceUrl: string;
  period: 'lifetime' | 'same-year' | 'later';
}>;

// Display-only historical reception. Do not import this file into generation or memory.
export const portraitViews: Readonly<Partial<Record<string, readonly OutsideView[]>>> = {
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
      "sourceUrl": "https://web.cs.ucdavis.edu/~koehl/Teaching/ECS089/PDF_files/Kant_letter.pdf#page=3",
      "period": "lifetime"
    },
    {
      "id": "herder-kant-class",
      "author": {
        "zh": "约翰·戈特弗里德·赫尔德",
        "en": "Johann Gottfried Herder"
      },
      "role": {
        "zh": "曾听课的学生 · 亲历回忆",
        "en": "Former student · firsthand recollection"
      },
      "date": "1798-12-02",
      "context": {
        "zh": "赫尔德约三十五年后向伯蒂格谈起康德的课堂；柏林-勃兰登堡科学院收录了这段转述。",
        "en": "Herder recalls Kant's class about thirty-five years later, as recorded by Böttiger and reproduced by the Berlin-Brandenburg Academy."
      },
      "observation": {
        "zh": "他记得康德在讲台上很有吸引力，也记得自己并不总听得清楚，只好先记要点，回去按自己的方式重新整理。敬佩并不等于全盘接受。",
        "en": "He remembers a magnetic lecturer and says he did not always find him clear. He took down the main points and reworked the notes in his own way at home. Admiration is not wholesale assent."
      },
      "sourceUrl": "https://kant-digital.bbaw.de/Herder/",
      "period": "lifetime"
    }
  ],
  "hegel": [
    {
      "id": "goethe-asks-hegel-eckermann",
      "author": {
        "zh": "约翰·沃尔夫冈·冯·歌德",
        "en": "Johann Wolfgang von Goethe"
      },
      "role": {
        "zh": "席间谈话 · 埃克曼转录",
        "en": "Interlocutor · recorded by Eckermann"
      },
      "date": "1827-10-18",
      "context": {
        "zh": "歌德请来访的黑格尔喝茶，埃克曼后来刊出这次谈话；并非逐字录音。",
        "en": "Goethe hosted Hegel for tea; Eckermann later published the conversation. This is not a verbatim recording."
      },
      "observation": {
        "zh": "歌德听黑格尔谈怎样辨认真假，反问这种功夫会不会也被用来把假的讲成真的。它来自一次谈话，而非对整套哲学的评价。",
        "en": "After Hegel describes distinguishing the true from the false, Goethe asks whether the very skill could make falsehood sound true. It is a question from a particular exchange, not a verdict on the whole philosophy."
      },
      "sourceUrl": "https://www.eckermann.weblit.de/gespraech23.htm",
      "period": "lifetime"
    },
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
      "sourceUrl": "https://www.marxists.org/archive/marx/works/1867-c1/p3.htm",
      "period": "later"
    }
  ],
  "schopenhauer": [
    {
      "id": "tolstoy-reads-schopenhauer",
      "author": {
        "zh": "列夫·托尔斯泰",
        "en": "Leo Tolstoy"
      },
      "role": {
        "zh": "后来的读者 · 致诗人费特的私信",
        "en": "Later reader · private letter to the poet Fet"
      },
      "date": "1869-08-30",
      "context": {
        "zh": "叔本华去世后，托尔斯泰写信给曾向他推荐哲学阅读的费特。链向俄文原信。",
        "en": "After Schopenhauer’s death, Tolstoy wrote to Fet about the reading. The link is to the original Russian letter."
      },
      "observation": {
        "zh": "托尔斯泰把那个夏天的阅读形容成持续的欣喜，还说自己不知道是否会改变看法。这既是一时的热情，也是他自己给这份热情留下的余地。",
        "en": "Tolstoy describes a summer of sustained delight, while admitting he does not know if his opinion will change. His enthusiasm is recorded with its own qualification."
      },
      "sourceUrl": "https://rvb.ru/tolstoy/01text/vol_17_18/vol_18/0579.htm",
      "period": "later"
    },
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
      "sourceUrl": "https://www.gutenberg.org/cache/epub/38226/pg38226-images.html",
      "period": "later"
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
      "sourceUrl": "https://www.gutenberg.org/files/47588/47588-h/47588-h.htm",
      "period": "lifetime"
    },
    {
      "id": "salome-nietzsche-reading",
      "author": {
        "zh": "卢·安德烈亚斯-萨洛梅",
        "en": "Lou Andreas-Salomé"
      },
      "role": {
        "zh": "曾交往的作家 · 后来著述",
        "en": "Writer who knew Nietzsche · later book"
      },
      "date": "1894",
      "context": {
        "zh": "《尼采及其著作》把作品分期。她认识尼采，但对他早期瓦格纳时期的描述不是在场记录。",
        "en": "Her book divides the work into periods. She knew Nietzsche, but her account of his early Wagner period was not firsthand."
      },
      "observation": {
        "zh": "她把早期对瓦格纳的个人敬仰和他后来的著作对读，认为青年作品里那种能把想法寄托在一个人身上的信任，到了后来已经变样。",
        "en": "She reads the early personal admiration for Wagner beside the later writing, seeing a change in how Nietzsche could place his confidence in another person."
      },
      "sourceUrl": "https://www.gutenberg.org/files/50525/50525-h/50525-h.htm",
      "period": "lifetime"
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
      "sourceUrl": "https://www.classiques.uqam.ca/classiques/merleau_ponty_maurice/phonomenologie_de_la_perception/phonomenologie_de_la_perception_avant_propos.html",
      "period": "later"
    },
    {
      "id": "ingarden-reads-husserl",
      "author": {
        "zh": "罗曼·英伽登",
        "en": "Roman Ingarden"
      },
      "role": {
        "zh": "学生、通信者 · 身后书评式研究",
        "en": "Student and correspondent · later scholarly critique"
      },
      "date": "1963",
      "context": {
        "zh": "收入英伽登的当代哲学研究集；链接为该文英译出版页，摘要和目录开放。",
        "en": "Collected in Ingarden’s studies of contemporary philosophy; the translation’s publisher page provides a summary and contents, not the full text."
      },
      "observation": {
        "zh": "他把《逻辑研究》看作可以继续建造的基础，却不接受胡塞尔后来的先验唯心论。争议不是要不要现象学，而是同一个方法是不是只能走上一条路。",
        "en": "He takes the Logical Investigations as a foundation worth building on while disputing Husserl’s later transcendental idealism. Their disagreement is about what follows from the method, not whether it is worth using."
      },
      "sourceUrl": "https://link.springer.com/book/10.1007/978-94-010-1689-6",
      "period": "later"
    }
  ],
  "benjamin": [
    {
      "id": "adorno-baudelaire-letter",
      "author": {
        "zh": "西奥多·阿多诺",
        "en": "Theodor W. Adorno"
      },
      "role": {
        "zh": "通信友人；参与研究所期刊编辑",
        "en": "Correspondent and institute journal editor"
      },
      "date": "1938-11-10",
      "context": {
        "zh": "读到波德莱尔论文初稿后的信；英译摘编1973年刊印。",
        "en": "Letter on the Baudelaire manuscript; selections appeared in English in 1973."
      },
      "observation": {
        "zh": "阿多诺质疑历史材料与文学细节被直接并排，认为还得解释是什么社会过程使二者相连。",
        "en": "Adorno objects to placing literary details directly beside social facts without explaining the process that connects them."
      },
      "sourceUrl": "https://newleftreview.org/issues/i81/articles/theodor-adorno-letters-to-walter-benjamin.pdf",
      "period": "lifetime"
    },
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
      "sourceUrl": "https://rtraba.com/wp-content/uploads/2016/03/benjamin-walter-illuminations.pdf#page=60",
      "period": "later"
    }
  ],
  "sartre": [
    {
      "id": "academy-citation",
      "author": {
        "zh": "瑞典学院",
        "en": "Swedish Academy"
      },
      "role": {
        "zh": "诺贝尔奖授奖机构",
        "en": "Nobel award institution"
      },
      "date": "1964",
      "context": {
        "zh": "公开授奖词；非私人评语。",
        "en": "Official prize citation, not a private assessment."
      },
      "observation": {
        "zh": "学院把他的文学看成兼有观念、自由精神与对真理的追索；这正是萨特拒绝让荣誉替自己发言的制度场合。",
        "en": "The Academy praised a body of work for its ideas, freedom of spirit and search for truth—the very institutional occasion on which he resisted being represented by an honor."
      },
      "sourceUrl": "https://www.nobelprize.org/prizes/literature/1964/summary/",
      "period": "lifetime"
    },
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
      "sourceUrl": "https://www.cambridge.org/core/books/abs/sartre/preface/A45781178321AC9DF942AF6C714DDDAD",
      "period": "later"
    }
  ],
  "beauvoir": [
    {
      "id": "schwarzer-feminism",
      "author": {
        "zh": "艾丽斯·施瓦策",
        "en": "Alice Schwarzer"
      },
      "role": {
        "zh": "记者、女权行动者；1972年采访者",
        "en": "Journalist, activist, and interviewer in 1972"
      },
      "date": "1972-02-14",
      "context": {
        "zh": "当年《新观察家》访谈；链接是采访者署名回顾与转引。",
        "en": "Le Nouvel Observateur interview; linked to the interviewer's signed retrospective with source excerpts."
      },
      "observation": {
        "zh": "施瓦策把公开认同女权运动视为一个转向：不是说波伏瓦此前没分析过妇女处境，而是现在愿意与一个运动并肩行动。",
        "en": "Schwarzer treats Beauvoir's public identification with feminism as a shift, not the start of her thinking about women but a willingness to act alongside a movement."
      },
      "sourceUrl": "https://frauenmediaturm.de/neue-frauenbewegung/simone-de-beauvoirs-wende-zum-feminismus/",
      "period": "lifetime"
    },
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
      "sourceUrl": "https://www.cambridge.org/core/books/abs/cambridge-companion-to-simone-de-beauvoir/introduction-beauvoir-and-the-ambiguity-of-ambiguity-in-ethics/6FBCA80DED188A8DE24B34AE489C54DD",
      "period": "later"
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
      "sourceUrl": "https://tile.loc.gov/storage-services/service/mss/mss11056dig/mss11056dig-030170/030170.pdf#page=53",
      "period": "lifetime"
    },
    {
      "id": "ellison-little-rock",
      "author": {
        "zh": "拉尔夫·埃里森",
        "en": "Ralph Ellison"
      },
      "role": {
        "zh": "小说家；访问中直接回应阿伦特文章",
        "en": "Novelist responding directly to Arendt's essay in an interview"
      },
      "date": "1964",
      "context": {
        "zh": "罗伯特·佩恩·沃伦访问；范德堡保藏原访谈。",
        "en": "Robert Penn Warren interview preserved at Vanderbilt."
      },
      "observation": {
        "zh": "谈小石城时，他认为阿伦特低估了黑人家庭明知孩子会遇到危险，仍把承担风险理解为争取公民地位的一部分。",
        "en": "On Little Rock he argues that Arendt missed how Black families understood facing risk as part of claiming citizenship, even when their children bore danger."
      },
      "sourceUrl": "https://who.library.vanderbilt.edu/interview/ralph-ellison",
      "period": "lifetime"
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
      "sourceUrl": "https://deleuze.cla.purdue.edu/lecture/lecture-09/",
      "period": "later"
    },
    {
      "id": "rabinow-rose-experiments",
      "author": {
        "zh": "保罗·拉比诺、尼古拉斯·罗斯",
        "en": "Paul Rabinow and Nikolas Rose"
      },
      "role": {
        "zh": "《福柯精要》共同编者；拉比诺曾采访福柯",
        "en": "Co-editors of The Essential Foucault; Rabinow also interviewed Foucault"
      },
      "date": "2003",
      "context": {
        "zh": "选集导言，后来的公共批评。",
        "en": "Anthology introduction, written after Foucault's death."
      },
      "observation": {
        "zh": "他们主张把福柯的短文当作彼此未必一致的实验，而不整理成一套可以套用到所有议题的正统方法。",
        "en": "They read Foucault’s shorter pieces as experiments that need not agree, not as one authoritative method to apply everywhere."
      },
      "sourceUrl": "https://ayp.unia.es/dmdocuments/umbrales16.pdf#page=2",
      "period": "later"
    }
  ],
  "sontag": [
    {
      "id": "sontag-leibovitz",
      "date": "2006-10-07",
      "author": {
        "zh": "安妮·莱博维茨",
        "en": "Annie Leibovitz"
      },
      "role": {
        "zh": "摄影师，桑塔格长期亲密伴侣",
        "en": "Photographer and Sontag’s longtime intimate partner"
      },
      "context": {
        "zh": "《卫报》刊出的亲历回顾及对摄影集的讨论。",
        "en": "A firsthand account and discussion of her photography book in The Guardian."
      },
      "observation": {
        "zh": "莱博维茨回忆，平常一起出门时她很少拍桑塔格，桑塔格对此还抱怨过；她后来决定拍下生命末期的照片。回忆说明她自己的取舍，并不等于桑塔格同意这些照片公开。",
        "en": "Leibovitz recalls that Sontag used to complain about not being photographed during ordinary outings. She later decided to photograph the end of Sontag’s life. This establishes Leibovitz’s choice, not Sontag’s consent to publication."
      },
      "sourceUrl": "https://www.theguardian.com/artanddesign/2006/oct/07/photography.art",
      "period": "later"
    },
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
      "sourceUrl": "https://www.thewhitereview.org/feature/interview-terry-castle/",
      "period": "later"
    }
  ],
  "dostoevsky": [
    {
      "id": "dostoevsky-tolstoy",
      "date": "1881-02-05 至 1881-02-10（编者考订日期范围）",
      "author": {
        "zh": "列夫·托尔斯泰",
        "en": "Leo Tolstoy"
      },
      "role": {
        "zh": "同时代小说家；没有与陀思妥耶夫斯基本人见面",
        "en": "Contemporary novelist; never met Dostoevsky in person"
      },
      "context": {
        "zh": "收到陀思妥耶夫斯基死讯后给共同熟人斯特拉霍夫的信。",
        "en": "Letter to their mutual acquaintance Nikolai Strakhov after receiving news of Dostoevsky’s death."
      },
      "observation": {
        "zh": "托尔斯泰强调尽管没见过也没有直接交往，自己仍把他看成很亲近的人；直到死讯传来，他才确切知道这个未曾相识的人对自己有多重要。",
        "en": "Tolstoy says he had never met or dealt directly with him and nevertheless counted him as close. Only the news of his death made the extent of that attachment plain."
      },
      "sourceUrl": "https://dailytolstoy.media/pisma/pismo-n-n-strahovu-s-5-fevralya-1881-g-po-10-fevralya-1881-g/",
      "period": "same-year"
    },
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
      "sourceUrl": "https://www.nybooks.com/articles/1975/10/30/the-dostoevskys/",
      "period": "later"
    }
  ],
  "camus": [
    {
      "id": "casares-reads-camus-rehearsal",
      "author": {
        "zh": "玛丽亚·卡萨雷斯",
        "en": "Maria Casarès"
      },
      "role": {
        "zh": "演员、剧场合作者、伴侣 · 私信",
        "en": "Actor, theatre collaborator and partner · private letter"
      },
      "date": "1948-08",
      "context": {
        "zh": "8 月 12 至 18 日的信；链向经授权刊出的书信选段。",
        "en": "A letter written between 12 and 18 August. The link provides an authorized selection from the correspondence."
      },
      "observation": {
        "zh": "她一边笑说新加的角色到底谁配得上谁，一边想尽早练台词，免得第一天排练太紧张。她谈的是这位剧作家动笔之后，一个演员要怎样把纸上的人演出来。",
        "en": "She jokes about whether she deserves a revised part or the part deserves her, then wants to begin rehearsing so she will be less nervous on the first day. Her viewpoint is that of the actor who has to inhabit the scripted role."
      },
      "sourceUrl": "https://www.fondationlaposte-ppd.net.extra.laposte.fr/sites/default/files/medias/files/2019/12/floriLettres188.pdf",
      "period": "lifetime"
    },
    {
      "id": "sartre-camus-1960",
      "author": {
        "zh": "让-保罗·萨特",
        "en": "Jean-Paul Sartre"
      },
      "role": {
        "zh": "决裂后的旧友 · 悼文",
        "en": "Estranged former friend · obituary"
      },
      "date": "1960-01-07",
      "context": {
        "zh": "写于加缪去世后，二人已分道扬镳。链接为悼文英译，文中另收两位作者的文章。",
        "en": "Written after Camus’s death, after the two had fallen out. The linked English issue includes pieces by two other authors as well."
      },
      "observation": {
        "zh": "萨特把加缪放在法国道德观察者的传统里肯定，也没有回避他所理解的、加缪晚年的沉默。",
        "en": "Sartre places Camus in the French tradition of moral observers, without overlooking what he saw as the silence of Camus’s later years."
      },
      "sourceUrl": "https://newleftreview.org/issues/i2/articles/claude-bourdet-roy-claude-jean-paul-sartre-tribute-to-camus",
      "period": "later"
    },
    {
      "id": "sontag-camus-1963",
      "author": {
        "zh": "苏珊·桑塔格",
        "en": "Susan Sontag"
      },
      "role": {
        "zh": "评论家 · 身后回顾",
        "en": "Critic · retrospective review"
      },
      "date": "1963-09-26",
      "context": {
        "zh": "《纽约书评》的评论。不是对加缪私下想法的见证。",
        "en": "A review in The New York Review of Books, not evidence of Camus’s private thoughts."
      },
      "observation": {
        "zh": "她肯定加缪参加抵抗运动、与共产党分道扬镳的勇气，也认为道德感受力并不自动带来清晰的政治判断，尤其在阿尔及利亚问题上。",
        "en": "She credits his courage in the Resistance and in breaking with the Communist Party, but argues that moral sensitivity did not automatically make for clear political judgment, especially on Algeria."
      },
      "sourceUrl": "https://www.nybooks.com/articles/1963/09/26/the-ideal-husband/",
      "period": "later"
    }
  ],
  "kafka": [
    {
      "id": "milena-kafka-obituary",
      "author": {
        "zh": "米莱娜·耶森斯卡",
        "en": "Milena Jesenská"
      },
      "role": {
        "zh": "译者、通信者 · 悼文",
        "en": "Translator and correspondent · obituary"
      },
      "date": "1924-06-06",
      "context": {
        "zh": "《民族报》刊出的捷克语悼文；布拉格文学之城保存了全文并注出其中几处误记。",
        "en": "The Czech obituary from Národní listy. Prague City of Literature reproduces it with notes on a few inaccuracies."
      },
      "observation": {
        "zh": "她把私下认识的那个人写得温和、容易受惊，却不觉得他的小说温和。她还留意到那些痛苦的故事里有干冷的笑。这是译者读作品的眼光，不是诊断。",
        "en": "She remembers a gentle, easily frightened person without finding the books gentle. She also hears dry mockery in the painful stories. It is a translator’s personal reading, not a diagnosis."
      },
      "sourceUrl": "https://www.prahamestoliteratury.cz/kafka2024/nekrolog/",
      "period": "later"
    },
    {
      "id": "benjamin-kafka-1934",
      "author": {
        "zh": "瓦尔特·本雅明",
        "en": "Walter Benjamin"
      },
      "role": {
        "zh": "评论家 · 身后文本解读",
        "en": "Critic · posthumous interpretation"
      },
      "date": "1934",
      "context": {
        "zh": "卡夫卡逝世十周年的纪念文章，见英文版第 121–122 页。不是私人交往的见证。",
        "en": "An essay marking the tenth anniversary of Kafka’s death, pp. 121–122 in the linked English edition. It is not a personal recollection."
      },
      "observation": {
        "zh": "本雅明从寓言入手，却不认为卡夫卡的故事能翻成一套现成的教义。这是他对作品形式的读法。",
        "en": "Benjamin finds something akin to parable in Kafka without treating the stories as a code for an available doctrine. This is a reading of their form."
      },
      "sourceUrl": "https://figs.sas.upenn.edu/sites/default/files/BenjaminKafkaEssaysEnglish_0.pdf",
      "period": "later"
    },
    {
      "id": "brod-kafka-1937",
      "author": {
        "zh": "马克斯·布罗德",
        "en": "Max Brod"
      },
      "role": {
        "zh": "朋友、遗稿执行人 · 亲历回忆",
        "en": "Friend and literary executor · firsthand recollection"
      },
      "date": "1937",
      "context": {
        "zh": "传记于卡夫卡去世后出版；回忆的是生前向朋友朗读《审判》第一章的场合。链接为转录传记片段的文章。",
        "en": "The biography appeared after Kafka’s death, but the recalled reading took place in his lifetime. The linked essay reproduces the passage from the biography."
      },
      "observation": {
        "zh": "布罗德记得，卡夫卡读到一半也笑起来，朋友更是笑得厉害。这里记录的是一个房间里听众的反应，不是对整部小说的定评。",
        "en": "Brod recalls that the friends laughed hard and that Kafka himself struggled to keep reading through his own laughter. It is a memory of one room, not a verdict on the novel."
      },
      "sourceUrl": "https://www.nybooks.com/articles/2008/07/17/f-kafka-everyman/",
      "period": "later"
    }
  ],
  "hemingway": [
    {
      "id": "hemingway-fitzgerald",
      "date": "1934-06-01",
      "author": {
        "zh": "F. 斯科特·菲茨杰拉德",
        "en": "F. Scott Fitzgerald"
      },
      "role": {
        "zh": "作家朋友、同代人，也是这封批评信的收信人",
        "en": "Friend, fellow novelist, and recipient of Hemingway’s critical letter"
      },
      "context": {
        "zh": "回应海明威对《夜色温柔》的意见，链接为原通信转录。",
        "en": "A reply to Hemingway’s comments on Tender Is the Night, linked in transcription."
      },
      "observation": {
        "zh": "他的回信没有否认借人物原型可能出问题；他反问，既然读者本人认识原型，又怎样证明自己的判断不受先入之见影响？他同时承认自己须主动避开海明威句子的节奏。",
        "en": "He does not deny that composite characters can fail. He asks how a reader who personally knows the models can be certain his judgment is detached, while admitting that he actively tried to keep Hemingway’s rhythms out of his own sentences."
      },
      "sourceUrl": "https://fitzgerald.narod.ru/letters/05-hemingway.html#:~:text=June%201%2C%201934",
      "period": "lifetime"
    },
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
      "sourceUrl": "https://www.theparisreview.org/interviews/4825/the-art-of-fiction-no-21-ernest-hemingway",
      "period": "lifetime"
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
      "sourceUrl": "https://www.theparisreview.org/interviews/4331/the-art-of-fiction-no-39-jorge-luis-borges",
      "period": "lifetime"
    },
    {
      "id": "borges-kodama",
      "date": "2016-04-29",
      "author": {
        "zh": "玛丽亚·科达马",
        "en": "María Kodama"
      },
      "role": {
        "zh": "伴侣、共同旅行者和遗产管理者",
        "en": "Partner, traveling companion, and literary executor"
      },
      "context": {
        "zh": "逝世三十周年时，《国家报》在布宜诺斯艾利斯采访她。",
        "en": "El País interviewed her in Buenos Aires as the thirtieth anniversary of Borges’s death approached."
      },
      "observation": {
        "zh": "科达马把保全作品说成对博尔赫斯本人的承诺。这里的博尔赫斯不是任人出入的抽象图书馆：作品在现实中仍要经人维护，也因此受人解释和控制。",
        "en": "Kodama frames safeguarding the work as a promise made to Borges himself. It puts the ostensibly open library of Borges beside the real, contested labor of stewardship."
      },
      "sourceUrl": "https://elpais.com/cultura/2016/04/29/actualidad/1461953194_970145.html",
      "period": "later"
    }
  ],
  "kawabata": [
    {
      "id": "kawabata-keene",
      "date": "1984",
      "author": {
        "zh": "唐纳德·基恩",
        "en": "Donald Keene"
      },
      "role": {
        "zh": "日本文学史家、译者；这里以批评家身份读早期作品",
        "en": "Historian and translator of Japanese literature, here reading the early work as a critic"
      },
      "context": {
        "zh": "关于川端的文学史章节节选，讨论1925年发表的日记及其后记。",
        "en": "Excerpt from his literary history, discussing the diary published in 1925 and its afterword."
      },
      "observation": {
        "zh": "基恩将后记所述的稿本来历，与后来研究者怀疑日记可能写成于1925年的意见并列。它依然能作为阅读材料，却不能无条件当成1914年的逐日实录。",
        "en": "Keene places the afterword’s account of the recovered manuscript beside later scholars’ doubts that the diary was actually composed in 1914. It remains readable without being accepted unconditionally as a day-by-day record."
      },
      "sourceUrl": "https://www.enotes.com/topics/yasunari-kawabata/criticism/kawabata-yasunari/donald-keene-essay-date-1984",
      "period": "later"
    },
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
      "sourceUrl": "https://www.nippon.com/en/articles/-/12703",
      "period": "later"
    }
  ],
  "woolf": [
    {
      "id": "woolf-mansfield",
      "author": {
        "zh": "凯瑟琳·曼斯菲尔德",
        "en": "Katherine Mansfield"
      },
      "role": {
        "zh": "小说家、同时代友人与文学同行",
        "en": "Fiction writer, contemporary friend, and literary peer"
      },
      "date": "1919-11-21",
      "context": {
        "zh": "为《雅典娜神殿》评论《夜与日》；链接是牛津学术库文章所引的原评论节录。",
        "en": "Reviewing Night and Day for The Athenaeum; the Oxford repository article quotes excerpts from the original review."
      },
      "observation": {
        "zh": "她把小说比作一艘完好靠港的船：外表平静得出奇，仿佛驶过危险海域却没留下任何痕迹。这是她对这一本书的判断。",
        "en": "She likens the novel to a ship that reaches port looking improbably unscathed, as if the dangerous crossing had left no mark. This is her verdict on this particular book."
      },
      "sourceUrl": "https://ora.ox.ac.uk/objects/uuid%3A09275140-324c-4a9f-a19a-97a7302f96e6/files/rh989r337n#page=3",
      "period": "lifetime"
    },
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
      "sourceUrl": "https://dspace.nplg.gov.ge/bitstream/1234/134424/1/Kulturatashorisi_Komunikaciebi_2011_N15.pdf#page=118",
      "period": "same-year"
    }
  ],
  "luxun": [
    {
      "id": "luxun-xiaohong",
      "author": {
        "zh": "萧红",
        "en": "Xiao Hong"
      },
      "role": {
        "zh": "小说家，曾常到鲁迅家作客",
        "en": "Novelist and a frequent guest in Lu Xun’s home"
      },
      "date": "1940",
      "context": {
        "zh": "《回忆鲁迅先生》单行本出版年；链接为教材所载的节选。",
        "en": "Year of the stand-alone edition of Remembering Lu Xun; link is a textbook excerpt."
      },
      "observation": {
        "zh": "她记下的鲁迅会笑得捏不住烟卷。一次客人谈到电车停驶，鲁迅还请许广平安排汽车并付车钱。回忆保留的是笑声和回家的麻烦，不只是一个人的声望。",
        "en": "In her recollection Lu Xun laughs so hard he cannot hold his cigarette. When guests talk past the last tram, he asks Xu Guangping to arrange and pay for a car. The memory keeps the laughter and the problem of getting home, not just the public reputation."
      },
      "sourceUrl": "https://v1.ykt.cbern.cn/65/document/206240c75072408bb343d0c403696efa/pdf.pdf#page=20",
      "period": "later"
    },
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
      "sourceUrl": "https://www.xuges.com/xdmj/zzr/lxxs/index.htm",
      "period": "later"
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
      "sourceUrl": "https://www.marxists.org/archive/lenin/works/1908/sep/11.htm",
      "period": "lifetime"
    },
    {
      "id": "tolstoy-gandhi",
      "author": {
        "zh": "莫罕达斯·甘地",
        "en": "Mohandas Gandhi"
      },
      "role": {
        "zh": "律师、南非印度人权益运动组织者、托尔斯泰的通信者",
        "en": "Lawyer, organizer for Indian rights in South Africa, and Tolstoy’s correspondent"
      },
      "date": "1909",
      "context": {
        "zh": "为《致一位印度人的信》撰序；英文本于 1909 年 12 月刊于《印度舆论》。链接含编者说明及序文节选。",
        "en": "Writing a preface to A Letter to a Hindoo, published in English in Indian Opinion in December 1909. The link has the editorial note and an excerpt of Gandhi’s preface."
      },
      "observation": {
        "zh": "甘地将托尔斯泰称为自己的思想引路人之一。获准发表后，他说要亲自译成古吉拉特语，也希望其他人把信译成更多印度语言。",
        "en": "Gandhi identifies Tolstoy as one of his guides. With publication permission secured, he plans to translate the letter himself into Gujarati and wants others to translate it into more Indian languages."
      },
      "sourceUrl": "https://www.cambridge.org/core/books/abs/gandhi-hind-swaraj-and-other-writings/preface-to-gandhis-edition-of-the-english-translation-of-leo-tolstoys-letter-to-a-hindoo/9A65D476405E3DAF65DE015F6C3FFFDC",
      "period": "lifetime"
    }
  ],
  "poe": [
    {
      "id": "poe-graham-defense",
      "author": {
        "zh": "乔治·雷克斯·格雷厄姆",
        "en": "George Rex Graham"
      },
      "role": {
        "zh": "《格雷厄姆杂志》出版人、坡的前雇主",
        "en": "Publisher of Graham’s Magazine and Poe’s former employer"
      },
      "date": "1850-03",
      "context": {
        "zh": "在自己的杂志上发表致威利斯的公开信，反驳格里斯沃尔德对坡的描写。",
        "en": "An open letter to Willis in his magazine, contesting Griswold’s portrait of Poe."
      },
      "observation": {
        "zh": "格雷厄姆记得任编辑时的坡为家人的生活操心，也把他的拮据放在一个很难靠写作谋生的出版市场里看。这是前雇主公开辩护时写下的观察。",
        "en": "Graham remembers Poe looking after his household while working as an editor, and places his financial distress in a publishing market where making a living was difficult. It is the former employer’s account in an explicit defense."
      },
      "sourceUrl": "https://www.gutenberg.org/files/57734/57734-h/57734-h.htm",
      "period": "later"
    },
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
      "sourceUrl": "https://fr.wikisource.org/wiki/Edgar_Poe,_sa_vie_et_ses_%C5%93uvres",
      "period": "later"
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
      "sourceUrl": "https://biblioteca.inci.gov.co/handle/inci/8063",
      "period": "lifetime"
    },
    {
      "id": "marquez-rabassa",
      "author": {
        "zh": "格雷戈里·拉巴萨",
        "en": "Gregory Rabassa"
      },
      "role": {
        "zh": "《百年孤独》《族长的秋天》的英语译者",
        "en": "English translator of One Hundred Years of Solitude and The Autumn of the Patriarch"
      },
      "date": "2006-12-30",
      "context": {
        "zh": "在《特拉华拉丁美洲研究评论》刊出的凯文·布朗访谈中谈自己的翻译与阅读。",
        "en": "Discussing his reading and translation in Kevin Brown’s interview for the Delaware Review of Latin American Studies."
      },
      "observation": {
        "zh": "他有时更喜欢《族长的秋天》，因为觉得那一本尝试了更多写法。这位译者没有把《百年孤独》的知名度当成作品排序的理由。",
        "en": "He sometimes prefers The Autumn of the Patriarch because he thinks it attempts more. Its translator does not take the fame of One Hundred Years of Solitude as a reason to rank it first."
      },
      "sourceUrl": "https://udspace.udel.edu/server/api/core/bitstreams/9aa05579-5bd8-47eb-8a6c-6451a977e07a/content#page=4",
      "period": "lifetime"
    }
  ],
  "mishima": [
    {
      "id": "keene-theatre",
      "date": "2008",
      "author": {
        "zh": "唐纳德·基恩",
        "en": "Donald Keene"
      },
      "role": {
        "zh": "朋友与译者",
        "en": "Friend and translator"
      },
      "context": {
        "zh": "《Chronicles of My Life》回忆录章节预览。",
        "en": "Memoir chapter preview from Chronicles of My Life."
      },
      "observation": {
        "zh": "他记得戏剧在两人的友谊里越来越重要。把三岛带给另一群读者，首先是两人共同做过的工作。",
        "en": "He recalls that theater became increasingly important to their friendship. Bringing Mishima to another readership was part of their shared work."
      },
      "sourceUrl": "https://www.jstor.org/stable/10.7312/keen14440",
      "period": "later"
    },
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
      "sourceUrl": "https://www.nybooks.com/articles/2019/05/23/yukio-mishima-night-blood-death/",
      "period": "later"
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
      "sourceUrl": "https://www.gutenberg.org/files/33689/33689-h/33689-h.htm",
      "period": "lifetime"
    },
    {
      "id": "harris",
      "date": "1916",
      "author": {
        "zh": "弗兰克·哈里斯",
        "en": "Frank Harris"
      },
      "role": {
        "zh": "同时代编辑与熟人",
        "en": "Contemporary editor and acquaintance"
      },
      "context": {
        "zh": "回忆录第二卷；有个人立场的回顾。",
        "en": "Second memoir volume; a personal retrospective."
      },
      "observation": {
        "zh": "哈里斯从自己刊登《社会主义下人的灵魂》的编辑经历谈起，把常以机锋闻名的王尔德也当作提出社会主张的随笔家。",
        "en": "Harris recalls publishing The Soul of Man under Socialism, making room for the epigrammatist as an essayist advancing a social proposition."
      },
      "sourceUrl": "https://www.gutenberg.org/files/16895/16895-h/16895-h.htm",
      "period": "later"
    }
  ],
  "austen": [
    {
      "id": "guiton",
      "date": "1816",
      "author": {
        "zh": "吉顿夫人",
        "en": "Mrs. Guiton"
      },
      "role": {
        "zh": "同时代读者；意见由奥斯汀记录",
        "en": "Contemporary reader whose response Austen recorded"
      },
      "context": {
        "zh": "私人反馈，不是独立刊行的书评。",
        "en": "A private response, not a standalone published review."
      },
      "observation": {
        "zh": "司各特为《爱玛》的日常质感叫好；吉顿夫人却觉得女主人公太像日常人，因此不够有趣。",
        "en": "Where Scott admired the everyday texture of Emma, Mrs. Guiton found the heroine too natural to be interesting."
      },
      "sourceUrl": "https://www.themorgan.org/exhibitions/online/jane-austen/9",
      "period": "lifetime"
    },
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
      "sourceUrl": "https://bookmarks.reviews/sir-walter-scotts-1815-review-of-jane-austens-emma/",
      "period": "lifetime"
    }
  ],
  "calvino": [
    {
      "id": "vidal",
      "date": "1985-11-21",
      "author": {
        "zh": "戈尔·维达尔",
        "en": "Gore Vidal"
      },
      "role": {
        "zh": "曾与卡尔维诺交谈的小说家",
        "en": "Novelist who spoke with Calvino"
      },
      "context": {
        "zh": "《纽约书评》纪念文中的个人回忆。",
        "en": "Personal recollection in an NYRB remembrance."
      },
      "observation": {
        "zh": "他记得卡尔维诺读英语轻松、说起来却犹豫，仍打算用英语做哈佛演讲。这与卡尔维诺自己写过的外语演讲焦虑相照。",
        "en": "He remembers Calvino reading English easily but speaking it hesitantly, yet planning to lecture at Harvard in English. It echoes Calvino’s own account of lecturing in another language."
      },
      "sourceUrl": "https://www.nybooks.com/articles/1985/11/21/on-italo-calvino/",
      "period": "same-year"
    },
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
      "sourceUrl": "https://www.nybooks.com/articles/1988/09/29/a-masters-legacy/",
      "period": "later"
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
      "sourceUrl": "https://www.nybooks.com/articles/2006/11/16/chinese-shadows/",
      "period": "later"
    },
    {
      "id": "kingsbury",
      "date": "2016-05-27",
      "author": {
        "zh": "凯伦·金斯伯里",
        "en": "Karen S. Kingsbury"
      },
      "role": {
        "zh": "张爱玲作品的英译者",
        "en": "English translator of Chang’s work"
      },
      "context": {
        "zh": "《北京周报》访谈，非相识证词。",
        "en": "Beijing Review interview, not testimony of personal acquaintance."
      },
      "observation": {
        "zh": "她的张爱玲英译从《封锁》开始，后来收入选集。对一些英语读者而言，作家的入口是一辆被迫停下的电车，而不是传记。",
        "en": "Her Chang translations began with Sealed Off, later included in the collection. For some English readers the way into Chang was a stalled tram rather than a biography."
      },
      "sourceUrl": "https://www.bjreview.com/Lifestyle/201605/t20160527_800057972.html",
      "period": "later"
    }
  ]
};
