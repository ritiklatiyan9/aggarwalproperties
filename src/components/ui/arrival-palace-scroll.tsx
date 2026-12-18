'use client'

// Arrival Palace Scroll by Systra Tools, supplied with the project brief.
// https://21st.dev/@systra-tools/components/arrival-palace-scroll
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  House,
  MapPin,
  Store,
  Volume2,
  VolumeX,
} from "lucide-react";
import "./arrival-palace-scroll.css";

const FILM_WEBM_LARGE = "/media/mahal/arrival-1920.webm";
const FILM_MP4_LARGE = "/media/mahal/arrival-1920-48.mp4";
const FILM_WEBM = "/media/mahal/arrival-1280.webm";
const FILM_MP4 = "/media/mahal/arrival-1280-48.mp4";
const WIDE = "(min-width: 1000px)";
const POSTER = "/media/mahal/poster.webp";
/* H.264 first: every phone decodes it in hardware, which is what makes a
   seek land quickly. A browser without it falls through to the WebM. */
const H264_LARGE = 'video/mp4; codecs="avc1.64002a"';
const H264 = 'video/mp4; codecs="avc1.640020"';

const STATEMENT = ["A plot for", "the home", "you imagine."];

const FACTS = [
  { title: "Residential plots", value: "Chopanki & Jhiwana", Icon: House },
  { title: "Main-road shops", value: "Chopanki", Icon: Store },
  { title: "Local office", value: "RIICO Chowk, Bhiwadi", Icon: MapPin },
] as const;

type Property = {
  title: string;
  category: string;
  href: string;
  image: string;
  alt: string;
  text: string;
};

type ArrivalProps = {
  companyName: string;
  registration: string;
  properties: Property[];
};

type Beat = { enter: readonly [number, number]; exit: readonly [number, number] };

const SHOWN = [-1, -0.5] as const;
const NEVER = [2, 2] as const;

const BEATS = {
  nav: { enter: SHOWN, exit: NEVER },
  kicker: { enter: SHOWN, exit: [0.125, 0.19] },
  title: { enter: SHOWN, exit: [0.135, 0.205] },
  noteLocation: { enter: [0.30, 0.345], exit: [0.405, 0.45] },
  noteText: { enter: [0.31, 0.36], exit: [0.41, 0.465] },
  row1: { enter: [0.535, 0.58], exit: [0.70, 0.76] },
  row2: { enter: [0.56, 0.605], exit: [0.70, 0.76] },
  row3: { enter: [0.585, 0.63], exit: [0.70, 0.76] },
  brand: { enter: [0.535, 0.58], exit: [0.70, 0.76] },
  kicker2: { enter: [0.83, 0.88], exit: NEVER },
  title2: { enter: [0.845, 0.895], exit: NEVER },
  cta: { enter: [0.865, 0.925], exit: NEVER },
} satisfies Record<string, Beat>;

type Name = keyof typeof BEATS;

// Coalesce input while the decoder is busy. Seek directly to the newest
// requested frame as soon as it is ready, including when scrolling backwards.
function createScrubber(video: HTMLVideoElement) {
  let requestedTime = 0;
  let lastFrame = -1;
  let lastRequest = -Infinity;
  const seek = () => {
    if (video.readyState < 1 || !video.paused) return;
    // WebKit can leave seeking set after the decoder goes idle. Allow
    // newer input to supersede a stalled request without flooding it.
    const now = performance.now();
    if (video.seeking && now - lastRequest < 80) return;
    const fps = video.currentSrc.endsWith(".webm") ? 24 : 48;
    const frame = Math.floor(requestedTime * fps);
    if (frame === lastFrame) return;
    lastFrame = frame;
    const target = (frame + 0.5) / fps;
    if (Math.abs(target - video.currentTime) > 0.5 / fps) {
      lastRequest = now;
      video.currentTime = target;
    }
  };
  const sync = () => {
    lastFrame = -1;
    seek();
  };
  video.addEventListener("loadedmetadata", sync);
  video.addEventListener("pause", sync);
  video.addEventListener("seeked", seek);
  return {
    update(time: number) {
      requestedTime = time;
      seek();
    },
    dispose() {
      video.removeEventListener("loadedmetadata", sync);
      video.removeEventListener("pause", sync);
      video.removeEventListener("seeked", seek);
    },
  };
}

