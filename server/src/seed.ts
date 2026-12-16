// Static seed data. Names and years come from 对话间-方案.md (sections 4 and 5.3).
// batch 0 = philosophers (v1), 1 = first batch of writers, 2 = second batch of writers.
// Years are from memory and have not been verified against sources yet.

export type Person = {
  id: string;
  nameZh: string;
  nameEn: string;
  born: number;
  died: number | null;
  country: string;
  kind: 'philosopher' | 'writer';
  batch: 0 | 1 | 2;
};

export type City = {
  id: string;
  nameZh: string;
  nameEn: string;
  country: string;
  personId: string;
};

const p = (
  id: string, nameZh: string, nameEn: string, born: number, died: number | null,
  country: string, kind: Person['kind'], batch: Person['batch'],
): Person => ({ id, nameZh, nameEn, born, died, country, kind, batch });

export const PEOPLE: Person[] = [
  p('kant', '康德', 'Immanuel Kant', 1724, 1804, 'de', 'philosopher', 0),
  p('hegel', '黑格尔', 'G. W. F. Hegel', 1770, 1831, 'de', 'philosopher', 0),
  p('schopenhauer', '叔本华', 'Arthur Schopenhauer', 1788, 1860, 'de', 'philosopher', 0),
  p('nietzsche', '尼采', 'Friedrich Nietzsche', 1844, 1900, 'de', 'philosopher', 0),
  p('husserl', '胡塞尔', 'Edmund Husserl', 1859, 1938, 'de', 'philosopher', 0),
  p('benjamin', '本雅明', 'Walter Benjamin', 1892, 1940, 'de', 'philosopher', 0),
  p('sartre', '萨特', 'Jean-Paul Sartre', 1905, 1980, 'fr', 'philosopher', 0),
  p('beauvoir', '波伏瓦', 'Simone de Beauvoir', 1908, 1986, 'fr', 'philosopher', 0),
  p('arendt', '阿伦特', 'Hannah Arendt', 1906, 1975, 'de', 'philosopher', 0),
  p('foucault', '福柯', 'Michel Foucault', 1926, 1984, 'fr', 'philosopher', 0),
  p('sontag', '桑塔格', 'Susan Sontag', 1933, 2004, 'us', 'philosopher', 0),

  p('dostoevsky', '陀思妥耶夫斯基', 'Fyodor Dostoevsky', 1821, 1881, 'ru', 'writer', 1),
  p('camus', '加缪', 'Albert Camus', 1913, 1960, 'fr', 'writer', 1),
  p('kafka', '卡夫卡', 'Franz Kafka', 1883, 1924, 'de', 'writer', 1),
  p('hemingway', '海明威', 'Ernest Hemingway', 1899, 1961, 'us', 'writer', 1),
  p('borges', '博尔赫斯', 'Jorge Luis Borges', 1899, 1986, 'ar', 'writer', 1),
  p('kawabata', '川端康成', 'Yasunari Kawabata', 1899, 1972, 'jp', 'writer', 1),
  p('woolf', '伍尔夫', 'Virginia Woolf', 1882, 1941, 'gb', 'writer', 1),
  p('luxun', '鲁迅', 'Lu Xun', 1881, 1936, 'cn', 'writer', 1),

  p('tolstoy', '托尔斯泰', 'Leo Tolstoy', 1828, 1910, 'ru', 'writer', 2),
  p('poe', '爱伦·坡', 'Edgar Allan Poe', 1809, 1849, 'us', 'writer', 2),
  p('marquez', '加西亚·马尔克斯', 'Gabriel García Márquez', 1927, 2014, 'co', 'writer', 2),
  p('mishima', '三岛由纪夫', 'Yukio Mishima', 1925, 1970, 'jp', 'writer', 2),
  p('wilde', '王尔德', 'Oscar Wilde', 1854, 1900, 'gb', 'writer', 2),
  p('austen', '简·奥斯丁', 'Jane Austen', 1775, 1817, 'gb', 'writer', 2),
  p('calvino', '卡尔维诺', 'Italo Calvino', 1923, 1985, 'it', 'writer', 2),
  p('zhangailing', '张爱玲', 'Eileen Chang', 1920, 1995, 'cn', 'writer', 2),
];

