import type { RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

let visited = "";

/**
 * Motion shared by every page. The idea is always the same: things turn into place, and lines draw.
 * Nothing here runs for visitors who ask for reduced motion.
 */
export function usePageMotion(main: RefObject<HTMLElement | null>, wipe: RefObject<HTMLElement | null>, page: string) {
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const all = <T extends Element>(s: string) => gsap.utils.toArray<T>(s, main.current);

      // Colour columns lift away after a page change. They never block a click.
      if (wipe.current && visited && visited !== page) {
        gsap.set(wipe.current, { display: "grid" });
        gsap.fromTo(wipe.current.children, { scaleY: 1, transformOrigin: "50% 0%" }, { scaleY: 0, duration: 0.55, ease: "power3.inOut", stagger: 0.06, onComplete: () => { gsap.set(wipe.current, { display: "none" }); } });
      }
      visited = page;

      // Headings: each word turns up from its baseline.
      all<HTMLElement>("h1, h2").forEach((h) => {
        const top = h.tagName === "H1";
        const split = SplitText.create(h, { type: "words" });
        gsap.from(split.words, { rotation: 14, yPercent: 55, autoAlpha: 0, transformOrigin: "0% 100%", duration: 0.7, ease: "back.out(1.7)", stagger: 0.05, delay: top ? 0.1 : 0, scrollTrigger: top ? undefined : { trigger: h, start: "top 88%" } });
      });

      // Rules draw across, and small shapes turn into place.
      all("[data-rule]").forEach((r) => gsap.from(r, { scaleX: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: r, start: "top 92%" } }));
      all("[data-turn]").forEach((t, i) => gsap.from(t, { rotation: -180, scale: 0.4, duration: 0.8, ease: "back.out(1.6)", delay: (i % 4) * 0.08, scrollTrigger: { trigger: t, start: "top 90%" } }));

      // Icons: the line draws, then the dot lands.
      all<SVGSVGElement>("[data-icon]").forEach((svg) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: "top 88%" } });
        svg.querySelectorAll("path").forEach((p) => {
          const l = p.getTotalLength();
          tl.fromTo(p, { strokeDasharray: l, strokeDashoffset: l, autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 1, duration: 0.6, ease: "power2.inOut" }, "<0.12");
        });
        tl.from(svg.querySelectorAll("circle"), { y: -26, autoAlpha: 0, duration: 0.55, ease: "bounce.out", stagger: 0.12 }, "-=0.15");
      });

      // Team: shoulders rise, then the head drops in.
      all("[data-member]").forEach((m, i) => {
        gsap.timeline({ delay: i * 0.12, scrollTrigger: { trigger: m, start: "top 80%" } })
          .from(m.querySelectorAll("[data-body]"), { yPercent: 110, duration: 0.7, ease: "power3.out", stagger: 0.12 })
          .from(m.querySelector("[data-head]"), { y: -140, duration: 0.8, ease: "bounce.out" }, "-=0.3");
      });

      // Telugu words slide with the scroll, so nothing moves unless the visitor does.
      all<HTMLElement>("[data-band]").forEach((b) => gsap.to(b, { x: () => Math.min(0, main.current!.clientWidth - b.scrollWidth), ease: "none", scrollTrigger: { trigger: b, start: "top bottom", end: "bottom top", scrub: 0.5, invalidateOnRefresh: true } }));
    });
    // Text widths change when the brand fonts arrive.
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, { dependencies: [page], revertOnUpdate: true });
}
