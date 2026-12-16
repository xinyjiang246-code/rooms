// Who is already in the room while the page opens. Each seat pairs a portrait
// with a line the person is in the middle of — stage business, or a quotation
// in their own words set in 「」 / curly quotes and signed with the name.
// Quotations are only used where the wording can be checked against a source;
// nothing is invented speech. The order is fixed, the starting seat is random,
// so a reload does not always open with the same person.
//
// Sources for the quotations:
//   鲁迅「墙外有两株树……」——《秋夜》，《野草》（1927）
//   鲁迅「其实地上本没有路……」——《故乡》（1921）
//   王尔德「I can resist everything except temptation」——Lady Windermere's Fan, Act I (1892)
//   王尔德「We are all in the gutter……」——Lady Windermere's Fan, Act III (1892)
//   卡夫卡「Ein Käfig ging einen Vogel suchen」——《蓝色笔记本》第 16 则（1917–1919）
//   尼采「Ohne Musik wäre das Leben ein Irrtum」——《偶像的黄昏》「箴言与箭」33（1889）
//   博尔赫斯「Paraíso… biblioteca」——《关于天赐的诗》（1960）
//   黑格尔「密涅瓦的猫头鹰……」——《法哲学原理》序（1821）
//   叔本华「人生在痛苦和无聊之间……」——《附录与补遗》（1851）
//   福柯「哪里有权力，哪里就有抵抗」——《性史》第一卷（1976）
//   爱伦·坡「All that we see or seem……」——《梦中之梦》（1849）
//   马尔克斯「世界新生伊始……」——《百年孤独》（1967）
//   简·奥斯丁「凡是有钱的单身汉……」——《傲慢与偏见》（1813）
//   卡尔维诺「城市就像梦境……」——《看不见的城市》（1972）
//   海明威「你只需要写下一句真话」——《流动的盛宴》（1964）
//   加缪「应当想象西西弗是幸福的」——《西西弗神话》（1942）
//   萨特「他人即地狱」——《禁闭》（1944）
//   托尔斯泰「幸福的家庭都是相似的……」——《安娜·卡列尼娜》（1878）
//   波伏娃「女人不是天生的……」——《第二性》（1949）
//   川端康成「穿过县界长长的隧道……」——《雪国》（1948）
//   伍尔夫「一个女人如果要写小说……」——《一间自己的房间》（1929）
//   本雅明「任何文明的记录……」——《历史哲学论纲》（1940）

type Seat = { id: string; line: string };

