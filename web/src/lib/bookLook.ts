// One book, one colour. The spine on the shelf and the cover on the table are
// the same object, so the colour is derived from the work id, not from where it
// happens to stand in the row.
//
// The whole room is paper, ink and one terracotta accent, and the doorway
// illustrations are painted in the same warm, faded editorial palette:
// brick red, mustard, sage, cocoa, muted teal. The bindings stay inside that
// family so the shelf reads as part of the room rather than a different
// library. Dark cloth carries cream lettering, light cloth carries ink.

const CREAM = '#f6edd9';
const INK = '#3a2c20';

const WORK_BINDINGS: Record<string, [string, string]> = {
  // 查拉图斯特拉如是说 — 暮色梅紫
  'nietzsche-zarathustra': ['#7a4f5e', CREAM],
  // 道德的谱系 — 深鼠尾草绿
  'nietzsche-genealogy': ['#55705a', CREAM],
  // 地下室手记 — 砖红（房间的强调色）
  'dostoevsky-underground': ['#a8442f', CREAM],
  // 局外人 — 1942 伽利玛的米色纸封
  'camus-stranger': ['#ece0c4', INK],
  // 西西弗神话 — 同款纸封，略深
  'camus-sisyphus': ['#ddd0b4', INK],
  // 跳房子 — 南美社的黑板
  'up-cortazar-rayuela': ['#1b1713', CREAM],
  // 两种孤独 — 白纸封，压一点暖
  'up-dossoledades': ['#efe8da', INK],
  // 城市与狗 — 米色，蓝带
  'up-vargasllosa-ciudadyperros': ['#cfc6ae', INK],
  // 酒吧长谈 — 深色护封
  'up-vargasllosa-catedral': ['#454a3e', CREAM],
  // 我们赖以生存的隐喻 — 石板灰紫
  'up-lakoff-metaphors': ['#4b4f5c', CREAM],
  // 李尔王 — 福尔杰的紫，压到茄紫，别在整排里跳出来
  'up-shakespeare-lear': ['#4a3757', CREAM],
  // 实践理性批判 — 暖石板蓝
  'kant-cpracr': ['#5b6e7e', CREAM],
  // 规训与惩罚 — 橄榄褐
  'foucault-dp': ['#6e6a4f', CREAM],
  // 变形记 — 可可棕
  'kafka-meta': ['#704831', CREAM],
  // 一间自己的房间 — 干枯玫瑰
  'woolf-room': ['#dda38f', INK],
  // 狂人日记 — 墨褐
  'luxun-madman': ['#3f352c', CREAM],
  // 朝花夕拾 — 竹青
  'luxun-zhaohua': ['#596838', CREAM],
  // 金阁寺 — 金箔黄
  'mishima-pavilion': ['#d9b24a', INK],
};

const FALLBACK: [string, string][] = [
  ['#b5503a', CREAM],
  ['#7d8c5a', CREAM],
  ['#d2a23e', INK],
  ['#376863', CREAM],
  ['#704831', CREAM],
  ['#dda38f', INK],
  ['#5b6e7e', CREAM],
  ['#9a8570', INK],
  ['#c47a3f', CREAM],
  ['#5c6b45', CREAM],
  ['#8a5a63', CREAM],
  ['#d9b24a', INK],
];

// On dark cloth the lettering is foil; on pale cloth it stays ink. Mixing the
// two always gives a muddy middle, so the choice is made here, by the cloth.
const FOIL = '#ead1a0';

export function titleInkFor(id: string): string {
  const [, ink] = bindingFor(id);
  return ink === CREAM ? FOIL : ink;
}

export function bindingFor(id: string): [string, string] {
  const fixed = WORK_BINDINGS[id];
  if (fixed) return fixed;
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 997;
  return FALLBACK[h % FALLBACK.length];
}
