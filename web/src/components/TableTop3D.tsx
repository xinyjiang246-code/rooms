import { useEffect, useRef } from 'react';
import {
  AmbientLight, CatmullRomCurve3, CylinderGeometry, DirectionalLight, Group,
  HemisphereLight, Mesh, MeshStandardMaterial, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry,
  Scene, ShadowMaterial, SphereGeometry, TorusGeometry, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// A garden table in white iron is not a plate with holes punched in it — it is
// wire, bent: rings, scrolls, roses coiled out of a rod, all welded into one
// lace. So it is built that way here, and one rule does most of the work: the
// lace must be *connected*. Two wires that run round the table out of phase
// with each other meet twice per wave, and the lens-shaped cells between those
// meetings are what a real pierced top is made of. Single floating curls read
// as worms; touching wires read as lace.
//
// One metre across: the top's radius is 0.5. The wire is about 8 mm.

const R = 0.5;
const IRON = 0xfffef8;
const WIRE = 0.0038;

const rad = (d: number) => (d * Math.PI) / 180;

/** A tube along a closed or open planar curve given as [x, z] points. */
function wire(points: [number, number][], closed = false, thickness = WIRE, maxSeg = 120): TubeGeometry {
  const v = points.map(([x, z]) => new Vector3(x, 0, z));
  const curve = new CatmullRomCurve3(v, closed, 'catmullrom', 0.5);
  const seg = Math.min(maxSeg, Math.max(20, Math.round(points.length * 1.5)));
  return new TubeGeometry(curve, seg, thickness, 7, closed);
}

function circlePts(cx: number, cz: number, r: number, steps = 24, from = 0, to = Math.PI * 2): [number, number][] {
  const out: [number, number][] = [];
  const full = to - from >= Math.PI * 2 - 0.01;
  const n = full ? steps : steps + 1;
  for (let i = 0; i < n; i++) {
    const a = from + ((to - from) * i) / steps;
    out.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
  }
  return out;
}

/** A wire that runs once round the table, waving in and out. Two of these, one
 *  the other's mirror, touch wherever the wave crosses its own mean radius. */
function waveRing(mean: number, amp: number, lobes: number, phase = 0, samples = 300): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i < samples; i++) {
    const a = (i / samples) * Math.PI * 2;
    const r = mean + Math.sin(a * lobes + phase) * amp;
    out.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return out;
}

/** A rose, cast rather than bent: the petals and coil are a gauge and a half
 *  thicker than the lace wire and stand a few millimetres proud of it, the way
 *  a cast ornament is welded onto the rods — so it catches the light on its
 *  own and reads as a flower even at arm's length. */
function roseGeos(cx: number, cz: number, r: number): TubeGeometry[] {
  const geos: TubeGeometry[] = [];
  const coil: [number, number][] = [];
  for (let i = 0; i <= 44; i++) {
    const t = i / 44;
    const a = t * Math.PI * 4.6;
    const rr = r * (0.05 + 0.24 * t);
    coil.push([cx + Math.cos(a) * rr, cz + Math.sin(a) * rr]);
  }
  geos.push(wire(coil, false, WIRE * 1.45));
  for (let p = 0; p < 5; p++) {
    const a = (p / 5) * Math.PI * 2 + 0.3;
    const px = cx + Math.cos(a) * r * 0.5;
    const pz = cz + Math.sin(a) * r * 0.5;
    geos.push(wire(circlePts(px, pz, r * 0.32, 16), true, WIRE * 1.7));
  }
  geos.forEach((g) => g.translate(0, 0.0045, 0));
  return geos;
}

/** A cluster of three cast beads, the rivets a smith puts where wires meet. */
function beadGeos(cx: number, cz: number, r = 0.0058): SphereGeometry[] {
  const out: SphereGeometry[] = [];
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5;
    const s = new SphereGeometry(r, 10, 8);
    s.translate(cx + Math.cos(a) * r * 1.35, 0.004, cz + Math.sin(a) * r * 1.35);
    out.push(s);
  }
  return out;
}