/** Seconds into the take where the camera is held: a frame short of the end,
    because seeking onto the very last one fires `ended`, and some browsers
    then show the first. */
const HALT = 7.89;

/* Scroll progress against film seconds. The flat stretches are where a line
   is read; the steep ones are where the camera travels and nothing is
   written. */
const TRAVEL: readonly (readonly [number, number])[] = [
  [0, 0],
  [0.2, 1.15], // over the grounds, under the opening line
  [0.32, 2.45], // down towards the gate, film only
  [0.44, 2.85], // at the gate, all but still, under the arrival note
  [0.54, 4.1], // through the arch, film and sound only
  [0.74, 5.48], // along the pool, slowly, while the statement gathers and holds
  [0.84, 6.87], // the water and the fountain, film only
  [0.95, HALT], // slowing into the held frame, under the close
];
/** Where the film is held and the zoom takes over. */
const FILM_END = TRAVEL[TRAVEL.length - 1][0];

/* Tangents for a monotone cubic through TRAVEL, worked out once. A straight
   line between the points would change speed with a jolt at every point;
   this keeps the speed continuous and never runs backwards. */
const TANGENTS = (() => {
  const n = TRAVEL.length;
  const d: number[] = [];
  for (let i = 0; i < n - 1; i += 1) {
    d.push((TRAVEL[i + 1][1] - TRAVEL[i][1]) / (TRAVEL[i + 1][0] - TRAVEL[i][0]));
  }
  const m = new Array<number>(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i += 1) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i += 1) {
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const q = a * a + b * b;
    if (q > 9) {
      const t = 3 / Math.sqrt(q);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return m;
})();

/** The film second for a share of the drive. */
const filmTime = (p: number) => {
  if (p >= FILM_END) return HALT;
  let i = 0;
  while (i < TRAVEL.length - 2 && p > TRAVEL[i + 1][0]) i += 1;
  const [x0, y0] = TRAVEL[i];
  const [x1, y1] = TRAVEL[i + 1];
  const h = x1 - x0;
  const t = Math.min(1, Math.max(0, (p - x0) / h));
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    (2 * t3 - 3 * t2 + 1) * y0 +
    (t3 - 2 * t2 + t) * h * TANGENTS[i] +
    (-2 * t3 + 3 * t2) * y1 +
    (t3 - t2) * h * TANGENTS[i + 1]
  );
};

const ZOOM = 0.055;
const HUB = 4;

const DUSK: (Beat & { coverage: number })[] = [
  { enter: [0.29, 0.33], exit: [0.44, 0.49], coverage: 0.2 },
  { enter: [0.8, 0.87], exit: NEVER, coverage: 0.34 },
];

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

/** Ease in and out without a sudden change in speed. */
const walk = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
/** The zoom starts at a pace and slows to a quarter of it, but never to
    nothing: a picture that stops growing while it is still on screen reads
    as a video that has ended, and this one is meant to still be moving when
    it is gone. */
const driveOn = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * (1.6 - 0.6 * t));

const SOUND = {
  birds: "/media/mahal/birds.mp3",
  fountain: "/media/mahal/fountain.mp3",
  water: "/media/mahal/water.mp3",
  room: "/media/mahal/room.mp3",
  crickets: "/media/mahal/crickets.mp3",
} as const;
const CALLS = ["/media/mahal/call-1.mp3", "/media/mahal/call-2.mp3"] as const;
/** A peacock somewhere in the grounds, far off. Rare on purpose: heard once
    it is part of the place, heard every few seconds it is a sound effect. */
const PEACOCK = "/media/mahal/peacock.mp3";
/** Air moving through the stone arch, once, as the camera passes under it. */
const GATE = "/media/mahal/gate.mp3";
/** The film second the camera enters the arch. The air takes a second and a
    half to swell, so it peaks while the stone is on both sides. */
const GATE_TIME = 2.8;
/** How loud each loop may get at most. The two waters are the densest and
    the easiest to hear as noise, so they get the least; the pool only lies
    under the fountain. The crickets are a floor under the evening, heard
    when listened for and never before. */
const TIP = { birds: 0.9, fountain: 0.45, water: 0.3, room: 0.75, crickets: 0.32 } as const;

type Track = keyof typeof SOUND;
type Mix = Record<Track, number> & { muffled: number };

