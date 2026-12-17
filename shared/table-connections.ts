import type { Localized } from './portrait-reading.ts';

export type TableConnection = Readonly<{
  id: string;
  from: string;
  to: string;
  date: string;
  kind: 'exchange' | 'reading' | 'reception';
  summary: Localized;
  source: string;
}>;

// A directed claim with a source. A missing edge says nothing about whether
// two people met. Only "exchange" rows may inform the fictional table, after
// the chronology check. Reading and later reception are for the reader only.
export const TABLE_CONNECTIONS: readonly TableConnection[] = [
  {
    "id": "camus-answers-editor-sartre",
    "from": "camus",
    "to": "sartre",
    "date": "1952-08",
    "kind": "exchange",
    "summary": {
      "zh": "让松评《反抗者》后，加缪把答辩寄给《现代》主编萨特；写于六月底，八月刊出。",
      "en": "After Jeanson reviewed The Rebel, Camus addressed his response to Sartre as editor of Les Temps modernes. Written at the end of June and published in August."
    },
    "source": "https://www.guichetdusavoir.org/question/voir/24453"
  },
  {
    "id": "sartre-answers-camus",
    "from": "sartre",
    "to": "camus",
    "date": "1952-08",
    "kind": "exchange",
    "summary": {
      "zh": "萨特在同一期回复加缪，把他眼下的政治立场与早年的作品对照。",
      "en": "In the same issue Sartre answered Camus, contrasting his current politics with his earlier writing."
    },
    "source": "https://expositions.bnf.fr/sartre/grand/103.htm"
  },
  {
    "id": "beauvoir-interviews-sartre",
    "from": "beauvoir",
    "to": "sartre",
    "date": "1974",
    "kind": "exchange",
    "summary": {
      "zh": "波伏瓦在罗马和巴黎录下与萨特的谈话。这条只指两人都参与过的谈话。",
      "en": "Beauvoir recorded conversations with Sartre in Rome and Paris. This note concerns the conversations they both took part in, not the later editing."
    },
    "source": "https://www.festival-automne.com/storage/medias/Publish__archive_pdf__FAP_2001_TH_DDP.pdf#page=8"
  },
  {
    "id": "kawabata-letter-mishima",
    "from": "kawabata",
    "to": "mishima",
    "date": "1945-03-08",
    "kind": "exchange",
    "summary": {
      "zh": "川端康成写信感谢三岛赠送早期小说集《繁花似锦的森林》。",
      "en": "Kawabata wrote to thank Mishima for sending his early collection Hanazakari no Mori."
    },
    "source": "https://www.shinchosha.co.jp/book/100126/"
  },
  {
    "id": "mishima-letter-kawabata",
    "from": "mishima",
    "to": "kawabata",
    "date": "1948-03-16",
    "kind": "exchange",
    "summary": {
      "zh": "三岛由纪夫感谢川端近期来信，还提到自己刚买到一本二手《雪国》。",
      "en": "Mishima thanked Kawabata for a recent letter and mentioned finding a secondhand copy of Snow Country."
    },
    "source": "https://www.shinchosha.co.jp/book/100126/"
  },
  {
    "id": "sartre-remembers-camus",
    "from": "sartre",
    "to": "camus",
    "date": "1960-01-07",
    "kind": "reception",
    "summary": {
      "zh": "萨特在加缪去世后写下悼文，把已经与自己决裂的旧友放回法国道德观察者的传统。",
      "en": "In a memorial written after Camus’s death, Sartre places his estranged former friend in the French tradition of moral observers."
    },
    "source": "https://expositions.bnf.fr/sartre/reperes/figures/camus.htm"
  },
  {
    "id": "arendt-reads-benjamin",
    "from": "arendt",
    "to": "benjamin",
    "date": "1968",
    "kind": "reception",
    "summary": {
      "zh": "阿伦特用采珠比喻本雅明带回在时间中改变过的碎片，不是原样恢复整个传统。",
      "en": "Arendt’s pearl-diver image presents Benjamin retrieving transformed fragments rather than restoring an intact tradition."
    },
    "source": "https://www.newyorker.com/magazine/1968/10/19/walter-benjamin"
  },
  {
    "id": "borges-reads-kafka",
    "from": "borges",
    "to": "kafka",
    "date": "1951-08-19",
    "kind": "reading",
    "summary": {
      "zh": "博尔赫斯论卡夫卡如何改变读者看前人作品的方式。这是阅读关系，不是会面。",
      "en": "Borges considers how Kafka changes the way later readers see earlier writers. This is a reading relationship, not an encounter."
    },
    "source": "https://gwern.net/doc/borges/1951-borges-kafkaandhisprecursors.pdf"
  },
  {
    "id": "sontag-reads-camus",
    "from": "sontag",
    "to": "camus",
    "date": "1963-09-26",
    "kind": "reception",
    "summary": {
      "zh": "桑塔格评论加缪的《笔记》，把读者对他人格的爱戴与她对作品的评价分开。",
      "en": "Reviewing Camus’s Notebooks, Sontag separates admiration for him from her assessment of the writing."
    },
    "source": "https://www.nybooks.com/articles/1963/09/26/the-ideal-husband/"
  },
  {
    "id": "luxun-translates-nietzsche",
    "from": "luxun",
    "to": "nietzsche",
    "date": "1920-09-01",
    "kind": "reading",
    "summary": {
      "zh": "鲁迅为自己翻译的《查拉图斯特拉如是说》序言写附记，解释一些难懂的段落。",
      "en": "Lu Xun’s note to his Chinese translation of the Zarathustra prologue explains points he found difficult."
    },
    "source": "https://zh.wikisource.org/zh-hans/《察拉图斯忒拉的序言》译者附记"
  },
  {
    "id": "marquez-reads-kafka",
    "from": "marquez",
    "to": "kafka",
    "date": "1981",
    "kind": "reading",
    "summary": {
      "zh": "马尔克斯后来回忆，大学时读《变形记》的开头，才知道小说可以这样写。1981 是采访刊出年，不是阅读年。",
      "en": "García Márquez recalled discovering from the opening of The Metamorphosis what fiction could do. 1981 is the interview’s publication year, not the date he read it."
    },
    "source": "https://www.theparisreview.org/interviews/3196/the-art-of-fiction-no-69-gabriel-garcia-marquez"
  },
  {
    "id": "marquez-reads-woolf",
    "from": "marquez",
    "to": "woolf",
    "date": "1981",
    "kind": "reading",
    "summary": {
      "zh": "马尔克斯说他从乔伊斯处学到内心独白，后来读到伍尔夫、更喜欢她的用法。这是访谈回顾。",
      "en": "García Márquez recalled learning interior monologue from Joyce before coming to prefer the way Woolf used it."
    },
    "source": "https://www.theparisreview.org/interviews/3196/the-art-of-fiction-no-69-gabriel-garcia-marquez#:~:text=I%20later%20found%20this%20in%20Virginia%20Woolf"
  },
  {
    "id": "hemingway-reads-tolstoy",
    "from": "hemingway",
    "to": "tolstoy",
    "date": "1935",
    "kind": "reading",
    "summary": {
      "zh": "海明威在《非洲的青山》中回忆坐在树荫下读《塞瓦斯托波尔故事》，借此想亲历战争会怎样改变写法。1935 是出版年。",
      "en": "In Green Hills of Africa, Hemingway recalls reading the Sevastopol sketches in the shade and thinking about what firsthand experience of war can bring to writing. 1935 is the publication year."
    },
    "source": "https://www.fadedpage.com/books/20130607/html.php"
  },
  {
    "id": "tolstoy-reads-dostoevsky",
    "from": "tolstoy",
    "to": "dostoevsky",
    "date": "1881",
    "kind": "reception",
    "summary": {
      "zh": "托尔斯泰在写给斯特拉霍夫的信中说，他从未见过陀思妥耶夫斯基，但死讯让他明白这位作家对自己有多重要。",
      "en": "Tolstoy wrote to Strakhov that he never met Dostoevsky, but the news of his death showed him what the writer meant to him."
    },
    "source": "https://tolstoy.ru/online/90/63/#:~:text=39.%20%D0%9D.%20%D0%9D.%20%D0%A1%D1%82%D1%80%D0%B0%D1%85%D0%BE%D0%B2%D1%83"
  },
  {
    "id": "nietzsche-reads-schopenhauer",
    "from": "nietzsche",
    "to": "schopenhauer",
    "date": "1874",
    "kind": "reading",
    "summary": {
      "zh": "尼采在《作为教育家的叔本华》中把叔本华作为哲学生活的榜样，不是说自己曾受他面授。",
      "en": "In Schopenhauer as Educator, Nietzsche holds up Schopenhauer as an exemplar of a philosophical life, not an in-person teacher."
    },
    "source": "https://www.nietzschesource.org/eKGWB/SE-6"
  },
  {
    "id": "nietzsche-reads-dostoevsky",
    "from": "nietzsche",
    "to": "dostoevsky",
    "date": "1887-02-23",
    "kind": "reading",
    "summary": {
      "zh": "尼采写信告诉奥弗贝克，他偶然读到一本两篇合刊的陀思妥耶夫斯基法译本，尤其欣赏后篇的心理描写。",
      "en": "Nietzsche wrote to Overbeck about finding a French volume of two Dostoevsky stories by chance and admiring the psychology of the second story."
    },
    "source": "https://api.pageplace.de/preview/DT0400.9783035108606_A31440122/preview-9783035108606_A31440122.pdf#page=25"
  }
];

export function linksAtTable(people: readonly string[]) {
  const seated = new Set(people);
  return TABLE_CONNECTIONS.filter(link => seated.has(link.from) && seated.has(link.to));
}
