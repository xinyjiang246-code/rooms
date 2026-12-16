// Short excerpts and names, typeset separately from the linked handwriting records.
// The context belongs to the note, never to the speaker or their conversation history.
type Inscription = {
  text: string;
  lang: string;
  hand: 'pen' | 'fine' | 'ink' | 'brush';
  zh: string;
  en: string;
  source: string;
  archive: string;
};

export const notes: Record<string, Inscription> = {
  beauvoir: {
    text: 'Castor', lang: 'fr', hand: 'pen',
    zh: '波伏瓦在给萨特的一封信末尾，署的是「votre charmant Castor」，意为「你迷人的海狸」。',
    en: 'Beauvoir signed a letter to Sartre “votre charmant Castor,” or “your charming beaver.”',
    source: 'https://www.traces-ecrites.com/document/extraordinaire-lettre-damour-de-simone-de-beauvoir-a-jean-paul-sartre/',
    archive: 'https://commons.wikimedia.org/wiki/File%3ASimone_de_Beauvoir_signature.svg',
  },
  sartre: {
    text: 'mon charmant Castor', lang: 'fr', hand: 'ink',
    zh: '萨特在给波伏瓦的信里写过「mon charmant Castor」，也就是「我迷人的海狸」。',
    en: 'Sartre wrote “mon charmant Castor,” or “my charming beaver,” to Simone de Beauvoir.',
    source: 'https://expositions.bnf.fr/sartre/grand/076.htm',
    archive: 'https://commons.wikimedia.org/wiki/File%3AJean-Paul_Sartre_signature.svg',
  },
  luxun: {
    text: '小白象', lang: 'zh', hand: 'brush',
    zh: '鲁迅给许广平写信，叫她「小刺猬」，自己在信末署「小白象」。',
    en: 'Writing to Xu Guangping, Lu Xun called her “Little Hedgehog” and signed himself “Little White Elephant.”',
    source: 'https://www.qingdaomuseum.cn/exhibition/detail/352',
    archive: 'https://commons.wikimedia.org/wiki/File%3ALu_Xun%27s_Signature.svg',
  },
  zhangailing: {
    text: 'Mae,', lang: 'en', hand: 'fine',
    zh: '张爱玲写信给邝文美，开头会用她的英文名 Mae。她接着写，有些小事，一搁下就觉得不值一说了。',
    en: 'Eileen Chang addressed her friend Kuang Wen-mei as Mae. In one letter she explains how little things stop seeming worth mentioning if left too long.',
    source: 'https://www.crown.com.tw/view.aspx?bc=404017&p=1',
    archive: 'https://www.hkmu.edu.hk/PAO/events/2025/250212_Dr%20Roland%20Soong%20and%20Mrs%20Elaine%20Soong%20Kingman%20Donation%20Ceremony/HKMU%20donation%20ceremony_factsheet_exhibited%20items.pdf#page=3',
  },
  camus: {
    text: 'soli…aire', lang: 'fr', hand: 'pen',
    zh: '《约拿，或工作中的艺术家》结尾，画布上有个辨不清的词。是 solitaire（孤独的），还是 solidaire（与人同在的）？这里特意空出了那个字母。',
    en: 'The last word on the canvas in “Jonas, or the Artist at Work” could be solitaire (solitary) or solidaire (in solidarity). Here the uncertain letter is left open.',
    source: 'https://www.lemonde.fr/archives/article/1966/01/05/camus-le-4-janvier-1960_2703009_1819218.html',
    archive: 'https://commons.wikimedia.org/wiki/File%3AAlbert_Camus_signature.svg',
  },
  kant: {
    text: 'Werther Freund', lang: 'de', hand: 'fine',
    zh: '康德写给马库斯·赫尔茨的第 70 号信以「敬爱的朋友」开头。这里保留了旧拼法 Werther。',
    en: 'Kant opened letter no. 70, addressed to Marcus Herz, with “Esteemed friend.” Werther retains the historical spelling.',
    source: 'https://korpora.org/kant/briefe/70.html',
    archive: 'https://commons.wikimedia.org/wiki/File%3AImmanuel_Kant_signature.svg',
  },
  hegel: {
    text: 'lieber Schelling', lang: 'de', hand: 'ink',
    zh: '黑格尔写信给老同学谢林，一句「亲爱的谢林」嵌在开头的长句里。',
    en: 'Hegel wove “dear Schelling” into the opening sentence of a letter to his former classmate.',
    source: 'https://hegel.net/hegelwerke/Hegel_Werke_Bd19-Brief_von_und_an_Hegel-Teil_1_1887.pdf#page=30',
    archive: 'https://commons.wikimedia.org/wiki/File%3AHegel_Unterschrift.svg',
  },
  schopenhauer: {
    text: 'Atman', lang: 'de', hand: 'ink',
    zh: '叔本华在法兰克福散步时身边常有一只卷毛狗。他唤它 Atman。',
    en: 'Schopenhauer’s companion on his Frankfurt walks was a poodle he called Atman.',
    source: 'https://www.kunst-im-oeffentlichen-raum-frankfurt.de/de/page162.html?id=71',
    archive: 'https://commons.wikimedia.org/wiki/File%3AArthur_Schopenhauer_Signature.svg',
  },
  nietzsche: {
    text: 'Glückstelegramm', lang: 'de', hand: 'pen',
    zh: '尼采收到朋友埃尔温·罗德的电报，回信里用了个兴高采烈的说法，叫它「幸福电报」。',
    en: 'Replying to Erwin Rohde in 1872, Nietzsche called the message he had received a “telegram of happiness.”',
    source: 'https://www.nietzschesource.org/BVN-1872%2C212',
    archive: 'https://commons.wikimedia.org/wiki/File%3AFriedrich_Nietzsche_Signature.svg',
  },
  husserl: {
    text: 'Sachen selbst', lang: 'de', hand: 'pen',
    zh: '胡塞尔在《逻辑研究》中写道，要回到「事情本身」。',
    en: 'In Logical Investigations, Husserl asks us to go back to “the things themselves.”',
    source: 'https://api.pageplace.de/preview/DT0400.9783495990438_A64320715/preview-9783495990438_A64320715.pdf#page=18',
    archive: 'https://commons.wikimedia.org/wiki/File%3AHusserl_signature.svg',
  },
  benjamin: {
    text: 'Detlef Holz', lang: 'de', hand: 'ink',
    zh: '1936 年，本雅明用这个笔名编选并评介了书信集《德国人》。',
    en: 'Benjamin used this pen name for Deutsche Menschen, a collection of letters he selected and introduced in 1936.',
    source: 'https://www.kritiknetz.de/images/stories/texte/walter-benjamin-gesammelte-schriften-vii.pdf#page=515',
    archive: 'https://www.sammlungen.uni-frankfurt.de/objekt/typoskript-berliner-kindheit-um-1900',
  },
  arendt: {
    text: 'Amor mundi', lang: 'la', hand: 'fine',
    zh: '1955 年，阿伦特在给雅斯贝尔斯的信里谈到一个想用的书名。拉丁文 Amor mundi，意为「爱世界」。',
    en: 'In 1955 Arendt told Karl Jaspers about a title she had in mind. Amor mundi is Latin for “love of the world.”',
    source: 'https://www.degruyterbrill.com/de/document/doi/10.1515/9783112251072-003/html',
    archive: 'https://commons.wikimedia.org/wiki/Category%3ASignatures_of_Hannah_Arendt',
  },
  foucault: {
    text: 'Et bravo', lang: 'fr', hand: 'pen',
    zh: '福柯给克洛德·博纳富瓦写信，读完寄来的书，又补上一句「还要为你喝彩」，称赞他把这篇文章列入经典。',
    en: 'Writing to Claude Bonnefoy, Foucault added “And bravo” to applaud his decision to publish the text among the classics.',
    source: 'https://www.lemanuscritfrancais.com/fr/manuscrit/foucault-michel-1826-1984/',
    archive: 'https://commons.wikimedia.org/wiki/File%3AMichel_Foucault_signature.svg',
  },
  sontag: {
    text: 'Dear Borges,', lang: 'en', hand: 'pen',
    zh: '博尔赫斯去世十年后，桑塔格仍以「亲爱的博尔赫斯」为开头，写了一封给他的信。',
    en: 'Ten years after Borges died, Sontag opened a letter to him with these two words.',
    source: 'https://lithub.com/read-susan-sontags-love-letter-to-borges-written-10-years-after-his-death/',
    archive: 'https://www.newyorker.com/books/page-turner/in-the-sontag-archives',
  },
  dostoevsky: {
    text: 'Голубчик мой', lang: 'ru', hand: 'pen',
    zh: '陀思妥耶夫斯基在给妻子安娜的信里写过「Голубчик мой Аня」，亲昵地叫她「我亲爱的安妮娅」。',
    en: 'Dostoevsky wrote “Голубчик мой Аня” to his wife Anna, an affectionate “my darling Anya.”',
    source: 'https://imwerden.de/pdf/dostoevskie_perepiska_1976_text.pdf#page=150',
    archive: 'https://commons.wikimedia.org/wiki/File%3AFyodor_Dostoyevsky_Signature.svg',
  },
  kafka: {
    text: 'Liebe Milena', lang: 'de', hand: 'ink',
    zh: '「亲爱的密伦娜」。卡夫卡在写给密伦娜·耶森斯卡的信里这样称呼她。',
    en: '“Dear Milena” is how Kafka addressed Milena Jesenská in a letter.',
    source: 'https://www.odaha.com/sites/default/files/BriefeAnMilena.pdf#page=96',
    archive: 'https://commons.wikimedia.org/wiki/File%3AFranz_Kafka%27s_signature.svg',
  },
  hemingway: {
    text: 'Papa', lang: 'en', hand: 'pen',
    zh: '海明威在 1945 年 9 月 1 日给玛丽·韦尔什的信里，叫她「Pickle」，落款是「Papa」。',
    en: 'In a letter dated September 1, 1945, Hemingway addressed Mary Welsh as “Pickle” and signed himself “Papa.”',
    source: 'https://www.themorgan.org/literary-historical/385574',
    archive: 'https://commons.wikimedia.org/wiki/File%3AErnest_Hemingway_Signature.svg',
  },
  borges: {
    text: 'Georgie', lang: 'en', hand: 'fine',
    zh: '博尔赫斯的母亲莱昂诺尔在信里提起儿子时，叫他 Georgie。',
    en: 'To his mother Leonor, Jorge Luis Borges was Georgie. She used the name in her letters.',
    source: 'https://www.clarin.com/sociedad/cartas-madre-borges-cuenta-hijo-quedo-ciego_0_BJBxS_gAFl.amp.html',
    archive: 'https://commons.wikimedia.org/wiki/File%3AJorge_Luis_Borges_firma.svg',
  },
  kawabata: {
    text: '雪月花', lang: 'ja', hand: 'brush',
    zh: '川端康成在诺贝尔文学奖演讲里说起「雪月花の時、最も友を思ふ」。见到雪、月、花这样的美景，最想念朋友。',
    en: 'In his Nobel lecture Kawabata recalled how the sight of snow, the moon or flowers brings friends most vividly to mind.',
    source: 'https://chuo-u.repo.nii.ac.jp/record/12698/files/repo-0287-3877_95_12.pdf#page=30',
    archive: 'https://www.tv-tokyo.co.jp/kantei/smp/kaiun_db/otakara/20201215/07.html',
  },
  woolf: {
    text: 'B.', lang: 'en', hand: 'fine',
    zh: '伍尔夫写明信片给姐姐瓦妮莎·贝尔时，有时只署一个 B，取自家里的昵称 Billy Goat。',
    en: 'Woolf sometimes signed postcards to her sister Vanessa Bell with just a B, short for her family nickname Billy Goat.',
    source: 'https://www.theparisreview.org/blog/2025/11/07/postcards-from-virginia-woolf/',
    archive: 'https://commons.wikimedia.org/wiki/File%3AVirginia_Woolf_signature.svg',
  },
  tolstoy: {
    text: 'Соня милая', lang: 'ru', hand: 'pen',
    zh: '「亲爱的索尼娅」。这是托尔斯泰在信里对妻子索菲娅的称呼。',
    en: '“Dear Sonya” was one of the ways Tolstoy addressed his wife Sophia in letters.',
    source: 'https://tolstoy.ru/upload/iblock/0be/83_tom.pdf#page=109',
    archive: 'https://commons.wikimedia.org/wiki/File%3ALeo_Tolstoy_signature.svg',
  },
  poe: {
    text: 'Your own Eddy', lang: 'en', hand: 'fine',
    zh: '1849 年 9 月 10 日，爱伦·坡写给玛丽亚·克莱姆的信，末尾是「你自己的埃迪」。',
    en: 'Poe closed his letter of September 10, 1849 to Maria Clemm with these words.',
    source: 'https://eapoe.org/works/letters/p4909100.htm',
    archive: 'https://commons.wikimedia.org/wiki/File%3AEdgar_Allan_Poe_Signature.svg',
  },
  marquez: {
    text: 'Gabo', lang: 'es', hand: 'pen',
    zh: '朋友们把加夫列尔·加西亚·马尔克斯的长名字叫短了，亲昵地唤他 Gabo 或 Gabito。',
    en: 'Gabriel García Márquez’s friends called him Gabo, or sometimes Gabito.',
    source: 'https://www.fundaciongabo.org/es/institucion/fundador',
    archive: 'https://commons.wikimedia.org/wiki/Category%3ASignatures_of_Gabriel_Garc%C3%ADa_M%C3%A1rquez',
  },
  mishima: {
    text: '小生', lang: 'ja', hand: 'brush',
    zh: '三岛由纪夫写信给川端康成时，用过谦称「小生」，指他自己。',
    en: 'In his correspondence with Yasunari Kawabata, Mishima used shōsei, a modest way of referring to himself.',
    source: 'https://www.shinchosha.co.jp/book/100126/',
    archive: 'https://commons.wikimedia.org/wiki/File%3AYukio_Mishima_signature.svg',
  },
  wilde: {
    text: 'Bosie', lang: 'en', hand: 'ink',
    zh: '王尔德写给阿尔弗雷德·道格拉斯的信里，常用他的小名 Bosie。',
    en: 'Bosie was the familiar name Wilde used for Lord Alfred Douglas in his letters.',
    source: 'https://www.themorgan.org/collection/oscar-wilde/manuscripts-letters/39',
    archive: 'https://commons.wikimedia.org/wiki/File%3AOscar_Wilde_Signature.svg',
  },
  austen: {
    text: 'My dear Cassandra', lang: 'en', hand: 'fine',
    zh: '「我亲爱的卡桑德拉」。简·奥斯丁给姐姐写信，常这样开头。',
    en: 'Jane Austen often opened letters to her older sister Cassandra this way.',
    source: 'https://janeaustens.house/online-exhibition/my-dear-cassandra/',
    archive: 'https://commons.wikimedia.org/wiki/File%3AJane_Austen_signature_from_her_will.svg',
  },
  calvino: {
    text: 'Rilassati.', lang: 'it', hand: 'pen',
    zh: '《如果在冬夜，一个旅人》开篇，卡尔维诺对正要开始读这本书的人说，「放松。」',
    en: 'At the beginning of If on a winter’s night a traveler, Calvino tells the reader settling into the book to relax.',
    source: 'https://www.istitutoeuroarabo.it/DM/il-viaggio-di-kader-abdolah-una-lettura-dantropologo-posizionato/',
    archive: 'https://lombardiarchivi.servizirl.it/groups/UniPV_CentroManoscritti/fonds/46258/units/616901',
  },
};
