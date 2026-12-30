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
// Each guide speaks for themselves and says what you'll get from them in the
// newsletter, not their life story (Tom 2026-12-30). Whole chatty sentences,
// never clipped taglines. These are drafts in their names: each guide has to
// agree to, or rewrite, theirs before this goes live.
const GUIDES = [
  { name: "Tom", hello: "Hi, I'm", line: ". I'll be sending you the stories you get told in the pub, like the one about the cow who got stuck at the top of Cow Tower.", img: "/images/tour/tom-portrait-river.jpg", crop: "origin-[52%_12%] scale-[1.7]", tilt: "-rotate-3" },
  { name: "Holly", hello: "I'm", line: ". You'll get the dark ones and the funny ones from me, and I'll own up when there isn't a shred of evidence for any of it.", img: "/images/tour/holly-portrait.jpg", crop: "origin-[62%_14%] scale-[1.35]", tilt: "rotate-2" },
  { name: "Clara", hello: "I'm", line: ". I do the medieval gossip, which is mostly people behaving terribly, and I'll be ruining a few of your favourite myths while I'm there.", img: "/images/tour/clara-portrait.jpg", crop: "object-[50%_30%]", tilt: "-rotate-2" },
  { name: "Joolz", hello: "I'm", line: ", and I'm proper Norfolk. I'm bringing the ghosts, so maybe don't read mine just before bed.", img: "/images/guides/joolz.png", crop: "object-[34%_38%]", tilt: "rotate-3" },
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
                We&apos;re tour guides, so we spend an unreasonable amount of time telling each other stories,
                tips and odd things we&apos;ve found out about Norwich. It felt a bit mean keeping them to
                ourselves, so now you&apos;re getting them too.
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
            <ul className="space-y-5 md:space-y-6 list-none p-0 m-0 mt-2 max-w-md mx-auto w-full">
              {GUIDES.map((g) => (
                <li key={g.name} className="flex items-center gap-5">
                  <div className={`shrink-0 bg-white p-1.5 pb-4 shadow-md ${g.tilt}`}>
                    <div className="relative size-24 md:size-28 overflow-hidden">
                      <Image
                        src={g.img}
                        alt=""
                        fill
                        priority
                        className={`object-cover object-top ${g.crop}`}
                        sizes="200px"
                      />
                    </div>
                  </div>
                  <p className="m-0 text-pretty text-base md:text-lg leading-snug text-brand-text" style={lora}>
                    {g.hello} <strong className="text-brand-accent-text">{g.name}</strong>
                    {g.line}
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
