# 人物卡：27 张

每张卡只做三件事：名字与生卒、一句原文、一句出处。页面上按界面语言排：原文（若既不是中文也不是英文）在最上，然后界面语言，不再出第三种语言；语言名不显示。母语是中文或英文的人，只显示页面语言，不另出原文行。

译文都是本站自译，不冒充出版译本。引文进库前按原文核对；下面每张都标了作品和篇/节。

存储字段：`native`、`zh`、`en`、`sourceZh`、`sourceEn`、`kind`。文档按 原文 → 中文 → English 记录；页面渲染时取 原文 + 界面语言（中英母语只取页面语言）。

这份文档是审校稿；`server/src/cards.ts` 由它生成，改一处要两边对。

文档里的“原文 / 中文 / English”只是字段名，不进页面；页面只显示引文和出处，也不显示语言名。

英文母语条目在文档里英文在前，是为了记原文；中文界面只显示中文，英文界面只显示英文。中文母语条目同理。

---

## 一、哲学家

### 1. 康德 Immanuel Kant（1724–1804）

- 类型：论点
- 原文：„Ich mußte also das Wissen aufheben, um zum Glauben Platz zu bekommen.“
- 中文：「我不得不悬置知识，以便为信仰腾出位置。」
- English: “I had to deny knowledge in order to make room for faith.”
- 出处：《纯粹理性批判》第二版序言，B xxx / *Critique of Pure Reason*, B xxx (1787)

### 2. 黑格尔 G. W. F. Hegel（1770–1831）

- 类型：论点
- 原文：„Was vernünftig ist, das ist wirklich; und was wirklich ist, das ist vernünftig.“
- 中文：「凡是合乎理性的，都是现实的；凡是现实的，都是合乎理性的。」
- English: “What is rational is real; and what is real is rational.”
- 出处：《法哲学原理》序言 / *Elements of the Philosophy of Right*, Preface (1821)

### 3. 叔本华 Arthur Schopenhauer（1788–1860）

- 类型：论点
- 原文：„Die Welt ist meine Vorstellung.“
- 中文：「世界是我的表象。」
- English: “The world is my representation.”
- 出处：《作为意志和表象的世界》开篇 / *The World as Will and Representation*, opening (1819)

### 4. 尼采 Friedrich Nietzsche（1844–1900）

- 类型：自述
- 原文：„Ich bin kein Mensch, ich bin Dynamit.“
- 中文：「我不是人，我是炸药。」
- English: “I am not a man, I am dynamite.”
- 出处：《瞧，这个人》「为什么我是命运」§1 / *Ecce Homo*, “Why I Am a Destiny,” §1 (1888; published 1908)

### 5. 胡塞尔 Edmund Husserl（1859–1938）

- 类型：口号
- 原文：„Zu den Sachen selbst!“
- 中文：「回到事情本身！」
- English: “To the things themselves!”
- 出处：《逻辑研究》 / *Logical Investigations* (1900–1901)

### 6. 本雅明 Walter Benjamin（1892–1940）

- 类型：论点
- 原文：„Es gibt kein Dokument der Kultur, das nicht zugleich ein Dokument der Barbarei ist.“
- 中文：「没有一份文明的文献，不同时也是一份野蛮的文献。」
- English: “There is no document of civilization which is not at the same time a document of barbarism.”
- 出处：《历史哲学论纲》第七条 / “On the Concept of History,” Thesis VII (1940)

### 7. 萨特 Jean-Paul Sartre（1905–1980）

- 类型：论点
- 原文：« L’homme est condamné à être libre. »
- 中文：「人是被判处自由的。」
- English: “Man is condemned to be free.”
- 出处：《存在主义是一种人道主义》 / *Existentialism Is a Humanism* (1946)

### 8. 波伏瓦 Simone de Beauvoir（1908–1986）

- 类型：论点
- 原文：« On ne naît pas femme : on le devient. »
- 中文：「女人不是生来就是女人，而是变成女人的。」
- English: “One is not born, but rather becomes, a woman.”
- 出处：《第二性》第二卷开篇 / *The Second Sex*, Book II, opening (1949)

### 9. 阿伦特 Hannah Arendt（1906–1975）

- 类型：论点
- English（原文）：No one has ever doubted that truth and politics are on rather bad terms with each other, and no one, as far as I know, has ever counted truthfulness among the political virtues.
- 中文：「从来没有人怀疑过，真理和政治相处得相当不睦；据我所知，也从没有人把诚实算作一种政治美德。」
- 出处：〈真理与政治〉开篇 / “Truth and Politics,” opening (1967)

