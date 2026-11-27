import type { Metadata } from "next";
import { Caveat, JetBrains_Mono, Newsreader } from "next/font/google";
import PaperHome from "./paper/paper-home";

// Book serif for reading, mono for journal labels, handwriting for the red-pen notes.
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-hand" });

export const metadata: Metadata = {
  title: "Jeremy Wijaya · Full-Stack Developer & AI Enthusiast",
  description:
    "Jeremy Wijaya builds AI into web products people use: projects, skills, and experience of a full-stack developer and BCA frontend intern.",
};

export default function HomePage() {
  return <PaperHome fontClass={`${serif.variable} ${mono.variable} ${hand.variable}`} />;
}
