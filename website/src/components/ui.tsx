import type { ReactNode } from "react";
import { Link } from "react-router";
import { words, type IconName, type Tone, type Word } from "../data/content";
import * as logo from "../data/logo";

export const tone: Record<Tone, string> = {
  ink: "bg-ink text-white", pink: "bg-pink text-white", night: "bg-night text-white",
  turmeric: "bg-turmeric text-night", leaf: "bg-leaf text-night", mist: "bg-mist text-night", white: "bg-white text-night",
};
/** A button colour that stands out on the given background. */
export const buttonOn: Record<Tone, Tone> = { ink: "turmeric", pink: "white", night: "turmeric", turmeric: "night", leaf: "night", mist: "ink", white: "ink" };

const pill = "inline-flex min-h-[3.375rem] items-center rounded-[1.6875rem] px-7 pb-px font-display text-[1.1875rem] leading-tight font-bold transition-[border-radius] duration-200 hover:rounded-lg motion-reduce:transition-none";
export const buttonClass = (t: Tone | "outline") => `${pill} ${t === "outline" ? "shadow-[inset_0_0_0_2.5px_currentColor]" : tone[t]}`;

export function ButtonLink({ to, tone: t = "ink", children }: { to: string; tone?: Tone | "outline"; children: ReactNode }) {
  return <Link to={to} className={buttonClass(t)}>{children}</Link>;
}

export function Logo({ on = "white", className = "" }: { on?: "white" | "colour"; className?: string }) {
  const c = on === "white" ? { line: "#2036D6", accent: "#E0186C", words: "#0D1546" } : { line: "#fff", accent: "#FFC21A", words: "#fff" };
  return (
    <svg viewBox={logo.viewBox} role="img" aria-label="CT Foundation" className={className}>
      <MarkShapes line={c.line} accent={c.accent} />
      {logo.words.map((d) => <path key={d.slice(0, 24)} d={d} fill={c.words} />)}
    </svg>
  );
}

function MarkShapes({ line, accent }: { line: string; accent: string }) {
  return (
    <>
      <g fill="none" strokeWidth="18" strokeLinecap="round"><path d={logo.line} stroke={line} /><path d={logo.bar} stroke={accent} /></g>
      <circle cx="42" cy="73" r="9.5" fill={accent} />
    </>
  );
}

/** The logo mark on its own, always from the brand kit outlines. */
export function Mark({ line = "#fff", accent = "#FFC21A", className = "" }: { line?: string; accent?: string; className?: string }) {
  return <svg viewBox="2 3 125 110" aria-hidden="true" className={className}><MarkShapes line={line} accent={accent} /></svg>;
}

/** Page title and description. React moves these into the document head. */
export function Meta({ title, text }: { title: string; text: string }) {
  return <><title>{title === "CT Foundation" ? title : `${title} | CT Foundation`}</title><meta name="description" content={text} /></>;
}

const icons: Record<IconName, ReactNode> = {
  "learning-support": <><path d="M20 100V52A32 32 0 0 1 100 52V100" /><circle cx="60" cy="64" r="9" /></>,
  scholarships: <><path d="M20 100H50A22 22 0 0 0 72 78V22" /><path d="M46 22H98" /><circle cx="26" cy="66" r="9" /></>,
  mentorship: <><path d="M12 102V72A19 19 0 0 1 50 72V102" /><path d="M72 102V88A16 16 0 0 1 104 88V102" /><circle cx="31" cy="28" r="9" /><circle cx="88" cy="50" r="9" /></>,
  "career-guidance": <><path d="M60 104V70" /><path d="M60 70A28 28 0 0 0 32 42H18" /><path d="M60 70A28 28 0 0 1 88 42H102" /><circle cx="60" cy="20" r="9" /></>,
};
/** Programme icons from the brand kit. They draw themselves when they come into view. */
export function Icon({ name, className = "size-24" }: { name: IconName; className?: string }) {
  return <svg data-icon viewBox="0 0 120 120" aria-hidden="true" className={`block fill-none stroke-current [&_circle]:fill-current [&_circle]:stroke-none ${className}`} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}

/** A Telugu word with its sound and meaning beside it. */
export function Telugu({ word, className = "" }: { word: Word; className?: string }) {
  const [te, say, means] = words[word];
  return <p className={`flex flex-wrap items-baseline gap-x-3 ${className}`}><span lang="te" className="te text-[1.75em]">{te}</span><span>{say}, {means}</span></p>;
}
