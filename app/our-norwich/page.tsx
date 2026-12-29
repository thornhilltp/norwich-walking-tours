import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { guides } from "@/lib/guides";
import { NewsletterForm } from "./NewsletterForm";

const URL = "https://www.norwichfreewalkingtours.co.uk/our-norwich";
const TITLE = "Our Norwich | The things we love and the things we found";
const DESCRIPTION =
  "Our favourite weird, old and daft things about Norwich, one at a time, every other Thursday. A free newsletter from four local tour guides.";
const COW = "/images/our-norwich/cow-tower-susan.jpg";
const COW_ALT = "Cow Tower in Norwich with a cartoon cow called Susan drawn on top, and a swan labelled not a cow";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: [{ url: COW, alt: COW_ALT }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [COW] },
};

const lora = { fontFamily: "var(--font-lora), Georgia, serif" } as const;

// What each guide writes about. Photos come from lib/guides.ts.
const TAKES: Record<string, string> = {
  Tom: "Came for a history degree. Never left.",
  Joolz: "Norfolk born, paranormal investigator, occasional Viking.",
  Holly: "The dark ones, the funny ones, and the where's-the-evidence ones.",
  Clara: "Our medievalist. Loves a myth to bust and a messy drama.",
};

export default function OurNorwichPage() {
  return (
    <>
      <main className="bg-brand-bg pt-24">
        {/* The sign-up */}
        <section className="brand-container pt-4 pb-10 md:py-16">
          <div className="grid gap-4 md:grid-cols-2 md:gap-12 md:items-center max-w-5xl mx-auto">
            <figure className="m-0 md:order-2">
              <div className="relative aspect-[2/1] md:aspect-[4/3] rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src={COW}
                  alt={COW_ALT}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 512px"
                />
              </div>
              <figcaption className="mt-1.5 text-[11px] leading-snug text-muted-foreground" style={lora}>
                Photo:{" "}
                <a className="underline" href="https://commons.wikimedia.org/wiki/File:-2021-08-30_Cow_Tower,_Norwich,_Norfolk.jpg">
                  Mary and Angus Hogg
                </a>
                ,{" "}
                <a className="underline" href="https://creativecommons.org/licenses/by-sa/2.0/">
                  CC BY-SA 2.0
                </a>
                . We added the cow. Our version has the same licence.
              </figcaption>
            </figure>

            <div>
              <h1 className="font-caveat font-bold leading-none text-brand-text">
                <span className="block text-5xl md:text-7xl text-brand-accent-text">Our Norwich</span>
                <span className="block mt-1.5 text-[1.3rem] md:text-3xl">the things we love and the things we found</span>
              </h1>
              <p className="mt-3 mb-4 md:mt-4 md:mb-5 text-base md:text-lg leading-relaxed text-brand-text" style={lora}>
                Our favourite weird, old and daft things about Norwich, one at a time, every other
                Thursday. It takes about three minutes, it costs nothing, and you&apos;ll be repeating
                it in the pub by the weekend.
              </p>
              <NewsletterForm id="our-norwich-email-top" />
            </div>
          </div>
        </section>

        {/* Winter note: take this section out when the walks pick up again. */}
        <section className="bg-brand-accent-light section-padding">
          <div className="brand-container"><div className="max-w-2xl mx-auto">
            <h2 className="font-caveat text-4xl md:text-5xl font-bold leading-tight mb-3">
              We&apos;ve slowed down for winter. The stories haven&apos;t.
            </h2>
            <p className="text-lg leading-relaxed" style={lora}>
              There are fewer walks in January, which leaves four tour guides with a head full of
              stories and nobody to talk at. That&apos;s where you come in.
            </p>
          </div></div>
        </section>

        {/* Who writes it */}
        <section className="section-padding">
          <div className="brand-container"><div className="max-w-4xl mx-auto">
            <h2 className="font-caveat text-4xl md:text-5xl font-bold leading-tight mb-3">Who&apos;s talking?</h2>
            <p className="text-lg leading-relaxed mb-8" style={lora}>
              A different one of us each time, on whatever we can&apos;t stop thinking about.
            </p>
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-8 list-none p-0 m-0">
              {guides.map((g) => (
                <li key={g.name}>
                  <span
                    role="img"
                    aria-label={`${g.name}, one of our guides`}
                    className="block aspect-square rounded-2xl bg-brand-accent-light bg-no-repeat"
                    style={{
                      backgroundImage: `url(${g.img})`,
                      backgroundPosition: g.focal,
                      backgroundSize: g.zoom ?? "cover",
                    }}
                  />
                  <h3 className="font-caveat text-3xl font-bold mt-3 mb-1">{g.name}</h3>
                  <p className="text-base leading-snug text-muted-foreground m-0" style={lora}>
                    {TAKES[g.name] ?? g.blurb}
                  </p>
                </li>
              ))}
            </ul>
          </div></div>
        </section>

        {/* The hook, and the form again */}
        <section className="bg-brand-accent-light section-padding">
          <div className="brand-container"><div className="max-w-2xl mx-auto">
            <h2 className="font-caveat text-4xl md:text-5xl font-bold leading-tight mb-3">First up: Susan.</h2>
            <p className="text-lg leading-relaxed mb-6" style={lora}>
              There&apos;s a tower by the river, and there&apos;s a story that somebody once walked a cow
              to the top of it. Then, for reasons we&apos;ll need to discuss, a second cow. Is any of it
              true? That&apos;s the first email.
            </p>
            <NewsletterForm id="our-norwich-email-bottom" />
          </div></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