/** A leaf: an almond drawn in wire, with a midrib, hung off a stem. */
function leafGeos(cx: number, cz: number, angle: number, len: number): TubeGeometry[] {
  const dx = Math.cos(angle);
  const dz = Math.sin(angle);
  const nx = -dz;
  const nz = dx;
  const w = len * 0.34;
  const top: [number, number][] = [];
  const bottom: [number, number][] = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const bulge = Math.sin(t * Math.PI) * w;
    top.push([cx + dx * len * t + nx * bulge, cz + dz * len * t + nz * bulge]);
    bottom.push([cx + dx * len * t - nx * bulge, cz + dz * len * t - nz * bulge]);
  }
  return [
    wire([...top, ...bottom.slice(1, -1).reverse()], true, WIRE * 1.15),
    wire([[cx + dx * len * 0.06, cz + dz * len * 0.06], [cx + dx * len * 0.94, cz + dz * len * 0.94]], false, WIRE * 0.85),
  ].map((g) => {
    g.translate(0, 0.0025, 0);
    return g;
  });
}

function buildLace() {
  const geos: (TubeGeometry | SphereGeometry)[] = [];

  // ---- the rolled edge, and the chain of rings just inside it, tied back to
  // the rim with short spokes so the edge is one welded piece
  const RINGS = 56;
  const ringR = 0.0265;
  for (let i = 0; i < RINGS; i++) {
    const a = (i / RINGS) * Math.PI * 2;
    geos.push(wire(circlePts(Math.cos(a) * R * 0.936, Math.sin(a) * R * 0.936, ringR * 0.98, 14), true, WIRE * 0.9));
  }

  // ---- the band: two pairs of mirrored waves, one pair per row. Where each
  // pair meets, the wires weld; the cells between are the openings.
  const LOBES = 10;
  const rows: [number, number, number][] = [
    [R * 0.765, R * 0.045, 0],          // outer row, 20 cells
    [R * 0.66, R * 0.042, Math.PI / LOBES], // inner row, offset half a lobe
  ];
  for (const [mean, amp, phase] of rows) {
    geos.push(wire(waveRing(mean, amp, LOBES, phase), true, WIRE, 320));
    geos.push(wire(waveRing(mean, -amp, LOBES, phase), true, WIRE, 320));
  }

  // ---- roses on the joins of the outer row, leaves standing off them
  const K = 10;
  for (let i = 0; i < K; i++) {
    const a = (i / K) * Math.PI * 2;
    const cx = Math.cos(a) * R * 0.712;
    const cz = Math.sin(a) * R * 0.712;
    geos.push(...roseGeos(cx, cz, R * 0.1));
    geos.push(...leafGeos(cx + Math.cos(a) * R * 0.095, cz + Math.sin(a) * R * 0.095, a + rad(36), R * 0.068));
    geos.push(...leafGeos(cx - Math.cos(a) * R * 0.093, cz - Math.sin(a) * R * 0.093, a + Math.PI - rad(36), R * 0.06));
    // rivet beads at the weld between this rose and the next, on the outer row
    const ba = a + Math.PI / K;
    geos.push(...beadGeos(Math.cos(ba) * R * 0.765, Math.sin(ba) * R * 0.765));
  }

  // ---- small buds on the joins of the inner row, so the two rows rhyme
  for (let i = 0; i < K; i++) {
    const a = ((i + 0.5) / K) * Math.PI * 2;
    geos.push(wire(circlePts(Math.cos(a) * R * 0.66, Math.sin(a) * R * 0.66, R * 0.028, 14), true, WIRE * 0.9));
  }

  // ---- no solid centre: the lace runs all the way in. A third pair of waves
  // hangs off the ring at the inner row's troughs, and one rod spirals out of
  // the heart rose to weld into that row — the middle is open air too.
  const innerRingR = R * 0.618;
  const row3Mean = R * 0.573;
  const row3Amp = R * 0.045;
  const row3Phase = Math.PI / LOBES;
  geos.push(wire(waveRing(row3Mean, row3Amp, LOBES, row3Phase), true, WIRE, 320));
  geos.push(wire(waveRing(row3Mean, -row3Amp, LOBES, row3Phase), true, WIRE, 320));

  // the heart: a larger rose at the centre of the table, beads at its feet
  geos.push(...roseGeos(0, 0, R * 0.13));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.9;
    geos.push(...beadGeos(Math.cos(a) * R * 0.155, Math.sin(a) * R * 0.155, 0.0052));
  }
  // one continuous rod, coiling out of the rose to the third row's trough
  const spiral: [number, number][] = [];
  const endA = 1.068; // a trough angle of the third row
  for (let i = 0; i <= 160; i++) {
    const t = i / 160;
    const a = endA + t * Math.PI * 4;
    const rr = R * (0.1 + t * 0.428);
    spiral.push([Math.cos(a) * rr, Math.sin(a) * rr]);
  }
  geos.push(wire(spiral, false, WIRE * 0.9, 320));
  // buds on the third row's joins
  for (let i = 0; i < K; i++) {
    const a = (i / K) * Math.PI * 2;
    geos.push(wire(circlePts(Math.cos(a) * row3Mean, Math.sin(a) * row3Mean, R * 0.024, 12), true, WIRE * 0.85));
  }

  const lace = mergeGeometries(geos, false);
  geos.forEach((g) => g.dispose());

  const plateRim = new TorusGeometry(innerRingR, WIRE * 1.2, 9, 160);
  const rimOuter = new TorusGeometry(R * 0.975, WIRE * 2.1, 10, 200);
  const rimInner = new TorusGeometry(R * 0.85, WIRE * 1.25, 9, 180);
  return { lace, rimOuter, rimInner, plateRim };
}

