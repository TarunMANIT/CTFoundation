// Edit the words on the site here. Programmes and events are proposals until they begin.
export type Tone = "ink" | "pink" | "turmeric" | "leaf" | "night" | "mist" | "white";

export const site = {
  region: "Andhra Pradesh and Telangana",
  // Fill these in once confirmed. Empty values show a short notice on the site.
  email: "",
  phone: "",
  address: "",
  // Where forms are sent (any service that accepts a JSON POST). Set VITE_FORM_ENDPOINT.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT ?? "",
  // Payment page. Leave unset until registrations are confirmed by a chartered accountant.
  donationUrl: import.meta.env.VITE_DONATION_URL ?? "",
};

export type IconName = "learning-support" | "scholarships" | "mentorship" | "career-guidance";

export const nav = [
  { to: "/about", label: "About" },
  { to: "/programmes", label: "Programmes" },
  { to: "/impact", label: "Our promises" },
  { to: "/events", label: "Events" },
  { to: "/get-involved", label: "Get involved" },
];

export const footerNav = [
  { title: "Foundation", links: [["/about", "About"], ["/mission", "Mission and vision"], ["/impact", "Our promises"], ["/stories", "Stories"]] },
  { title: "Programmes", links: [["/programmes", "All programmes"], ["/scholarships", "Scholarships"], ["/events", "Events"]] },
  { title: "Take part", links: [["/donate", "Donate"], ["/volunteer", "Volunteer"], ["/partner", "Partner"], ["/contact", "Contact"]] },
] as { title: string; links: [string, string][] }[];

export const programmes: { slug: IconName; name: string; te: string; short: string; tone: Tone; art: "quarter" | "ring" | "halves" | "corner"; who: string; what: string[]; measure: string }[] = [
  { slug: "learning-support", name: "Learning support", te: "చదువు", tone: "ink", art: "quarter", short: "After-school help, books and digital learning tools, free for every child we enrol.", who: "School students who have fallen behind, or who have nowhere quiet to study.", what: ["Small-group help after school", "Books and study materials", "Guided use of digital learning tools"], measure: "Attendance, and progress between the first and last check of the year." },
  { slug: "scholarships", name: "Scholarships", te: "ఉపకార వేతనం", tone: "turmeric", art: "ring", short: "Fees and study costs covered, with the selection rules published before applications open.", who: "Students with the ability to continue whose families cannot meet the cost.", what: ["Fees paid to the institution", "Help with books, travel or exam costs", "A mentor for every scholar"], measure: "How many scholars finish the year they were supported for." },
  { slug: "mentorship", name: "Mentorship", te: "గురువు", tone: "leaf", art: "halves", short: "A working professional who meets the same student regularly and stays with them.", who: "Older students who are making choices nobody at home has made before.", what: ["One mentor matched to one student", "Regular meetings with a clear plan", "Checks and training for every mentor"], measure: "How many pairs are still meeting after six months." },
  { slug: "career-guidance", name: "Career guidance", te: "వృత్తి", tone: "pink", art: "corner", short: "Honest sessions on courses, exams, costs and jobs, for students and their parents.", who: "Students choosing a stream, a course or a first job, together with their parents.", what: ["Talks by people doing the work", "Costs and entry exams explained", "Time for private questions"], measure: "What each student decides to do next, asked again later." },
];

export const steps = [
  { name: "Learn", text: "Free support closes the gaps school has left." },
  { name: "Meet a mentor", text: "Someone who has walked the road explains it." },
  { name: "Win support", text: "A scholarship removes the cost that would end it." },
  { name: "Choose a career", text: "The student decides, with real options in hand." },
];

export const promises: { name: string; short: string; detail: string; tone: Tone }[] = [
  { name: "How scholars are chosen", short: "The criteria, the panel and the number of applications.", detail: "We will publish who can apply, how applications are scored and who sits on the panel before applications open. Afterwards we will say how many people applied and how many were selected.", tone: "ink" },
  { name: "Where the money goes", short: "Income and spending, set out by programme.", detail: "Each year we will show what came in, what went to each programme and what it cost to run the foundation.", tone: "pink" },
  { name: "What changed for students", short: "Attendance, results and next steps, including what did not work.", detail: "We will report the same measures every year, so that readers can compare. If something did not work, we will say so and explain what we changed.", tone: "turmeric" },
  { name: "How children are protected", short: "Our safeguarding policy, and consent before any photo or story.", detail: "Anyone who works with children will be checked and trained first. We will not use a child’s photo or story without written consent from a parent or guardian.", tone: "leaf" },
];

export const events: { name: string; icon: IconName; text: string; who: string; learn: string; tone: Tone }[] = [
  { name: "Career guidance day", icon: "career-guidance", text: "Professionals answer questions about courses, exams, costs and jobs.", who: "Students and their parents", learn: "A written next step for each student", tone: "turmeric" },
  { name: "Digital skills workshop", icon: "learning-support", text: "Hands-on practice with the tools students need for study and work.", who: "School students", learn: "One finished piece of work to keep", tone: "ink" },
  { name: "Mentor meet", icon: "mentorship", text: "New mentors are introduced, briefed and matched with students.", who: "Mentors and older students", learn: "A first meeting date for every pair", tone: "leaf" },
  { name: "Scholarship help desk", icon: "scholarships", text: "Help with documents and forms before applications close.", who: "Students and their parents", learn: "A complete application", tone: "pink" },
];

export const ways: { name: string; te: string; text: string; cta: string; to: string; tone: Tone }[] = [
  { name: "Give", te: "సహాయం", text: "Help pay for a child’s learning, fees and materials.", cta: "Donate", to: "/donate", tone: "pink" },
  { name: "Volunteer", te: "సేవ", text: "Teach, mentor or help run one of our events.", cta: "Become a volunteer", to: "/volunteer", tone: "night" },
  { name: "Partner", te: "తోడు", text: "Bring your school, college or company into a programme.", cta: "Partner with us", to: "/partner", tone: "turmeric" },
];

export const team: { name: string; te: string; tone: Tone; figure: 0 | 1 | 2 }[] = [
  { name: "Tarun", te: "తరుణ్", tone: "ink", figure: 0 },
  { name: "Kamal", te: "కమల్", tone: "turmeric", figure: 1 },
  { name: "Jayanth", te: "జయంత్", tone: "pink", figure: 2 },
];

/** Telugu words with how to say them and what they mean. */
export const words = {
  chaduvu: ["చదువు", "chaduvu", "learning"], avakasam: ["అవకాశం", "avakasam", "opportunity"], disha: ["దిశ", "disha", "direction"],
  pratibha: ["ప్రతిభ", "pratibha", "talent"], maata: ["మాట", "maata", "a promise"], randi: ["రండి", "randi", "please come"],
  katha: ["కథ", "katha", "story"], kalisi: ["కలిసి", "kalisi", "together"], seva: ["సేవ", "seva", "service"],
  thodu: ["తోడు", "thodu", "companion"], sahayam: ["సహాయం", "sahayam", "help"], namaste: ["నమస్తే", "namaste", "hello"],
  daari: ["దారి", "daari", "path"], kala: ["కల", "kala", "dream"], guruvu: ["గురువు", "guruvu", "teacher"], future: ["భవిష్యత్తు", "bhavishyattu", "future"],
} as const;
export type Word = keyof typeof words;
