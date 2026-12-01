export type Experience = {
  title: string;
  company: string;
  location: string;
  period: string;
  image: {
    src: string;
    alt: string;
  };
  headline?: string;
  achievements: string[];
};

export const experiences: Experience[] = [
  {
    title: "CONTRACT: Backend Engineer",
    company: "Qoray Mobility and Energies",
    location: "Lagos, Nigeria",
    period: "APR 2026-PRESENT",
    image: {
      src: "/images/experiences/dripa.png",
      alt: "DriPA - Driver Performance & Assurance Platform",
    },
    achievements: [
      "Ask anyone in ride-hailing what makes a good driver and you'll get a different answer every time. DriPA exists to settle that with data. It's a driver performance and assurance platform for ride-hailing and fleet operators, and its pitch to drivers is simple: drive better, earn more, get recognised. I'm the sole backend engineer, so everything behind the partner frontends and APIs, the Super Admin portal and the Driver mobile app runs through code I wrote.",
      "The heart of it is a daily driver scoring engine. Every day it pulls in data from driver-tracking software, credit bureaus and upstream customer platforms (drivers, trips and ratings), then rolls it into reliability, trip quality, safety and credit pillars, a score out of 1,000 and a tier from A+ down to D. The hard part isn't the maths, it's the plumbing: three kinds of sources, each with its own idea of what a driver ID is, all needing to agree before a single number goes out. And since a score can cost someone a job, every input behind it is audit-trailed.",
      "Around the score sits everything an operator actually needs day to day: fleet and vehicle management, incident logging with penalties and rewards, dispute handling so drivers can push back on a bad call, blacklisting, and payroll. It's a Bun and Hono monorepo with Prisma on PostgreSQL, BullMQ workers on Redis, and 280+ typed, permission-gated endpoints across the main and partner APIs, all documented in OpenAPI.",
      "It's live with Cabzero and 200+ drivers, and building a score that real drivers' recognition and earnings ride on has been one of the most interesting problems I've worked on.",
    ],
  },
  {
    title: "Full-Stack Engineer",
    company: "earlySTEMer",
    location: "Lagos, Nigeria",
    period: "JUL 2020-PRESENT",
    image: {
      src: "/images/experiences/earlystemer.png",
      alt: "earlySTEMer",
    },
    achievements: [
      "earlySTEMer sits right at the center of my professional journey. I started as a STEM intern in 2020, spent a couple of years as a learning facilitator, and grew into the role of full-stack engineer. It's been a place where I got to do a bit of everything: building real systems, making key decisions, and even teaching.",
      "As the sole developer on the team, I had the freedom and responsibility to shape our entire tech stack. Not every choice I made was perfect, but the impact was real. I built the Virtual Sessions Management System (VSMS) that finally got us off spreadsheets; it now handles scheduling, delivery and tracking for 1,500+ sessions a month. Then came the Lead Management System, with automated routing and follow-ups that cut our response time by 30% and brought in ₦5.5M+ in revenue within six months. I later built a Student Portfolio platform so the kids could easily show off their work, now used by 3,000+ students a year.",
      "Most recently, I launched a WebSocket-based real-time chat and learning system that lets students connect directly with live tutors when they need help. It serves 1,000+ tutors and students with a P50 latency of 30ms, P90 of 300ms, and 97.89% uptime in production.",
      "But that's just the engineering side. I've also spent a lot of time tutoring/teaching dozens of students how to code, from the basics of Python to building full websites. Watching them go from “I don't get it” to building their own projects has been one of the most rewarding parts of this whole experience.",
      "earlySTEMer gave me room to grow, fail, build, teach, and learn.",
    ],
  },
  {
    title: "CONTRACT: Software Engineer",
    company: "Network Nation",
    location: "Lagos, Nigeria",
    period: "SEP 2026-NOV 2026",
    image: {
      src: "/images/experiences/network-nation.png",
      alt: "Network Nation",
    },
    achievements: [
      "Network Nation Nigeria is an offshoot of Network Nation Group, expanding into Nigeria after the UK, Kenya and other African countries. Think of this one as the sequel to Shyft: I was brought on to move Shyft's Nigerian customers over to Network Nation's platform. That's 3,000+ endpoints across 500+ properties, including some of the biggest estate and property managers in Lagos and across Nigeria. The brief was simple to say and hard to do: a clean, painless transition for end users and property owners.",
      "We nailed it. We moved customers in batches with zero downtime between switches, and FlexView kept serving every customer at full scale before and during the move. Users went to bed at cutover and woke up enrolled on the new service. The only thing they had to do was delete one app and log in to the other.",
      "My part was turning the now very solid understanding of Shyft's systems I'd built up into a tunnel between the two platforms: the data extraction, the cutover controls that let us move customers one batch at a time, and the API integration on both sides, so meters, properties and customers could move across without anything falling through the cracks.",
      "It wasn't without its hitches, but the team was amazing, solving problems as they popped up and sometimes spotting them from miles away. A real game of whack-a-mole, and a 10/10 experience.",
    ],
  },
  {
    title: "CONTRACT: Software Engineer",
    company: "Shyft Power Solutions",
    location: "Lagos, Nigeria",
    period: "JUN 2026-SEP 2026",
    image: {
      src: "/images/experiences/shyft.png",
      alt: "Shyft Power Solutions",
    },
    achievements: [
      "Shyft provides end-to-end metering through two products, FlexView and Connect, serving 3,000+ endpoints across 500+ properties in Nigeria, including major estate and property managers. When I joined, it was owned by Jackalope Limited (trading as SteamCo), which was winding down operations in Nigeria and needed a sole developer to keep things stable, ship new services, and set customers up for a clean migration to a different service.",
      "It was a doozy. The challenges were enlightening but never-ending, from deprecated parts of the system to services I couldn't get into because nobody had the credentials. I had to onboard myself onto, and then maintain, a vast system with little to no handover. And I mean vast: a NestJS backend, crons, workers and Kafka consumers, BullMQ queues, AWS Lambdas, a 3-node Kubernetes cluster running InfluxDB, a React Native mobile app, multiple legacy Angular web apps, and more, spread across both products. Being new to the metering space, I had to absorb all of it fast.",
      "Day to day that meant diagnosing and fixing whatever broke across the backend, APIs, databases and infrastructure, leading incident response and root-cause analysis, and leaving the deployment pipelines and observability in better shape than I found them, so the next problem would be quicker to spot.",
      "The pace was relentless (on call 24/7), and it was an amazing learning experience. Above all it taught me how founders can keep full access to their own systems even after losing their developers, mostly by living through every don't. Expect an article on this. Spoiler alert: MFA is the bane.",
    ],
  },
  {
    title: "CONTRACT: Senior Product Engineer",
    company: "DAYEMPIRE SMM LTD",
    location: "Lagos, Nigeria",
    period: "OCT 2025-MAR 2026",
    image: {
      src: "/images/experiences/dayempire.png",
      alt: "DAYEMPIRE SMM LTD",
    },
    achievements: [
      "DAYEMPIRE came with a challenge I genuinely hadn't faced before: build a real-time trivia platform from scratch, fast, and make it actually fun to play. Not just a quiz app. A live, competitive experience where timing, fairness, and engagement all have to work together at the same time.",
      "So I built swl.live. The core of it is a real-time trivia engine I designed to handle session orchestration, live scoring, and leaderboard updates without falling apart under pressure. We hit 1,000+ active users in the first week alone, and sustained roughly 2,000 daily gameplay sessions. That's not a number I expected so quickly, and honestly, it's what pushed me to take the reliability side of things very seriously.",
      "One thing that wasn't obvious upfront: question quality degrades fast at scale. Once you're generating thousands of questions, duplicates creep in and integrity breaks down. I built a validation pipeline with historical tracking to catch and eliminate duplicates across 10,000+ generated entries, keeping every live and past competition clean. It's not glamorous work, but it's the kind of thing that separates a polished product from a sloppy one.",
      "Before wrapping up, I laid the groundwork for mobile: mobile-first APIs and shared business logic so the platform could ship on iOS and Android with offline tolerance and performance on par with the web experience. I kept iterating on the engagement loop too, using real-time usage data to understand where players dropped off and what kept them coming back.",
    ],
  },
  {
    title: "CONTRACT: Systems Developer & Technical Consultant",
    company: "F.O. Lanraj Enterprises",
    location: "Lagos, Nigeria",
    period: "APR 2024-APR 2025",
    image: {
      src: "/images/experiences/fo-lanraj.png",
      alt: "F.O. Lanraj Enterprises",
    },
    achievements: [
      "Quick background: F.O. Lanraj Enterprises is, in my opinion, one of the best PET recycling firms in Lagos. It's run by a close friend and their family, and they were doing great except for one big gap. There was no digitalisation at all. Not just a missing online presence, but zero internal systems. Everything was done on paper or over the phone.",
      "I reached out, and soon after, I was contracted to help fix that. We started by building an internal tool to manage sales, purchases, expenses, and inventory. That opened the door to automation, so we could trigger alerts for low stock or flag pending actions without needing someone to track it manually.",
      "Once the internal system was stable, we turned our attention to the company's online presence. We launched a simple but solid website to give the brand a proper home online.",
      "All in all, it was an amazing experience. Helping a great team level up their operations from the ground up is exactly the kind of work I love doing.",
    ],
  },
  {
    title: "CONTRACT: Frontend Developer & Performance Specialist",
    company: "Blanche Aigle Communications",
    location: "Lagos, Nigeria",
    period: "JAN 2025",
    image: {
      src: "/images/experiences/blanche-aigle.png",
      alt: "Blanche Aigle Communications",
    },
    achievements: [
      "You're probably wondering why a full-stack developer has a mostly frontend project on their portfolio. You're not wrong to ask. The Blanche Aigle project earned its spot here because of one deceptively simple challenge: get all green Core Web Vitals scores and nail the SEO.",
      "Sounds easy, right? But I wanted to do it using a proper framework, not just handcrafted vanilla code. I went with Nuxt, yes, Nuxt, not Next. If you haven't looked into it yet, please do. Might just change your life.",
      "Nuxt gave me everything I needed to deliver. Its server-side rendering gave us excellent SEO support out of the box, and modules like @nuxt/image meant I could still build fancy sliders and dynamic layouts without sacrificing performance. The result was a site that looked sharp, loaded fast, and ranked well.",
      "This project was genuinely fun to work on. It reminded me how much of a difference good tooling and thoughtful decisions can make when it comes to user experience.",
    ],
  },
  {
    title: "CONTRACT: Full-Stack Engineer",
    company: "Tourism Business Unit - Sterling Bank Limited",
    location: "Lagos, Nigeria",
    period: "AUG 2024-NOV 2024",
    headline: "BREAKING: Developer Makes Tour Booking That Actually Works!",
    image: {
      src: "/images/experiences/torrista.png",
      alt: "Torrista",
    },
    achievements: [
      "Torrista was a doozy. Still is, honestly. Working with the team at Sterling gave me a whole new perspective on tight deadlines and fast turnarounds. I was brought in to rebuild their rough proof-of-concept Django app, Sterling Bank's tourism marketplace, into a proper production-ready system that could scale and actually work.",
      "Luckily, I was already used to making technical decisions under pressure. I chose Node.js for the backend to make the codebase approachable for any developer joining the project. But the more controversial choice was going with Hono.js over Express. At the time, it raised eyebrows. I was betting on Hono becoming the kind of framework I knew it could be, and that bet absolutely paid off. Hono wasn't just faster and easier to work with, it could run anywhere. With Docker in the mix, deploying the app became ridiculously smooth no matter the environment.",
      "The redesign paid off in numbers too. Optimized query patterns and async processing made transactions 40% faster across 5,000+ daily booking and payment interactions, and the rebuild brought tour booking, blog and review features along with it.",
      "Beyond the backend, I also built an admin application and a lightweight CRM on a simple publishing workflow, which cut editorial turnaround time and let the internal team manage day-to-day operations and generate reports without needing to touch code. I also wired in AI-assisted content generation and data enrichment, so a lot of the manual content work simply went away.",
    ],
  },
];
