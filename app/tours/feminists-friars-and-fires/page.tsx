import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { Almendra } from "next/font/google";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { BookingFrame } from "@/components/BookingFrame";
import { PartnerLogosInverted } from "@/components/PartnerLogosInverted";
import { HeroWaitlistForm } from "@/app/tours/_components/HeroWaitlistForm";
import { GlassGuides, type GlassGuide } from "@/app/tours/_components/GlassGuides";
import { GlassRoute } from "@/app/tours/_components/GlassRoute";
import { GlassStickyList } from "@/app/tours/_components/GlassStickyList";
import s from "@/app/tours/_components/glass.module.css";
import { googleReviewStats, tripAdvisorStats } from "@/lib/testimonials";
import { guides } from "@/lib/guides";
import { getTourWalks } from "@/lib/nextWalks";
import { describeDates } from "@/lib/tourRun";

// Live but unlisted (Tom 2027-01-01). Feminists, Friars and Fires. Plan:
// docs/womens-tour-launch-plan.md (kept local, this repo is public). Look: "Norwich glass", built from the
// mock-up Tom approved on 2027-01-01.
//
// noindex, and not in the menu, footer, homepage or sitemap. To launch fully:
// remove `robots` below, add those links, and add the Google tour and Event
// data (April walks are +01:00, not the Christmas page's +00:00).
//
// Copy rules: call it a "history walking tour", never women only (Tom
// 2027-01-01). Free to book, never "free tour" or "free walk". Questions that
// flow like speech, no clipped two-part punchlines. Only stories marked Good
// in the plan's story check appear here.

const SLUG = "feminists-friars-and-fires";
const URL = `https://www.norwichfreewalkingtours.co.uk/tours/${SLUG}`;
const NAME = "Feminists, Friars and Fires";
const TITLE = `${NAME} | Norwich History Walking Tour`;
const DESCRIPTION =
  "A Norwich history walking tour about the women who changed the city, with badly behaved friars and the fires that nearly finished it off. Saturdays and Sundays at 2pm, 3 April to 2 May 2027. Free to book.";

// The booking calendar appears by itself once the booking app has walks for
// this tour; until then the page collects a waiting list.
export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: false, follow: false },
};

const almendra = Almendra({ weight: "700", subsets: ["latin"], display: "swap" });

// Agreed dates (Tom 2027-01-01), shown until the booking app has the walks.
const PLANNED = "Saturdays and Sundays at 2pm, 3\u00a0April to 2\u00a0May";

// AI-made windows from Tom's Canva. They aren't portraits, and the page says so.
const WINDOWS = ["emma", "harriet", "elizabeth", "edith"];

const stories = [
  {
    window: "emma",
    alt: "Stained glass window: a young woman on top of a castle, one fist on her hip, holding a giant key",
    q: "How did a teenage bride end up defending Norwich Castle against the King?",
  },
  {
    window: "elizabeth",
    alt: "Stained glass window: a woman in a Quaker bonnet pulling prison bars apart",
    q: "What did a Norwich woman find inside Newgate prison, and why did Parliament want to hear about it?",
  },
  {
    window: "edith",
    alt: "Stained glass window: a nurse holding up a lantern and opening a door",
    q: "How did a nurse from a Norfolk village help around 200 soldiers escape, and how was she found out?",
  },
];