type Anlage = {
  set: (m: Mix) => void;
  gate: () => void;
  toggle: (soundOn: boolean) => void;
  setVisible: (yes: boolean) => void;
  close: () => void;
};

/** Where a decoded loop really starts and ends. An mp3 decoder may leave a
    few milliseconds of silence at either end, and a loop that plays them
    stutters once per turn. */
const bounds = (b: AudioBuffer) => {
  const d = b.getChannelData(0);
  let a = 0;
  while (a < Math.min(d.length, 6000) && Math.abs(d[a]) < 1e-4) a += 1;
  let e = d.length - 1;
  while (e > d.length - 6000 && e > a && Math.abs(d[e]) < 1e-4) e -= 1;
  return [a / b.sampleRate, (e + 1) / b.sampleRate] as const;
};

const buildSound = (): Anlage | null => {
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  const ctx = new Ctx();
  const sum = ctx.createGain();
  sum.gain.value = 0;
  sum.connect(ctx.destination);
  // Everything outside goes through one filter, so glass and walls take the
  // top off the birds and the water together.
  const muffled = ctx.createBiquadFilter();
  muffled.type = "lowpass";
  muffled.frequency.value = 16000;
  muffled.Q.value = 0.4;
  muffled.connect(sum);
  const tracks: Record<Track, GainNode> = {
    birds: ctx.createGain(),
    fountain: ctx.createGain(),
    water: ctx.createGain(),
    room: ctx.createGain(),
    crickets: ctx.createGain(),
  };
  tracks.birds.connect(muffled);
  tracks.fountain.connect(muffled);
  tracks.water.connect(muffled);
  tracks.crickets.connect(muffled);
  tracks.room.connect(sum);
  for (const g of Object.values(tracks)) g.gain.value = 0;

  let calls: AudioBuffer[] = [];
  let soundOn = false;
  let onScreen = true;
  let peacock: AudioBuffer | null = null;
  let air: AudioBuffer | null = null;
  let nextCall = 0;
  let nextPeacock = 0;
  let sleep = 0;
  const alt: Mix = { birds: -1, fountain: -1, water: -1, room: -1, crickets: -1, muffled: -1 };

  const loadBuffer = async (url: string) => {
    const reply = await fetch(url);
    return ctx.decodeAudioData(await reply.arrayBuffer());
  };
  void Promise.all([...Object.values(SOUND), ...CALLS, PEACOCK, GATE].map(loadBuffer))
    .then((puffer) => {
      (Object.keys(SOUND) as Track[]).forEach((track, i) => {
        const b = puffer[i];
        const [a, e] = bounds(b);
        const q = ctx.createBufferSource();
        q.buffer = b;
        q.loop = true;
        q.loopStart = a;
        q.loopEnd = e;
        q.connect(tracks[track]);
        // Each loop starts somewhere else, so their turns never line up.
        q.start(0, a + Math.random() * (e - a));
      });
      calls = puffer.slice(Object.keys(SOUND).length, -2);
      peacock = puffer[puffer.length - 2];
      air = puffer[puffer.length - 1];
    })
    .catch(() => {});

  const updateLevel = () => {
    const loud = soundOn && onScreen;
    window.clearTimeout(sleep);
    if (loud && ctx.state !== "running") void ctx.resume();
    sum.gain.setTargetAtTime(loud ? 1 : 0, ctx.currentTime, loud ? 0.6 : 0.2);
    // Once it is quiet the context is put to sleep, so a page left open
    // with the sound switched on costs nothing while it is scrolled away.
    if (!loud) sleep = window.setTimeout(() => void ctx.suspend(), 1200);
  };

  const call = (strength: number, b = calls[Math.floor(Math.random() * calls.length)]) => {
    if (!b) return;
    const q = ctx.createBufferSource();
    q.buffer = b;
    q.playbackRate.value = 0.93 + Math.random() * 0.14;
    const g = ctx.createGain();
    g.gain.value = (0.3 + Math.random() * 0.35) * strength;
    q.connect(g);
    if (typeof ctx.createStereoPanner === "function") {
      const side = ctx.createStereoPanner();
      side.pan.value = (Math.random() * 2 - 1) * 0.75;
      g.connect(side);
      side.connect(muffled);
    } else {
      g.connect(muffled);
    }
    q.start();
  };

  return {
    set(m) {
      if (!soundOn || ctx.state !== "running") return;
      const current = ctx.currentTime;
      for (const track of Object.keys(SOUND) as Track[]) {
        if (Math.abs(m[track] - alt[track]) < 0.01) continue;
        alt[track] = m[track];
        tracks[track].gain.setTargetAtTime(m[track] * TIP[track], current, 0.35);
      }
      if (Math.abs(m.muffled - alt.muffled) >= 0.01) {
        alt.muffled = m.muffled;
        // From open air to behind glass on a log scale, the way it is heard.
        muffled.frequency.setTargetAtTime(16000 * Math.pow(900 / 16000, m.muffled), current, 0.35);
      }
      const clock = performance.now();
      if (calls.length && m.birds > 0.35 && clock > nextCall) {
        if (nextCall) call(m.birds);
        nextCall = clock + 3500 + Math.random() * 6500;
      }
      // Once the courtyard is reached, and never soon after the last one.
      if (peacock && m.fountain > 0.4 && clock > nextPeacock) {
        if (nextPeacock) call(0.55, peacock);
        nextPeacock = clock + 16000 + Math.random() * 20000;
      }
    },
    gate() {
      if (!soundOn || !air || ctx.state !== "running") return;
      // Straight to the sum, past the filter: this is the arch itself.
      const q = ctx.createBufferSource();
      q.buffer = air;
      const g = ctx.createGain();
      g.gain.value = 0.7;
      q.connect(g);
      g.connect(sum);
      q.start();
    },
    toggle(yes) {
      soundOn = yes;
      updateLevel();
    },
    setVisible(yes) {
      onScreen = yes;
      updateLevel();
    },
    close() {
      window.clearTimeout(sleep);
      void ctx.close();
    },
  };
};

