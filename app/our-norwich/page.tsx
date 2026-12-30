import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { NewsletterForm } from "./NewsletterForm";

const URL = "https://www.norwichfreewalkingtours.co.uk/our-norwich";
const TITLE = "Our Norwich | A newsletter about our fine city";
const DESCRIPTION =
  "Our favourite stories, tips and odd finds about our fine city, from the guides at Norwich Free Walking Tours. A free email, twice a month.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: ["/og-image.jpg"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.jpg"] },
};

const lora = { fontFamily: "var(--font-lora), Georgia, serif" } as const;

// One screen on purpose: name, why it exists, email box (Tom 2026-12-30). The
// reason: the guides already share this stuff with each other. The pictures
// are the four guides, because their personalities are the point.
//
// Captions come from the blurbs in lib/guides.ts. Each guide has to agree to
// theirs before this goes live.
const GUIDES = [
  { name: "Tom", line: "came for a degree, never left", img: "/images/tour/tom-portrait-river.jpg", crop: "origin-[52%_12%] scale-[1.7]", tilt: "-rotate-2" },
  { name: "Holly", line: "in charge of dark stories", img: "/images/tour/holly-portrait.jpg", crop: "origin-[62%_14%] scale-[1.35]", tilt: "rotate-2" },
  { name: "Clara", line: "if it's before 1700, ask", img: "/images/tour/clara-portrait.jpg", crop: "object-[50%_30%]", tilt: "rotate-1" },
  { name: "Joolz", line: "every so often, a Viking", img: "/images/guides/joolz.png", crop: "object-[34%_38%]", tilt: "-rotate-1" },
];

export default function OurNorwichPage() {
  return (
    <>
      <main className="bg-brand-bg pt-24">
        <section className="brand-container pt-5 pb-10 md:py-14">
          <div className="grid gap-5 md:gap-8 lg:grid-cols-2 lg:gap-14 lg:items-center max-w-xl lg:max-w-5xl mx-auto">
            <div className="text-center">
              <h1 className="font-caveat font-bold leading-none text-7xl md:text-8xl text-brand-accent-text">
                Our Norwich
              </h1>
              <p className="text-balance mt-4 text-xl md:text-2xl leading-snug text-brand-text" style={lora}>
                We&apos;re tour guides. We&apos;re always telling each other our favourite stories, tips and
                odd finds about our fine city. Now we&apos;re sharing them with you.
              </p>
              <p className="text-balance mt-3 mb-5 text-base md:text-lg text-muted-foreground" style={lora}>
                A free email, twice a month.
              </p>
              <NewsletterForm id="our-norwich-email" />
              <Link
                href="/our-norwich/cow-tower"
                className="mt-2 inline-flex items-center min-h-11 px-3 text-base underline underline-offset-4 text-brand-accent-text hover:text-brand-accent"
                style={lora}
              >
                Let me read one first
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-4 md:gap-6 list-none p-0 m-0 max-w-md mx-auto w-full">
              {GUIDES.map((g) => (
                <li key={g.name} className={`bg-white p-2 pb-3 shadow-md ${g.tilt}`}>
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={g.img}
                      alt={`${g.name}, one of the guides`}
                      fill
                      priority
                      className={`object-cover object-top ${g.crop}`}
                      sizes="(max-width: 640px) 60vw, 360px"
                    />
                  </div>
                  <p className="mt-2 mb-0 text-center font-caveat leading-tight text-brand-text">
                    <span className="block font-bold text-2xl text-brand-accent-text">{g.name}</span>
                    <span className="block text-lg text-balance">{g.line}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