// Photos and bios come from Our Guides. The reviews are the ones already on
// the site (lib/guides.ts, lib/tours.ts), some cut to whole sentences, leaving
// out any that are about the Dark History walk.
const REVIEWS: { name: string; focal: string; reviews: GlassGuide["reviews"] }[] = [
  {
    name: "Holly",
    focal: "50% 15%",
    reviews: [
      { quote: "Holly was an absolutely brilliant guide, **one of the very best, perhaps the best**, on our numerous city walking tours around Europe.", author: "Andrew Wright" },
      { quote: "She kept our group totally engaged with **interesting, funny and warm-hearted stories**.", author: "OwlQueen, TripAdvisor" },
      { quote: "Holly's tour is **fabulous**. Very fun and loads of info.", author: "Caroline" },
      { quote: "Great couple of hours with Holly showing us parts of Norwich in an **entertaining manner**. Clearly loves Norwich and a history buff.", author: "TripAdvisor review, Sept 2026" },
    ],
  },
  {
    name: "Joolz",
    focal: "8% 38%",
    reviews: [
      { quote: "Joolz really **brought it to life**. She was the best thing about our trip.", author: "Andy, from Wales" },
      { quote: "Joolz brings **a passion and magic to her storytelling** which enhances her considerable knowledge and brings the history to life.", author: "Sandhauer, TripAdvisor" },
      { quote: "Joolz is an **absolutely superb tour guide**. Can't recommend her enough.", author: "Caroline, from Basingstoke" },
      { quote: "Joolz was a great tour guide, with **lots of fun, stories and great explanations**.", author: "Celia L, TripAdvisor" },
      { quote: "Joolz was excellent. **Made everyone feel welcome** and a group together.", author: "Janette M, TripAdvisor" },
    ],
  },
  {
    name: "Clara",
    focal: "50% 30%",
    reviews: [
      { quote: "Clara was **massively knowledgeable about Norwich** and its history and presented it in such an accessible and interesting way.", author: "HelenaSharp, TripAdvisor" },
      { quote: "Clara's tour was incredibly informative, especially about the **medieval history of Norwich**, which was fascinating.", author: "Laura, Google" },
    ],
  },
];

const walkGuides: GlassGuide[] = REVIEWS.flatMap(({ name, focal, reviews }) => {
  const g = guides.find((x) => x.name === name);
  return g ? [{ name, focal, reviews, img: g.img, bio: g.blurb }] : [];
});

const faqs = (when: string) => [
  {
    q: "What are the friars and fires about?",
    a: "At each landmark you hear about a feminist, a friar and a fire. The women come first, and the friars and fires tell you what the city around them was like.",
  },
  {
    q: "Is it only for women?",
    a: "No, everyone's welcome, and so is anyone who likes a good story.",
  },
  {
    q: "When and where is it?",
    a: `${when ? `${when}.` : "Every Saturday and Sunday at 2pm, from 3 April to 2 May."} It starts at Norwich Cathedral and finishes by Norwich Castle. ${when ? "Pick a date in the booking calendar." : "Booking opens on Monday 15 February."}`,
  },
  {
    q: "How much does it cost?",
    // Price line word for word from Dark History (Tom 2027-01-01).
    a: "£0 to book. Tip cash or card at the end, usually £10 to £20 per person.",
  },
  {
    q: "Do I need to book?",
    a: "Yes, book a free spot so we know how many are coming. You can cancel any time before it starts.",
  },
  {
    q: "What if it rains?",
    a: "We still go, so bring a coat. If the weather turns properly dangerous, we'll message you before the walk.",
  },
  {
    q: "Can I bring a wheelchair, scooter or pushchair?",
    a: "The route goes over the cobbles of Elm Hill, which are pretty bumpy. Not sure? Drop us a message and we'll talk it through.",
  },
  {
    // Dark History's approved line, trimmed.
    q: "Is it suitable for children?",
    a: "It's the parents' choice. Some of the stories are grim, and they happened to real people. It depends on the child, and you know yours best.",
  },
];

function FourWindows({ sizes }: { sizes: string }) {
  return (
    <div className={s.four}>
      {WINDOWS.map((w) => (
        <Image key={w} src={`/images/windows/${w}.webp`} alt="" width={600} height={1368} sizes={sizes} />
      ))}
    </div>
  );
}