export const LOADER_SEATS: Record<'zh' | 'en', Seat[]> = {
  zh: [
    { id: 'kant', line: '康德正在出门散步。时间不能改。' },
    { id: 'hegel', line: '黑格尔：「密涅瓦的猫头鹰要到黄昏才起飞。」' },
    { id: 'schopenhauer', line: '叔本华：「人生在痛苦和无聊之间，像钟摆一样来回摆动。」' },
    { id: 'nietzsche', line: '尼采：「没有音乐，生活就是一场错误。」' },
    { id: 'husserl', line: '胡塞尔把世界放进括号里，先不急着下判断。' },
    { id: 'benjamin', line: '本雅明在给一本书包牛皮纸。' },
    { id: 'sartre', line: '萨特把门关上了，又打开了。' },
    { id: 'beauvoir', line: '波伏娃：「女人不是天生的，而是后天形成的。」' },
    { id: 'arendt', line: '阿伦特把「平庸」两个字圈了两遍。' },
    { id: 'foucault', line: '福柯：「哪里有权力，哪里就有抵抗。」' },
    { id: 'sontag', line: '桑塔格在给一张照片写说明，写了又划掉。' },
    { id: 'dostoevsky', line: '陀思妥耶夫斯基把稿纸揉成一团，又展开。' },
    { id: 'camus', line: '加缪：「应当想象西西弗是幸福的。」' },
    { id: 'kafka', line: '卡夫卡：「一只笼子在寻找一只鸟。」' },
    { id: 'hemingway', line: '海明威：「你只需要写下一句真话。」' },
    { id: 'borges', line: '博尔赫斯闭着眼，正在画迷宫。' },
    { id: 'kawabata', line: '川端康成：「穿过县界长长的隧道，便是雪国。」' },
    { id: 'woolf', line: '伍尔夫要一间自己的房间，正在找钥匙。' },
    { id: 'luxun', line: '鲁迅：「墙外有两株树，一株是枣树，还有一株也是枣树。」' },
    { id: 'tolstoy', line: '托尔斯泰：「幸福的家庭都是相似的，不幸的家庭各有各的不幸。」' },
    { id: 'poe', line: '爱伦·坡：「我们所看到或似乎看到的一切，都不过是梦中之梦。」' },
    { id: 'marquez', line: '马尔克斯：「世界新生伊始，许多事物还没有名字，提到的时候尚需用手指指点点。」' },
    { id: 'mishima', line: '三岛由纪夫把袖口折得一丝不苟。' },
    { id: 'wilde', line: '王尔德：「我们都生活在阴沟里，但仍有人仰望星空。」' },
    { id: 'austen', line: '简·奥斯丁：「凡是有钱的单身汉，总想娶位太太，这已经成了一条举世公认的真理。」' },
    { id: 'calvino', line: '卡尔维诺：「城市就像梦境，是希望与畏惧建成的。」' },
    { id: 'zhangailing', line: '张爱玲在挑旗袍的颜色。' },
    { id: 'nietzsche', line: '尼采在给一支铅笔削尖。' },
    { id: 'kafka', line: '卡夫卡在退掉一间旅馆房间。' },
    { id: 'borges', line: '博尔赫斯在数书架上的书，数到一半忘了。' },
    { id: 'camus', line: '加缪先把烟点上，再谈荒谬。' },
    { id: 'woolf', line: '伍尔夫：「一个女人如果要写小说，必须有钱和一间自己的房间。」' },
    { id: 'luxun', line: '鲁迅：「其实地上本没有路，走的人多了，也便成了路。」' },
    { id: 'zhangailing', line: '张爱玲在给旗袍换一颗扣子。' },
    { id: 'tolstoy', line: '托尔斯泰的胡子挡住了门口。' },
    { id: 'hemingway', line: '海明威的字数还差两百。' },
    { id: 'kawabata', line: '川端康成在等第一场雪。' },
    { id: 'sartre', line: '萨特：「他人即地狱。」' },
    { id: 'wilde', line: '王尔德：「我什么都能抵抗，除了诱惑。」' },
    { id: 'hegel', line: '黑格尔在给椅子编号。' },
    { id: 'benjamin', line: '本雅明：「任何文明的记录，同时都是野蛮的记录。」' },
    { id: 'poe', line: '爱伦·坡在等一扇窗被敲响。' },
  ],
  en: [
    { id: 'kant', line: 'Kant is out on his walk. The schedule holds.' },
    { id: 'hegel', line: 'Hegel: “The owl of Minerva spreads its wings only with the falling of dusk.”' },
    { id: 'schopenhauer', line: 'Schopenhauer: “Life swings like a pendulum between pain and boredom.”' },
    { id: 'nietzsche', line: 'Nietzsche: “Without music, life would be a mistake.”' },
    { id: 'husserl', line: 'Husserl puts the world in brackets and waits.' },
    { id: 'benjamin', line: 'Benjamin is wrapping a book in brown paper.' },
    { id: 'sartre', line: 'Sartre shut the door. Then opened it.' },
    { id: 'beauvoir', line: 'Beauvoir: “One is not born, but rather becomes, a woman.”' },
    { id: 'arendt', line: 'Arendt circles the word ‘banal’ twice.' },
    { id: 'foucault', line: 'Foucault: “Where there is power, there is resistance.”' },
    { id: 'sontag', line: 'Sontag writes a caption, then crosses it out.' },
    { id: 'dostoevsky', line: 'Dostoevsky crumples the page, then smooths it again.' },
    { id: 'camus', line: 'Camus: “One must imagine Sisyphus happy.”' },
    { id: 'kafka', line: 'Kafka: “A cage went in search of a bird.”' },
    { id: 'hemingway', line: 'Hemingway: “All you have to do is write one true sentence.”' },
    { id: 'borges', line: 'Borges, eyes closed, is drawing the maze.' },
    { id: 'kawabata', line: 'Kawabata: “The train came out of the long tunnel into the snow country.”' },
    { id: 'woolf', line: 'Woolf needs a room of her own. She is looking for the key.' },
    { id: 'luxun', line: 'Lu Xun: “Beyond my back wall stand two trees: one is a date tree, the other is also a date tree.”' },
    { id: 'tolstoy', line: 'Tolstoy: “All happy families are alike; each unhappy family is unhappy in its own way.”' },
    { id: 'poe', line: 'Poe: “All that we see or seem is but a dream within a dream.”' },
    { id: 'marquez', line: 'Márquez: “The world was so recent that many things lacked names.”' },
    { id: 'mishima', line: 'Mishima folds his cuffs until the line is exact.' },
    { id: 'wilde', line: 'Wilde: “We are all in the gutter, but some of us are looking at the stars.”' },
    { id: 'austen', line: 'Austen: “It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.”' },
    { id: 'calvino', line: 'Calvino: “Cities, like dreams, are made of desires and fears.”' },
    { id: 'zhangailing', line: 'Eileen Chang is choosing a qipao.' },
    { id: 'nietzsche', line: 'Nietzsche is sharpening a pencil.' },
    { id: 'kafka', line: 'Kafka is returning a hotel key.' },
    { id: 'borges', line: 'Borges counts the books on the shelf and loses the count.' },
    { id: 'camus', line: 'Camus lights a cigarette first, then the absurd.' },
    { id: 'woolf', line: 'Woolf: “A woman must have money and a room of her own if she is to write fiction.”' },
    { id: 'luxun', line: 'Lu Xun: “Actually there was no road on the earth to begin with; a road is made where many people walk.”' },
    { id: 'zhangailing', line: 'Eileen Chang is changing a button on a qipao.' },
    { id: 'tolstoy', line: 'Tolstoy’s beard is blocking the door.' },
    { id: 'hemingway', line: 'Hemingway is two hundred words short.' },
    { id: 'kawabata', line: 'Kawabata is waiting for the first snow.' },
    { id: 'sartre', line: 'Sartre: “Hell is other people.”' },
    { id: 'wilde', line: 'Wilde: “I can resist everything except temptation.”' },
    { id: 'hegel', line: 'Hegel is numbering the chairs.' },
    { id: 'benjamin', line: 'Benjamin: “There is no document of civilization which is not at the same time a document of barbarism.”' },
    { id: 'poe', line: 'Poe is waiting for a knock at the window.' },
  ],
};
