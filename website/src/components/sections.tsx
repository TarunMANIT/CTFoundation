import type { ReactNode } from "react";
import { Link } from "react-router";
import { programmes, promises, team, ways, words, type Tone, type Word } from "../data/content";
import { Icon, Mark, Meta, buttonClass, buttonOn, tone } from "./ui";
import { TileStrip, TurningArt, type Shape } from "./Tiles";

export function PageHero({ title, text, meta, colours, art, word, children }: { title: string; text: string; meta: string; colours: [Tone, Tone, Tone, Tone]; art: Shape; word: Word; children?: ReactNode }) {
  return (
    <section className="grid items-center lg:grid-cols-[1.25fr_1fr]">
      <Meta title={meta} text={text} />
      <div className="edge pt-8 pr-5 pb-10 lg:py-14 lg:pr-12">
        <h1 className="lg:text-[clamp(3.5rem,5.6vw,5.75rem)]">{title}</h1>
        <p className="mt-7 max-w-[34em] text-lg text-slate lg:text-xl">{text}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      <TileStrip colours={colours} art={art} word={word} />
    </section>
  );
}

const art: Record<string, Tone> = { "learning-support": "turmeric", scholarships: "pink", mentorship: "night", "career-guidance": "night" };

export function ProgrammeTiles() {
  return (
    <ul className="grid min-[35rem]:mx-5 min-[35rem]:grid-cols-2 lg:wrap lg:grid-cols-4">
      {programmes.map((p) => (
        <li key={p.slug} data-panel className={`${tone[p.tone]} relative grid grid-cols-[6.5rem_1fr] gap-x-5 min-[35rem]:block`}>
          <TurningArt s={p.art} a={art[p.slug]} className="aspect-square w-full" />
          <div className="py-5 pr-5 min-[35rem]:px-7 min-[35rem]:pt-7 min-[35rem]:pb-10">
            <Icon name={p.slug} className="mb-4 -ml-1 size-14 max-[35rem]:hidden" />
            <h3><Link to={`/programmes#${p.slug}`} className="decoration-[3px] underline-offset-[5px] after:absolute after:inset-0 hover:underline">{p.name}</Link></h3>
            <p lang="te" className="te mt-1 text-xl">{p.te}</p>
            <p className="mt-3">{p.short}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const cut = ["rounded-tl-[4rem]", "rounded-tr-[4rem]", "rounded-br-[4rem]", "rounded-bl-[4rem]"];
export function PromiseGrid() {
  return (
    <ul className="grid gap-9 min-[35rem]:grid-cols-2 lg:grid-cols-4">
      {promises.map((p, i) => <li key={p.name}><span data-turn aria-hidden="true" className={`mb-5 block size-16 ${tone[p.tone]} ${cut[i]}`} /><h3>{p.name}</h3><p className="mt-2.5 text-slate">{p.short}</p></li>)}
    </ul>
  );
}

/** Pass `first` to recolour the first panel where the section above is already pink. */
export function WaysToJoin({ first }: { first?: Tone }) {
  return (
    <section aria-label="Take part" className="grid lg:grid-cols-3">
      {ways.map((way, i) => ({ ...way, tone: i === 0 && first ? first : way.tone })).map((w, i) => (
        <div key={w.name} className={`${tone[w.tone]} grid content-start justify-items-start gap-4 px-5 py-14 lg:py-16 lg:pr-8 ${i === 0 ? "lg:edge" : "lg:pl-12"}`}>
          <div><h2>{w.name}</h2><p lang="te" className="te mt-1 text-2xl">{w.te}</p></div>
          <p className="lg:min-h-[3.2em] lg:text-xl">{w.text}</p>
          <Link to={w.to} className={buttonClass(buttonOn[w.tone])}>{w.cta}</Link>
        </div>
      ))}
    </section>
  );
}

/** Heading on the left, text or a list on the right. */
export function Split({ title, children, className = "", id }: { title: string; children: ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`band ${className}`}><div className="wrap grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20"><h2>{title}</h2><div className="lg:text-xl">{children}</div></div></section>;
}

export function RuledList({ items }: { items: { name: string; text: string }[] }) {
  return <ul>{items.map((i) => <li key={i.name} className="relative py-7"><Rule /><h3>{i.name}</h3><p className="mt-2 text-lg">{i.text}</p></li>)}</ul>;
}

/** A line that draws itself across when it comes into view. */
export const Rule = () => <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left bg-current" />;

export function NumberedList({ items, className = "" }: { items: string[][]; className?: string }) {
  return <ol>{items.map(([a, b], i) => <li key={a} className="relative grid grid-cols-[3rem_1fr] gap-4 py-7"><Rule /><span aria-hidden="true" className={`font-display text-5xl leading-none font-bold ${className}`}>{i + 1}</span><div><h3>{a}</h3><p className="mt-2 text-lg">{b}</p></div></li>)}</ol>;
}

/** Abstract people, built from the same arch and dot as the icons. */
const figures = [
  <><path data-body d="M40 200V150A60 60 0 0 1 160 150V200Z" fill="#fff" /><path data-body d="M76 200V170A24 24 0 0 1 124 170V200Z" fill="#E0186C" /><circle data-head cx="100" cy="52" r="30" fill="#FFC21A" /></>,
  <><path data-body d="M30 200A70 70 0 0 1 100 130V200Z" fill="#2036D6" /><path data-body d="M100 130A70 70 0 0 1 170 200H100Z" fill="#0D1546" /><circle data-head cx="100" cy="82" r="34" fill="#E0186C" /></>,
  <><path data-body d="M36 200V100A64 64 0 0 0 100 164V200Z" fill="#FFC21A" /><path data-body d="M164 200V100A64 64 0 0 1 100 164V200Z" fill="#0D1546" /><circle data-head cx="100" cy="82" r="32" fill="#fff" /></>,
];
export function Team() {
  return (
    <section id="team" className="band"><div className="wrap">
      <div className="mb-10 lg:mb-12"><h2>Our team</h2><p lang="te" className="te mt-2 text-2xl text-ink">మన బృందం</p></div>
      <ul className="grid gap-5 sm:grid-cols-3 lg:gap-8">
        {team.map((m) => (
          <li key={m.name} data-member className={`${tone[m.tone]} corners grid grid-cols-[minmax(0,10rem)_1fr] items-end overflow-hidden sm:block`}>
            <svg viewBox="0 0 200 200" aria-hidden="true" className="block w-full pt-4 pl-4 sm:px-[10%] sm:pt-[8%]">{figures[m.figure]}</svg>
            <div className="self-center p-6 sm:bg-mist sm:p-6 sm:text-night lg:px-9 lg:py-8"><h3 className="lg:text-[2.25rem]">{m.name}</h3><p lang="te" className="te mt-1 text-2xl">{m.te}</p></div>
          </li>
        ))}
      </ul>
    </div></section>
  );
}

const band: Word[] = ["chaduvu", "avakasam", "daari", "kala", "guruvu", "future", "kalisi"];
/** Telugu words that slide sideways as the page scrolls. They wrap in place when motion is reduced. */
export function WordBand() {
  return (
    <section aria-label="Telugu words we work by" className="overflow-hidden bg-ink py-10 text-white lg:py-14">
      <ul data-band className="edge flex w-max items-start gap-x-10 pr-5 motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:gap-y-6 lg:gap-x-16">
        {band.map((w) => <li key={w} className="flex items-start gap-x-10 lg:gap-x-16"><div className="text-center"><p lang="te" className="te text-[clamp(3rem,6.4vw,5.5rem)] whitespace-nowrap">{words[w][0]}</p><p>{words[w][1]}, {words[w][2]}</p></div><span aria-hidden="true" className="mt-[clamp(1.6rem,3.4vw,3rem)] block size-5 shrink-0 rounded-full bg-turmeric lg:size-7" /></li>)}
      </ul>
    </section>
  );
}

/** Pages end with one clear next step. */
export function NextPage({ to, title }: { to: string; title: string }) {
  return (
    <section className={tone.night}><Link to={to} className="group wrap flex items-center justify-between gap-6 py-12 lg:py-16">
      <span><span className="block">Next</span><span className="mt-1 block font-display text-[clamp(1.875rem,3.4vw,3rem)] leading-tight font-bold decoration-[3px] underline-offset-[6px] group-hover:underline">{title}</span></span>
      <Mark className="h-16 w-auto shrink-0 lg:h-24" />
    </Link></section>
  );
}
