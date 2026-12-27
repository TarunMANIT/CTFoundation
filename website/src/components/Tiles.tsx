import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { words, type Tone, type Word } from "../data/content";
import { tone } from "./ui";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const C = { ink: "#2036D6", pink: "#E0186C", turmeric: "#FFC21A", leaf: "#00A878", night: "#0D1546", mist: "#E6ECFF", white: "#fff" } as const;
const bg: Record<Tone, string> = { ink: "bg-ink", pink: "bg-pink", turmeric: "bg-turmeric", leaf: "bg-leaf", night: "bg-night", mist: "bg-mist", white: "bg-white" };

/** Shapes are drawn on a 100 by 100 tile. */
const shapes = {
  quarter: (a: string) => <path d="M0 100A100 100 0 0 1 100 0V100Z" fill={a} />,
  corner: (a: string) => <path d="M0 0A100 100 0 0 0 100 100V0Z" fill={a} />,
  ring: (a: string) => <path d="M0 0H36A64 64 0 0 0 100 64V100A100 100 0 0 1 0 0Z" fill={a} />,
  halves: (a: string, b: string) => <><path d="M0 50A50 50 0 0 1 100 50Z" fill={b} /><path d="M0 100A50 50 0 0 1 100 100Z" fill={a} /></>,
  dot: (a: string) => <circle cx="50" cy="50" r="30" fill={a} />,
  person: (a: string, b: string) => <><circle cx="50" cy="30" r="17" fill={b} /><path d="M12 100V90A38 38 0 0 1 88 90V100Z" fill={a} /></>,
  half: (a: string) => <path d="M0 0H100L0 100Z" fill={a} />,
};
export type Shape = keyof typeof shapes;

const stroke = { fill: "none", stroke: "#fff", strokeWidth: 26 };
/** Line tiles. `turn` is the solved angle. */
const line = (kind: "curve" | "straight", turn: number) => (
  <g transform={`rotate(${turn} 50 50)`}><path d={kind === "curve" ? "M0 50A50 50 0 0 0 50 0" : "M0 50H100"} {...stroke} /></g>
);
const start = <><path d="M100 50H50" {...stroke} /><circle cx="42" cy="50" r="27" fill={C.turmeric} /></>;
const finish = <><path d="M0 50H56" {...stroke} /><rect x="50" y="10" width="26" height="80" fill={C.turmeric} /></>;

type Tile =
  | { k: "shape"; bg: Tone; s: Shape; a: keyof typeof C; b?: keyof typeof C; turn?: number }
  | { k: "line"; bg: Tone; kind: "curve" | "straight"; turn: number }
  | { k: "start" | "finish"; bg: Tone } | { k: "word"; bg: Tone; w: Word };

const Art = ({ children }: { children: React.ReactNode }) => <svg viewBox="0 0 100 100" aria-hidden="true" className="block h-[calc(100%+1px)] w-[calc(100%+1px)]">{children}</svg>;

function TileView({ t }: { t: Tile }) {
  const base = "-mr-px -mb-px block aspect-square overflow-hidden";
  if (t.k === "word") {
    const [te, say, means] = words[t.w];
    return (
      <span className={`${base} ${tone[t.bg]} @container grid content-center justify-items-center text-center`}>
        <span data-word className="block"><span lang="te" className="te block text-[24cqw] whitespace-nowrap">{te}</span><span className="block text-[max(0.75rem,8cqw)] leading-tight">{say}<br />{means}</span></span>
      </span>
    );
  }
  if (t.k === "shape") return <span data-shape className={`${base} ${bg[t.bg]}`}><Art><g transform={`rotate(${t.turn ?? 0} 50 50)`}>{shapes[t.s](C[t.a], C[t.b ?? "white"])}</g></Art></span>;
  if (t.k === "line") return <span data-line className={`${base} ${bg[t.bg]}`}><Art>{line(t.kind, t.turn)}</Art></span>;
  return <span className={`${base} ${bg[t.bg]}`}><Art>{t.k === "start" ? start : finish}</Art></span>;
}

const calm = "(prefers-reduced-motion: no-preference)";
const scramble = [90, -90, 90, 180, -90, 90, -180];

/** Shape tiles turn into place, then the line tiles turn in path order until the line connects. */
function useTurnIn(root: React.RefObject<HTMLElement | null>, delay = 0.5) {
  useGSAP(() => {
    gsap.matchMedia().add(calm, () => {
      const lines = gsap.utils.toArray<HTMLElement>("[data-line]").sort((a, b) => b.offsetTop - a.offsetTop || a.offsetLeft - b.offsetLeft).map((e) => e.querySelector("svg"));
      const art = gsap.utils.toArray<SVGElement>("[data-shape] svg");
      if (art.length) gsap.from(art, { rotation: -90, duration: 1, ease: "power3.inOut", stagger: { each: 0.05, from: "random" } });
      if (lines.length) gsap.from(lines, { rotation: (i: number) => scramble[i % scramble.length], duration: 0.8, ease: "back.out(1.5)", stagger: 0.2, delay });
      const word = gsap.utils.toArray("[data-word]");
      if (word.length) gsap.from(word, { yPercent: 60, autoAlpha: 0, duration: 0.7, ease: "back.out(2)", delay: 0.5 });
    });
  }, { scope: root });
}

