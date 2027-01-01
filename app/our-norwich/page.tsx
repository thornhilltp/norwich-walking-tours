import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { EDITIONS, isOut } from "./editions";
import { NewsletterForm } from "./NewsletterForm";

const URL = "https://www.norwichfreewalkingtours.co.uk/our-norwich";
const TITLE = "Our Norwich | A free email about our fine city";
const DESCRIPTION =
  "A free monthly email about our favourite Norwich stories, from the guides at Norwich Free Walking Tours. History, folklore and weird stuff, and some of it's even true.";

// Rebuilt every ten minutes, so an edition shows up here once it has gone out.
export const revalidate = 600;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: ["/og-image.jpg"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.jpg"] },
};

const lora = { fontFamily: "var(--font-lora), Georgia, serif" } as const;

// The words match the launch carousel, in Tom's own loose phrasing (Tom
// 2027-01-01). Don't tidy the grammar.
//
// One screen on purpose: name, why it exists, email box (Tom 2026-12-30). The
// reason: the guides already share this stuff with each other. The pictures
// are the four guides, because their personalities are the point.
//
// Each guide speaks for themselves and says what you'll get from them in the
// newsletter, not their life story (Tom 2026-12-30). Whole chatty sentences,
// never clipped taglines. Tom wrote these lines himself (2027-01-01), so don't
// tidy them. Holly, Clara and Joolz still have to agree theirs before this goes
// live.
const GUIDES = [
  { name: "Tom", hello: "Hi, I'm", line: ". I like old maps, weird and funny stories, the more unbelievable the better! As well as anything to do with travel and living here.", img: "/images/tour/tom-portrait-river.jpg", crop: "origin-[52%_12%] scale-[1.7]", tilt: "-rotate-3" },
  { name: "Holly", hello: "I'm", line: ". I like the dark ones, and the funny stories, and honestly, if there's no evidence for any of it I will tell you, but I'm still telling you the story.", img: "/images/tour/holly-portrait.jpg", crop: "origin-[62%_14%] scale-[1.35]", tilt: "rotate-2" },
  { name: "Clara", hello: "I'm", line: ". Medieval extraordinaire, that's me. If it's before the Battle of Bosworth, I am your woman!", img: "/images/tour/clara-portrait.jpg", crop: "object-[50%_30%]", tilt: "-rotate-2" },
  { name: "Joolz", hello: "I'm", line: ", paranormal investigator cross history storyteller. You don't have to believe in ghosts, but maybe don't read mine right before bed!", img: "/images/guides/joolz.png", crop: "object-[34%_38%]", tilt: "rotate-3" },
];

export default function OurNorwichPage() {
  const past = EDITIONS.filter(isOut);
  return (
    <>
      <main className="bg-brand-bg pt-24">
        <section className="brand-container pt-2 pb-10 md:py-14">
          <div className="grid gap-5 md:gap-8 lg:grid-cols-2 lg:gap-14 lg:items-center max-w-xl lg:max-w-5xl mx-auto">
            <div className="text-center">
              <h1 className="font-caveat font-bold leading-none text-7xl md:text-8xl text-brand-accent-text">
                Our Norwich
              </h1>
              <p className="text-balance mt-3 md:mt-4 text-xl md:text-2xl leading-snug text-brand-text" style={lora}>
                We keep finding weird stuff about Norwich so we&apos;ve started a free monthly email.
              </p>
              <p className="text-balance mt-2 mb-4 md:mt-3 md:mb-5 text-base md:text-lg text-muted-foreground" style={lora}>
                It&apos;s the history, folklore and stories that we find that we share with each other.
              </p>
              <NewsletterForm id="our-norwich-email" />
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
          <div id="editions" className="scroll-mt-28 mt-10 md:mt-14 text-center text-base md:text-lg text-brand-text" style={lora}>
            <h2 className="!text-lg !font-bold !mb-1" style={{ ...lora, color: "#1F8054" }}>
              Previous editions
            </h2>
            {past.length === 0 ? (
              <p className="m-0">The first one&apos;s out on Thursday 14 January, and they&apos;ll all go here.</p>
            ) : (
              <ul className="list-none p-0 m-0">
                {past.map((e) => (
                  <li key={e.slug}>
                    <Link href={`/our-norwich/${e.slug}`} className="inline-flex items-center min-h-11 underline underline-offset-4 hover:text-brand-accent">
                      {e.title}, by {e.by}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
