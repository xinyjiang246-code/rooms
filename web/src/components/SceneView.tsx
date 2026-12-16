import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { Hotspot, Scene } from '../scenes/types';
import { useLang } from '../lib/i18n';
import { play } from '../lib/audio';

// The picture is a window, not a poster, and the camera only moves when you do.
// Nothing follows the pointer: the street holds still, and when you choose an
// object the view steps over to it — a slow push-in, held for as long as that
// thing is the one you are looking at, then back out again. Walking, not
// wobbling.

const FOCUS = 1.3;    // how close the camera gets to a chosen thing
const STAND = 1.16;   // how close you are when simply standing at a stop
const SETTLE = 0.6;   // seconds

// A thing at the edge of the drawing cannot be brought to the middle of the
// frame without dragging the paper out of it, so the camera leans in less the
// closer to the edge the thing sits: a step towards the vending machine, not a
// lurch past it. In the middle it still comes all the way in.
function lean(x: number) {
  const edge = Math.min(1, Math.min(x, 1 - x) * 2);   // 0 at the edge, 1 in the middle
  return 0.4 + 0.6 * edge;
}

export function SceneView({
  scene, selected, stop, onStop, glow, onPick, children,
}: {
  scene: Scene;
  selected?: string;
  stop?: string;
  onStop?: (id: string) => void;
  /** A thing touched by the person who just spoke: it lights up, then fades. */
  glow?: string;
  onPick: (h: Hotspot) => void;
  children?: ReactNode;
}) {
  const { lang } = useLang();
  const box = useRef<HTMLDivElement>(null);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const [cam, setCam] = useState({ x: 0, y: 0, s: 1 });
  const [active, setActive] = useState<string | null>(null);
  // The frame is measured in pixels, so a new window size means a new camera:
  // the offset that centred a spot on a wide window would pull the paper out of
  // a narrow one.
  const [frameTick, setFrameTick] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setFrameTick((t) => t + 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Pointer parallax belongs to layered scenes only; a flat drawing needs none.
  useEffect(() => {
    const el = box.current;
    if (!el || !scene.layers.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        setOff({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
      });
    };
    const leave = () => setOff({ x: 0, y: 0 });
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [scene]);

  // Where the camera stands: centred on the chosen object — or, when nothing is
  // chosen, on the stop you walked to — and never far enough to pull an edge of
  // the paper into the frame.
  const stops = scene.stops ?? [];
  const here = stops.find((s) => s.id === stop) ?? stops[0];
  const hereId = here?.id;
  const spot = scene.hotspots.find((h) => h.id === selected);

  useLayoutEffect(() => {
    const el = box.current;
    const place = spot ?? here;
    if (!el || !place || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCam({ x: 0, y: 0, s: 1 });
      return;
    }
    const r = el.getBoundingClientRect();
    // A small frame is already zoomed in (it shows a few hundred pixels of the
    // paper); leaning in further would push the outermost chairs out of it.
    if (r.width < 640) {
      setCam({ x: 0, y: 0, s: 1 });
      return;
    }
    const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
    let zoom = spot
      ? 1 + (FOCUS - 1) * lean(spot.x / 100)
      : 1 + (STAND - 1) * lean(place.x / 100);
    let tx = 0;
    let ty = 0;
    if (spot) {
      const limX = (r.width * (zoom - 1)) / 2;
      const limY = (r.height * (zoom - 1)) / 2;
      tx = clamp((0.5 - place.x / 100) * r.width * zoom, -limX, limX);
      ty = clamp((0.5 - place.y / 100) * r.height * zoom, -limY, limY);
    } else {
      // A stop is chosen for what you are standing near, not at the cost of
      // hiding what there is to touch: every hotspot ring stays inside the
      // frame. When no sideways shift can keep them all in, the lean backs
      // off a little until it can.
      const pad = 16;
      const W = r.width, H = r.height;
      const hs = scene.hotspots;
      let fits = !hs.length;
      for (let i = 0; i < 12 && !fits; i += 1) {
        const limX = (W * (zoom - 1)) / 2;
        const limY = (H * (zoom - 1)) / 2;
        const loX = Math.max(-limX, ...hs.map((h) => pad - (h.x / 100) * W * zoom));
        const hiX = Math.min(limX, ...hs.map((h) => W - pad - (h.x / 100) * W * zoom));
        const loY = Math.max(-limY, ...hs.map((h) => pad - (h.y / 100) * H * zoom));
        const hiY = Math.min(limY, ...hs.map((h) => H - pad - (h.y / 100) * H * zoom));
        if (loX > hiX || loY > hiY) { zoom = 1 + (zoom - 1) * 0.94; continue; }
        tx = clamp((0.5 - place.x / 100) * W * zoom, loX, hiX);
        ty = clamp((0.5 - place.y / 100) * H * zoom, loY, hiY);
        fits = true;
      }
      if (!fits) { zoom = 1; tx = 0; ty = 0; }
    }
    setCam({ x: tx, y: ty, s: zoom });
  }, [scene, selected, stop, frameTick]);

  // There is always a way back out of a thing you stepped up to: a pinch-out on
  // the trackpad, Esc, a click on the bare drawing, or the stop you are
  // standing on. Looking at something was never meant to be a mode you are
  // stuck in — the street is where you were standing all along.
  const back = useCallback(() => {
    if (!selected) return;
    if (onStop && hereId) onStop(hereId);
    else {
      const s = scene.hotspots.find((h) => h.id === selected);
      if (s) onPick(s);
    }
  }, [selected, onStop, hereId, scene, onPick]);

  useEffect(() => {
    const el = box.current;
    if (!el || !selected) return;
    const onWheel = (e: WheelEvent) => {
      // A trackpad pinch arrives as a wheel with ctrl held; spreading the
      // fingers pushes the picture back out.
      if (e.ctrlKey && e.deltaY > 0) { e.preventDefault(); back(); }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [selected, back]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') back(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, back]);

  // A slip belongs to the chair it hangs from, but the drawing is a frame: where
  // a chair sits so close to the edge that its sentence would be cut in half,
  // the sentence slides back inside instead. The frame wins over the anchor.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    let raf = 0;
    const fix = () => {
      const frame = el.getBoundingClientRect();
      const pad = 10;
      // The camera leans into whatever you picked, and a chair near the edge of
      // the paper leans out of the frame with it. A name hanging at the frame's
      // edge, sliced down to a single character, reads as a stray label — so the
      // card is nudged back inside, and where its chair left the picture
      // altogether the card steps aside until you look back.
      el.querySelectorAll<HTMLElement>('.at-seat').forEach((seat) => {
        seat.style.setProperty('--nudge', '0px');
        seat.style.setProperty('--nudge-y', '0px');
        seat.classList.remove('off');
        const card = seat.querySelector<HTMLElement>('.at-card');
        if (!card) return;
        const r = card.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const anchorX = seat.classList.contains('hang-left') ? r.right
          : seat.classList.contains('hang-right') ? r.left : (r.left + r.right) / 2;
        const out = Math.max(
          0, frame.left - anchorX, anchorX - frame.right,
          frame.top - r.bottom, r.bottom - frame.bottom,
        );
        if (out > 150) {
          seat.classList.add('off');
          return;
        }
        let dx = 0;
        let dy = 0;
        if (r.left < frame.left + pad) dx = frame.left + pad - r.left;
        else if (r.right > frame.right - pad) dx = frame.right - pad - r.right;
        if (r.top < frame.top + pad) dy = frame.top + pad - r.top;
        else if (r.bottom > frame.bottom - pad) dy = frame.bottom - pad - r.bottom;
        if (dx) seat.style.setProperty('--nudge', `${Math.round(dx)}px`);
        if (dy) seat.style.setProperty('--nudge-y', `${Math.round(dy)}px`);
      });
      // A guest's slip is moved on its own; your own line is moved with its
      // "你" tag, which is a sibling of the slip — otherwise the tag stays behind.
      el.querySelectorAll<HTMLElement>('.at-seat .at-note, .at-you').forEach((n) => {
        if (!n.offsetWidth) return;
        n.style.setProperty('--shift', '0px');
        n.style.setProperty('--shift-y', '0px');
        const r = n.getBoundingClientRect();
        if (!r.width || !r.height) return;
        let dx = 0;
        let dy = 0;
        if (r.left < frame.left + pad) dx = frame.left + pad - r.left;
        else if (r.right > frame.right - pad) dx = frame.right - pad - r.right;
        if (r.bottom > frame.bottom - pad) dy = frame.bottom - pad - r.bottom;
        else if (r.top < frame.top + pad) dy = frame.top + pad - r.top;
        // A slip taller than the frame cannot be saved by sliding; leave it.
        if (r.height > frame.height - pad * 2) dy = 0;
        n.style.setProperty('--shift', Math.abs(dx) > 0.5 ? `${Math.round(dx)}px` : '0px');
        n.style.setProperty('--shift-y', Math.abs(dy) > 0.5 ? `${Math.round(dy)}px` : '0px');
      });
    };
    const soon = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fix); };
    soon();
    const settle = setTimeout(fix, 760);   // once the camera has come to rest
    const mo = new MutationObserver(soon);
    mo.observe(el, { childList: true, subtree: true, characterData: true });
    // The frame changes size with the window; the guests are measured against
    // it, so they have to be re-fitted whenever the frame moves.
    const ro = new ResizeObserver(soon);
    ro.observe(el);
    return () => { cancelAnimationFrame(raf); clearTimeout(settle); mo.disconnect(); ro.disconnect(); };
  }, [selected, stop, cam, frameTick]);

  // One thing at a time: whatever you stepped up to is lit, everything else
  // recedes. With nothing chosen, nothing is dimmed — the street is just there.

  return (
    <div className="scene" ref={box}
      style={{ aspectRatio: String(scene.aspect), '--scene-aspect': String(scene.aspect) } as React.CSSProperties}>
      <div
        className="walk"
        style={{
          transform: `translate3d(${cam.x.toFixed(1)}px, ${cam.y.toFixed(1)}px, 0) scale(${cam.s})`,
          transition: `transform ${SETTLE}s cubic-bezier(.22, .68, .3, 1)`,
        }}
      >
        {scene.image && (
          <img
            className="city-art"
            src={scene.image}
            alt={scene.title?.[lang]}
            onClick={() => { if (selected) back(); }}
          />
        )}
        {scene.cityId === 'paris' && scene.image && (
          <svg className="steam" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M42 96 C65 71 12 61 49 19" />
            <path d="M60 96 C85 60 30 43 65 6" />
          </svg>
        )}
        {scene.layers.map((l) => (
          <div
            key={l.id}
            className="scene-layer"
            style={{ transform: `translate3d(${-off.x * l.depth * 14}px, ${-off.y * l.depth * 8}px, 0) scale(1.04)` }}
          >
            {l.node}
          </div>
        ))}
        <div className="scene-tint" style={{ background: scene.tint }} />
        {!scene.image && <div className="scene-grain" />}

        {scene.hotspots.map((h) => {
          const txt = h[lang];
          const facing = selected === h.id;
          const aside = Boolean(selected) && !facing;
          return (
            <button
              key={h.id}
              className={`hot${active === h.id ? ' on' : ''}${facing ? ' facing' : ''}${aside ? ' aside' : ''}${glow === h.id ? ' glow' : ''}`}
              style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.r * 2}%`, aspectRatio: '1' }}
              aria-label={txt.label}
              aria-pressed={selected === h.id}
              onMouseEnter={() => setActive(h.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(h.id)}
              onBlur={() => setActive(null)}
              onClick={() => {
                // Touch the thing first, then take the question: the sound is the
                // object answering, not a click on glass.
                play(h.touch ?? 'tick');
                onPick(h);
              }}
            >
              <span className="hot-ring" />
              <span className="hot-tip">{txt.label}</span>
            </button>
          );
        })}

        {children}
      </div>

      {!!stops.length && onStop && (
        <div className="walks" aria-label={lang === 'zh' ? '站在哪儿' : 'Where you stand'}>
          {stops.map((s) => {
            const isHere = (stop ?? here?.id) === s.id;
            return (
              <button
                key={s.id}
                type="button"
                className={`walk-stop${isHere ? ' on' : ''}`}
                aria-pressed={isHere}
                onClick={() => {
                  // Standing where you already are is how you step back out of
                  // whatever you had stepped up to look at.
                  play('paper');
                  onStop(s.id);
                }}
              >
                {lang === 'zh' ? s.zh : s.en}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