const hero: Tile[] = [
  { k: "shape", bg: "mist", s: "quarter", a: "ink" }, { k: "shape", bg: "turmeric", s: "person", a: "ink", b: "pink" }, { k: "shape", bg: "leaf", s: "dot", a: "night" }, { k: "line", bg: "ink", kind: "curve", turn: 180 }, { k: "finish", bg: "pink" },
  { k: "word", bg: "night", w: "chaduvu" }, { k: "shape", bg: "mist", s: "dot", a: "pink" }, { k: "shape", bg: "pink", s: "halves", a: "turmeric" }, { k: "line", bg: "night", kind: "straight", turn: 90 }, { k: "shape", bg: "turmeric", s: "corner", a: "night" },
  { k: "shape", bg: "leaf", s: "ring", a: "night" }, { k: "line", bg: "pink", kind: "curve", turn: 180 }, { k: "line", bg: "ink", kind: "straight", turn: 0 }, { k: "line", bg: "leaf", kind: "curve", turn: 0 }, { k: "shape", bg: "mist", s: "halves", a: "pink", b: "ink", turn: 180 },
  { k: "start", bg: "ink" }, { k: "line", bg: "night", kind: "curve", turn: 0 }, { k: "shape", bg: "turmeric", s: "half", a: "night" }, { k: "shape", bg: "ink", s: "ring", a: "turmeric", turn: 90 }, { k: "shape", bg: "pink", s: "corner", a: "turmeric", turn: 180 },
];

/** Homepage picture. Each line tile is a button: turn them, then join the dot to the bar again. */
export function TileGame() {
  const root = useRef<HTMLDivElement>(null);
  const angles = useRef<Record<number, number>>({});
  const [note, setNote] = useState("Tap the white line tiles to turn them, then join the dot to the bar again.");
  useTurnIn(root, 0.6);

  const turn = (i: number, e: React.MouseEvent<HTMLButtonElement>) => {
    const a = (angles.current[i] ?? 0) + 90;
    angles.current[i] = a;
    gsap.to(e.currentTarget.querySelector("svg"), { rotation: a, duration: matchMedia(calm).matches ? 0.45 : 0, ease: "back.out(1.6)", overwrite: true });
    const left = hero.filter((t, j) => t.k === "line" && (angles.current[j] ?? 0) % (t.kind === "straight" ? 180 : 360) !== 0).length;
    setNote(left === 0 ? "Connected. That is the whole idea." : `${left} ${left === 1 ? "tile" : "tiles"} left to turn.`);
  };
  let n = 0;
  return (
    <div ref={root}>
      <div className="grid grid-cols-5 overflow-hidden">
        {hero.map((t, i) => t.k === "line" ? (
          <button key={i} type="button" aria-label={`Turn line tile ${++n} of 6`} onClick={(e) => turn(i, e)} className="focus-visible:relative focus-visible:z-10"><TileView t={t} /></button>
        ) : <TileView key={i} t={t} />)}
      </div>
      <p aria-live="polite" className="min-h-14 px-5 pt-4 text-base text-slate lg:px-6">{note}</p>
    </div>
  );
}

/** A small tile picture for inner pages. The same line, with the page's own colours. */
export function TileStrip({ colours, art, word }: { colours: [Tone, Tone, Tone, Tone]; art: Shape; word: Word }) {
  const root = useRef<HTMLDivElement>(null);
  useTurnIn(root, 0.3);
  const [a, b, c, d] = colours;
  const pick = (t: Tone): keyof typeof C => (t === "turmeric" ? "pink" : t === "mist" ? "ink" : "turmeric");
  const tiles: Tile[] = [
    { k: "word", bg: a, w: word }, { k: "line", bg: b === "turmeric" || b === "mist" ? "night" : b, kind: "curve", turn: 180 }, { k: "finish", bg: "ink" },
    { k: "start", bg: "night" }, { k: "line", bg: c === "turmeric" || c === "mist" ? "pink" : c === "night" ? "leaf" : c, kind: "curve", turn: 0 }, { k: "shape", bg: d, s: art, a: pick(d) },
  ];
  return <div ref={root} className="grid grid-cols-3 overflow-hidden">{tiles.map((t, i) => <TileView key={i} t={t} />)}</div>;
}

/** Large programme art. It turns a quarter when it, or the [data-panel] around it, is pointed at or focused. */
export function TurningArt({ s, a, b, className = "" }: { s: Shape; a: Tone; b?: Tone; className?: string }) {
  const g = useRef<SVGGElement>(null);
  useGSAP((_, contextSafe) => {
    const mm = gsap.matchMedia();
    mm.add(calm, () => {
      const svg = g.current!.ownerSVGElement!;
      const panel = svg.closest<HTMLElement>("[data-panel]") ?? svg;
      let turns = 0;
      gsap.from(g.current, { rotation: -90, svgOrigin: "50 50", duration: 1, ease: "back.out(1.3)", scrollTrigger: { trigger: svg, start: "top 82%" } });
      const spin = contextSafe!(() => {
        turns += 1;
        gsap.to(g.current, { rotation: turns * 90, svgOrigin: "50 50", duration: 0.6, ease: "back.out(1.4)", overwrite: true });
      });
      // Clicking also focuses the link, so only keyboard focus counts here.
      const focus = (e: Event) => { if ((e.target as Element).matches(":focus-visible")) spin(); };
      panel.addEventListener("pointerenter", spin);
      panel.addEventListener("focusin", focus);
      return () => { panel.removeEventListener("pointerenter", spin); panel.removeEventListener("focusin", focus); };
    });
  }, { scope: g });
  return <svg viewBox="0 0 100 100" aria-hidden="true" preserveAspectRatio="xMidYMid slice" className={`block ${className}`}><g ref={g}>{shapes[s](C[a], C[b ?? "white"])}</g></svg>;
}
