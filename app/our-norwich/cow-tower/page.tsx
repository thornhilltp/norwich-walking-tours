import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { NewsletterForm } from "../NewsletterForm";

// "Let me read one first": the opening of issue 1, then the email box, the way
// Secret Norwich does it. When the issue has gone out (14 January 2027), put the
// whole story here, change the line above the box and drop `robots`.
export const metadata: Metadata = {
  title: "The cow at the top of the tower | Our Norwich",
  description: "A pub story about Cow Tower, from Our Norwich, the free email by the guides at Norwich Free Walking Tours.",
  alternates: { canonical: "https://www.norwichfreewalkingtours.co.uk/our-norwich/cow-tower" },
  robots: { index: false, follow: true },
};

const lora = { fontFamily: "var(--font-lora), Georgia, serif" } as const;

export default function CowTowerPage() {
  return (
    <>
      <main className="bg-brand-bg pt-24">
        <article className="brand-container pt-6 pb-14 md:pt-12 md:pb-20">
          <div className="max-w-xl mx-auto">
            <Link
              href="/our-norwich"
              className="inline-flex items-center min-h-11 font-caveat font-bold text-3xl text-brand-accent-text hover:text-brand-accent"
            >
              Our Norwich
            </Link>
            <h1 className="mt-2 font-caveat font-bold leading-none text-5xl md:text-6xl text-brand-text">
              The cow at the top of the tower
            </h1>
            <p className="mt-2 text-base text-muted-foreground" style={lora}>
              And what was really up there. Told by Tom.
            </p>
            <figure className="mt-5 mb-6 mx-0">
              <Image
                src="/images/our-norwich/cow-tower-susan.jpg"
                alt="Cow Tower beside the River Wensum, with a cow drawn on top. Handwritten labels: Susan, moo?, and not a cow, pointing at a swan."
                width={1100}
                height={755}
                priority
                className="w-full h-auto rounded-2xl"
                sizes="(max-width: 640px) 100vw, 576px"
              />
              <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground" style={lora}>
                Susan, enjoying the view. She hasn&apos;t thought about the stairs. Photo:{" "}
                <a className="underline" href="https://commons.wikimedia.org/wiki/File:-2021-08-30_Cow_Tower,_Norwich,_Norfolk.jpg">
                  Mary and Angus Hogg
                </a>
                ,{" "}
                <a className="underline" href="https://creativecommons.org/licenses/by-sa/2.0/">
                  CC BY-SA 2.0
                </a>
                . Cow by us, same licence.
              </figcaption>
            </figure>
            <div className="relative space-y-4 text-lg leading-relaxed text-brand-text" style={lora}>
              <p>
                This is one of my favourite Norwich stories, and it&apos;s exactly the sort of thing you&apos;d hear in
                a Norfolk pub.
              </p>
              <p>
                Somebody leans over, taps the table and says, &quot;You know why they call it Cow Tower, don&apos;t
                you?&quot; And you don&apos;t, so now you&apos;re stuck there until they&apos;ve finished.
              </p>
              <p>
                You&apos;ll know the tower. Big round brick thing by the river, looks like a chess piece that&apos;s
                been through a divorce.
              </p>
              <p>
                Well, years ago, somebody walked a cow up the stairs, all the way to the top. Nobody says why. I can
                only assume she&apos;d asked to see the view.
              </p>
              <p>
                Now, a cow will go up a flight of stairs no problem. What she won&apos;t do is come back down...
              </p>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-brand-bg"
              />
            </div>
            <div className="mt-6 rounded-2xl bg-brand-accent-light px-5 py-6 text-center">
              <h2 className="font-caveat font-bold leading-none text-4xl text-brand-accent-text">
                Subscribe to keep reading
              </h2>
              <p className="mt-2 mb-4 text-base text-brand-text text-balance" style={lora}>
                It&apos;s free. The rest of the story goes out on Thursday 14 January.
              </p>
              <NewsletterForm id="cow-tower-email" from="cow-tower" />
              <Link
                href="/our-norwich"
                className="mt-1 inline-flex items-center min-h-11 px-3 text-sm underline underline-offset-4 text-brand-text"
                style={lora}
              >
                Not now
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
