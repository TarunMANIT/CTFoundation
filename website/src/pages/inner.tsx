import { ContactForm, person } from "../components/ContactForm";
import { Muggu } from "../components/Muggu";
import { NextPage, NumberedList, PageHero, Rule, RuledList, Split, Team, WaysToJoin } from "../components/sections";
import { TurningArt } from "../components/Tiles";
import { ButtonLink, Icon, buttonClass, buttonOn, tone } from "../components/ui";
import { events, programmes, promises, site, steps } from "../data/content";

export const About = () => (
  <>
    <PageHero meta="About" title="Talent is everywhere. Opportunity is not." text="CT Foundation exists to narrow that gap through education, for children whose families cannot pay for it." colours={["leaf", "pink", "night", "mist"]} art="quarter" word="avakasam" />
    <section className="band bg-mist"><div className="wrap grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <h2>A letter from the foundation</h2>
      <div className="grid gap-6 lg:text-xl">
        <p className="font-display text-[1.75rem] leading-tight font-bold">A marks card shows what a child has learned. It cannot show what they were never offered.</p>
        <p>We have spent our working lives building companies that help people learn. We have seen how far a student can go with a good teacher, the right tools and someone who believes the next step is possible. We have also seen how many children never reach that starting point.</p>
        <p>The reasons are often ordinary. A fee falls due in the wrong month. Nobody at home has filled in a college form before. A bright student takes the nearest job because no one explained the other choices. None of this is a lack of ability.</p>
        <p>CT Foundation was set up to work on those moments. We plan to offer free learning support, scholarships, mentors and honest career guidance, and to keep them joined up, so that a child who receives one kind of help can reach the next.</p>
        <p>We will begin in {site.region}, close enough to know the schools and families we serve. In time we want to work across India, and with partners beyond it. We would rather grow slowly and show our results than grow quickly and ask to be believed.</p>
        <p>Every child deserves the chance to find out what they can do. We intend to help provide it.</p>
        <p className="font-semibold">The founders, CT Foundation</p>
      </div>
    </div></section>
    <Split title="What we hold ourselves to"><RuledList items={[
      { name: "Education first", text: "Every programme has to help a child learn, stay in study or choose what comes next." },
      { name: "Respect", text: "We talk about ability before hardship, and we never use pity to raise money." },
      { name: "Staying power", text: "We would rather support fewer children for longer." },
      { name: "Openness", text: "We publish how we choose, what we spend and what did not work." },
      { name: "Safety", text: "A child’s safety and privacy come before any event, photo or story." },
    ]} /></Split>
    <Team />
    <WaysToJoin />
  </>
);

export const Mission = () => (
  <>
    <PageHero meta="Mission and vision" title="Change the direction, not just the day." text="A gift can help for a day. We want to give a child what they need to keep going long after it." colours={["turmeric", "ink", "leaf", "pink"]} art="corner" word="disha" />
    <div className="grid lg:grid-cols-2">
      <section className="band edge bg-ink pr-5 text-white lg:pr-12"><h2>Our mission</h2><p className="mt-6 lg:text-[1.375rem]">To give children from low-income families free, quality education, mentors and scholarships, so that cost does not decide how far they can go.</p></section>
      <section className="band inset bg-turmeric"><h2>Our vision</h2><p className="mt-6 lg:text-[1.375rem]">A country where any child with the will to learn has the teaching, guidance and exposure to succeed anywhere in the world.</p></section>
    </div>
    <section className="band"><div className="wrap grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20"><Muggu line="#2036D6" dot="#E0186C" /><div><h2>Why our pattern is a muggu</h2><p className="mt-6 lg:text-xl">Each dot is a child. The line is opportunity. It turns many times, it never breaks, and it goes around every dot before it closes.</p></div></div></section>
    <Split title="How we plan to grow" className="bg-mist"><NumberedList className="text-ink" items={[
      ["Begin close to home", `Start with a small number of students in ${site.region}, and learn what works.`],
      ["Prove it", "Publish results each year and improve the programmes before adding places."],
      ["Reach further", "Work with schools and partners in other Indian states, then with international partners."],
    ]} /></Split>
    <NextPage to="/programmes" title="See the four programmes" />
  </>
);

