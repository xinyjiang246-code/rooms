import type { Localized } from '../../../shared/portrait-reading';

// Editorial cross-readings: displayed to the reader, never included in prompts.
export const portraitConnections: Readonly<Partial<Record<string, Localized>>> = {
  "kant": {
    "zh": "康德在黑屋里要靠自己已有的左右感；赫尔德出了教室，也得靠自己的笔记重新辨方向。两处谈的不是同一件事，但放在一起，『独立思考』就不像一句抽象口号，而像一次别人不能替你完成的定位。",
    "en": "Kant’s dark room requires his own sense of left and right; Herder leaves the classroom and has to find his bearings in the notes himself. Read together, independent thinking looks less like a slogan than work nobody else can do for you."
  },
  "hegel": {
    "zh": "在《谁在抽象思维？》里，黑格尔不信一个标签能说完一个人；在茶桌上，歌德反过来不肯让辨证的本事自动等同于辨出真假。这两处都值得保留：方法能拨开成见，也得有人问它会不会变成技巧。",
    "en": "In Who Thinks Abstractly? Hegel will not allow a label to exhaust a person. At tea, Goethe refuses to equate skill with dialectic with finding the truth. The method can open up a judgment; someone can still ask what happens when it becomes a technique."
  },
  "schopenhauer": {
    "zh": "豪猪寓言没有给人一个离群的答案，噪声短文也不喜欢别人硬闯进自己的注意力。再看托尔斯泰在信里因读他而欣喜，会发现距离可以挡住打扰，也可以让两个人隔着一本书发生联系。",
    "en": "The porcupines are not simply told to leave one another; On Noise resists intrusion into another person's attention. Tolstoy’s delight adds a third possibility: two people can make contact, at a distance, through a book."
  },
  "nietzsche": {
    "zh": "《朝霞》序言要求慢读，致奥弗贝克的明信片却写下认出斯宾诺莎时一瞬间的兴奋。萨洛梅还从另一条关系追踪他对瓦格纳的敬仰怎样变化。慢读并不排斥突然的发现，兴奋也不是永久宣誓。",
    "en": "Daybreak asks for slow reading, while the postcard to Overbeck catches a sudden excitement over Spinoza. Salomé tracks another shifting relationship with Wagner. Slow reading does not rule out discovery, and enthusiasm is not a permanent allegiance."
  },
  "husserl": {
    "zh": "写给英伽登的那封信，是一个人把讲稿交给翻译者、等回音的时刻；几十年后，收信人写文章不同意他的方法推到了哪里。两次交稿不是同一种关系：共同做事并没有让他们必然得出同一个哲学。",
    "en": "In one letter Husserl hands a draft to someone else and waits on translation. Decades later its recipient disputes where Husserl took the method. The working relationship did not require them to arrive at the same philosophy."
  },
  "benjamin": {
    "zh": "一册旧书的来路像凉廊的声响，都是记忆的入口；阿多诺提醒，入口还不等于历史解释。",
    "en": "A used book's provenance and a loggia's sounds both open memory; Adorno's objection asks what would turn such a detail into a historical explanation."
  },
  "sartre": {
    "zh": "咖啡馆侍者努力与角色合一，拒奖声明里的作家则拒绝被名号说尽；奖若能为集体争取的自由作证，他又愿意另作判断。",
    "en": "The café waiter strains to coincide with a role; the Nobel statement refuses to let an honor exhaust the writer, yet allows that honoring a collective cause could change the choice."
  },
  "beauvoir": {
    "zh": "《第二性》问谁被当成默认的人；343人宣言让被视作个人例外的人一同开口。冒险家一章则提醒，集体行动也得让别人保有拒绝和改写的自由。",
    "en": "The Second Sex asks who counts as the default; the Manifesto lets supposed exceptions speak together. The adventurer chapter keeps the additional question open: can others still refuse or reshape a collective project?"
  },
  "arendt": {
    "zh": "《我们难民》里换称呼不能换回失去的世界；《人的境况》里与人一起开始才可能改变世界。埃里森追问，谁从来不能把风险留在门外？",
    "en": "In We Refugees, a new label does not restore a lost world; The Human Condition asks how people can begin again together. Ellison adds the harder question: who can never leave risk at the door?"
  },
  "foucault": {
    "zh": "全景敞视解释人如何因不知何时被看而自我约束；直言讲的是知道说话有风险还选择开口。两者让《主体与权力》的‘还有什么行动可做’具体起来。",
    "en": "Panopticism shows self-restraint under uncertain observation; parrhesia concerns choosing to speak despite known risk. Together they specify the question from The Subject and Power: what action remains possible?"
  },
  "sontag": {
    "zh": "《反对阐释》要读者先看形式；《观看战争》又指出，形式从来不是独自站在那儿，一行说明就能改变谁成了照片里的「我们」。莱博维茨的回忆把这个问题拉到亲密关系里：能拍到，不等于能替照片中的人决定怎样被看。",
    "en": "Against Interpretation asks us to notice form first; Looking at War shows that form never reaches us alone, and that a caption can change who counts as ‘we.’ Leibovitz brings that problem into intimacy: being able to take a photograph is not the same as deciding for its subject how it will be seen."
  },
  "dostoevsky": {
    "zh": "《白夜》的梦想家收到一封使他失望的信，并未因此否认那几夜的价值；地下室人却把不肯服从别人替他算好的幸福，当成自由的证明。与1854年那封仍容得下怀疑的信并读，三份材料分别让人看见人怎样在没法说服自己的时候作决定。",
    "en": "The dreamer of White Nights receives a disappointing letter without disowning the nights he valued. The underground man makes refusing calculated happiness a proof of freedom. Alongside the 1854 letter that leaves room for doubt, these texts show three ways to choose when conviction remains out of reach."
  },
  "camus": {
    "zh": "桑塔格问的是道德判断在政治上能不能落地；卡萨雷斯写的却是一个角色如何从稿纸走到排练场。再读加缪给老师的信，同一个人不只是在公论里持立场，也在具体关系里承认自己从别人手里接到了什么。",
    "en": "Sontag asks whether moral judgment can bear political consequences; Casarès is concerned with how a role gets from paper to rehearsal. His letter to Germain brings in another scale: someone in a specific relationship noticing what he was given."
  },
  "kafka": {
    "zh": "布罗德记得《审判》读到一半一屋子人都在笑；耶森斯卡记住的是敏感的友人和很不温和的小说。把这些放到《饥饿艺术家》观众的反复里，可以同时听见黑色的笑和注意力撤走以后留下的冷。",
    "en": "Brod recalls a room laughing at The Trial; Jesenská recalls a gentle friend and books that were not gentle. Put both beside the restless audience of A Hunger Artist and you can hear the black comedy as well as what remains when people stop looking."
  },
  "hemingway": {
    "zh": "尼克收拾营地，却暂不走进沼泽，是「冰山」那条原则的一次小说实践。写给菲茨杰拉德时，海明威又要求虚构得从知道的地方出发；菲茨杰拉德回信把疑问倒回来：知道现实里的原型，会不会反而干扰读小说？",
    "en": "Nick attends to camp and leaves the swamp for later, putting the iceberg principle to work in fiction. Hemingway’s letter asks invention to begin in knowledge; Fitzgerald turns the question around: can knowing the real models actually interfere with reading the novel?"
  },
  "borges": {
    "zh": "《梅纳尔》让相同的文字因作者和年代而变样；《卡夫卡及其先驱》则让后来的作家改变我们读旧书的顺序。到了《失明》，连读书的渠道都变了：旧语言从眼前的印刷品转到耳里。",
    "en": "Menard lets identical words change with an author and a date; Kafka and His Precursors lets a later writer reorder earlier books. In Blindness even the medium changes, as an old language moves from print before the eyes to sound in the ear."
  },
  "kawabata": {
    "zh": "日记后记说记忆会把祖父越记越美，《雪国》的岛村也能把别人过日子的地方当成短暂停留的风景。诺奖讲演又不肯让《千只鹤》被读成茶道赞歌。就是在最细致写美的地方，也要问美感挡住了什么。",
    "en": "The diary afterword finds that memory has made a grandfather more attractive; Snow Country gives a visitor the power to turn someone else’s home into scenery. The Nobel lecture likewise refuses to make Thousand Cranes a tribute to tea aesthetics. The more finely the beauty is drawn, the more worth asking what it conceals."
  },
  "woolf": {
    "zh": "在《一间自己的房间》里，能关门是一种自由；买铅笔的冬夜，能出门也是。一个让人可以留下来写，一个让熟悉的身份暂时松开。",
    "en": "In A Room of One’s Own, being able to close the door is one freedom. On the evening of the pencil errand, being able to go out is another. One lets you stay and write; the other lets a familiar identity loosen."
  },
  "luxun": {
    "zh": "《呐喊》自序问铁屋里的人要不要叫醒；借易卜生的娜拉，鲁迅又追问，人已经醒来、已经走出门之后，要靠什么过日子。",
    "en": "The Call to Arms preface asks whether to wake the people inside the iron room. Taking up Ibsen’s Nora, Lu Xun asks what a person can live on once she is awake and through the door."
  },
  "tolstoy": {
    "zh": "格拉西姆托住一个人的腿，塞瓦斯托波尔的叙述者领你进一间医院。把两段并读，能看见托尔斯泰怎样把身体的痛苦拉近；也能看见走出门以后，它有多容易被忘掉。",
    "en": "Gerasim holds one man’s legs; the Sevastopol narrator brings you into a hospital. Read together, they show how Tolstoy brings bodily suffering close and how quickly it can recede once you step outside."
  },
  "poe": {
    "zh": "《乌鸦》的回答始终一样，提问却越来越重；咖啡馆窗外的老人被看了一整夜，也没有被看懂。坡能把读者的注意力安排得很精确，又不必给那份注意力一个谜底。",
    "en": "In The Raven the answer stays the same while the questions grow heavier. The old man outside the café is watched all night without becoming legible. Poe can direct a reader’s attention precisely without rewarding it with a solution."
  },
  "marquez": {
    "zh": "他回忆卡夫卡《变形记》的开头让他知道小说可以这么写；真正写到有人升天时，他却需要晾晒的床单。一个让他敢写不可能的事，一个让读者摸得到它。",
    "en": "He remembered the opening of Kafka’s Metamorphosis showing him what fiction was allowed to do. When he wrote an ascension of his own, he needed drying sheets. One gave him permission to write the impossible; the other gave the reader something to touch."
  },
  "mishima": {
    "zh": "《假面的告白》怀疑童年记忆是否真属于自己；《金阁寺》则让父亲讲述的建筑先于亲眼所见。两个叙述者都不是从一张白纸开始看。",
    "en": "Confessions of a Mask doubts whether an early memory belongs to its narrator. The Golden Pavilion reaches its narrator through his father's account before he sees it. Neither begins with a blank slate."
  },
  "wilde": {
    "zh": "《道林·格雷》的序把注意力还给写法；《谎言的衰落》把问题推到街上：我们觉得伦敦雾值得看，或许也是艺术教的。",
    "en": "Dorian Gray’s preface restores attention to form. The Decay of Lying takes the question outdoors: perhaps art taught us that London fog is worth seeing."
  },
  "austen": {
    "zh": "她给侄子写信时说自己在象牙小片上落笔；博克斯山的野餐就是一块小小的画面，一次玩笑便改变了谁能自在说话。",
    "en": "The miniature in her letter to her nephew comes to life at Box Hill: one joke in a small scene changes who can speak freely."
  },
  "calvino": {
    "zh": "他写外语演讲时，担心想的、说的和别人听见的不一致；《看不见的城市》让迪奥米拉有一份准确可数的清单，却不让每个人从那里带走同一段记忆。",
    "en": "He worries that what he thinks, says and is heard saying in a lecture may differ. Diomira is just as precise on paper without sending every visitor home with the same memory."
  },
  "zhangailing": {
    "zh": "《倾城之恋》把婚事和城市失守写在一起；《赤地之恋》里，恋人连一句话能否说出口都受公共气氛左右。大事不只在故事外面，也在两个人的谈话里。",
    "en": "Love in a Fallen City puts a marriage beside a city's fall. In Naked Earth, public pressure shapes what two lovers can say. History is not only outside the room; it enters the conversation."
  }
};