export default async function FeministsFriarsFiresPage() {
  const { walks } = await getTourWalks(SLUG);
  const bookable = walks.length > 0;
  const when = bookable
    ? `${describeDates(walks).slots}, until ${new Date(`${walks[walks.length - 1].date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" })}`
    : "";
  const cta = bookable ? "Book your free spot" : "Join the waiting list";

  return (
    <main
      data-glass-tour=""
      className={s.page}
      style={{ "--fancy": `${almendra.style.fontFamily}, Georgia, serif` } as React.CSSProperties}
    >
      {/* Gold glass buttons here, in the menu and in the phone bar, and the
          shared FAQ and sign-up form in this page's colours instead of green.
          Same approach as the Christmas page. Never the footer. */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          body:has([data-glass-tour]) .btn-cta {
            font-family: ${almendra.style.fontFamily}, Georgia, serif;
            font-weight: 700;
            font-size: 1.35rem;
            letter-spacing: 0;
            white-space: nowrap;
            background-color: #f4c02c;
            color: #141a33;
          }
          body:has([data-glass-tour]) .btn-cta:hover { background-color: #ffd14f; }
          ${bookable ? "" : "body:has([data-glass-tour]) .sticky-book-bar { display: none; }"}
          [data-glass-tour] > :not(footer) .text-brand-accent,
          [data-glass-tour] > :not(footer) .group:hover .group-hover\\:text-brand-accent { color: #a3173c; }
          [data-glass-tour] > :not(footer) .bg-brand-accent:not(.btn-cta),
          [data-glass-tour] > :not(footer) .group:hover .group-hover\\:bg-brand-accent { background-color: #a3173c; }
          [data-glass-tour] > :not(footer) .group:hover .group-hover\\:text-white { color: #fff; }
          [data-glass-tour] > :not(footer) .bg-brand-accent\\/10 { background-color: rgba(163, 23, 60, 0.1); }
          [data-glass-tour] > :not(footer) .border-brand-accent\\/15,
          [data-glass-tour] > :not(footer) .border-brand-accent\\/25 { border-color: rgba(20, 26, 51, 0.3); }
          [data-glass-tour] > :not(footer) .text-muted-foreground { color: #454a60; }
          [data-glass-tour] > :not(footer) .focus-visible\\:ring-brand-accent:focus-visible,
          [data-glass-tour] > :not(footer) .focus\\:ring-brand-accent:focus { --tw-ring-color: #1d2f6f; }
          [data-glass-tour] #faq { background-color: #eff2e6; }
          [data-glass-tour] #faq h3 { font-family: var(--font-lora), Georgia, serif; }
          [data-glass-tour] #faq .rounded-2xl { background: none; border: 0; box-shadow: none; padding-inline: 0; }
        `,
        }}
      />

      <section className={s.hero}>
        <Image src="/images/tour/elm-hill-lane.jpg" alt="" fill priority sizes="100vw" className={s.heroPhoto} />
        <div className={`${s.wrap} ${s.heroGrid}`}>
          <div>
            <span className={`${s.pill} ${s.fancy}`}>New Norwich history walking tour</span>
            <h1>
              <b>Feminists,</b> friars and fires.
            </h1>
            <p className={s.lead}>Which women changed Norwich, and why have so few of us heard of them?</p>
            <p className={s.sub}>
              Come and find out, with some badly behaved friars and the fires that nearly finished the city off along the way.
            </p>
            <div className={s.acts} data-glass-cta="">
              {/* Phones only: on a computer the sign-up card sits right beside it (Tom 2027-01-01). */}
              <a href="#book" className={`btn-cta ${s.heroBtn} inline-flex items-center justify-center h-12 px-7 rounded-xl transition-colors duration-150 focus-brand`}>
                {cta}
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </a>
              {googleReviewStats.count > 0 && (
                <a
                  href={googleReviewStats.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 hover:underline"
                  aria-label={`${googleReviewStats.rating.toFixed(1)} stars from ${googleReviewStats.count} Google reviews of our tours (opens in a new tab)`}
                >
                  <Star className="h-4 w-4 fill-[#f4c02c] text-[#f4c02c]" aria-hidden="true" />
                  <strong>{googleReviewStats.rating.toFixed(1)}</strong>
                  <span>({googleReviewStats.count} Google reviews of our tours)</span>
                </a>
              )}
            </div>
            {/* Same price note as the Dark History hero (Tom 2027-01-01). */}
            <p className={s.price}>
              £0 to book &bull;{" "}
              <a href="/what-is-a-free-tour" className="underline underline-offset-2">
                Tip cash or card
              </a>{" "}
              at the end, usually £10 to £20 per person
            </p>
          </div>

          <div>
            <div id="book" className={s.ticket}>
              {bookable ? (
                <BookingFrame tour={SLUG} priority height={560} title={`Book ${NAME}`} />
              ) : (
                <>
                  <FourWindows sizes="110px" />
                  <div className={s.ticketIn}>
                    <p className={`${s.ticketTitle} ${s.fancy}`}>Booking opens 15&nbsp;February</p>
                    <p className={s.ticketText}>
                      Walks run every Saturday and Sunday at 2pm, from 3&nbsp;April to 2&nbsp;May. Leave your email and we&apos;ll tell you the day booking opens.
                    </p>
                    <HeroWaitlistForm tourInterest={SLUG} tourName={NAME} button="Tell me first" />
                  </div>
                </>
              )}
            </div>
            <div className={s.featured}>
              <span>Featured on</span>
              <PartnerLogosInverted size="sm" gap="gap-x-6" />
            </div>
          </div>
        </div>
      </section>

      <div className={s.factsBand}>
        <div className={s.wrap}>
          <dl className={s.facts}>
            {[
              ["When", when || PLANNED],
              ["Route", "Norwich Cathedral to Norwich Castle"],
              ["Price", "Free to book, pay what it was worth"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className={s.fancy}>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section id="walk" className={s.walk}>
        <div className={s.wrap}>
          <h2>
            What&apos;s on <b>the walk?</b>
          </h2>
          <GlassRoute>
            {stories.map((story, i) => (
              <div key={story.window} data-stop="" className={s.stop}>
                {/* Lights up on hover, or on phones as it scrolls past (Tom 2027-01-01). */}
                <div data-window="" className={s.window}>
                  <Image src={`/images/windows/${story.window}.webp`} alt={story.alt} width={600} height={1368} sizes="(max-width: 820px) 190px, 270px" />
                  <span aria-hidden="true" className={s.sun} />
                </div>
                <div data-text="" className={s.stopText}>
                  <span className={s.num} aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{story.q}</h3>
                </div>
              </div>
            ))}
          </GlassRoute>
          <p className={s.note}>We made the windows with AI, so they aren&apos;t portraits of the women.</p>
        </div>
      </section>

      <section id="guides" className={s.guides}>
        <div className={s.wrap}>
          <h2>
            Meet <b>your guides</b>
          </h2>
          <GlassGuides guides={walkGuides} />
          <p className={s.ratings}>
            Reviews are from guests on our other Norwich walks. We&apos;re rated {googleReviewStats.rating.toFixed(1)} on Google ({googleReviewStats.count} reviews) and{" "}
            {tripAdvisorStats.rating.toFixed(1)} on TripAdvisor ({tripAdvisorStats.count} reviews).
          </p>
        </div>
      </section>

      <FAQ
        items={faqs(when)}
        defaultOpen={0}
        customHeading={
          <h2>
            <b>Questions?</b>
          </h2>
        }
      />

      <section id="join" className={s.close}>
        <div className={s.wrap}>
          <FourWindows sizes="140px" />
          <h2>
            Why did nobody <b>teach us this?</b>
          </h2>
          <p className={s.closeText}>
            Come and hear these stories in the places they happened. It&apos;s free to book{bookable ? "." : <>, and booking opens on 15&nbsp;February.</>}
          </p>
          {bookable ? (
            <a href="#book" className="btn-cta inline-flex items-center justify-center h-12 px-8 rounded-xl transition-colors duration-150 focus-brand">
              {cta}
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </a>
          ) : (
            <div className={s.closeCard}>
              <HeroWaitlistForm tourInterest={SLUG} tourName={NAME} />
            </div>
          )}
        </div>
      </section>

      {!bookable && <GlassStickyList tour={SLUG} hideOver="[data-glass-cta], #book, #join" />}

      <Footer />
    </main>
  );
}