export const Programmes = () => (
  <>
    <PageHero meta="Programmes" title="Four programmes, one direction" text="Each one removes a different reason that a capable child stops studying. All four are planned, and none has started yet." colours={["ink", "leaf", "pink", "turmeric"]} art="ring" word="chaduvu" />
    {programmes.map((p, i) => (
      <section key={p.slug} id={p.slug} className={`${tone[p.tone]} grid items-stretch lg:grid-cols-2`}>
        <TurningArt s={p.art} a={p.tone === "ink" ? "turmeric" : p.tone === "turmeric" ? "pink" : "night"} className={`h-full min-h-[40rem] w-full max-lg:hidden ${i % 2 ? "lg:order-2" : ""}`} />
        <div className={`self-center py-16 lg:py-20 ${i % 2 ? "edge pr-5 lg:pr-12" : "inset"}`}>
          <Icon name={p.slug} className="mb-6 -ml-1 size-20 lg:size-24" />
          <h2>{p.name}</h2><p lang="te" className="te mt-1 text-[1.75rem]">{p.te}</p><p className="mt-5 lg:text-xl">{p.short}</p>
          <dl className="mt-8 grid gap-6">
            <div><dt className="font-display text-xl font-bold">Who it is for</dt><dd className="mt-1">{p.who}</dd></div>
            <div><dt className="font-display text-xl font-bold">What we plan to provide</dt><dd className="mt-1"><ul className="list-disc pl-5">{p.what.map((w) => <li key={w}>{w}</li>)}</ul></dd></div>
            <div><dt className="font-display text-xl font-bold">What we will measure</dt><dd className="mt-1">{p.measure}</dd></div>
          </dl>
          {p.slug === "scholarships" && <p className="mt-8"><ButtonLink to="/scholarships" tone={buttonOn[p.tone]}>How scholarships will work</ButtonLink></p>}
        </div>
      </section>
    ))}
    <WaysToJoin first="leaf" />
  </>
);

export const Scholarships = () => (
  <>
    <PageHero meta="Scholarships" title="Ability should decide who studies" text="Our scholarships are being designed now. Applications are not open yet, and this page explains how we plan to run them." colours={["pink", "night", "ink", "turmeric"]} art="ring" word="pratibha" />
    <Split title="What a scholarship is planned to cover" className="bg-turmeric"><RuledList items={[{ name: "Fees", text: "Paid straight to the school or college." }, { name: "Study costs", text: "Books, travel, exams or a device, depending on need." }, { name: "A mentor", text: "Every scholar is matched with one, for as long as the scholarship lasts." }]} /></Split>
    <Split title="How we plan to choose"><NumberedList className="text-pink" items={[
      ["Rules first", "We publish who can apply, the documents needed and how applications are scored."],
      ["Free application", "Applying will never cost anything. Nobody may charge a fee on our behalf."],
      ["Panel review", "At least two people score each application separately. Anyone with a personal link steps out."],
      ["Conversation", "We talk with shortlisted students and a parent or guardian."],
      ["Decision", "Every applicant hears back, and we publish the number of applications and awards."],
    ]} /></Split>
    <section className="band bg-night text-white"><div className="wrap"><h2 className="max-w-[14em]">Want to know when applications open?</h2><p className="mt-6 lg:text-xl">Students, parents and teachers can write to us, and we will reply when dates are set.</p><p className="mt-8"><ButtonLink to="/contact" tone="turmeric">Contact us</ButtonLink></p></div></section>
  </>
);

export const Impact = () => (
  <>
    <PageHero meta="Our promises" title="Our promises come before our numbers" text="We are new, so we have no impact figures to show yet. This is what we will publish every year once programmes begin." colours={["mist", "ink", "pink", "leaf"]} art="halves" word="maata" />
    <div className="grid lg:grid-cols-2">{promises.map((p, i) => <section key={p.name} className={`${tone[p.tone]} py-16 lg:py-24 ${i % 2 ? "inset" : "edge pr-5 lg:pr-12"}`}><h2>{p.name}</h2><p className="mt-5 lg:text-xl">{p.detail}</p></section>)}</div>
    <Split title="What we will measure in each programme"><RuledList items={programmes.map((p) => ({ name: p.name, text: p.measure }))} /></Split>
    <NextPage to="/get-involved" title="Get involved" />
  </>
);

export const Events = () => (
  <>
    <PageHero meta="Events" title="Events that end with a next step" text="We plan one or two events a month. Dates and venues will appear here as soon as they are confirmed." colours={["night", "pink", "leaf", "turmeric"]} art="quarter" word="randi" />
    <section aria-label="Planned events" className="grid lg:grid-cols-2">{events.map((e, i) => (
      <article key={e.name} className={`${tone[e.tone]} py-16 lg:py-20 ${i % 2 ? "inset" : "edge pr-5 lg:pr-12"}`}>
        <Icon name={e.icon} className="mb-6 -ml-1 size-20" /><h2>{e.name}</h2><p className="mt-5 lg:text-xl">{e.text}</p>
        <dl className="mt-7 grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]"><dt className="font-bold">For</dt><dd>{e.who}</dd><dt className="font-bold">You leave with</dt><dd>{e.learn}</dd><dt className="font-bold">Date</dt><dd>To be announced</dd></dl>
      </article>
    ))}</section>
    <Split title="Host or help at an event"><p>We need venues, speakers and volunteers. Schools and colleges can host a session for their own students.</p><p className="mt-8 flex flex-wrap gap-3"><ButtonLink to="/partner">Host an event</ButtonLink><ButtonLink to="/volunteer" tone="outline">Help at an event</ButtonLink></p></Split>
    <NextPage to="/programmes" title="See the four programmes" />
  </>
);

