export type Project = {
  title: string;
  link?: string;
  image: {
    src: string;
    alt: string;
  };
  description: string;
  techStack: string;
};

export const projects: Project[] = [
  {
    title: "Fingerdrum Online",
    image: {
      src: "/images/projects/fingerdrum.png",
      alt: "Fingerdrum Online",
    },
    description:
      "Learn finger drumming, one groove at a time. Short lessons on the pad you already own (MIDI controller, computer keyboard or touch) with feedback on every hit. A branching lesson path with checkpoints, tempo ladders, songs with chops, a playground, custom 64-pad kits with a community review flow, and Pro plans.",
    link: "https://fingerdrum.online",
    techStack:
      "Nuxt.js, Vue.js, TypeScript, Hono.js, Prisma, PostgreSQL, Redis, Web Audio, Web MIDI, Turborepo",
  },
  {
    title: "Refine",
    image: {
      src: "/images/projects/refine.png",
      alt: "Refine",
    },
    description:
      "An unintrusive, self-hosted text refinement tool. Select text anywhere on your desktop or Android phone, press Refine, and it's rewritten in place by the LLM and tone of your choice, using your own API keys on your own server. No subscriptions, no shared infrastructure.",
    link: "https://github.com/kyng-cytro/refine",
    techStack:
      "Bun, Hono.js, React, Electron, Expo, React Native, Drizzle, Zod, Docker",
  },
  {
    title: "StreamDock",
    image: {
      src: "/images/projects/streamdock.png",
      alt: "StreamDock",
    },
    description:
      "A cross-platform, telemetry-free replacement for Mirabox's Stream Dock software. A headless daemon owns the hardware, paints the keys and runs bound actions (volume, media, shortcuts, launchers, MIDI) with no window open, exposed over a public WebSocket JSON-RPC API. New devices are a JSON file, not a code change.",
    techStack:
      "Bun, TypeScript, Electron, React, bun:ffi, HIDAPI, WebSockets, Zod",
  },
  {
    title: "Cy TTY",
    image: {
      src: "/images/projects/cy-tty.png",
      alt: "Cy TTY",
    },
    description:
      "A mobile SSH terminal for Android and iOS. Connect to remote servers, manage multiple live sessions, and work from your phone with a proper terminal experience. Features SSH key auth (RSA, Ed25519, ECDSA), VT100/xterm-256color emulation, local network host discovery, encrypted credential storage, and customizable themes.",
    link: "https://github.com/kyng-cytro/cy-tty",
    techStack:
      "Expo, React Native, TypeScript, React Native Skia, Lib-SSH, Lib-ghoshtty-vt",
  },
  {
    title: "Cy-Paid",
    image: {
      src: "/images/projects/cy-paid.png",
      alt: "Cy-Paid",
    },
    description:
      "Professional Invoicing, Simplified - Create, manage, and track invoices with ease. Drop in a contract and it drafts the invoice for you, bill in 30 currencies with live conversion, and pull revenue, aged debt and VAT reports. Ships with a REST API and an MCP server so your AI tools can read your books.",
    link: "https://cy-paid.cytro.com.ng",
    techStack:
      "TanStack Start, React.js, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Vite",
  },
  {
    title: "Cylip|Notes",
    image: {
      src: "/images/projects/cylip-notes.png",
      alt: "Cylip|Notes",
    },
    description:
      "Snap, Note, Remember - A lightweight, real-time note-taking application powered by AI, with support for labels, public notes and designed to run efficiently on Cloudflare.",
    link: "https://cylip-notes.cytro.com.ng",
    techStack:
      "Nuxt.js, Vue.js, Tailwind CSS, Drizzle, Zod, SQLite, Cloudflare",
  },
  {
    title: "Over Tune",
    image: {
      src: "/images/projects/over-tune.png",
      alt: "Over Tune",
    },
    description:
      "A Chrome extension that brings full control to YouTube Music. Customize keyboard shortcuts, route audio to any device, view a now-playing widget, and control playback remotely from another device via secure QR pairing.",
    link: "https://github.com/kyng-cytro/over-tune",
    techStack: "Vue.js, TypeScript, Tailwind CSS, Vite, Supabase, CRXJS",
  },
  {
    title: "Torrista",
    image: {
      src: "/images/projects/torrista.png",
      alt: "Torrista",
    },
    link: "https://torrista.com.ng",
    description:
      "A robust tour marketplace handling seamless booking, secure payment processing, and comprehensive user management. Includes tour discovery, reviews, and booking analytics.",
    techStack: "Node.js, Hono.js, Drizzle, Zod, PostgreSQL, Docker",
  },
];