> 这句她本来就用英文写，所以没有德文行。

### 10. 福柯 Michel Foucault（1926–1984）

- 类型：论点
- 原文：« Là où il y a pouvoir, il y a résistance. »
- 中文：「哪里有权力，哪里就有抵抗。」
- English: “Where there is power, there is resistance.”
- 出处：《性史》第一卷，第 125 页 / *The History of Sexuality*, Vol. 1, p. 125 (1976)

### 11. 桑塔格 Susan Sontag（1933–2004）

- 类型：论点
- English（原文）：In place of a hermeneutics we need an erotics of art.
- 中文：「我们需要一种艺术的情欲学，来代替阐释学。」
- 出处：《反对阐释》末句 / *Against Interpretation*, closing line (1964)

---

## 二、作家（第一批）

### 12. 陀思妥耶夫斯基 Fyodor Dostoevsky（1821–1881）

- 类型：作品首句
- 原文：« Я человек больной... Я злой человек. Непривлекательный я человек. »
- 中文：「我是一个有病的人……我是一个心怀恶意的人。我是个不招人喜欢的人。」
- English: “I am a sick man... I am a spiteful man. I am an unattractive man.”
- 出处：《地下室手记》开篇 / *Notes from Underground*, opening (1864)

### 13. 加缪 Albert Camus（1913–1960）

- 类型：作品首句
- 原文：« Aujourd’hui, maman est morte. »
- 中文：「今天，妈妈死了。」
- English: “Mother died today.”
- 出处：《局外人》开篇 / *The Stranger*, opening (1942)

### 14. 卡夫卡 Franz Kafka（1883–1924）

- 类型：作品首句
- 原文：„Als Gregor Samsa eines Morgens aus unruhigen Träumen erwachte, fand er sich in seinem Bett zu einem ungeheuren Ungeziefer verwandelt.“
- 中文：「一天早晨，格里高尔·萨姆沙从不安的睡梦中醒来，发现自己躺在床上变成了一只巨大的甲虫。」
- English: “As Gregor Samsa awoke one morning from uneasy dreams he found himself transformed in his bed into a gigantic insect.”
- 出处：《变形记》开篇 / *The Metamorphosis*, opening (1915)

### 15. 海明威 Ernest Hemingway（1899–1961）

- 类型：作品句
- English（原文）：The world breaks everyone and afterward many are strong at the broken places.
- 中文：「世界击倒每一个人，之后，许多人在破碎处变得更强。」
- 出处：《永别了，武器》 / *A Farewell to Arms* (1929)

### 16. 博尔赫斯 Jorge Luis Borges（1899–1986）

- 类型：作品句
- 原文：« Yo, que me figuraba el Paraíso / bajo la especie de una biblioteca. »
- 中文：「我，曾一直设想天堂是图书馆的模样。」
- English: “I, who had always imagined Paradise as a kind of library.”
- 出处：《关于天赐的诗》 / “Poem of the Gifts” (1960)

### 17. 川端康成 Yasunari Kawabata（1899–1972）

- 类型：作品首句
- 原文：「国境の長いトンネルを抜けると雪国であった。」
- 中文：「穿过县界长长的隧道，便是雪国。」
- English: “The train came out of the long tunnel into the snow country.”
- 出处：《雪国》开篇 / *Snow Country*, opening (1948)

### 18. 伍尔夫 Virginia Woolf（1882–1941）

- 类型：论点
- English（原文）：A woman must have money and a room of her own if she is to write fiction.
- 中文：「一个女人如果要写小说，必须有钱和一间自己的房间。」
- 出处：《一间自己的房间》 / *A Room of One’s Own* (1929)

### 19. 鲁迅 Lu Xun（1881–1936）

- 类型：作品句
- 中文（原文）：其实地上本没有路，走的人多了，也便成了路。
- English: “Actually there was no road to begin with; but when many people walk, a path is made.”
- 出处：《故乡》 / “My Old Home” (1921)

---

## 三、作家（第二批）

### 20. 托尔斯泰 Leo Tolstoy（1828–1910）

- 类型：作品首句
- 原文：« Все счастливые семьи похожи друг на друга, каждая несчастливая семья несчастлива по-своему. »
- 中文：「幸福的家庭都是相似的，不幸的家庭各有各的不幸。」
- English: “All happy families are alike; each unhappy family is unhappy in its own way.”
- 出处：《安娜·卡列尼娜》开篇 / *Anna Karenina*, opening (1878)

### 21. 爱伦·坡 Edgar Allan Poe（1809–1849）