/** A piecewise line through [position, value] pairs, eased per piece. */
const curve = (points: readonly (readonly [number, number])[], u: number) => {
  if (u <= points[0][0]) return points[0][1];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    if (u <= x1) return y0 + (y1 - y0) * walk((u - x0) / (x1 - x0));
  }
  return points[points.length - 1][1];
};

const KLANG = {
  fountain: [
    [2.5, 0],
    [4, 0.55],
    [5.25, 0.9],
    [7.9, 1],
  ],
  birds: [
    [0, 1],
    [2.65, 0.85],
    [4.4, 0.45],
    [7.9, 0.35],
  ],
  water: [
    [2.2, 0],
    [4, 0.8],
    [5.25, 1],
  ],
  room: [
    [0, 0.15],
    [3.5, 0.2],
    [5.25, 0.55],
  ],
  crickets: [
    [4.4, 0],
    [5.9, 0.7],
    [7.9, 1],
  ],
  muffled: [
    [2.6, 0],
    [3.2, 0.45],
    [3.9, 0],
  ],
} as const;

/* The sections below the drive arrive in reading order, one piece after the
   next: label, headline, text, link. Each piece rises 18 px while it fades
   in, and the next one starts 0.14 s later, close enough that the group reads
   as one arrival and far enough apart that the eye is led down it. */
const SOFT = [0.22, 1, 0.36, 1] as const;

const LEVEL: Variants = {
  exit: { opacity: 0, y: 18 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.9, ease: SOFT } },
};

/** A group that starts its pieces one after the other once it is in view.
    Without motion the group simply stands there. */
const sequence = (calm: boolean, lag = 0) =>
  calm
    ? {}
    : {
        initial: "exit",
        whileInView: "enter",
        viewport: { once: true, margin: "0px 0px -12% 0px" },
        variants: {
          exit: {},
          enter: { transition: { staggerChildren: 0.14, delayChildren: lag } },
        },
      };

/** Strongest opacity a light grain and a dark grain can get. The light ones
    carry the texture on the black, the dark ones on the lit stone. */
const GRAIN = { bright: 0.034, dark: 0.056, tile: 256 };

/** One tile of white noise: every pixel independently light or dark, each at
    its own small opacity. Drawn once; the page repeats it. */
