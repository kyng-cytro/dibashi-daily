import { ThemeProvider } from "next-themes";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import "./globals.css";

import { PostHogProvider } from "../components/PostHogProvider";

export const metadata: Metadata = {
  title: "John U. Dibashi - Full-Stack Product Engineer",
  description: "Full-Stack Product Engineer | Node.js • TypeScript • Nuxt",
  keywords: "TypeScript, Node.js, Nuxt, Hono, Full-Stack, Product Engineer, Lagos",
  icons: {
    icon: "/images/logo.png",
  },
  openGraph: {
    type: "website",
    url: "https://cytro.com.ng",
    title: "John U. Dibashi - Full-Stack Product Engineer",
    description: "Full-Stack Product Engineer | Node.js • TypeScript • Nuxt",
    images: [
      {
        url: "https://cytro.com.ng/images/logo.png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style>{`
          html {
            font-family: ${GeistSans.style.fontFamily};
            --font-sans: ${GeistSans.variable};
            --font-mono: ${GeistMono.variable};
          }
        `}</style>
      </head>
      <body>
        <PostHogProvider>
          <ThemeProvider attribute="class" defaultTheme="system">
            {children}
          </ThemeProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}