- 类型：作品句
- English（原文）：All that we see or seem / Is but a dream within a dream.
- 中文：「我们所见或似乎所见的一切，不过是一场梦中之梦。」
- 出处：《梦中之梦》 / “A Dream Within a Dream” (1849)

### 22. 加西亚·马尔克斯 Gabriel García Márquez（1927–2014）

- 类型：作品首句
- 原文：« Muchos años después, frente al pelotón de fusilamiento, el coronel Aureliano Buendía había de recordar aquella tarde remota en que su padre lo llevó a conocer el hielo. »
- 中文：「许多年之后，面对行刑队，奥雷里亚诺·布恩迪亚上校将会回想起父亲带他去见识冰块的那个遥远的下午。」
- English: “Many years later, as he faced the firing squad, Colonel Aureliano Buendía was to remember that distant afternoon when his father took him to discover ice.”
- 出处：《百年孤独》开篇 / *One Hundred Years of Solitude*, opening (1967)

### 23. 三岛由纪夫 Yukio Mishima（1925–1970）

- 类型：作品首句
- 原文：「永いあひだ、私は自分が生れたときの光景を見たことがあると言ひ張つてゐた。」
- 中文：「很长一段时间，我一口咬定自己看见过出生时的情景。」
- English: “For a long time I claimed to have seen the scene of my birth.”
- 出处：《假面的告白》开篇 / *Confessions of a Mask*, opening (1949)

> 这句按 1949 年初版的旧假名和旧拼写。若改用现代版，需要标“据现代版排印”。

### 24. 王尔德 Oscar Wilde（1854–1900）

- 类型：作品句（剧中人）
- English（原文）：I can resist everything except temptation.
- 中文：「我能抵抗一切，除了诱惑。」
- 出处：《温德米尔夫人的扇子》第一幕 / *Lady Windermere’s Fan*, Act I (1892)

### 25. 简·奥斯丁 Jane Austen（1775–1817）

- 类型：作品首句
- English（原文）：It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife.
- 中文：「凡是有财产的单身汉，总想娶位太太，这已经成了一条举世公认的真理。」
- 出处：《傲慢与偏见》开篇 / *Pride and Prejudice*, opening (1813)

### 26. 卡尔维诺 Italo Calvino（1923–1985）

- 类型：作品句（人物）
- 原文：« Le città come i sogni sono costruite di desideri e di paure, anche se il filo del loro discorso è segreto, le loro regole assurde, le prospettive ingannevoli, e ogni cosa ne nasconde un’altra. »
- 中文：「城市就像梦一样，是用欲望和恐惧建成的，尽管它们的脉络是秘密的，规则是荒诞的，视角是骗人的，每一件事物都藏着另一件事物。」
- English: “Cities, like dreams, are made of desires and fears, even if the thread of their discourse is secret, their rules are absurd, their perspectives deceitful, and everything conceals something else.”
- 出处：《看不见的城市》 / *Invisible Cities* (1972)

### 27. 张爱玲 Eileen Chang（1920–1995）

- 类型：自述
- 中文（原文）：我是一个古怪的女孩，从小被目为天才，除了发展我的天才外别无生存的目标。
- English: “I was an odd girl, looked upon as a genius from childhood, with no aim in life but to develop that genius.”
- 出处：《天才梦》，1940 / “The Dream of Genius,” 1940

---

## 待核对

1. 海明威、博尔赫斯、爱伦·坡、鲁迅、王尔德、卡尔维诺这六张是作品句，不是自述；卡片不把它们当“他本人的话”用。`kind` 已经分开。
2. 胡塞尔这条是现象学的口号，通常只引《逻辑研究》，不硬指某一页；要页码就引 Hua XIX/1, 10 那一处“向着事物本身走回去”。
3. 阿伦特、海明威、伍尔夫、桑塔格、王尔德、奥斯丁、爱伦·坡的原文就是英文，不再另起一行。

## 落地

- 已进 `server/src/cards.ts` 与 `person_card` 表；`/api/people` 每个人带 `card`。
- `/one`、`/table` 进门时显示第一位客人的卡；`/cities` 在无对话时显示第一位客人的卡；有对话后收起。
- “不认识我？”三行不在任何房间/聊天页显示；作家页 `/writers/:personId` 用 `GUIDES` 把它作为“本人说”的三段，下面加“写一句，带进第一间”的入口，跳 `/one/:id` 时把这句话预填进输入框。聊天区只留原文和出处，不夹人物介绍。入口：一对一头部“书房 →”；一桌客和城市同席名单里的名字也可点进同一页。门厅书架入口还没接。
