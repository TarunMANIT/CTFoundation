import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { muggu } from "../data/muggu";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** One line drawn around every dot. Each dot appears as the line first passes it. */
export function Muggu({ line = "#fff", dot = "#FFC21A" }: { line?: string; dot?: string }) {
  const root = useRef<SVGSVGElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const p = root.current!.querySelector("path")!;
      const dots = gsap.utils.toArray<SVGCircleElement>("circle");
      const length = p.getTotalLength();
      const first = dots.map(() => 1);
      for (let i = 0; i <= 300; i++) {
        const q = p.getPointAtLength((length * i) / 300);
        muggu.dots.forEach(([x, y], j) => { if (first[j] === 1 && Math.hypot(q.x - x, q.y - y) < 22) first[j] = i / 300; });
      }
      gsap.set(p, { strokeDasharray: length, strokeDashoffset: length });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 78%" } }).to(p, { strokeDashoffset: 0, duration: 3.4, ease: "none" }, 0);
      dots.forEach((d, j) => tl.from(d, { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(3)" }, first[j] * 3.4));
    });
  }, { scope: root });
  return (
    <svg ref={root} viewBox={`-8 -8 ${muggu.w + 16} ${muggu.h + 16}`} aria-hidden="true" className="block w-full">
      {muggu.dots.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill={dot} />)}
      <path d={muggu.path} fill="none" stroke={line} strokeWidth="5" strokeLinejoin="round" />
    </svg>
  );
}
