// Finished covers.
//
// Most plates are the illustration alone and the page sets the name on them
// (pages/Jacket.tsx). A finished cover already carries its lettering — artwork
// and type in one file — so it is used as it is: nothing is drawn over it.
//
// Where a finished cover exists the shelf drops the paper slip as well: the
// name is on the book, so a label under it would only say it twice.
export const FINISHED: Record<string, string> = {
  arendt: '/covers/arendt.png',
  austen: '/covers/austen.png',
  beauvoir: '/covers/beauvoir.png',
  benjamin: '/covers/benjamin.png',
  borges: '/covers/borges.png',
  calvino: '/covers/calvino.png',
  camus: '/covers/camus.png',
  dostoevsky: '/covers/dostoevsky.png',
  foucault: '/covers/foucault.png',
  hegel: '/covers/hegel.png',
  hemingway: '/covers/hemingway.png',
  husserl: '/covers/husserl.png',
  kafka: '/covers/kafka.png',
  kant: '/covers/kant.png',
  kawabata: '/covers/kawabata.png',
  luxun: '/covers/luxun.png',
  marquez: '/covers/marquez.png',
  mishima: '/covers/mishima.png',
  nietzsche: '/covers/nietzsche.png',
  poe: '/covers/poe.png',
  sartre: '/covers/sartre.png',
  schopenhauer: '/covers/schopenhauer.png',
  sontag: '/covers/sontag.png',
  tolstoy: '/covers/tolstoy.png',
  wilde: '/covers/wilde.png',
  woolf: '/covers/woolf.png',
  zhangailing: '/covers/zhangailing.png',
};

export const coverOf = (id: string): string => FINISHED[id] ?? '';