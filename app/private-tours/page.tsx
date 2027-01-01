import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { ScrollTrail } from "@/components/ScrollTrail";
import { Users, Clock, MapPin, Star, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Private Tours | Norwich Free Walking Tours",
  description:
    "Book a private walking tour of Norwich for your group. Bespoke routes, flexible timings, and a dedicated guide. Perfect for corporate visits, families, and special occasions.",
  alternates: {
    canonical: "https://www.norwichfreewalkingtours.co.uk/private-tours",
  },
  // Own share text: the site-wide one says "Book your spot free", which is
  // the free tour's deal, not a quoted private tour's.
  openGraph: {
    title: "Private Walking Tours of Norwich",
    description:
      "Your own guide, your own start time and a route built around your group. Tell us your date and group size for a price.",
    url: "https://www.norwichfreewalkingtours.co.uk/private-tours",
    type: "website",
    images: [
      {
        url: "/images/tour/group-cathedral-flag.jpg",
        alt: "A tour group posing with their guides and the green flag in the grounds of Norwich Cathedral",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Walking Tours of Norwich",
    description:
      "Your own guide, your own start time and a route built around your group. Tell us your date and group size for a price.",
    images: ["/images/tour/group-cathedral-flag.jpg"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Private Walking Tours of Norwich",
  serviceType: "Guided walking tour",
  description:
    "Book a private walking tour of Norwich for your group. Bespoke routes, flexible timings, and a dedicated guide. Perfect for corporate visits, families, and special occasions.",
  provider: { "@id": "https://www.norwichfreewalkingtours.co.uk/#localbusiness" },
  areaServed: { "@type": "City", name: "Norwich" },
  url: "https://www.norwichfreewalkingtours.co.uk/private-tours",
  offers: {
    "@type": "Offer",
    priceSpecification: {
      "@type": "PriceSpecification",
      description: "Price on request - email for a quote",
    },
  },
};

const included = [
  "Dedicated private guide throughout",
  "Bespoke route tailored to your group",
  "Flexible start time to suit you",
  "Any group size from 2 to 30+",
  "Indoor shelter options if it rains",
  "Post-tour recommendations for food and drink",
];

const occasions = [
  {
    icon: Users,
    title: "Corporate & Team Days",
    body: "An engaging way to welcome new colleagues or entertain clients. We tailor the stories to your industry where it fits.",
  },
  {
    icon: Star,
    title: "Celebrations",
    body: "Birthdays, hen and stag parties, anniversaries. We'll show you our favourite spots for a group photo and our favourite pubs to finish in.",
  },
  {
    icon: MapPin,
    title: "Family Visits",
    body: "Travelling with children or older relatives? We set the pace to suit your group and pick stories that land with all ages.",
  },
  {
    icon: Clock,
    title: "Schools & Universities",
    body: "Bringing a class, a course or a welcome week group? Tell us their age and what they're studying, and we'll shape the stories around it.",
  },
];

const options = [
  {
    duration: "1 Hour",
    stops: "A short walk round the centre",
    ideal: "Corporate lunch breaks, short visits",
  },
  {
    duration: "2 Hours",
    stops: "The highlights + deeper stories",
    ideal: "Most groups, the sweet spot",
  },
  {
    duration: "Half Day",
    stops: "Full route + hidden extras",
    ideal: "Special occasions, enthusiasts",
  },
];

export default function PrivateToursPage() {
  return (
    <main className="bg-brand-bg pt-16">
      <ScrollTrail
        sections={[
          { id: "top", label: "Top" },
          { id: "included", label: "Included" },
          { id: "occasions", label: "Occasions" },
          { id: "durations", label: "Durations" },
          { id: "enquire", label: "Enquire" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {/* Hero */}
      <section id="top" className="relative isolate section-padding">
        <Image
          src="/images/tour/group-cathedral-flag.jpg"
          alt="A tour group posing with their guides and the green flag in the grounds of Norwich Cathedral"
          fill
          priority
          sizes="100vw"
          className="object-cover -z-10"
          style={{ objectPosition: "center 40%" }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative brand-container max-w-3xl mx-auto text-center">
          <h1 className="font-caveat text-5xl md:text-6xl font-bold text-white mb-5 leading-tight">
            Your own private guide to Norwich.
          </h1>
          <p className="font-lora text-lg text-white/80 leading-relaxed mb-8">
            The same local knowledge. The same hidden city. Built entirely around your group, your pace, and your interests.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center h-12 px-8 bg-brand-accent text-white font-lora font-semibold text-base rounded-xl hover:bg-brand-accent/90 transition-colors duration-150"
          >
            Enquire about a private tour
          </a>
        </div>
      </section>

      {/* What's included */}
      <section id="included" aria-labelledby="whats-included" className="section-padding bg-brand-bg">
        <div className="brand-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <h2 id="whats-included" className="font-caveat text-4xl md:text-5xl font-bold text-brand-text mb-6">
                Everything handled. Nothing left to chance.
              </h2>
              <p className="font-lora text-muted-foreground text-lg leading-relaxed">
                A private tour isn&apos;t just the free tour with fewer people. It&apos;s a completely different experience, built around you from the start.
              </p>
            </div>
            <ul className="flex flex-col gap-3">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="font-lora text-brand-text">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Occasions */}
      <section id="occasions" aria-labelledby="occasions" className="section-padding bg-brand-accent-light">
        <div className="brand-container">
          <div className="text-center mb-12">
            <h2 id="occasions" className="font-caveat text-4xl md:text-5xl font-bold text-brand-text">
              Any group. Any occasion.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {occasions.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-brand-accent/10 shadow-sm flex gap-4"
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-brand-accent/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-brand-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-caveat text-2xl font-bold text-brand-text mb-2">
                      {item.title}
                    </h3>
                    <p className="font-lora text-sm text-muted-foreground leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tour options */}
      <section id="durations" aria-labelledby="durations" className="section-padding bg-brand-bg">
        <div className="brand-container">
          <div className="text-center mb-12">
            <h2 id="durations" className="font-caveat text-4xl md:text-5xl font-bold text-brand-text">
              Pick your duration.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {options.map((opt, i) => (
              <div
                key={opt.duration}
                className={`rounded-2xl p-7 border text-center ${
                  i === 1
                    ? "bg-brand-accent text-white border-brand-accent shadow-lg"
                    : "bg-white border-brand-accent/10 shadow-sm"
                }`}
              >
                <p
                  className={`font-caveat text-3xl font-bold mb-2 ${
                    i === 1 ? "text-white" : "text-brand-text"
                  }`}
                >
                  {opt.duration}
                </p>
                <p
                  className={`font-lora text-sm font-semibold mb-3 ${
                    i === 1 ? "text-white/90" : "text-brand-accent"
                  }`}
                >
                  {opt.stops}
                </p>
                <p
                  className={`font-lora text-sm ${
                    i === 1 ? "text-white/75" : "text-muted-foreground"
                  }`}
                >
                  {opt.ideal}
                </p>
                {i === 1 && (
                  <p className="mt-3 text-xs font-lora font-semibold text-white/90 bg-white/20 rounded-full px-3 py-1 inline-block">
                    Most popular
                  </p>
                )}
              </div>
            ))}
          </div>
          <div className="mt-10 max-w-2xl mx-auto text-center">
            <h3 className="font-caveat text-3xl md:text-4xl font-bold text-brand-text mb-3">
              How much does a private tour cost?
            </h3>
            <p className="font-lora text-base text-muted-foreground leading-relaxed">
              It depends on your group size, how long you&apos;d like and the route. Tell us those and we&apos;ll send you a price within 24 hours. Got a budget? Say so, and we&apos;ll match it where we can. We&apos;ll agree the start time and meeting place with you too.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="enquire" aria-labelledby="pricing" className="section-padding bg-brand-text">
        <div className="brand-container text-center max-w-2xl mx-auto">
          <h2 id="pricing" className="font-caveat text-4xl md:text-5xl font-bold text-white mb-5">
            Ready to get in touch?
          </h2>
          <p className="font-lora text-white/70 text-lg leading-relaxed mb-8">
            Drop us a message with your group size, preferred date, and any special requirements. We&apos;ll come back to you within 24 hours.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center h-12 px-8 bg-brand-accent text-white font-lora font-semibold text-base rounded-xl hover:bg-brand-accent/90 transition-colors duration-150"
          >
            Send us a message
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
