import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { NewsletterForm } from "./NewsletterForm";

const URL = "https://www.norwichfreewalkingtours.co.uk/our-norwich";
const TITLE = "Our Norwich | A newsletter about our fine city";
const DESCRIPTION =
  "The odd things we've found and the things we love about our fine city, from the guides at Norwich Free Walking Tours. A free email, every other Thursday.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: ["/og-image.jpg"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.jpg"] },
};

const lora = { fontFamily: "var(--font-lora), Georgia, serif" } as const;

// One screen on purpose: name, why it exists, email box (Tom 2026-12-30). The
// reason is the guides' group chat: we already send each other this stuff. No
// story photo: a picture of one issue sells that issue, not the newsletter.
export default function OurNorwichPage() {
  return (
    <>
      <main className="bg-brand-bg pt-24">
        <section className="brand-container pt-8 pb-16 md:pt-20 md:pb-28">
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
              We&apos;re tour guides. We&apos;re always sending each other odd things we&apos;ve found and
              things we love about our fine city. Seemed rude not to share.
            </p>
            <p className="text-balance mt-3 mb-6 text-base md:text-lg text-muted-foreground" style={lora}>
              So join the group chat. It&apos;s a free email, every other Thursday.
            </p>
            <NewsletterForm id="our-norwich-email" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
