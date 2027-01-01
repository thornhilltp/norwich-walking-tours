import type { Metadata } from "next";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Norwich Free Walking Tours",
  description: "How Norwich Free Walking Tours collects and uses your data.",
  alternates: {
    canonical: "https://www.norwichfreewalkingtours.co.uk/privacy",
  },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="font-caveat text-2xl font-bold mb-3">{title}</h2>
      <div className="font-lora text-muted-foreground leading-relaxed space-y-3">
        {children}
      </div>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <main className="bg-brand-bg pt-24 pb-16">
        <div className="brand-container max-w-2xl mx-auto">
          <h1 className="font-caveat text-4xl md:text-5xl font-bold mb-2">Privacy Policy</h1>
          <p className="font-lora text-sm text-muted-foreground mb-10">
            Last updated: December 2026
          </p>

          <Section title="Who we are">
            <p>
              Norwich Free Walking Tours is operated by Thomas Thornhill, a sole trader based in
              Norwich, Norfolk, UK. Thomas Thornhill is the data controller for personal data
              collected through this website.
            </p>
            <p>
              We operate the website at norwichfreewalkingtours.co.uk. For any questions about this
              policy or to exercise your data rights, contact us via the{" "}
              <a href="/contact" className="text-brand-accent hover:underline">contact page</a> or
              at{" "}
              <a href="mailto:hello@norwichfreewalkingtours.co.uk" className="text-brand-accent hover:underline">
                hello@norwichfreewalkingtours.co.uk
              </a>.
            </p>
          </Section>

          <Section title="What data we collect">
            <p>
              <strong>Contact form:</strong> When you submit our contact form we collect your name,
              email address, and message. This is used only to respond to your enquiry and is not
              used for marketing.
            </p>
            <p>
              <strong>Booking data:</strong> When you book a tour through our booking widget, we
              collect your full name, email address, and phone number (for booking confirmation and
              reminders), and the number of adults and children in your group (for capacity
              management). We also record your group type (e.g. solo, couple, family) for
              operational purposes, and any UTM parameters present in the URL at the time of
              booking (e.g. source, medium, campaign) for marketing attribution.
            </p>
            <p>
              <strong>Payment data:</strong> We do not collect, process, or store any payment card
              information. The tour is free to book. Tips at the end of the tour are given directly
              to the guide by card reader or cash.
            </p>
            <p>
              <strong>Petition signatures:</strong> When you sign the Roy&apos;s Plaza petition at{" "}
              <a href="/roys-plaza" className="text-brand-accent hover:underline">/roys-plaza</a> we
              collect your name, email address, and which of the escalating demands you ticked. The
              petition is a parody and is not submitted to any authority, so your details are never
              passed to Norwich City Council, Roys, or anyone else.
            </p>
            <p>
              <strong>Best in Norwich votes and nominations:</strong> When you nominate or vote at{" "}
              <a href="/best-in-norwich" className="text-brand-accent hover:underline">
                /best-in-norwich
              </a>{" "}
              we collect your email address, the categories you answered, and the names you
              suggested. The email address is used to make sure one person votes once per category
              and to come back to you if a suggestion needs checking. It is never published beside
              your vote, and it is never shared with the businesses on the ballot.
            </p>
            <p>
              <strong>Our Norwich, our free email:</strong> When you join at{" "}
              <a href="/our-norwich" className="text-brand-accent hover:underline">/our-norwich</a> we
              collect your email address, the date you joined, and which link brought you there if it
              says (e.g. Instagram).
            </p>
            <p>
              <strong>Analytics:</strong> With your consent, we use Google Analytics 4 to understand
              how visitors use the site. This collects anonymised data such as pages visited, time
              on site, and device type. IP addresses are anonymised. No personally identifiable
              information is collected through analytics.
            </p>
            <p>
              <strong>Behaviour analytics:</strong> With your consent, we also use Microsoft Clarity to see
              how people move through our pages (clicks, scrolling, and anonymised session
              recordings). Text you type into forms is masked and not recorded.
            </p>
          </Section>

          <Section title="How we use your data">
            <p>
              <strong>Contact enquiries</strong> are used solely to respond to your message. We do
              not add you to any mailing list without your explicit consent.
            </p>
            <p>
              <strong>Booking data</strong> is used to manage your reservation, send confirmation
              and reminder emails, and manage tour capacity. Email addresses may be used to send
              you information about future tours if you have not unsubscribed.
            </p>
            <p>
              <strong>Petition signatures</strong> are used to count how many people have signed and
              to display that running total on the page. If you ticked the optional box when signing,
              we will also email you updates on how the petition is going, and occasionally about our
              walking tours. If you did not tick it, we will not email you at all. You can
              unsubscribe from petition updates at any time.
            </p>
            <p>
              <strong>Best in Norwich votes and nominations</strong> are used to build the ballot,
              count the result, and publish the winners. Totals are published, individual votes are
              not. If you ticked the optional box, we will also email you the results and
              occasionally about our walking tours, and you can unsubscribe at any time. If you did
              not tick it, we will not email you at all.
            </p>
            <p>
              <strong>New tour updates</strong> are occasional emails about new walks. We only send
              them if you join our new tour list (on the homepage or at{" "}
              <a href="/updates" className="text-brand-accent hover:underline">/updates</a>) by
              pressing &quot;Keep me posted&quot;. If you have not joined, we will not send them. You
              can unsubscribe at any time using the link in any email we send.
            </p>
            <p>
              <strong>Our Norwich</strong> emails are only sent if you join at{" "}
              <a href="/our-norwich" className="text-brand-accent hover:underline">/our-norwich</a> by
              pressing &quot;Subscribe for free&quot;. It is a separate list from new tour updates, so joining
              one does not add you to the other. You can unsubscribe at any time using the link in any
              issue.
            </p>
            <p>
              <strong>Analytics data</strong> is used to improve the website experience. It is
              never sold or shared with third parties for advertising purposes.
            </p>
          </Section>

          <Section title="Data retention">
            <p>
              <strong>Contact form messages</strong> are delivered to our inbox via Resend and are
              retained in our email account for as long as necessary to handle your enquiry.
            </p>
            <p>
              <strong>Booking data</strong> is stored in Supabase (hosted on AWS in the EU region).
              Personal information (name, email, phone) is automatically anonymised after 2 years.
              Email preference records (e.g. unsubscribe records) are deleted after 3 years of
              inactivity.
            </p>
            <p>
              <strong>Petition signatures</strong> are stored in Supabase (AWS EU region) and kept
              while the petition is running. They are deleted within 12 months of the petition
              closing, or sooner on request.
            </p>
            <p>
              <strong>Best in Norwich votes and nominations</strong> are stored in Supabase (AWS EU
              region) and kept while that year&apos;s awards are running. They are deleted within 12
              months of the winners being announced, or sooner on request.
            </p>
            <p>
              <strong>Our Norwich</strong> sign-ups are stored in Supabase (AWS EU region)
              and Resend. If you unsubscribe, we stop emailing you and keep your address only so we
              know not to. Ask us and we will delete it.
            </p>
            <p>
              <strong>Google Analytics data</strong> is retained for 14 months in accordance with
              our GA4 settings.
            </p>
          </Section>

          <Section title="Your rights">
            <p>
              Under UK GDPR you have the right to access, correct, or request deletion of any
              personal data we hold about you. To exercise these rights,{" "}
              <a href="/contact" className="text-brand-accent hover:underline">contact us</a> or
              email{" "}
              <a href="mailto:hello@norwichfreewalkingtours.co.uk" className="text-brand-accent hover:underline">
                hello@norwichfreewalkingtours.co.uk
              </a>.
            </p>
            <p>
              You can opt out of analytics cookies at any time via the cookie banner or by
              installing the{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                className="text-brand-accent hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                Google Analytics opt-out browser add-on
              </a>.
            </p>
            <p>
              You can unsubscribe from booking reminder emails at any time by clicking the
              unsubscribe link in any email we send.
            </p>
          </Section>

          <Section title="Cookies">
            <p>
              We use Google Analytics and Microsoft Clarity, which place cookies to distinguish users
              and analyse site usage. No other cookies are set by this website.
            </p>
            <p>
              A consent banner appears on your first visit. Analytics cookies are only placed on
              your device if you choose to accept. You can change your preference at any time by
              clearing your browser&apos;s local storage for this site, which will cause the banner
              to reappear.
            </p>
          </Section>

          <Section title="Third parties">
            <p>We share data with the following service providers only as necessary to operate:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Resend</strong>: receives your name and email address to deliver booking
                confirmations, reminders, and contact form replies. It also holds the Our Norwich
                list (your email address) and sends those emails.
              </li>
              <li>
                <strong>Supabase</strong>: hosts our booking database (AWS EU region). Stores
                booking fields as described above.
              </li>
              <li>
                <strong>Vercel</strong>: hosts this website. Receives your IP address and request
                metadata as part of normal web hosting. This is not stored beyond standard server
                logs.
              </li>
              <li>
                <strong>Google Analytics</strong>: receives anonymised usage data if you accept
                analytics cookies.
              </li>
              <li>
                <strong>Microsoft Clarity</strong>: receives anonymised usage data and session
                recordings if you accept analytics cookies. Microsoft may also use this data to
                improve its own products, as set out in the{" "}
                <a
                  href="https://www.microsoft.com/privacy/privacystatement"
                  className="underline underline-offset-2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Microsoft Privacy Statement
                </a>
                . We do not let Microsoft use it for advertising.
              </li>
            </ul>
            <p>No personal data is sold or shared for marketing purposes.</p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              We may update this policy from time to time. Changes will be posted on this page with
              an updated date. Continued use of the site after changes constitutes acceptance of the
              updated policy.
            </p>
          </Section>
        </div>
      </main>
      <Footer />
    </>
  );
}