// The person on the city door is a suggested guest, not an automatically assigned seat.
export const CITIES: City[] = [
  { id: 'paris', nameZh: '巴黎', nameEn: 'Paris', country: 'fr', personId: 'camus' },
  { id: 'beijing', nameZh: '北京', nameEn: 'Beijing', country: 'cn', personId: 'luxun' },
  { id: 'tokyo', nameZh: '东京', nameEn: 'Tokyo', country: 'jp', personId: 'kawabata' },
  { id: 'shanghai', nameZh: "上海", nameEn: "Shanghai", country: 'cn', personId: 'zhangailing' },
  { id: 'buenos-aires', nameZh: "布宜诺斯艾利斯", nameEn: "Buenos Aires", country: 'ar', personId: 'borges' },
  { id: 'new-york', nameZh: "纽约", nameEn: "New York", country: 'us', personId: 'sontag' },
  { id: 'prague', nameZh: "布拉格", nameEn: "Prague", country: 'cz', personId: 'kafka' },
];

// Works carry the year of first publication. That year is the era filter of
// section 4.1: a person cannot be given the text of a book published after his
// knowledge cut-off. Years below are best known and still need checking against
// a source before a passage is put on a table (see 对话间-方案.md §4.2).
export type Work = { id: string; personId: string; titleZh: string; titleEn: string; year: number };

const w = (personId: string, id: string, titleZh: string, titleEn: string, year: number): Work => ({
  id: `${personId}-${id}`, personId, titleZh, titleEn, year,
});