const grainTile = () => {
  const c = document.createElement("canvas");
  c.width = GRAIN.tile;
  c.height = GRAIN.tile;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(GRAIN.tile, GRAIN.tile);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const bright = Math.random() < 0.5;
    const value = bright ? 255 : 0;
    d[i] = value;
    d[i + 1] = value;
    d[i + 2] = value;
    d[i + 3] = Math.round(Math.random() * (bright ? GRAIN.bright : GRAIN.dark) * 255);
  }
  ctx.putImageData(image, 0, 0);
  return c.toDataURL("image/png");
};

function PropertyImage({ image, alt, calm }: { image: string; alt: string; calm: boolean }) {
  const windowPane = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: windowPane, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <motion.div ref={windowPane} className="aps-project-image" variants={calm ? undefined : LEVEL}>
      <motion.img
        src={image}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={calm ? undefined : { y }}
      />
    </motion.div>
  );
}

// Match the server markup on hydration, then follow changes to the OS setting.
const reducedMotion = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(update: () => void) {
  const preference = window.matchMedia(reducedMotion);
  preference.addEventListener("change", update);
  return () => preference.removeEventListener("change", update);
}

export function ArrivalPalaceScroll({ companyName, registration, properties }: ArrivalProps) {
  const calm = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(reducedMotion).matches,
    () => false,
  );
  const level = calm ? undefined : LEVEL;
  const segment = useRef<HTMLDivElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const cta = useRef<HTMLAnchorElement>(null);
  const arrow = useRef<HTMLSpanElement>(null);
  const blende = useRef<HTMLDivElement>(null);
  const grain = useRef<HTMLDivElement>(null);
  const parts = useRef<Partial<Record<Name, HTMLElement | null>>>({});
  const anlage = useRef<Anlage | null>(null);
  const [sound, setSound] = useState(false);
  /** Whether the sound has been on at least once: until then the switch
      says why it is there. */
  const [heard, setHeard] = useState(false);
  const lane = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const hold = useCallback(
    (name: Name) => (el: HTMLElement | null) => {
      parts.current[name] = el;
    },
    [],
  );

  const toggleSound = () => {
    if (!anlage.current) anlage.current = buildSound();
    if (!anlage.current) return;
    const fresh = !sound;
    anlage.current.toggle(fresh);
    setSound(fresh);
    if (fresh) setHeard(true);
  };
  useEffect(() => () => {
    anlage.current?.close();
    anlage.current = null;
  }, []);

  /* The grain is made in the browser, once, because it has to know the
     screen: a tile of 256 grains shown 256 / density CSS pixels wide puts
     every grain on exactly one device pixel. It does not move, so it is
     there with reduced motion as well. */
  useEffect(() => {
    const el = grain.current;
    if (!el) return;
    const tile = grainTile();
    if (!tile) return;
    const side = GRAIN.tile / (window.devicePixelRatio || 1);
    el.style.backgroundImage = `url(${tile})`;
    el.style.backgroundSize = `${side}px ${side}px`;
  }, []);

  useEffect(() => {
    if (calm || window.matchMedia(reducedMotion).matches) return;
    const el = segment.current;
    const image = frameBox.current;
    if (!el || !image) return;
    const v = film.current;
    const scrubber = v && createScrubber(v);

    let kicked = false;
    const wake = () => {
      if (kicked || !v) return;
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute("muted", "");
      const run = v.play();
      if (!run) return;
      run
        .then(() => {
          kicked = true;
          v.pause();
        })
        .catch(() => {});
    };
    wake();
    window.addEventListener("touchend", wake, { passive: true });
    window.addEventListener("pointerup", wake, { passive: true });

    const pointer = { x: 0, y: 0, shown: false };
    const remember = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.shown = true;
    };
    const forget = () => {
      pointer.shown = false;
    };
    window.addEventListener("pointermove", remember, { passive: true });
    window.addEventListener("pointerleave", forget);

    const last = new WeakMap<HTMLElement, Record<string, string>>();
    const write = (el: HTMLElement, property: string, value: string) => {
      let alt = last.get(el);
      if (!alt) last.set(el, (alt = {}));
      if (alt[property] === value) return;
      alt[property] = value;
      el.style.setProperty(property, value);
    };

    const set = (name: Name, p: number, travel = 18) => {
      const target = parts.current[name];
      if (!target) return;
      const t = BEATS[name];
      const enter = walk(clamp((p - t.enter[0]) / (t.enter[1] - t.enter[0])));
      const exit = walk(clamp((p - t.exit[0]) / (t.exit[1] - t.exit[0])));
      const visibility = enter * (1 - exit);
      const blur = (1 - enter) * 3 + exit * 1.5;
      write(target, "opacity", visibility.toFixed(3));
      write(
        target,
        "transform",
        `translate3d(0, ${((1 - enter) * travel - exit * 8).toFixed(2)}px, 0)`,
      );
      // No filter at all once a piece is sharp: a blur of nothing is still
      // a filter the browser has to apply.
      write(target, "filter", blur < 0.01 ? "none" : `blur(${blur.toFixed(2)}px)`);
      write(target, "visibility", visibility < 0.002 ? "hidden" : "visible");
    };

    let frame = 0;
    let running = false;
    let initial = true;
    let actual = 0;
    let previousProgress = -1;
    let angle = 0;
    let lastZoom = "";
    let zoomActual = 0;
    let lastTime = 0;
    let gateReady = true;
    let lastGate = Number.POSITIVE_INFINITY;
    const beat = (current: number) => {
      if (!running) return;
      frame = requestAnimationFrame(beat);
      // Lenis smooths wheel input. A short, time-based follow also softens
      // native touch and keyboard scrolling, independent of refresh rate.
      const dt = lastTime ? Math.min(64, current - lastTime) : 16.7;
      lastTime = current;
      const follow = 1 - Math.exp(-dt / 85);

      const high = image.clientHeight;
      const r = el.getBoundingClientRect();
      if (r.bottom < -high * 0.3 || r.top > window.innerHeight * 1.3) return;
      const range = Math.max(1, r.height - high);
      const goal = clamp(-r.top / range);
      // A page reloaded halfway down starts where it is, not at the top.
      if (initial) {
        actual = goal;
        initial = false;
      }
      actual += (goal - actual) * follow;
      if (Math.abs(goal - actual) < 0.00005) actual = goal;
      const p = actual;
      const changed = p !== previousProgress;
      previousProgress = p;
      const ctaRect = p >= BEATS.cta.enter[0] ? cta.current?.getBoundingClientRect() : null;
      const time = filmTime(p);

      /* The arch sounds once, when the film crosses the moment the camera
         enters it going forwards. Scrolling back well before it arms it
         again. */
      if (gateReady && time >= GATE_TIME && lastGate < GATE_TIME) {
        anlage.current?.gate();
        gateReady = false;
      }
      if (time < GATE_TIME - 0.6) gateReady = true;
      lastGate = time;

      if (v) {
        if (changed || v.seeking) scrubber?.update(time);

        const zoomTarget = clamp((-r.top - FILM_END * range) / ((1 - FILM_END) * range + high));
        zoomActual += (zoomTarget - zoomActual) * follow;
        if (Math.abs(zoomTarget - zoomActual) < 0.0004) zoomActual = zoomTarget;
        const z = driveOn(zoomActual);
        const size = `translate3d(0, ${(-HUB * z).toFixed(2)}px, 0) scale(${(1 + ZOOM * z).toFixed(4)})`;
        if (size !== lastZoom) {
          v.style.transform = size;
          lastZoom = size;
        }
      }

      if (changed) {
        set("nav", p, 10);
        set("kicker", p, 14);
        set("title", p, 22);
        set("noteLocation", p, 12);
        set("noteText", p, 16);
        set("row1", p, 20);
        set("row2", p, 20);
        set("row3", p, 20);
        set("brand", p, 10);
        set("kicker2", p, 14);
        set("title2", p, 20);
        set("cta", p, 18);
      }

      anlage.current?.set({
        birds: curve(KLANG.birds, time),
        fountain: curve(KLANG.fountain, time),
        water: curve(KLANG.water, time),
        room: curve(KLANG.room, time),
        crickets: curve(KLANG.crickets, time),
        muffled: curve(KLANG.muffled, time),
      });

      const dark = blende.current;
      if (dark && changed) {
        let coverage = 0;
        for (const d of DUSK) {
          const enter = walk(clamp((p - d.enter[0]) / (d.enter[1] - d.enter[0])));
          const exit = walk(clamp((p - d.exit[0]) / (d.exit[1] - d.exit[0])));
          coverage = Math.max(coverage, enter * (1 - exit) * d.coverage);
        }
        write(dark, "opacity", coverage.toFixed(3));
      }

      /* The arrow turns towards the hand once the hand is near, and eases back
         to level when it is not. Near is measured from the button rather than
         from the window, so it behaves the same in a card as on a page. */
      const arrowEl = arrow.current;
      if (arrowEl && ctaRect && ctaRect.width > 0) {
        let target = 0;
        if (pointer.shown) {
          const dx = pointer.x - (ctaRect.left + ctaRect.width / 2);
          const dy = pointer.y - (ctaRect.top + ctaRect.height / 2);
          const nah = 1 - clamp((Math.hypot(dx, dy) - ctaRect.width / 2) / 340);
          target = nah > 0 ? (Math.atan2(dy, dx) * 180) / Math.PI : 0;
          target *= nah;
        }
        let travel = target - angle;
        while (travel > 180) travel -= 360;
        while (travel < -180) travel += 360;
        angle += travel * (1 - Math.exp(-dt / 150));
        write(arrowEl, "transform", `rotate(${angle.toFixed(2)}deg)`);
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(beat);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(frame);
    };
    // The sound goes quiet with the drive: scrolled away or in a hidden tab.
    let inImage = false;
    const audible = () => anlage.current?.setVisible(inImage && !document.hidden);
    const awake = new IntersectionObserver(
      ([entry]) => {
        inImage = !!entry?.isIntersecting;
        if (inImage) start();
        else pause();
        audible();
      },
      { rootMargin: "35% 0px" },
    );
    awake.observe(el);
    document.addEventListener("visibilitychange", audible);

    return () => {
      awake.disconnect();
      anlage.current?.setVisible(false);
      scrubber?.dispose();
      v?.pause();
      v?.style.removeProperty("transform");
      blende.current?.style.removeProperty("opacity");
      arrow.current?.style.removeProperty("transform");
      for (const part of Object.values(parts.current)) {
        part?.removeAttribute("style");
      }
      document.removeEventListener("visibilitychange", audible);
      pause();
      window.removeEventListener("pointermove", remember);
      window.removeEventListener("pointerleave", forget);
      window.removeEventListener("touchend", wake);
      window.removeEventListener("pointerup", wake);
    };
  }, [calm]);

  return (
    <section id="top" className="arrival-palace-scroll" aria-labelledby="landing-title">

      <div className="aps-segment" ref={segment}>
        <div className="aps-frame" ref={frameBox}>
          <video
            ref={film}
            className="aps-film"
            poster={POSTER}
            preload={calm ? "none" : "auto"}
            muted
            playsInline
            disablePictureInPicture
            aria-label="A slow camera move across a forecourt, through a stone gate and along a long water pool towards a palace facade at dusk"
          >
            <source src={FILM_MP4_LARGE} type={H264_LARGE} media={WIDE} />
            <source src={FILM_WEBM_LARGE} type="video/webm" media={WIDE} />
            <source src={FILM_MP4} type={H264} />
            <source src={FILM_WEBM} type="video/webm" />
          </video>

          <div className="aps-veil" aria-hidden />
          <div className="aps-dusk" ref={blende} aria-hidden />

          <div className="aps-controls" data-aps ref={hold("nav")}>
            <a href="#landing-projects" className="aps-project-link">
              <ArrowDown size={17} strokeWidth={1.5} aria-hidden />
              Explore projects
            </a>
            {registration && <span className="aps-credit">RERA {registration}</span>}
            {!calm && (
              <button
                type="button"
                className="aps-sound"
                aria-pressed={sound}
                onClick={toggleSound}
              >
                {!heard ? (
                  <>
                    <VolumeX size={16} strokeWidth={1.5} aria-hidden />
                    Best with sound
                  </>
                ) : sound ? (
                  <>
                    <Volume2 size={13} strokeWidth={1.5} aria-hidden />
                    Sound on
                  </>
                ) : (
                  <>
                    <VolumeX size={13} strokeWidth={1.5} aria-hidden />
                    Sound off
                  </>
                )}
              </button>
            )}
          </div>

          <div className="aps-stage">
            <div className="aps-opening">
              <p className="aps-kicker" data-aps ref={hold("kicker")}>
                <span className="aps-rein">Chopanki · Jhiwana</span>
              </p>
              <h1 id="landing-title" className="aps-title" data-aps ref={hold("title")}>
                <span className="aps-rein">Plots &amp; shops near Bhiwadi.</span>
              </h1>
            </div>

            <div className="aps-note">
              <p className="aps-note-location" data-aps ref={hold("noteLocation")}>
                Chopanki
              </p>
              <p className="aps-note-text" data-aps ref={hold("noteText")}>
                Residential plots and main-road shops.
              </p>
            </div>

            <p className="aps-statement">
              {STATEMENT.map((row, i) => (
                <span key={row} data-aps ref={hold(i === 0 ? "row1" : i === 1 ? "row2" : "row3")}>
                  {row}
                </span>
              ))}
            </p>

            <p className="aps-brand" data-aps ref={hold("brand")}>
              Jhiwana
            </p>

            <div className="aps-target">
              <div className="aps-target-word">
                <p className="aps-kicker" data-aps ref={hold("kicker2")}>
                  {companyName}
                </p>
                <h2 className="aps-title" data-aps ref={hold("title2")}>
                  See the sites.
                </h2>
              </div>
              <div className="aps-cta-wrap" data-aps ref={hold("cta")}>
                <a href="#properties" className="aps-cta" ref={cta} aria-label="Explore our properties">
                  <span className="aps-ring" aria-hidden>
                    <svg viewBox="0 0 132 132">
                      <defs>
                        <path
                          id={`aps-lane-${lane}`}
                          d="M 66,14 a 52,52 0 1,1 -0.1,0"
                          fill="none"
                        />
                      </defs>
                      <text>
                        {/* Set to the exact circumference, so the ring joins up
                            instead of leaving a gap at the top. */}
                        <textPath
                          href={`#aps-lane-${lane}`}
                          startOffset="0"
                          textLength="326.7"
                          lengthAdjust="spacing"
                        >
                          EXPLORE · EXPLORE · EXPLORE ·
                        </textPath>
                      </text>
                    </svg>
                  </span>
                  <span className="aps-arrow" ref={arrow} aria-hidden>
                    <ArrowRight strokeWidth={1.5} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="aps-outro" aria-hidden />
      </div>

      <div id="properties" className="aps-intro">
        <motion.div {...sequence(calm)}>
          <motion.p className="aps-label" variants={level}>
            {companyName}
          </motion.p>
          <motion.h2 className="aps-intro-title" variants={level}>
            Find your place <em className="aps-italic">to build.</em>
          </motion.h2>
          <motion.p className="aps-intro-text" variants={level}>
            Walk the site with our team and see the access roads and plot boundaries for yourself.
          </motion.p>
          <motion.dl className="aps-facts" variants={level}>
            {FACTS.map(({ title, value, Icon }) => (
              <div key={title}>
                <dt className="aps-fact-title">
                  <Icon strokeWidth={1.25} aria-hidden />
                  {title}
                </dt>
                <dd className="aps-fact-value">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      <div className="aps-projects" id="landing-projects">
        <motion.div className="aps-projects-head" {...sequence(calm)}>
          <div>
            <motion.p className="aps-label" variants={level}>Projects &amp; services</motion.p>
            <motion.h2 className="aps-projects-title" variants={level}>
              Property around <em className="aps-italic">Bhiwadi.</em>
            </motion.h2>
          </div>
          <motion.div variants={level}>
            <a className="aps-full" href="#enquire">
              Plan a site visit
              <ArrowRight strokeWidth={1.5} aria-hidden />
            </a>
          </motion.div>
        </motion.div>

        <ul className="aps-raster">
          {properties.map((property, i) => (
            <motion.li key={property.href} {...sequence(calm, i * 0.14)}>
              <a href={property.href} className="aps-project">
                <PropertyImage image={property.image} alt={property.alt} calm={calm} />
                <motion.p className="aps-project-category" variants={level}>
                  {property.category}
                </motion.p>
                <motion.h3 className="aps-project-title" variants={level}>
                  {property.title}
                  <ArrowUpRight size={22} strokeWidth={1.4} aria-hidden />
                </motion.h3>
                <motion.p className="aps-project-text" variants={level}>
                  {property.text}
                </motion.p>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="aps-grain-track" aria-hidden>
        <div className="aps-grain" ref={grain} />
      </div>
    </section>
  );
}

export default ArrivalPalaceScroll;
