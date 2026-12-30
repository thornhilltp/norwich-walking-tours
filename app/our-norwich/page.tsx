import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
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

// One screen on purpose: picture, name, one line, email box (Tom 2026-12-30,
// "I don't like how much writing is on here"). Don't add sections under it.
export default function OurNorwichPage() {
  return (
    <>
      <main className="bg-brand-bg pt-24">
        <section className="brand-container pt-4 pb-12 md:py-20">
          <div className="grid gap-3 md:grid-cols-2 md:gap-12 md:items-center max-w-5xl mx-auto">
            <figure className="m-0 md:order-2">
              <Image
                src={COW}
                alt={COW_ALT}
                width={1100}
                height={755}
                priority
                className="w-full h-auto rounded-2xl shadow-sm"
                sizes="(max-width: 768px) 100vw, 512px"
              />
              <figcaption className="mt-1.5 text-[11px] leading-snug text-muted-foreground" style={lora}>
                Photo:{" "}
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

            <div className="text-center md:text-left">
              <h1 className="font-caveat font-bold leading-none text-brand-text">
                <span className="block text-6xl md:text-8xl text-brand-accent-text">Our Norwich</span>
                <span className="block mt-1.5 text-[1.3rem] md:text-3xl">the things we love and the things we found</span>
              </h1>
              <p className="text-balance mt-3 mb-4 md:mt-5 md:mb-6 text-lg leading-snug md:leading-relaxed text-brand-text" style={lora}>
                One weird, old or daft thing about Norwich, every other Thursday. Fancy it?
              </p>
              <NewsletterForm id="our-norwich-email" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
