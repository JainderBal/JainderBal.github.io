// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  Sources: github.com/JainderBal (profile README + repo READMEs)
//  and linkedin.com/in/jainder (photos, posts, wins, videos).
//  Images live in /public/img. See DESIGN.md for the style rules.
// ─────────────────────────────────────────────────────────────

const li = (id: string) => `https://www.linkedin.com/embed/feed/update/urn:li:activity:${id}`;

export const person = {
  firstName: 'Jainder',
  lastName: 'Bal',
  place: 'MTL',
  tagline: 'Montréal CS student and 2x hackathon winner. I build it, then I film the story behind it.',
  photo: '/img/portrait.jpg',
  email: 'baljainder1@gmail.com',
  github: 'https://github.com/JainderBal',
  linkedin: 'https://www.linkedin.com/in/jainder/',
  devpost: 'https://devpost.com/baljainder1',
  resume: '',
  footerLine: 'Looking for a software internship in Montréal. Building towards a startup. Say hello, I reply fast.',
  motto: 'Build it, then film it',
};

export const about = {
  photo: '/img/about-working.jpg',
  statement: 'builds products people want, then makes people want them.',
  paragraph:
    'Third-year Computer Science student at John Abbott College in Montréal. I’m an engineer with a marketer’s brain: I care about who a product is for, how it feels the first time you open it, and the story that gets someone to try it. I ship on web, desktop, iOS and Android, build with AI agents every day, and film and edit my own content.',
};

export type TimelineItem = { year: string; title: string; org: string; text: string };
export const timeline: TimelineItem[] = [
  { year: '12/26', title: 'Shipped Troupe', org: 'After HackAI Toronto', text: 'A workspace where strangers team up on one ambitious creative project and split what it earns by rules. Built on my drive back from Toronto.' },
  { year: '12/26', title: 'Build in Public winner', org: 'HackAI Toronto · Stan', text: 'Documented the whole weekend with Nathan Kim and Aaron Chin, against teams with far bigger followings.' },
  { year: '11/26', title: '1st place, HackDécouverte II', org: 'HackConcordia', text: 'Hey Jenna beat 63 projects from 185 participants. My first hackathon win.' },
  { year: '08/26', title: 'Internship outreach tool', org: 'John Abbott internship program', text: 'Finds Montréal tech companies and open roles, enriches contacts and tracks every conversation so nobody gets contacted twice or dropped.' },
  { year: '2024', title: 'Computer Science Technology', org: 'John Abbott College', text: 'Three-year program. Now in my final year, shipping across web, desktop, iOS and Android.' },
];

export type Project = {
  title: string;        // caps sans
  subtitle: string;     // serif caps under the title
  excerpt: string;      // what value, for whom, and why it was made
  stack: string;
  image: string;
  repo: string;         // public GitHub repo
  video?: string;       // pitch video: embed URL or .mp4
  live?: string;
  liveLabel?: string;
};
export const projects: Project[] = [
  {
    title: 'Hey Jenna',
    subtitle: 'Big ideas for every little space',
    excerpt:
      'Students moving closer to campus get an empty apartment and a tight budget. Upload a floor plan and a moodboard, and Hey Jenna furnishes every room in 3D with real IKEA furniture that fits your style and your budget. 1st place at HackDécouverte II, built in one day with Christopher Cardoza and Fanuel Wara.',
    stack: 'React · Electron · NestJS · PostgreSQL · Python · Blender · three.js · Claude',
    image: '/img/jenna-room-salon.jpg',
    repo: 'https://github.com/JainderBal/heyJenna',
    live: 'https://devpost.com/software/hey-jenna',
    liveLabel: 'devpost',
  },
  {
    title: 'Troupe',
    subtitle: 'Strangers, one big project',
    excerpt:
      'Small creators make one ambitious project together instead of another “top 5” video. Pitch it, pick a team, agree the terms, plan the work with your own Claude Code, and Troupe splits every dollar the way the team agreed. AI can’t approve a single dollar; only people can.',
    stack: 'TypeScript · NestJS · React · Stripe Connect · MCP',
    image: '/img/troupe-project-page.jpg',
    repo: 'https://github.com/JainderBal/troupe',
    video: li('7537328382066372608'),
  },
  {
    title: 'reality-cam',
    subtitle: 'An AI camera crew',
    excerpt:
      'For unscripted shows: the camera follows whoever is talking, labels each conversation live, cuts the clips and links them into storylines. Drives a DJI Osmo Pocket 3 over USB with custom control code (it has no SDK), with on-device face and speech models.',
    stack: 'Swift · FastAPI · Postgres + pgvector · MCP',
    image: '/img/realitycam-pitch.jpg',
    repo: 'https://github.com/JainderBal/reality-cam',
    video: li('7534122144897871873'),
  },
  {
    title: 'Secure AI Assistant',
    subtitle: 'Defence in depth, shown failing',
    excerpt:
      'A local AI assistant for my security class, with a switch that turns the guardrails off so each attack can be shown before and after: prompt injection, RAG poisoning, PII leaks, weak passwords. The API and models sit on internal Docker networks with no internet access.',
    stack: 'Python · Docker · Ollama · Chroma · TLS proxy',
    image: '/img/secure-ai-cover.svg',
    repo: 'https://github.com/JainderBal/secure-ai-assistant',
  },
];

export type Win = { event: string; result: string; date: string; note: string; image: string; link?: string };
export const wins: Win[] = [
  {
    event: 'HackAI Toronto',
    result: 'Build in Public winner',
    date: '12/06/26',
    note: 'Two strangers I met that week (Nathan Kim and Aaron Chin), a six-hour road trip, and a weekend documented end to end. $5k against teams with 300k+ combined followers.',
    image: '/img/win-hackai-team.jpg',
  },
  {
    event: 'HackDécouverte II',
    result: '1st place',
    date: '11/26',
    note: 'Hey Jenna, out of 63 projects and 185 participants at HackConcordia. Built with Christopher Cardoza and Fanuel Wara.',
    image: '/img/win-hackdecouverte-team.jpg',
    link: 'https://devpost.com/software/hey-jenna',
  },
];

export type Beyond = { title: string; role: string; date: string; text: string; image: string };
export const beyond: Beyond[] = [
  {
    title: 'I film and edit my own content',
    role: 'creator',
    date: '36k views',
    text: 'I shoot on my own camera, colour-grade, cut short-form video and write the hooks. One build-in-public post about HackAI reached 36,000 people.',
    image: '/img/life-filming.jpg',
  },
  {
    title: 'Pitching is part of building',
    role: 'speaker',
    date: 'hackai',
    text: 'I test an idea on mentors, strangers and other teams before writing the code, then present the demo myself, on stage at HackAI Toronto.',
    image: '/img/life-stage.jpg',
  },
  {
    title: 'Strangers into teammates',
    role: 'community',
    date: 'road trip',
    text: 'Met a McGill student at a Starbucks, road-tripped six hours to Toronto a week later, and won together. I go looking for people to build with.',
    image: '/img/life-roadtrip.jpg',
  },
];
