import { useEffect, useState } from 'react';

// Sound here is the echo of an action, never a bed for the page: a chair
// pulled out, a match struck, a thing on the table touched. Small, one-shot,
// synthesised on the spot so nothing has to be downloaded before the first
// click. The switch is remembered; it starts on, because a room should answer
// when you touch it.

const KEY = 'rooms:sound';
const MASTER = 1.0;

type Kind = 'chair' | 'match' | 'tick' | 'paper' | 'ceramic' | 'cloth' | 'metal' | 'wood' | 'pencil';

let enabled = read();
let ctx: AudioContext | null = null;
let busNode: GainNode | null = null;
let noise: AudioBuffer | null = null;
const listeners = new Set<() => void>();

function read(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'off';
  } catch {
    return true;
  }
}

export function soundOn(): boolean {
  return enabled;
}

export function setSound(on: boolean) {
  enabled = on;
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch {
    /* storage may be blocked; the switch still works for this visit */
  }
  listeners.forEach((fn) => fn());
}

export function subscribeSound(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function useSound() {
  const [on, setOn] = useState(soundOn);
  useEffect(() => subscribeSound(() => setOn(soundOn())), []);
  return { on, toggle: () => setSound(!soundOn()) };
}

// Built on the first gesture, never before: browsers would keep it suspended,
// and the page deserves silence until something is actually pressed.
function audio(): AudioContext | null {
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) {
    ctx = new Ctor();
    // One listener for the whole visit: the first press or key anywhere opens
    // the context, so the sound the reader hears is the one they caused.
    const wake = () => {
      window.removeEventListener('pointerdown', wake, true);
      window.removeEventListener('keydown', wake, true);
      ctx?.resume().catch(() => { /* the next gesture will try again */ });
    };
    window.addEventListener('pointerdown', wake, true);
    window.addEventListener('keydown', wake, true);
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => { /* waits for the next gesture */ });
  return ctx;
}

// Everything one-shot lands here first. The voices were written inside a range
// that keeps the ear out of trouble, but at unity they sat so far under the
// page that a reader could click through a whole room and hear nothing; the bus
// lifts them and a compressor keeps the knocks from clipping when two land at
// once.
function bus(c: AudioContext): GainNode {
  if (busNode) return busNode;
  const gain = c.createGain();
  gain.gain.value = 4.4;
  const comp = c.createDynamicsCompressor();
  comp.threshold.value = -20;
  comp.knee.value = 12;
  comp.ratio.value = 8;
  comp.attack.value = 0.004;
  comp.release.value = 0.18;
  gain.connect(comp);
  comp.connect(c.destination);
  busNode = gain;
  return gain;
}

function hiss(c: AudioContext): AudioBuffer {
  if (noise) return noise;
  const len = Math.floor(c.sampleRate * 1.2);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  // Smoothed white noise: raw samples sound like static, this sounds like air.
  let last = 0;
  for (let i = 0; i < len; i++) {
    last = last * 0.7 + (Math.random() * 2 - 1) * 0.3;
    data[i] = last;
  }
  noise = buf;
  return buf;
}

function burst(c: AudioContext, at: number, dur: number, filter: BiquadFilterType, hz: number, q: number, peak: number) {
  const src = c.createBufferSource();
  src.buffer = hiss(c);
  const f = c.createBiquadFilter();
  f.type = filter;
  f.frequency.value = hz;
  f.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(peak, at + Math.min(0.05, dur / 3));
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.connect(f).connect(g).connect(bus(c));
  src.start(at, Math.random() * 0.4);
  src.stop(at + dur + 0.02);
  return f;
}

function thud(c: AudioContext, at: number, hz: number, dur: number, peak: number) {
  const o = c.createOscillator();
  o.type = 'sine';
  o.frequency.setValueAtTime(hz, at);
  o.frequency.exponentialRampToValueAtTime(hz * 0.6, at + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(peak, at + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(bus(c));
  o.start(at);
  o.stop(at + dur + 0.02);
}

// One partial of a struck object: no frequency sweep, or it sounds like a
// whistle rather than a thing being touched.
function ring(c: AudioContext, at: number, hz: number, dur: number, peak: number) {
  const o = c.createOscillator();
  o.type = 'sine';
  o.frequency.setValueAtTime(hz, at);
  const g = c.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(peak, at + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(bus(c));
  o.start(at);
  o.stop(at + dur + 0.02);
}

// Prime the context on the very first gesture, so the first sound a reader
// hears is the one they just caused rather than silence.
export function arm() {
  if (!enabled) return;
  audio();
}

export function play(kind: Kind) {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  const at = c.currentTime + 0.01;

  if (kind === 'chair') {
    // Wood on stone: a short body knock under a scrape that settles.
    thud(c, at, 96, 0.18, 0.12 * MASTER);
    const scrape = burst(c, at, 0.5, 'bandpass', 1050, 0.9, 0.16 * MASTER);
    scrape.frequency.exponentialRampToValueAtTime(420, at + 0.45);
  } else if (kind === 'match') {
    // The strike, then the flame taking: two breaths, not one click.
    burst(c, at, 0.09, 'highpass', 2600, 0.7, 0.1 * MASTER);
    burst(c, at + 0.1, 0.62, 'lowpass', 900, 0.6, 0.055 * MASTER);
    thud(c, at + 0.1, 130, 0.2, 0.012 * MASTER);
  } else if (kind === 'paper') {
    // A page or a card flicked: air, no body.
    burst(c, at, 0.09, 'highpass', 2600, 0.7, 0.12 * MASTER);
    thud(c, at, 1750, 0.05, 0.05 * MASTER);
  } else if (kind === 'ceramic') {
    // Enamel or china: two high partials that die immediately, the way a cup
    // rings when a fingertip hits it and nothing more happens.
    ring(c, at, 1180, 0.11, 0.05 * MASTER);
    ring(c, at + 0.004, 1890, 0.08, 0.028 * MASTER);
    burst(c, at, 0.03, 'highpass', 3400, 0.8, 0.03 * MASTER);
  } else if (kind === 'cloth') {
    // A quilt, a sleeve, an umbrella skin: one soft breath of fabric.
    const f = burst(c, at, 0.4, 'lowpass', 1000, 0.5, 0.05 * MASTER);
    f.frequency.exponentialRampToValueAtTime(320, at + 0.36);
  } else if (kind === 'metal') {
    // A bicycle, a scooter, a vending machine: a short thin ring with the body
    // of something heavier underneath it.
    ring(c, at, 2280, 0.16, 0.03 * MASTER);
    ring(c, at + 0.006, 3060, 0.12, 0.014 * MASTER);
    thud(c, at, 160, 0.12, 0.014 * MASTER);
  } else if (kind === 'pencil') {
    // Graphite on paper: dry, high, and over as soon as the line is drawn. Two
    // grains of it, a breath apart, so it reads as a stroke rather than a click.
    burst(c, at, 0.12, 'highpass', 3200, 0.6, 0.085 * MASTER);
    burst(c, at + 0.075, 0.1, 'highpass', 2700, 0.7, 0.055 * MASTER);
  } else if (kind === 'wood') {
    // Lattice, broom handle, table: knock first, dry scrape after.
    thud(c, at, 120, 0.13, 0.045 * MASTER);
    burst(c, at + 0.005, 0.14, 'bandpass', 760, 1.1, 0.03 * MASTER);
  } else {
    // Something on the table touched: a dry tick, almost felt.
    burst(c, at, 0.06, 'highpass', 1900, 0.8, 0.12 * MASTER);
    thud(c, at, 1180, 0.06, 0.07 * MASTER);
  }
}
