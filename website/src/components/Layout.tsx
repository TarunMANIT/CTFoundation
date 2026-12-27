import { useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { footerNav, nav, site } from "../data/content";
import { usePageMotion } from "./motion";
import { ScrollReset } from "./ScrollReset";
import { ButtonLink, Logo, buttonClass } from "./ui";

export function Layout() {
  const { pathname, hash } = useLocation();
  const main = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const first = useRef(true);
  const wipe = useRef<HTMLDivElement>(null);
  usePageMotion(main, wipe, pathname);

  useEffect(() => {
    menu.current?.close();
    // Move focus on page changes so screen readers announce the new page.
    if (!first.current) main.current?.focus({ preventScroll: true });
    first.current = false;
    ScrollTrigger.refresh();
  }, [pathname, hash]);

  // An open menu must not stay behind, hidden, when a tablet is turned or a window is widened.
  useEffect(() => {
    const wide = matchMedia("(min-width: 62.5rem)");
    const close = () => { if (wide.matches) menu.current?.close(); };
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }} className="absolute left-4 -top-24 z-50 bg-night px-5 py-3 text-white focus:top-4">Skip to content</a>
      <header className="sticky top-0 z-30 bg-white"><div className="wrap flex items-center gap-3 py-3 lg:gap-9 lg:py-4">
        <Link to="/" aria-label="CT Foundation home"><Logo className="h-11 sm:h-12 lg:h-14" /></Link>
        <nav aria-label="Main" className="ml-auto hidden gap-7 lg:flex">
          {nav.map((n) => <NavLink key={n.to} to={n.to} className="py-3 text-[1.0625rem] font-semibold decoration-[3px] underline-offset-[6px] hover:underline aria-[current=page]:underline aria-[current=page]:decoration-pink">{n.label}</NavLink>)}
        </nav>
        <div className="hidden lg:block"><ButtonLink to="/donate" tone="pink">Donate</ButtonLink></div>
        <button type="button" onClick={() => menu.current?.showModal()} className={`${buttonClass("outline")} ml-auto shrink-0 max-[24rem]:px-5 lg:hidden`}>Menu</button>
      </div></header>

      <dialog ref={menu} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-ink p-5 text-white backdrop:bg-night">
        <div className="flex items-center justify-between"><Logo on="colour" className="h-12" /><button type="button" onClick={() => menu.current?.close()} className={buttonClass("outline")}>Close</button></div>
        <nav aria-label="Mobile" className="mt-8 grid">
          {[...nav, { to: "/contact", label: "Contact" }].map((n) => <NavLink key={n.to} to={n.to} onClick={() => menu.current?.close()} className="py-2.5 font-display text-[2.375rem] leading-tight font-bold aria-[current=page]:text-turmeric">{n.label}</NavLink>)}
        </nav>
        <div className="mt-8" onClick={() => menu.current?.close()}><ButtonLink to="/donate" tone="turmeric">Donate</ButtonLink></div>
      </dialog>

      <div ref={wipe} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 hidden grid-cols-5">
        {["bg-ink", "bg-pink", "bg-turmeric", "bg-leaf", "bg-night"].map((c) => <span key={c} className={c} />)}
      </div>

      <main ref={main} id="main" tabIndex={-1} className="[container-type:inline-size] outline-none focus-visible:shadow-none focus-visible:outline-none"><ScrollReset /><Outlet /></main>

      <footer className="bg-ink pt-16 pb-9 text-white lg:pt-20">
        <div className="wrap">
          <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">
            <div className="col-span-2 lg:col-span-1"><Logo on="colour" className="mb-6 h-20" /><p lang="te" className="te text-2xl text-turmeric">చదువు, అవకాశం, భవిష్యత్తు</p><p className="mt-1 mb-4 text-[0.9375rem]">Learning, opportunity, future</p><p className="max-w-[30ch]">An education-first foundation, starting in {site.region}.</p></div>
            {footerNav.map((g) => (
              <nav key={g.title} aria-label={g.title}><h2 className="mb-1 text-[1.3125rem] tracking-normal">{g.title}</h2><ul>{g.links.map(([to, label]) => <li key={to}><Link to={to} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{label}</Link></li>)}</ul></nav>
            ))}
          </div>
          <p className="mt-14 text-[0.9375rem]">© {new Date().getFullYear()} CT Foundation. Programmes and events described here are planned.</p>
        </div>
      </footer>
    </>
  );
}