export const Stories = () => (
  <>
    <PageHero meta="Stories" title="Their stories, told their way" text="Our programmes have not started, so there are no student stories here yet. We will not fill the space with invented ones." colours={["pink", "leaf", "ink", "night"]} art="person" word="katha" />
    <Split title="How we will tell a story" className="bg-mist"><RuledList items={[
      { name: "Permission comes first", text: "A parent or guardian agrees in writing, and the student agrees too. Either can change their mind later." },
      { name: "Details stay private", text: "We use a first name or a changed name. We leave out the school, the address and marks." },
      { name: "Ability leads", text: "We write about what the student did, and what came next." },
      { name: "They see it before you do", text: "The student and family read the story before it goes online." },
    ]} /></Split>
    <section className="band"><div className="wrap"><h2>The path we hope to write about</h2><ol className="mt-12 grid gap-8 min-[35rem]:grid-cols-2 lg:grid-cols-4">{steps.map((s) => <li key={s.name}><h3>{s.name}</h3><p className="mt-2 text-slate">{s.text}</p></li>)}</ol></div></section>
    <NextPage to="/volunteer" title="Become a mentor or volunteer" />
  </>
);

export const GetInvolved = () => (
  <>
    <PageHero meta="Get involved" title="Give money, time or a door that opens" text="Each one helps a child take a step they could not take alone. Choose the one that suits you." colours={["ink", "pink", "leaf", "mist"]} art="halves" word="kalisi" />
    <WaysToJoin />
    <Split title="Common questions"><div>{[
      ["Can I donate today?", site.donationUrl ? "Yes. The Donate page has the payment link." : "Not yet. We will open donations once our registrations are confirmed. You can leave your details on the Donate page."],
      ["Do I need teaching experience to volunteer?", "No. Mentors, event helpers, translators and people with office skills are all useful."],
      ["Can I choose the child I support?", "No. Matching donors with named children puts their privacy at risk. You can choose the programme you support."],
      ["Do you work outside Andhra Pradesh and Telangana?", "We plan to begin there. Volunteers and partners elsewhere can still write to us."],
    ].map(([q, a]) => <details key={q} className="group relative py-5"><Rule /><summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-2 font-display text-2xl leading-tight font-bold">{q}<span aria-hidden="true" className="relative size-5 shrink-0 before:absolute before:inset-x-0 before:top-2 before:h-1 before:bg-pink after:absolute after:inset-y-0 after:left-2 after:w-1 after:bg-pink group-open:after:hidden" /></summary><p className="pt-2 pb-3 text-lg text-slate">{a}</p></details>)}</div></Split>
    <NextPage to="/contact" title="Ask us something else" />
  </>
);

export const Volunteer = () => (
  <>
    <PageHero meta="Volunteer" title="Lend a child your experience" text="You know things that a student is still trying to find out. A few steady hours can make the next step clearer." colours={["turmeric", "leaf", "ink", "pink"]} art="person" word="seva" />
    <Split title="Ways to help" className="bg-leaf"><RuledList items={[{ name: "Mentor", text: "Meet one student regularly and help them plan." }, { name: "Teach", text: "Lead a small group in a subject you know well." }, { name: "Run events", text: "Help with set-up, registration and follow-up." }, { name: "Share a skill", text: "Design, translation, photography, accounts or technology." }]} /></Split>
    <Split title="Before you start"><p>Anyone who works with children will need an identity check, two references and safeguarding training. We ask this of everyone, including the founders.</p></Split>
    <Split title="Offer your time" className="bg-mist"><ContactForm topic="Volunteer" submit="Send my offer" fields={[...person, { name: "city", label: "City or town", autoComplete: "address-level2" }, { name: "role", label: "How would you like to help?", error: "Choose how you would like to help.", type: "select", options: ["Mentor", "Teach", "Run events", "Share a skill", "Not sure yet"] }, { name: "message", label: "Anything else we should know", type: "textarea", optional: true }]} /></Split>
  </>
);

export const Partner = () => (
  <>
    <PageHero meta="Partner" title="Put your organisation behind a student" text="Schools, colleges, companies and other non-profits can each bring something that we cannot build alone." colours={["leaf", "ink", "night", "pink"]} art="halves" word="thodu" />
    <Split title="Who we want to work with" className="bg-ink text-white"><RuledList items={[{ name: "Schools and colleges", text: "Host sessions, refer students and share what they need." }, { name: "Companies", text: "Fund a programme, release staff as mentors or open your workplace for a day." }, { name: "EdTech companies", text: "Provide learning tools, content or licences for students." }, { name: "Non-profits and community groups", text: "Combine local knowledge with our programmes." }]} /></Split>
    <Split title="What you can expect from us"><RuledList items={[{ name: "A written plan", text: "What each side will do, by when and at what cost." }, { name: "Regular reports", text: "The same measures we publish for everyone, for the programme you support." }, { name: "Clear limits", text: "We do not share student data for marketing, and partners do not choose scholars." }]} /></Split>
    <Split title="Start a conversation" className="bg-mist"><ContactForm topic="Partnership" submit="Send enquiry" fields={[{ name: "organisation", label: "Organisation name", autoComplete: "organization" }, ...person, { name: "kind", label: "Type of organisation", error: "Choose the type of organisation.", type: "select", options: ["School or college", "Company", "EdTech company", "Non-profit or community group", "Other"] }, { name: "message", label: "What do you have in mind?", error: "Tell us what you have in mind.", type: "textarea" }]} /></Split>
  </>
);

export const Donate = () => (
  <>
    <PageHero meta="Donate" title="Help a child keep studying" text={site.donationUrl ? "Your gift pays for learning support, scholarships, mentors and career guidance." : "Donations are not open yet. We will start accepting them once our registrations are confirmed."} colours={["pink", "ink", "leaf", "turmeric"]} art="ring" word="sahayam">
      {site.donationUrl ? <a href={site.donationUrl} className={buttonClass("pink")}>Go to payment</a> : <a href="#interest" onClick={(e) => { e.preventDefault(); document.getElementById("interest")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }} className={buttonClass("pink")}>Tell me when it opens</a>}
    </PageHero>
    <Split title="What your money is meant to pay for" className="bg-turmeric"><RuledList items={programmes.map((p) => ({ name: p.name, text: p.short }))} /></Split>
    <Split title="How we will look after it"><RuledList items={[{ name: "A receipt every time", text: "With the amount, the date and the programme you chose." }, { name: "Spending in public", text: "Income and costs, set out by programme each year." }, { name: "No pressure", text: "You can stop a regular gift or our messages whenever you like." }, { name: "Tax relief", text: "We will not promise a tax benefit unless we hold the approval for it. If we do, the details will be on this page." }]} /></Split>
    {!site.donationUrl && <Split id="interest" title="Hear when donations open" className="bg-mist"><ContactForm topic="Donation interest" submit="Tell me when it opens" fields={[...person.slice(0, 2), { name: "programme", label: "Programme you would like to support", error: "Choose a programme.", type: "select", options: ["Where it is needed most", ...programmes.map((p) => p.name)] }]} /></Split>}
  </>
);

export const Contact = () => {
  const rows = [["Email", site.email], ["Phone", site.phone], ["Office", site.address]];
  return (
    <>
      <PageHero meta="Contact" title="Ask us anything" text="Students, parents, teachers, volunteers and partners are all welcome to write." colours={["night", "leaf", "pink", "mist"]} art="dot" word="namaste" />
      <section className="band bg-mist"><div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div><h2>Reach us</h2><dl className="mt-8">{rows.map(([k, v]) => <div key={k} className="relative py-5"><Rule /><dt className="font-display text-xl font-bold">{k}</dt><dd className="mt-1">{v ? k === "Email" ? <a className="underline underline-offset-4" href={`mailto:${v}`}>{v}</a> : k === "Phone" ? <a className="underline underline-offset-4" href={`tel:${v.replace(/\s/g, "")}`}>{v}</a> : v : "To be confirmed"}</dd></div>)}</dl></div>
        <ContactForm topic="General" submit="Send message" fields={[...person, { name: "about", label: "What is it about?", error: "Choose what your message is about.", type: "select", options: ["Scholarships", "Programmes", "Events", "Volunteering", "Partnership", "Something else"] }, { name: "message", label: "Message", type: "textarea" }]} />
      </div></section>
      <Split title="Worried about a child’s safety?" className="bg-pink text-white"><p>Call the national Child Helpline on <a href="tel:1098" className="font-bold underline underline-offset-4">1098</a>. It is free and open day and night. If a child is in danger now, call <a href="tel:112" className="font-bold underline underline-offset-4">112</a>.</p></Split>
    </>
  );
};

export const NotFound = () => (
  <PageHero meta="Page not found" title="This line does not connect" text="The page you asked for is not here. It may have moved, or the address may have a mistake in it." colours={["mist", "pink", "ink", "leaf"]} art="corner" word="daari"><ButtonLink to="/">Go to the homepage</ButtonLink><ButtonLink to="/contact" tone="outline">Contact us</ButtonLink></PageHero>
);
