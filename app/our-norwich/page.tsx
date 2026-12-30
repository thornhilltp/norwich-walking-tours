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
// reason: the guides already share this stuff with each other. The photo is our
// own, from the tour, and is not tied to one issue's story.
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
            <Image
              src="/images/our-norwich/dog-cathedral.jpg"
              alt="Murphy, a curly black dog in a green Walk with a Local T-shirt, looking through the Erpingham Gate at Norwich Cathedral. A handwritten label says: Murphy, head of research."
              width={1205}
              height={1440}
              priority
              className="w-full aspect-square object-cover object-bottom md:aspect-auto rounded-2xl shadow-sm md:h-auto md:max-h-[34rem] md:w-auto md:mx-auto"
              sizes="(max-width: 640px) 100vw, 456px"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