export function TableTop3D() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const scene = new Scene();
    const camera = new PerspectiveCamera(32, 1, 0.1, 20);
    camera.position.set(0, 1.08, 1.32);
    camera.lookAt(0, -0.05, 0.02);

    const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFSoftShadowMap;
    el.appendChild(renderer.domElement);
    renderer.domElement.className = 'table-canvas';

    const iron = new MeshStandardMaterial({ color: IRON, roughness: 0.34, metalness: 0.1 });

    const table = new Group();
    scene.add(table);

    const { lace, rimOuter, rimInner, plateRim } = buildLace();

    if (lace) {
      const laceMesh = new Mesh(lace, iron);
      laceMesh.castShadow = true;
      laceMesh.receiveShadow = true;
      table.add(laceMesh);
    }

    for (const g of [rimOuter, rimInner, plateRim]) {
      const m = new Mesh(g, iron);
      m.rotation.x = Math.PI / 2;
      m.castShadow = true;
      m.receiveShadow = true;
      table.add(m);
    }

    // no disc under the lace: the openings look straight through to the room,
    // which is what keeps the top reading as pierced iron and not as a plate

    // the apron under the rim, and the hoop the legs hang from — the rim is a
    // rolled strip of metal, so it has height, not just a line
    const apron = new Mesh(
      new CylinderGeometry(R * 0.955, R * 0.93, 0.022, 64, 1, true),
      new MeshStandardMaterial({ color: IRON, roughness: 0.34, metalness: 0.1, side: 2 }),
    );
    apron.position.y = -0.016;
    apron.castShadow = true;
    table.add(apron);

    const hoop = new Mesh(new TorusGeometry(R * 0.5, 0.008, 8, 160), iron);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = -0.16;
    hoop.castShadow = true;
    table.add(hoop);

    // legs: three, springing from under the rim and splaying outward, so they
    // stand at the edge of the silhouette instead of showing through the heart
    for (const deg of [30, 150, 270]) {
      const a = rad(deg);
      const leg = new Mesh(new CylinderGeometry(0.021, 0.014, 0.44, 20), iron);
      leg.position.set(Math.cos(a) * R * 0.78, -0.24, Math.sin(a) * R * 0.78);
      leg.rotation.set(-Math.sin(a) * 0.22, 0, Math.cos(a) * 0.22);
      leg.castShadow = true;
      table.add(leg);
    }

    const floor = new Mesh(new PlaneGeometry(4, 4), new ShadowMaterial({ opacity: 0.13 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.52;
    floor.receiveShadow = true;
    scene.add(floor);

    scene.add(new HemisphereLight(0xfff8e8, 0xd9c5a2, 0.75));
    const key = new DirectionalLight(0xfff2dc, 2.6);
    key.position.set(0.45, 1.5, 0.85);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.radius = 3;
    key.shadow.bias = -0.0004;
    key.shadow.camera.left = -0.7;
    key.shadow.camera.right = 0.7;
    key.shadow.camera.top = 0.7;
    key.shadow.camera.bottom = -0.7;
    key.shadow.camera.near = 0.2;
    key.shadow.camera.far = 3.5;
    scene.add(key);
    scene.add(new AmbientLight(0xfff4e0, 0.34));

    let alive = true;
    const draw = () => { if (alive) renderer.render(scene, camera); };
    const size = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      draw();
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);
    requestAnimationFrame(size);
    const settle = window.setTimeout(size, 320);

    return () => {
      alive = false;
      window.clearTimeout(settle);
      ro.disconnect();
      scene.traverse((o) => {
        const m = o as Mesh;
        if (m.geometry) m.geometry.dispose();
      });
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="table-top-table" ref={host} aria-hidden="true" />;
}