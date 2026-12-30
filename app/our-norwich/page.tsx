import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { NewsletterForm } from "./NewsletterForm";

const URL = "https://www.norwichfreewalkingtours.co.uk/our-norwich";
const TITLE = "Our Norwich | A newsletter about our fine city";
const DESCRIPTION =
  "Our favourite stories, tips and odd finds about our fine city, from the guides at Norwich Free Walking Tours. A free email once a month. More if we feel like it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: ["/og-image.jpg"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.jpg"] },
};

const lora = { fontFamily: "var(--font-lora), Georgia, serif" } as const;

// One screen on purpose: name, why it exists, email box (Tom 2026-12-30). The
// reason: the guides already share this stuff with each other. No
// story photo: a picture of one issue sells that issue, not the newsletter.
export default function OurNorwichPage() {
  return (
    <>
      <main className="bg-brand-bg pt-24">
        <section className="brand-container pt-6 pb-4 md:pt-14 md:pb-6">
          <div className="max-w-xl mx-auto text-center">
            <Image
              src="/images/our-norwich/pin.png"
              alt=""
              width={320}
              height={320}
              priority
              className="h-24 md:h-28 w-auto mx-auto mb-3"
            />
            <h1 className="font-caveat font-bold leading-none text-7xl md:text-8xl text-brand-accent-text">
              Our Norwich
            </h1>
            <p className="text-balance mt-4 text-xl md:text-2xl leading-snug text-brand-text" style={lora}>
              We&apos;re tour guides. We&apos;re always telling each other our favourite stories, tips and
              odd finds about our fine city. Now we&apos;re sharing them with you.
            </p>
            <p className="text-balance mt-3 mb-6 text-base md:text-lg text-muted-foreground" style={lora}>
              A free email once a month. More if we feel like it.
            </p>
            <NewsletterForm id="our-norwich-email" />
          </div>
        </section>
        {/* Hand-drawn skyline, the whole city rather than one story. Repeats on very wide screens. */}
        <div
          aria-hidden="true"
          className="h-[195px] md:h-[300px] bg-[url(/images/our-norwich/skyline.svg)] bg-[length:auto_100%] bg-bottom bg-repeat-x"
        />
      </main>
      <Footer />
    </>
  );
}
