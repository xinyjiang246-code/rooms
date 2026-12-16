// How each person's name is written in their own language, and a plain greeting
// in that language. Shown on the hover tag in Room One. The interface itself
// keeps using nameZh / nameEn from the server.

export type Native = { name: string; hello: string; lang: string };

export const NATIVE: Record<string, Native> = {
  kant: { name: 'Immanuel Kant', hello: 'Guten Tag.', lang: 'de' },
  hegel: { name: 'Georg Wilhelm Friedrich Hegel', hello: 'Guten Tag.', lang: 'de' },
  schopenhauer: { name: 'Arthur Schopenhauer', hello: 'Guten Tag.', lang: 'de' },
  nietzsche: { name: 'Friedrich Nietzsche', hello: 'Guten Tag.', lang: 'de' },
  husserl: { name: 'Edmund Husserl', hello: 'Guten Tag.', lang: 'de' },
  benjamin: { name: 'Walter Benjamin', hello: 'Guten Tag.', lang: 'de' },
  sartre: { name: 'Jean-Paul Sartre', hello: 'Bonjour.', lang: 'fr' },
  beauvoir: { name: 'Simone de Beauvoir', hello: 'Bonjour.', lang: 'fr' },
  arendt: { name: 'Hannah Arendt', hello: 'Guten Tag.', lang: 'de' },
  foucault: { name: 'Michel Foucault', hello: 'Bonjour.', lang: 'fr' },
  sontag: { name: 'Susan Sontag', hello: 'Hello.', lang: 'en' },

  dostoevsky: { name: 'Фёдор Михайлович Достоевский', hello: 'Здравствуйте.', lang: 'ru' },
  camus: { name: 'Albert Camus', hello: 'Bonjour.', lang: 'fr' },
  kafka: { name: 'Franz Kafka', hello: 'Guten Tag.', lang: 'de' },
  hemingway: { name: 'Ernest Hemingway', hello: 'Hello.', lang: 'en' },
  borges: { name: 'Jorge Luis Borges', hello: 'Buenos días.', lang: 'es' },
  kawabata: { name: '川端 康成', hello: 'こんにちは。', lang: 'ja' },
  woolf: { name: 'Virginia Woolf', hello: 'Good afternoon.', lang: 'en' },
  luxun: { name: '鲁迅', hello: '你好。', lang: 'zh' },

  tolstoy: { name: 'Лев Николаевич Толстой', hello: 'Здравствуйте.', lang: 'ru' },
  poe: { name: 'Edgar Allan Poe', hello: 'Good evening.', lang: 'en' },
  marquez: { name: 'Gabriel García Márquez', hello: 'Buenas tardes.', lang: 'es' },
  mishima: { name: '三島 由紀夫', hello: 'こんにちは。', lang: 'ja' },
  wilde: { name: 'Oscar Wilde', hello: 'Good evening.', lang: 'en' },
  austen: { name: 'Jane Austen', hello: 'Good morning.', lang: 'en' },
  calvino: { name: 'Italo Calvino', hello: 'Buongiorno.', lang: 'it' },
  zhangailing: { name: '张爱玲', hello: '你好。', lang: 'zh' },
};
