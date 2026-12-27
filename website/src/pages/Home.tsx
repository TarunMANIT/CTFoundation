import { Journey } from "../components/Journey";
import { Muggu } from "../components/Muggu";
import { ProgrammeTiles, PromiseGrid, Team, WaysToJoin, WordBand } from "../components/sections";
import { TileGame } from "../components/Tiles";
import { ButtonLink, Icon, Meta, Telugu } from "../components/ui";
import { events, site } from "../data/content";

export function Home() {
  return (
    <>
      <Meta title="CT Foundation" text={`Free education, scholarships and mentors for children whose families cannot pay for opportunity. Starting in ${site.region}.`} />
      <section className="grid lg:grid-cols-[1fr_1.12fr]">
        <div className="edge flex flex-col pt-6 pr-5 pb-9 lg:py-6 lg:pr-10">
          <h1 className="text-[clamp(3rem,16.4vw,6.75rem)] lg:mt-auto lg:text-[clamp(3.75rem,7.3vw,7.5rem)]">Every child deserves a turn.</h1>
          <p className="mt-7 max-w-[30em] text-lg lg:text-xl">Free education, scholarships and mentors for children whose families cannot pay for opportunity. Starting in {site.region}.</p>
          <div className="mt-8 flex flex-wrap gap-3 lg:mb-auto"><ButtonLink to="/programmes">See our programmes</ButtonLink><ButtonLink to="/donate" tone="outline">Support a child</ButtonLink></div>
        </div>
        <TileGame />
      </section>

      <section className="band"><div className="wrap grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <h2>A small turn early on can decide where a whole life arrives.</h2>
        <div className="grid gap-5 lg:text-xl"><p>CT Foundation was started by entrepreneurs from global EdTech companies. Our focus is the moment a capable child is about to stop studying.</p><p><ButtonLink to="/about" tone="outline">Read why we started</ButtonLink></p></div>
      </div></section>

      <WordBand />

      <section className="band bg-turmeric"><div className="wrap"><div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3"><h2>How a child’s direction changes</h2><Telugu word="daari" /></div><Journey /></div></section>

      <section className="pt-[clamp(4.75rem,9vw,8rem)]">
        <div className="wrap mb-12 grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-20"><h2>Four programmes we plan to launch</h2><p className="text-slate lg:text-xl">Each one removes a different reason that a capable child stops.</p></div>
        <ProgrammeTiles />
      </section>

      <section className="band"><div className="wrap">
        <h2 className="max-w-[12em]">We are new, so here are our promises before our numbers</h2>
        <div className="mt-14"><PromiseGrid /></div>
        <p className="mt-12"><ButtonLink to="/impact" tone="outline">Read our promises</ButtonLink></p>
      </div></section>

      <section className="band bg-night text-white"><div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div><h2>One line. Every dot.</h2><p lang="te" className="te mt-2 text-2xl text-turmeric">ముగ్గు</p><p className="mt-6 lg:text-xl">A muggu begins as a grid of dots. In this kind, a single line travels around every one of them and returns to where it began. We think a foundation should work the same way, with nobody left outside the line.</p><p className="mt-8"><ButtonLink to="/mission" tone="turmeric">See our mission and vision</ButtonLink></p></div>
        <Muggu />
      </div></section>

      <Team />

      <section className="band bg-mist"><div className="wrap">
        <h2 className="max-w-[13em]">One or two events a month, each with a purpose</h2>
        <ul className="mt-12 grid gap-9 lg:grid-cols-3 lg:gap-12">{events.slice(0, 3).map((e) => <li key={e.name}><Icon name={e.icon} className="mb-5 -ml-1 size-20 text-ink" /><h3>{e.name}</h3><p className="mt-2.5">{e.text}</p><p className="mt-2.5 font-semibold text-ink">Date to be announced</p></li>)}</ul>
        <p className="mt-12"><ButtonLink to="/events">See planned events</ButtonLink></p>
      </div></section>

      <WaysToJoin />
    </>
  );
}
