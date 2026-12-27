import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { steps } from "../data/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const path = "M60 372H262a28 28 0 0 0 28-28V300a28 28 0 0 1 28-28H532a28 28 0 0 0 28-28V200a28 28 0 0 1 28-28H802a28 28 0 0 0 28-28V100a28 28 0 0 1 28-28H1130";
const at = ["left-0 top-[79.5%]", "left-[24.6%] top-[59.5%]", "left-[49.4%] top-[39.5%]", "left-[74.1%] top-[19.5%]"];
/** Where each step begins along the line, from 0 to 1. */
const stepAt = [0, 0.24, 0.49, 0.74];
/** The dot stops just short of the bar, as in the logo. */
const gap = 48;

/** The dot leads the line up each step to the bar. On phones and tablets it travels down beside the steps. */
export function Journey() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 62.5rem) and (prefers-reduced-motion: no-preference)", () => {
      const line = root.current!.querySelector<SVGPathElement>("[data-path]")!;
      const dot = root.current!.querySelector<SVGCircleElement>("[data-dot]")!;
      const length = line.getTotalLength();
      const travel = { t: 0 };
      // One value moves both, so the dot can never leave the end of the line.
      const draw = () => {
        const done = length * travel.t;
        const p = line.getPointAtLength(Math.min(done, length - gap));
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length - done });
        gsap.set(dot, { attr: { cx: p.x, cy: p.y } });
      };
      draw();
      const tl: gsap.core.Timeline = gsap.timeline({ onUpdate: draw, scrollTrigger: { trigger: root.current, start: "60% 88%", onLeaveBack: () => { tl.pause(0); draw(); } } });
      tl.to(travel, { t: 1, duration: 3.2, ease: "none" }, 0.2);
      gsap.utils.toArray<HTMLElement>("li h3").forEach((h, i) => tl.from(h, { y: -10, scale: 0.9, transformOrigin: "0% 100%", duration: 0.5, ease: "back.out(2.5)" }, 0.2 + stepAt[i] * 3.2));
      tl.from("[data-end]", { scaleY: 0, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(2.5)" }, 3.25);
    });
    mm.add("(max-width: 62.49rem) and (prefers-reduced-motion: no-preference)", () => {
      const scrub = { trigger: root.current, start: "top 72%", end: "bottom 62%", scrub: 0.4, invalidateOnRefresh: true };
      gsap.timeline({ defaults: { ease: "none", duration: 1 }, scrollTrigger: scrub })
        .from("[data-side]", { scaleY: 0, transformOrigin: "50% 0%" }, 0)
        .from("[data-side-dot]", { y: () => 28 - root.current!.offsetHeight }, 0);
    });
  }, { scope: root });
  return (
    <div ref={root} className="relative mt-9">
      <svg viewBox="49 0 1092 500" aria-hidden="true" className="hidden w-full overflow-visible lg:block">
        <path data-path d={path} fill="none" stroke="#0D1546" strokeWidth="22" strokeLinecap="round" />
        <path data-end d="M1130 40V104" stroke="#E0186C" strokeWidth="22" strokeLinecap="round" />
        <circle data-dot cx={1130 - gap} cy="72" r="21" fill="#E0186C" />
      </svg>
      <span data-side aria-hidden="true" className="absolute top-0 bottom-3.5 left-[7px] w-3.5 bg-night lg:hidden" />
      <span data-side-dot aria-hidden="true" className="absolute bottom-0 left-0 size-7 rounded-full bg-pink lg:hidden" />
      <ol className="grid gap-8 pl-12 lg:contents">
        {steps.map((s, i) => (
          <li key={s.name} className={`lg:absolute lg:w-[21.5%] ${at[i]}`}><h3>{s.name}</h3><p className="mt-1.5 leading-snug lg:text-[1.0625rem]">{s.text}</p></li>
        ))}
      </ol>
    </div>
  );
}