export const WORKS: Work[] = [
  w('kant', 'cpr', '纯粹理性批判', 'Critique of Pure Reason', 1781),
  w('kant', 'cpracr', '实践理性批判', 'Critique of Practical Reason', 1788),
  w('kant', 'cj', '判断力批判', 'Critique of the Power of Judgment', 1790),
  w('hegel', 'phen', '精神现象学', 'Phenomenology of Spirit', 1807),
  w('hegel', 'logic', '逻辑学', 'Science of Logic', 1812),
  w('hegel', 'right', '法哲学原理', 'Elements of the Philosophy of Right', 1821),
  w('schopenhauer', 'wwr', '作为意志和表象的世界', 'The World as Will and Representation', 1819),
  w('schopenhauer', 'parerga', '附录与补遗', 'Parerga and Paralipomena', 1851),
  w('nietzsche', 'zarathustra', '查拉图斯特拉如是说', 'Thus Spoke Zarathustra', 1883),
  w('nietzsche', 'genealogy', '道德的谱系', 'On the Genealogy of Morality', 1887),
  w('nietzsche', 'tragedy', '悲剧的诞生', 'The Birth of Tragedy', 1872),
  w('husserl', 'li', '逻辑研究', 'Logical Investigations', 1900),
  w('husserl', 'ideas', '纯粹现象学通论', 'Ideas Pertaining to a Pure Phenomenology', 1913),
  w('husserl', 'crisis', '欧洲科学的危机', 'The Crisis of European Sciences', 1936),
  w('benjamin', 'art', '机械复制时代的艺术作品', 'The Work of Art in the Age of Its Technical Reproducibility', 1936),
  w('benjamin', 'theses', '历史哲学论纲', 'Theses on the Philosophy of History', 1940),
  w('benjamin', 'arcades', '拱廊街计划', 'The Arcades Project', 1982),
  w('sartre', 'bn', '存在与虚无', 'Being and Nothingness', 1943),
  w('sartre', 'nausea', '恶心', 'Nausea', 1938),
  w('sartre', 'humanism', '存在主义是一种人道主义', 'Existentialism Is a Humanism', 1946),
  w('beauvoir', 'ss', '第二性', 'The Second Sex', 1949),
  w('beauvoir', 'ambiguity', '模糊性的道德', 'The Ethics of Ambiguity', 1947),
  w('beauvoir', 'mandarins', '名士风流', 'The Mandarins', 1954),
  w('arendt', 'origins', '极权主义的起源', 'The Origins of Totalitarianism', 1951),
  w('arendt', 'hc', '人的境况', 'The Human Condition', 1958),
  w('arendt', 'eichmann', '艾希曼在耶路撒冷', 'Eichmann in Jerusalem', 1963),
  w('foucault', 'dp', '规训与惩罚', 'Discipline and Punish', 1975),
  w('foucault', 'madness', '疯癫与文明', 'Madness and Civilization', 1961),
  w('foucault', 'hos', '性经验史', 'The History of Sexuality', 1976),
  w('sontag', 'ai', '反对阐释', 'Against Interpretation', 1966),
  w('sontag', 'photo', '论摄影', 'On Photography', 1977),
  w('sontag', 'illness', '疾病的隐喻', 'Illness as Metaphor', 1978),

  w('dostoevsky', 'underground', '地下室手记', 'Notes from Underground', 1864),
  w('dostoevsky', 'crime', '罪与罚', 'Crime and Punishment', 1866),
  w('dostoevsky', 'karamazov', '卡拉马佐夫兄弟', 'The Brothers Karamazov', 1880),
  w('camus', 'stranger', '局外人', 'The Stranger', 1942),
  w('camus', 'sisyphus', '西西弗神话', 'The Myth of Sisyphus', 1942),
  w('camus', 'plague', '鼠疫', 'The Plague', 1947),
  w('kafka', 'trial', '审判', 'The Trial', 1925),
  w('kafka', 'meta', '变形记', 'The Metamorphosis', 1915),
  w('kafka', 'castle', '城堡', 'The Castle', 1926),
  w('hemingway', 'oldman', '老人与海', 'The Old Man and the Sea', 1952),
  w('hemingway', 'sun', '太阳照常升起', 'The Sun Also Rises', 1926),
  w('hemingway', 'arms', '永别了，武器', 'A Farewell to Arms', 1929),
  w('borges', 'ficciones', '虚构集', 'Ficciones', 1944),
  w('borges', 'aleph', '阿莱夫', 'The Aleph', 1949),
  w('borges', 'sand', '沙之书', 'The Book of Sand', 1975),
  w('kawabata', 'snow', '雪国', 'Snow Country', 1937),
  w('kawabata', 'cranes', '千只鹤', 'Thousand Cranes', 1952),
  w('kawabata', 'capital', '古都', 'The Old Capital', 1962),
  w('woolf', 'dalloway', '达洛维夫人', 'Mrs Dalloway', 1925),
  w('woolf', 'lighthouse', '到灯塔去', 'To the Lighthouse', 1927),
  w('woolf', 'room', '一间自己的房间', 'A Room of One’s Own', 1929),
  w('luxun', 'madman', '狂人日记', 'A Madman’s Diary', 1918),
  w('luxun', 'nahan', '呐喊', 'Call to Arms', 1923),
  w('luxun', 'grass', '野草', 'Wild Grass', 1927),
  w('luxun', 'zhaohua', '朝花夕拾', 'Dawn Blossoms Plucked at Dusk', 1928),

  w('tolstoy', 'war', '战争与和平', 'War and Peace', 1869),
  w('tolstoy', 'anna', '安娜·卡列尼娜', 'Anna Karenina', 1878),
  w('tolstoy', 'ivan', '伊万·伊里奇之死', 'The Death of Ivan Ilyich', 1886),
  w('poe', 'usher', '厄舍府的倒塌', 'The Fall of the House of Usher', 1839),
  w('poe', 'raven', '乌鸦', 'The Raven', 1845),
  w('poe', 'heart', '泄密的心', 'The Tell-Tale Heart', 1843),
  w('marquez', 'solitude', '百年孤独', 'One Hundred Years of Solitude', 1967),
  w('marquez', 'cholera', '霍乱时期的爱情', 'Love in the Time of Cholera', 1985),
  w('marquez', 'chronicle', '一桩事先张扬的凶杀案', 'Chronicle of a Death Foretold', 1981),
  w('mishima', 'pavilion', '金阁寺', 'The Temple of the Golden Pavilion', 1956),
  w('mishima', 'mask', '假面的告白', 'Confessions of a Mask', 1949),
  w('mishima', 'waves', '潮骚', 'The Sound of Waves', 1954),
  w('wilde', 'dorian', '道林·格雷的画像', 'The Picture of Dorian Gray', 1890),
  w('wilde', 'earnest', '认真的重要', 'The Importance of Being Earnest', 1895),
  w('wilde', 'profundis', '狱中记', 'De Profundis', 1905),
  w('austen', 'pride', '傲慢与偏见', 'Pride and Prejudice', 1813),
  w('austen', 'sense', '理智与情感', 'Sense and Sensibility', 1811),
  w('austen', 'emma', '爱玛', 'Emma', 1815),
  w('calvino', 'cities', '看不见的城市', 'Invisible Cities', 1972),
  w('calvino', 'winter', '如果在冬夜，一个旅人', 'If on a winter’s night a traveler', 1979),
  w('calvino', 'baron', '树上的男爵', 'The Baron in the Trees', 1957),
  w('zhangailing', 'fallen', '倾城之恋', 'Love in a Fallen City', 1943),
  w('zhangailing', 'cangue', '金锁记', 'The Golden Cangue', 1943),
  w('zhangailing', 'rose', '红玫瑰与白玫瑰', 'Red Rose, White Rose', 1944),
];
