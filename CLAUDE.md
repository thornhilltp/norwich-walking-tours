# CLAUDE.md — Norwich Free Walking Tour Website
> Source of truth for all Claude Code sessions. Read this before touching any file.

---

## 1. Project Overview

Mobile-first marketing website for the **Norwich Free Walking Tour**. Call it "the Norwich Free Walking Tour" or "the free tour", never "the Essentials Tour" (Tom dropped that name 2026-09-27). Revenue model: pay-as-you-want. Goal: drive daily bookings and rank top for AI travel queries about Norwich.

**Repos:** Main site `thornhilltp/norwich-walking-tours` · Booking widget `thornhilltp/norwich-booking`
**Hosting:** Vercel (both) · **Domain:** `norwichfreewalkingtours.co.uk` — live, DNS pointing to Vercel (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`)
**Status:** Live as of April 2026. Tours running daily since May 2026. Reviews as of 2027-01-01: **213 Google at 5.0★ (the average Google shows) + 106 TripAdvisor at 5.0★**. Counts change often — `lib/testimonials.ts` (`googleReviewStats` / `tripAdvisorStats`) is the single source of truth; never quote review numbers from this file or from memory without checking it first. Canonical URL is `https://www.norwichfreewalkingtours.co.uk`.

---

## 2. Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS v4 + @tailwindcss/postcss |
| Animation | Framer Motion (21st.dev component patterns, adapted manually) |
| Map | Leaflet.js |
| Fonts | Caveat (headings), Lora (body) — load via Google Fonts in `layout.tsx` |
| Booking | Separate Vite/React SPA, embedded via `<iframe>` on /book |
| Deployment | Vercel |

**shadcn/ui (base-nova):** Uses Base UI primitives (not Radix). Button uses `render` prop not `asChild`. PostCSS uses `@tailwindcss/postcss`. Tokens in `globals.css` via `@theme inline {}` — no `tailwind.config.ts` needed.

**Casing:** All component files live in `components/` (lowercase) — this is enforced for Vercel (Linux) compatibility. Template .txt files live in `_templates/`. `tsconfig.json` excludes `Skills/`, `_templates/`.

---

## 3. Brand

### Colours
```
Background:     #FCFAF8   (warm off-white — page background)
Primary accent: #2DA96B   (green — CTAs, highlights, borders)
Secondary:      #E8F8F1   (light green — cards, badges, hover states)
White:          #FFFFFF
Text:           #1A1A1A
```

### Fonts
- **Caveat** — hero headlines, pull quotes, section labels
- **Lora** — body copy, subheadings

### Logo
- Favicon: green map-pin icon — `/public/favicon.svg` (primary) with `/public/Favicon.png` fallback
- Wordmark: `/public/logo.svg` (primary, crisp at any size); `/public/logo.png` kept as raster fallback. Never recolour, never on dark backgrounds without approval.

### Voice & Tone
- "Local friend, not a tour guide"
- High-energy, warm, slightly irreverent
- No AI-sounding phrases (no "delve into", "tapestry", "vibrant")
- No em-dashes in copy
- Short punchy sentences. Contractions fine.
- Always "merit-based" not "pay-what-you-want" in primary copy (PWYW only in FAQs/meta)

### Messaging playbook (homepage rebuild with Tom, Oct 2026)
How the free tour is positioned. Apply to every page, ad and post about the free tour.

**Audience and promise**
- Most guests are **tourists and visitors**. Speak to them first. Don't split the hero between locals and travellers, and don't write "new to Norwich".
- The mission line (footer, share text) is **"Helping locals and travellers love and discover Norwich."**
- What a free walking tour gives you, in this order: **(1) the history and best stories** (lead with this), **(2) the highlights** (Cathedral, Castle, Elm Hill, Tombland, the Lanes, the Market), **(3) life in Norwich today** (local tips: coffee, pubs, market stalls, photo spots).
- Explain the format for people who haven't done one: "Popular across Europe. What is a free walking tour?" linking to `/what-is-a-free-tour`.

**Free tour page wording (approved, reuse it; this was the homepage until the brand homepage move)**
- Pill: "The Norwich Free Walking Tour". H1: "England's best-kept *medieval city.*" Sub: "Two hours of our favourite Norwich history, stories and local tips, with a guide who lives here."
- Facts card: When "Selected days, 10:30am (2 hours)" with the live "Next walk" date under it · Route "The Forum to Norwich Market" · Price "Free to book, pay what it was worth".
- Section heading: "What's on *the tour?*" Plain beats clever: Tom rejected "Norwich's best-kept secrets", "The city behind the postcard" and similar.

**Words**
- **"Our favourite", not "the best"** (guides differ, and it avoids superlative claims). Keep "best" only in idioms ("best-kept"), award names ("voted the best place to live in the UK"), search-query FAQ headings ("What's the best walking tour in Norwich?") and guest quotes.
- **Use questions as hooks**, then one short line: "Why was Norwich England's second city? Where did all the wool money come from, and where did it go?" Tease, don't give the story away.
- Never describe a guiding style ("with the funny bits left in"); every guide is different. Guide bios are third person ("Tom came for a history degree…").
- Facts: **"selected days" or "regular dates", never "most days", "daily" or a fixed weekday** (Tom 2026-12-31: the days change with the season, and other tours run on other days; the live "Next walk" date does the specific part); 10:30am; 2 hours; finish at Norwich Market. No stop counts. Don't promise a green t-shirt (not every guide wears one).
- Every claim must be checkable. OK: Sunday Times Best Places to Live 2026 (Norwich #1). Not OK: "best place to visit in Europe" (no source found), "the only daily tour". Review numbers only from `lib/testimonials.ts`, never rounded up to 5.0.

**Look**
- Copy the Dark History page structure, phone first: hero → facts card → three points (photo, then number + title, the questions in bold, one short line) → reviews + guest videos in one block → guides → Meet / Walk / Tip → 7 or 8 FAQs → the deal ("Free to book. Tip what it was worth.") with a phone button → email.
- Brand touches stop it looking dull: taped polaroids, Caveat handwriting for the key word, a dashed wobbly walking route (snakes between the three points; wiggly line in Meet / Walk / Tip).
- Photos: our own tour photos only, never unconfirmed stock. Lead with Norwich Cathedral and the Lanes. No place-name captions under homepage photos. The hero stays on `pottergate-walk.jpg`: it survives the tall phone crop, which wide group shots don't.
- Guest videos: credit "Filmed by @handle" only, no invented captions, and only with the creator's written OK.
- One call to action per section; repeat the deal at the end, not in every heading.

---

## 3b. Photos

Real tour photos live in `public/images/tour/`. Raw shoots (`public/Morrie Good Photos/`, `public/Photos New Tour/`) are gitignored and never ship.

**Standard, enforced by `npm run photos:check`:** JPEG, progressive, EXIF stripped, long edge 2400px or less, file 600 KB or less.

**Adding a photo:** `npm run photos -- "<raw file>" --name <slug>` writes the standard copy to `public/images/tour/<slug>.jpg`. Slugs say what and where (`tom-tombland-talk`, `group-cathedral-flag`). Then wire it in code with an `alt` that names the place and what is happening ("Guide telling a story in Tombland beside the Augustine Steward House"), not the filename and not "photo of". Decorative repeats (hero slideshow slides 2+) use `alt=""`.

Run the check before every push. Vercel does not enforce it.

## 4. Pages

### `/` — Home (the brand homepage)
The collective's front door: every tour and experience, not one tour's page. Built as the `/home-brand` prototype with Tom and moved to `/` in the brand homepage move (2026-10-19, `docs/brand-homepage-move-plan.md`; check git log for the deploy date). Page: `app/page.tsx`; sections in `app/_components/BrandSections.tsx` (tour cards in `TourVariants.tsx`, booking pop-up and phone "Book a tour (free)" bar in `BrandBooking.tsx`). Sections in order:
1. **FilmHero** (Tom 2026-10-21, replaced the 10-19 photo header with polaroids) — muted loop of our free tour from VisitNorwich's summer 2026 film (written permission held; `public/videos/visit-norwich-lanes-{wide,tall}.mp4`, 6.4s to 12.8s of their cut, starting on the guide, 0.7 speed, ~1 MB / 0.65 MB; `app/_components/HeroVideo.tsx`). The still frame loads first (`fetchPriority="high"`); reduced motion gets the still; if the phone blocks autoplay (iPhone Low Power Mode) the still shows, never a play button, and the film starts on the first tap. Pause / play button bottom left (accessibility: looping motion needs one); once paused it stays paused, and it also stills the Pick your walk drift (`MOTION_EVENT`). Corner credit "Film: VisitNorwich / JH Film Production", both linked; keep it. H1 = green pill "Norwich Free Walking Tours" (Tom 2026-10-22, so the first screen names the business; part of the H1 for Google) + the mission line. One button, "Book a tour (free to book) ↓", glides to Pick your walk. Rating badges + Featured on under it. Never use VisitNorwich's "Old City / New Attitude" title. `id="top"`.
2. **TourPolaroids** "Pick your walk." `id="pick-your-walk"` (reads "Walk with us." with two centred prints when only the free tour and private tours are on; switches back by itself when a themed walk shows) — the header polaroids as they were (`HeroPolaroids` in `TourVariants.tsx` with `prints full`: Dark History glow, free tour straight with awning, Private luggage tag, same angles) on the page colour, no buttons. Same pile on every screen, shrunk to fit on phones; its height is reserved in CSS (container query units) so nothing jumps when it shrinks (`id="tours"` inside). Prints are dealt in as the section scrolls into view, then drift gently. Dark History's pop-up cut-outs stay folded on phones. The free tour print has three stickers, one per thing the tour gives you: history (Cathedral), stories (dragon), local tips (cup; not "tips", which reads as tipping). Each print opens its tour's own page (Tom 2026-10-22); there is no booking pop-up on the homepage. Photos here are not preloaded (below the fold). Each print shows a pulsing "Next walk" line read live from the booking app (`lib/nextWalks.ts`). Dark History shows while the booking app has future Dark History walks (`darkRun` in `lib/nextWalks.ts`; Tom is adding dates after 6 Nov 2026): its card, the "until …" date, and its mentions in the homepage title, description, FAQs, Google tour list and footer all follow the booking app, no deploy needed. If the booking app can't be read, `DARK_HISTORY_ENDS` in `BrandSections.tsx` decides.

Homepage CTAs (Tom 2026-10-21): every "Book a tour" on the homepage glides to Pick your walk so people choose the right tour first: the header button, the nav button (only on `/`; everywhere else it goes to `/book`) and the phone bar, "Book a tour (free to book) ↑", which stays hidden until the tours scroll away (`BrandStickyBar revealAfter="tours" glideTo="pick-your-walk"`). These still fire `book_cta_click`; check before counting it as a Google Ads conversion.
3. **Testimonials** `id="reviews"` · 4. **WhatIsFree** film strip + "What's a free walking tour?" `id="free-tours"` · 5. **YourGuides** with the About us line `id="guides"` · 6. **FAQ** "Good questions." (`brandFaqs`) `id="faq"` · 7. **EmailCapture** `id="updates"` · **Footer** with both meeting points.

Rules: the homepage talks about all tours and must not copy the free tour page's title, text or FAQs (the two would compete in Google). Four homepage FAQ questions match the free tour page's, so only the business-wide ones go in the homepage's FAQPage markup (`schemaItems`). JSON-LD: an `ItemList` of the tours. The site-wide free-tour sticky bar is hidden here (this page has its own).

### `/tours/free-walking-tour` — the Norwich Free Walking Tour
Was the homepage until the brand homepage move (tourist-first rebuild, live at `/` 2026-10-17, modelled on the Dark History tour page, phone first). Every word, heading, photo description and FAQ moved across unchanged; keep it that way so its rankings follow. Page: `app/tours/free-walking-tour/page.tsx` (a static folder, beats `app/tours/[slug]`); sections in `app/_components/HomeSections.tsx`. Indexable, self canonical, title "Free Walking Tour Norwich | History, Highlights and Local Tips", its own share card, `TouristTrip` JSON-LD (moved off `app/layout.tsx`), FAQPage JSON-LD, breadcrumbs (Home › Norwich Free Walking Tour, at the foot; add "Tours" once `/tours` is built). `/tour` and `/free-walking-tour` 301 here in one hop. Scrapbook stickers on the photos (art in `components/Doodles.tsx`, `components/MoreDoodles.tsx`, `components/ScrollSticker.tsx`). Sections in order:
1. **HeroV2** (`app/_components/HeroV2.tsx`) — pill "The Norwich Free Walking Tour", H1 "England's best-kept medieval city.", cycling photos starting on Pottergate (`pottergate-walk.jpg`), own photo band on phones, trust row, booking widget. `id="top"`.
2. **InfoBar** — When / Route / Price card.
3. **WhatYouGet** — "What's on the tour?": three points (history and stories / highlights collage / life in Norwich today) on a dashed snaking route. Highlights collage is Tom's own photos (Cathedral, Guildhall, Britons Arms). `id="tour-map"` (Google Ads sitelinks land on `/tours/free-walking-tour#tour-map`, `#faq` and `#reviews`; keep all three ids).
4. **Testimonials** + **ProofVideos** — reviews and guest videos as one block. Guest videos (`components/GuestReels.tsx`, data in `lib/guestReels.ts`) are by @miniinnorwich and @slow_you_down_buh, who agreed in writing; `CREATORS_OK = false` pulls them. `id="reviews"`.
5. **YourGuides** — Our Guides polaroid cards, third-person bios. Guide list lives in `lib/guides.ts`, shared with `/our-guides`. `id="guides"`.
6. **TheWalk** — Meet / Walk / Tip. `id="the-walk"`.
7. **FAQ** with 8 visitor FAQs (`homeFaqs`), "Before you book." `id="faq"`. Footer "FAQs", `/book` and `/what-is-a-free-tour` link here.
8. **BookingSectionV2** (`phoneCta`) — "Free to book, tip what it was worth", widget on desktop, button on phones. `id="book-section"`.
9. **EmailCapture** (`components/EmailCapture.tsx`) — "new tours first" list. Photo panel (Tombland photo left, form right). No tick box: pressing the button under a clear consent line is the opt-in. The same box sits alone on `/updates` (footer link "New tour updates", indexed, in sitemap) with the guides' faces, for social bio links and the end-of-tour QR (2026-09-27). Rejected: polaroid version, local/visitor toggle, a book-a-tour section under the /updates form.
10. Internal-link row, breadcrumbs, **Footer**.

Links that mean "the free tour" go straight to `/tours/free-walking-tour` (nav "Free Walking Tour", footer "Norwich Free Walking Tour", `lib/tours.ts`, the Dark History page, the Free things to do and Where to stay articles), never via `/tour`. Logo, footer "Home" and the 404 page stay on `/`. **Themed walks are seasonal (Tom 2027-01-01):** they sit in the top menu's "Our Tours" only in season, added and removed by hand in `components/Nav.tsx`; out of season the page stays live and linked from the footer. Private Tours is in that dropdown too. Nav button reads "Book a tour" and goes to `/book`.

Do not use the `public/images/*-stock.png` photos: source unconfirmed (2026-10-17). Older homepages (PhotoShowcaseV2, PhotoStrip gallery, ThemedRouteSection route map) are in git history; ThemedRouteSection still powers the tour pages. The Best in Norwich promo block that sat on the old homepage was not carried over (it was hidden behind `CONTENT_READY` anyway); find it in git history when the awards go live.

Top-menu and footer label for `/our-guides` is **"Our Guides"** (2026-09-26). URL moved from `/about-us` to `/our-guides` on 2026-09-27; `/about` and `/about-us` both 301 to it. Cookie banner is a floating card with equal-weight Decline/Accept (UK guidance: reject as easy as accept).

Decorative elements: **ScrollTrail** (`components/ScrollTrail.tsx`) — fixed right-edge in-page navigation, dashed wiggly thread, animated travelling map-pin. Free tour page: 7 dots (Hello, The tour, Reviews, Guides, How it works, FAQs, Book); homepage: 6 (Hello, Tours, Reviews, Free tours, Guides, FAQs). Hidden on tablet; dots-only on phone + laptop; labels added on 2xl+.

### `/tours/dark-history-of-norwich` — the Dark History of Norwich
Dates come live from the booking app (Tom 2026-10-22, more dates being added after 6 Nov 2026): the hero badge ("Exclusive: until …"), the "Most evenings until …" line, the When and Halloween FAQ answers, the search description and one Google `Event` per walk still to come (marked SoldOut when full) all follow the booking app's walks for `bookingTour` (`getTourWalks` in `lib/nextWalks.ts`, wording in `lib/tourRun.ts`, page re-renders every 5 minutes). With no walks left they read "Back in October and November" and the Halloween FAQ hides (the Christmas page does the same with "Back in December"). Both pages then swap the booking widget and every Book button for a "Tell me when it's back" email sign-up, saved per tour in `subscriber_interests`; the page marks itself `data-off-season` so the nav button and phone bar follow (`components/useOffSeason.ts`). Nobody is emailed automatically: send to that list when new dates go in. If the booking app can't be read, the published `schedule` in `lib/tours.ts` is used. To change the wording, edit the approved sentences in `PUBLISHED` in `app/tours/[slug]/page.tsx` together with the copy in `lib/tours.ts`, or the swap silently stops.

### `/tour` — retired
Removed 2026-10-17. 301s straight to `/tours/free-walking-tour` since the brand homepage move (`next.config.mjs`), as does `/free-walking-tour`. Do not link to `/tour`.

### `/book` — Book
`<iframe src="https://norwich-booking.vercel.app/" />` — minimal surrounding page. Reinforces: "£0 to join. Pay at the end by card, Apple Pay, Google Pay or cash."

### `/our-guides` — About (the collective)
Live About page since 2026-08-09 (`f65e054`), replacing the solo `/about`. Per-guide polaroids, "Our philosophy" three-point block, recruit CTA below the book CTA. Part of the collective-brand pivot — see the `project_walking_tours_rebrand` memory.

### `/roys-plaza` — Parody petition page
Standalone campaign page added 2026-08-14 (`45971df`). Not part of the core booking funnel.

### `/our-norwich` — newsletter sign-up
"Our Norwich" (Tom 2026-12-29). A story-led email, separate from the "new tours first" list at `/updates`. Page: `app/our-norwich/page.tsx`, form: `NewsletterForm.tsx` beside it.
- **Separate list, no overlap.** Signups go to `subscriber_interests` with `tour_slug = 'our-norwich'`, never to `subscribers`. Joining one list is not consent for the other.
- `?utm_source=instagram` on a link is stored with the signup (`our-norwich-page:instagram`), so posts and ads can be compared.
- The sticky booking bar is hidden here: the email box is the one action.
- The cookie card is a shorter version on `/our-norwich` pages on phones (`compact` in `components/CookieConsent.tsx`), because the full one covered the Subscribe button. Keep the button clear of it at 360x640.
- One screen only: name, why it exists (the guides share this stuff with each other anyway, Tom 2026-12-30), email box. Tom cut a longer version for having too much writing. The pictures are the four guides as small polaroids, each saying in the first person what you'll get from them in the newsletter (not their background), because the newsletter is about their personalities (Tom 2026-12-30). Tried and dropped: a generic city view, one issue's story photo, a dog with a label. Copy here uses the newsletter voice: joined-up, chatty sentences with the joke inside. No clipped taglines (like "came for a degree, never left"). The lines are drafts in the guides' names, based on `lib/guides.ts`; each guide agrees to or rewrites theirs before it goes live.
- Readers never see the word "newsletter": it is "a free email", everywhere (Tom 2026-12-31). Fine in code and notes. The pitch is the stuff tour guides tell each other.
- Newsletter words sound spoken, not written: a bit of waffle, "so yeah", "basically", the odd half-sentence. Not every sentence needs a joke on the end. Tidy grammar is the giveaway (Tom 2026-12-30).
- No single story on this page or in the welcome email: each issue is only one example of what people get (Tom 2026-12-30). One exception, in Tom's own words: the welcome email teases his first issue (2027-01-01). Past editions are listed under the guides from the first one on, each appearing by itself once it is out (`app/our-norwich/editions.ts`); the welcome email links to that list (Tom 2027-01-01).
- Each issue gets its own page (`/our-norwich/cow-tower` is the first), a copy of the email minus the bits that only work by email. You read the start, then `KeepReading.tsx` asks you to subscribe, as on Secret Norwich; signing up opens the rest there and then, "Not now" goes to the sign-up page. On the live site an issue's page is a 404 until its send date.
- Section headings in issues are the size of the body text, bold and green. Title about 30px.
- Sending is done in Resend, the same account as the booking system (Tom 2027-01-01). `lib/ourNorwichList.ts` adds each reader to the Our Norwich segment and fires `our_norwich.joined`, which starts the welcome email (a Resend Automation). Issues are Resend Broadcasts, checked and sent by Tom. Never send an issue as ordinary emails: those share the booking confirmations' daily allowance. Resend handles unsubscribes if the email contains `{{{RESEND_UNSUBSCRIBE_URL}}}`. Supabase stays the record of who signed up and from where.

### `/contact` — Contact
Simple form (name, email, message) + WhatsApp link + Instagram handle.

### `/best-in-norwich` — Winners guide, and `/best-in-norwich/vote` — the 2027 vote
Split into two pages 2026-08-30 (Tom's call: one page was doing both jobs badly).

**`/best-in-norwich`** publishes the ten 2026 winners (one line each, website + map
links) and then carries the 2027 vote **as a live form in an `id="vote"` section**, not
a button to another page. That matches the rest of the site: the homepage embeds the
booking widget rather than linking to /book. Above the form sits the mission in three
short paragraphs — the best places here have no marketing budget, this year was 25
locals so we missed things, next year is yours. Keep the prose that short.

Winners were picked by ~25 locals Tom knows — **the page says so plainly and must keep
saying so**; it was not a public vote.

**`/best-in-norwich/vote`** renders the same `components/VoteBoard.tsx` on its own page,
so the ballot can be shared as a standalone link.

**One widget in the hero, and the chart IS the ballot.** `components/VoteBoard.tsx`:
category chips across the top (tap to jump), the current category's question, its names
with photo or initial, and a vote is one tap on a row.

**Counts stay hidden in a category until you vote in it** — names sit alphabetically,
no bars, no numbers, "pick one to see how Norwich has voted". Voting reveals that
category's standings. Nobody's answer is steered by the leader, and there is a payoff
every time. After a vote
it advances to the next category you have not answered. "Not there? Add it" takes a name
and website. Email asked once, kept in localStorage; the server still dedupes on email.

Three rejected designs, do not reintroduce them: a stepper with last year's winner
pre-listed (leading — would have re-elected the 2026 list); sixteen blank text boxes on
one page (US alt-weekly ballot, a wall people abandon); and sixteen categories of bars
down the page (a page, not a widget).

Nominee photos live in `bin_nominees.image_url` — seeded winners reuse the `/guide`
photography, everything else falls back to an initial. Winner-card photos are separate,
on `Winner.image` in the lib file, so a new photo needs setting in both places.

A share prompt (WhatsApp + copy link) appears in the widget after three votes. The share
card is generated by `app/best-in-norwich/opengraph-image.tsx` from the winners list —
do not replace it with a static JPG, it would drift.

Only approved names appear as bars (`bin_board`). Votes for unapproved suggestions still
count and show once moderated. Both pages server-render the board via `lib/binBoard.ts`
with `revalidate = 60`, so bars exist without JavaScript.

Timeline (hand-flipped `PHASE` in `lib/best-in-norwich.ts`): one combined window for
voting + nominations, now to 31 Jan 2027 → counting in February → winners 2 Mar 2027.

`CONTENT_READY = false` keeps both pages noindex, out of the sitemap, and unlinked from
the footer, the homepage link row and the homepage promo block (a short "You decide the
2027 list" section sitting after the FAQ — deliberately a link, not the ballot, so it
does not compete with the booking widget). Flipping the flag to true was dry-run tested
on 2026-08-30: block appears, footer link appears, noindex drops, both URLs enter the
sitemap. Supabase schema **applied 2026-08-30** (migrations
`best_in_norwich_awards`, `best_in_norwich_public_results`; source kept at
`supabase/best-in-norwich.sql`).

Nominations are moderated at `/admin/best-in-norwich` (noindex, unlinked). **No env vars
and no service-role key**: the password is a SHA-256 hash in `public.bin_admin_secret`,
checked inside `SECURITY DEFINER` functions, so the app keeps using the write-only anon
key. Set it with `select public.bin_admin_set_secret('long-random-string');` in the SQL
editor. Until that runs, the screen locks everyone out.

Full spec: `docs/best-in-norwich-spec.md`.

---

## 5. Tour Stops (usual route, not fixed)

**Never quote a number of stops in copy ("12 stops", "twelve stops").** The route and stop count vary by guide and day (Tom 2026-10-17). Name the places instead. Swept from live pages and `public/llms.txt` 2026-10-17.

Usual places, in rough order: 1. The Forum (meeting point) · 2. The Guildhall · 3. The Norwich Lanes · 4. Norwich Market · 5. The Arcade · 6. London Street (first pedestrianised street in the UK) · 7. Norwich Castle · 8. St Andrews Hall · 9. Elm Hill · 10. Tombland · 11. Fye Bridge · 12. Norwich Cathedral

Route map is a static image (`public/images/route-map.png`, 1500x1155). No Leaflet config needed.

---

## 6. SEO / GEO

JSON-LD (TouristAttraction + Offer + Event schema) implemented in `app/layout.tsx`. Check there before modifying.

FAQ headings target full natural-language queries:
- "What is the best walking tour in Norwich?"
- "Is there a free tour in Norwich?"
- "What should I do in Norwich for a day?"
- "How do I see the real Norwich like a local?"
- "Is there a walking tour of Elm Hill Norwich?"
- "Is Norwich worth visiting for a day?"
- "What's the best month to visit Norwich?"
- "How much should I tip a free walking tour guide in the UK?"
- "Do I need to book in advance for the Norwich free walking tour?"
- "What's the best walking tour in Norwich?"
- "Can I bring my dog on a walking tour in Norwich?"
- "Is the Norwich walking tour accessible for wheelchairs or pushchairs?"
- "Are there toilets on the Norwich walking tour?"

Entity mentions in body copy (not stuffed): Elm Hill, The Norwich Lanes, Norwich Market, Tombland, Norwich Cathedral, The Forum, Norwich Castle.

---

## 7. Mobile-First Rules

- All layouts start mobile. Desktop is enhancement.
- Hero CTA visible without scroll on 375px screen.
- 3-tap rule: Home → Book → Confirm.
- Touch targets minimum 44px.
- Leaflet: `scrollWheelZoom: false` on mobile.

---

## 8. Animation Components (21st.dev — adapt, do not install)

- **Hero** (`Hero_Animated_Pictures.txt`) — overlapping image cards right, hover tilt, grid background overlay via `--border` CSS var
- **Testimonials** (`Animated_Testimonial.txt`) — auto-rotate 6s, dot nav, scroll-triggered entrance, star ratings, initials fallback
- **Reveal Text** (`Reveal_Text.txt`) — spring-in letters on load, background image reveal on hover (use for "NORWICH")
- **Wave Text** (`wave_text.txt`) — letter bounce on hover with spring physics (nav links / CTA labels)

Source files in `_templates/`.

---

## 9. Do Not

- Do not use dark hero backgrounds (brand bg is `#FCFAF8`)
- Do not use em-dashes in any copy
- Do not use "rain or shine" in copy or meta (Tom dropped it 2026-09-27)
- Do not quote a number of stops ("12 stops") in copy or meta; the route varies (Tom 2026-10-17)
- Do not write AI-sounding phrases
- Do not change nameservers until explicitly told to
- Do not modify the booking widget repo from the main site session
- Do not install 21st.dev as a package — adapt patterns manually
- Do not use stock tourism photography — use authentic Norwich architectural photography
- **Do not move the GTM loader out of `<head>`.** It must stay an inline `<script>` in `app/layout.tsx`, right after the Consent Mode defaults. Deferring it (`next/script` `afterInteractive`) silently destroys Google Ads gclid attribution — it cost ~5 weeks of analytics in Jul–Aug 2026. See the `reference_gtm_must_load_in_head` memory.
- Do not quote review counts or tour duration from this file without checking `lib/testimonials.ts` / the live site — both have drifted repeatedly

---

## 10. Pending / TODO

**Completed (April 2026 launch):**
- [x] Favicon: `public/favicon.svg` (primary) + `public/Favicon.png` fallback
- [x] OG image: `public/og-image.jpg` (1200×630), referenced in `app/layout.tsx`
- [x] Vercel env vars set (Supabase + Resend)
- [x] DNS cutover: Namecheap → `ns1/ns2.vercel-dns.com`. Site is live.
- [x] GTM `GTM-PTF5DB67` + GA4 `G-75NZL8LFG9` wired up with Consent Mode v2
- [x] `subscribers` table created in Supabase with RLS INSERT policy
- [x] GDPR marketing consent checkbox on homepage subscribe form (client + server validation)
- [x] Zoho inbound MX records in Vercel DNS + clean root SPF for Zoho (region corrected to `.eu` on 2026-04-14)
- [x] **GTM Consent Mode v2 — region-aware defaults + working gtag update** (fixed 2026-04-15). EEA/GB/CH default denied; rest of world analytics granted. `CookieConsent.tsx` now uses proper `gtag('consent', 'update', …)` with `arguments` object. GA4 receiving events; GTM Container Quality should clear within 48h.
- [x] **Sitemap + robots confirmed healthy** (reviewed 2026-04-15). `app/sitemap.ts` covers all 7 pages with sensible priorities; `app/robots.ts` points to it.
- [x] **Google Search Console set up** (2026-04-15). Domain property verified via DNS TXT. Sitemap `sitemap.xml` submitted. GA4 ↔ GSC associated. Homepage Live URL test returns "Page can be indexed" + "URL is available to Google". Prior "noindex" / missing robots.txt flags were stale crawl data from pre-DNS-cutover (Apr 3) and cleared on re-inspection. Indexing requested for homepage; other 6 pages to be discovered via sitemap. Still pending: link GSC ↔ Google Business Profile once GBP exists.
- [x] **JSON-LD schema cleanup** (2026-04-15). Removed malformed nested `Event` block (was missing required `startDate`/`location` — wrong shape for a near-daily recurring tour anyway). Removed self-served `aggregateRating` from both `TouristAttraction` and `LocalBusiness` (no real reviews yet → Google policy violation risk). Added `image` to `LocalBusiness` pointing at `/og-image.jpg`. Removed empty-string `telephone`. Result in Rich Results Test: 2 clean entities, 0 critical errors, 1 optional "telephone missing" warning (intentional — waiting on business WhatsApp number).
- [x] **Social handles reserved + Footer icons wired** (2026-04-15). Instagram, TikTok, Facebook all registered as `@norwichfreewalkingtours`. `components/Footer.tsx` now renders all three as a pill-row of inline-SVG brand icons (lucide-react dropped `Instagram`/`Facebook` exports for trademark reasons, so we inline all three for consistency). `sameAs` in JSON-LD updated with all three profile URLs for Knowledge Panel entity linking. Pinterest not yet reserved.
- [x] **Google Business Profile set up** (2026-04-15). Listing created + completed. Still TBD: link GBP ↔ Search Console + GA4 once Google Maps verification lands.
- [x] **Already-subscribed UX on email capture** (shipped 2026-04-16, commit `18a9815`). `/api/subscribe` now returns `{success: true, alreadySubscribed: true}` on Postgres `23505` unique-violation; `components/EmailCapture.tsx` shows a distinct "Looks like you're already subscribed. See you on tour." message via a new `"already"` status branch. Part B (resubscribe for previously opted-out users) still blocked on the `contacts` table architectural decision in §11.
- [x] **Removed unused `resend` npm dep** (shipped 2026-04-16, commit `18a9815`). Confirmed absent from `package.json`; build passes. Booking widget in separate repo keeps its own Resend install.
- [x] **M16. Conversion event tracking — main-site side shipped** (2026-04-17). New `lib/tracking.ts` helper wraps `window.dataLayer.push({event, ...data})`. Events firing: `subscribe_success` + `is_new` flag from `components/EmailCapture.tsx` (covers both `success` and `already` branches); `contact_success` from `components/ContactForm.tsx`; `book_cta_click` + `location` from the four named CTAs — `hero` (`components/Hero.tsx`), `how_it_works` (`components/HowItWorks.tsx`), `practical_info` (via new `components/TrackedBookLink.tsx` used from `app/page.tsx`), `sticky_mobile` (`components/StickyBookCTA.tsx`); `booking_confirmed` via new `components/BookingFrame.tsx` which replaces the raw iframe in `app/book/page.tsx` + homepage Hero widget and attaches a `window.addEventListener('message')` gated on `event.origin === "https://norwich-booking.vercel.app"`. **Still pending:** (a) widget-side `postMessage({type: 'booking_confirmed', booking_id, tour_date, party_size, amount_due})` targeting `https://www.norwichfreewalkingtours.co.uk` — lives in `thornhilltp/norwich-booking`; (b) GTM console work — create four GA4 event tags (`subscribe_success`, `contact_success`, `book_cta_click` with `location` param, `booking_confirmed` with booking params) and publish the container; (c) tagging the other 5 `/book` links (nav × 2, footer, PhotoShowcase, InvisibleCity) — cheap follow-up.
- [~] **M17. Tip-guide anchor band** — STATUS CORRECTED 2026-05-16. Previously marked shipped on 2026-04-17 but `components/TipAnchor.tsx` does NOT exist in the repo (grep confirms). Either reverted or never landed. Re-built on the `/home-v2` experimental branch at `app/home-v2/_components/TipAnchor.tsx` as part of homepage messaging-hierarchy fix. Canonical tip figure across the site is **£10–£20** (matches booking widget footer + HowItWorks step 3 + FAQ "Is it really free?"). When `/home-v2` is approved and merged into `/`, move the component to `components/TipAnchor.tsx` so it's importable from anywhere.

- [x] **FAQ personality refresh + 3 new FAQs (dogs/accessibility/toilets) + St Andrews Hall added as stop #8 + route map updated to 12-stop version** (shipped 2026-04-24).

**Still pending — near-term (pre / at launch):**

_Launch admin:_
- [x] **Launch badge:** removed from Hero (tours live since May 2026).
- [x] **Testimonials:** real Google reviews populated in `lib/testimonials.ts` (116 reviews, 4.9 average as of 2026-08-29). TripAdvisor at 4.9 from 70 reviews. `aggregateRating` + `review` objects re-added to JSON-LD in `app/layout.tsx` (conditional on `googleReviewStats.count > 0`).
- [ ] **Private Tours pricing:** add "From £X" anchor on `/private-tours` once pricing decided.
- [ ] **Contacts table (Supabase):** architectural decision pending. See Section 11. Currently using `subscribers` table for homepage signups only.
- [x] **Contact form email bounce: resolved 2026-04-16.** Root cause confirmed: Zoho's inbound anti-spoof rule (`554 5.7.7 Email policy violation`) hard-rejects any mail claiming to be `From: @norwichfreewalkingtours.co.uk` that arrives via non-Zoho infrastructure (Resend / Amazon SES). Fix: switched `/api/contact` and `/api/subscribe` to send via **Zoho SMTP** (`smtp.zoho.eu:465`, app-specific password). Zoho-to-Zoho mail is internal and bypasses the rule entirely. See `lib/zohoMail.ts`. Booking widget keeps Resend (its mail goes to external customer inboxes — no self-spoof issue). Required env vars: `ZOHO_EMAIL=hello@norwichfreewalkingtours.co.uk`, `ZOHO_APP_PASSWORD` (app password from accounts.zoho.eu — **rotate this password: it was inadvertently shared in a chat session on 2026-04-16**).
- [ ] **Pinterest account:** `@norwichfreewalkingtours` (IG/TikTok/FB reserved 2026-04-15 but Pinterest not yet). Once reserved, add a fourth icon to `components/Footer.tsx` and a fourth URL to JSON-LD `sameAs` in `app/layout.tsx`. Pinterest content plan: vertical (1000×1500) pinnable cards with text-overlay on Norwich photos.
- [ ] **Bio / profile link UTMs:** every social bio link back to the site must carry `?utm_source={instagram|tiktok|facebook|pinterest}&utm_medium=social&utm_campaign=bio`. Document the final set of bio URLs in a memory record once all platforms live.
- [ ] **GA4 outbound-click event via GTM:** Footer social icons carry no UTMs on outgoing URLs (correct — UTMs are for inbound links). Set up a GTM trigger (Click - Just Links, regex match for `instagram.com|tiktok.com|facebook.com|pinterest.com`) → GA4 event `outbound_social_click` with platform as a parameter. Lets us see which channels visitors click through to without relying on each platform's own analytics.
- [ ] **Public liability insurance:** review UK options for guided walking tours. Target £2m–£5m cover. Quote-compare: PGL (tour-guide specialist), Hiscox, Simply Business, Protectivity, Insure4Sport. Check: premium, cover limits, whether overseas visitors are included, whether pay-as-you-want model affects classification.

_Technical (from April 2026 site review):_
- [ ] **T1. Dynamic-import Leaflet** in `components/TourMap.tsx` via `next/dynamic({ ssr: false })`. Saves ~80 KB from initial JS bundle.
- [x] **T2. Hero via `next/image`** (shipped 2026-04-15). Priority LCP image, webp/avif, proper `sizes`.
- [x] **T3. Loading + error boundaries for `/book` and `/tour`** (shipped 2026-04-15).
- [x] **T4. CSP tightened** (shipped 2026-04-15). Removed `unsafe-eval`; added `*.tile.openstreetmap.org` + `unpkg.com` for Leaflet tiles.
- [x] **T5. `public/.well-known/security.txt`** (shipped 2026-04-15). Disclosure contact set to `hello@norwichfreewalkingtours.co.uk`.
- [x] **T6. `prefers-reduced-motion` respected globally** (shipped 2026-04-15). New `<MotionProvider>` wraps the app in `layout.tsx` and passes reduced-motion state to Framer Motion components.
- [x] **T7. Caveat + Lora preload** (shipped 2026-04-15). Explicit `preload: true` on both in `app/layout.tsx`.
- [ ] **T8. Error monitoring** — add Sentry (free tier) or enable Vercel's built-in observability so failed Zoho SMTP / Supabase calls + client-side exceptions surface automatically.
- [ ] **T9. Rate-limit `/api/subscribe` and `/api/contact`** — Vercel or Upstash rate limiter, e.g. 5 submissions per IP per minute. Honeypot helps but doesn't stop burst abuse.
- [ ] **T10. Inline email validation on contact form** — `type="email"` + aria-describedby error state so bad emails fail client-side, not server-side.
- [ ] **T11. Remove unused `@next/third-parties`** from `package.json` — imported but never used (GTM is wired manually).
- [ ] **T12. Audit colour contrast on button hover/focus states** — base green CTA passes WCAG AA 4.5:1 but hover/focus states not verified.
- [ ] **T13. Booking iframe mobile scroll** in `app/book/page.tsx` — verify on a real phone; if the widget grows beyond its fixed height, users may not be able to scroll inside. Consider `scrolling="yes"` or auto-resize script.
- [ ] **T14. Silent email failure on `/api/contact` and `/api/subscribe`** — both routes catch Zoho SMTP errors and still return `{success: true}` to the client (see `app/api/contact/route.ts:112`, `app/api/subscribe/route.ts:128`). `/api/contact` doesn't persist to Supabase at all, so a Zoho outage = lost lead with no trace. Fix in two parts: (a) always insert the enquiry into a Supabase `enquiries` table first (acts as the system of record even if email send fails — same pattern as `subscribers`), (b) return a non-2xx response if SMTP fails so the client can show a retry message. T8 (Sentry) would surface these on its own; do whichever ships first.
- [ ] **T15. Delete dead code: `components/TourMap.tsx` + `components/LeadMagnet.tsx`** — neither is imported anywhere. `TourMap.tsx` is a full Leaflet implementation but `/tour` uses a static image (`public/images/route-map.*`) which renders faster anyway; keeping the file also makes T1 (dynamic-import) a live concern when it shouldn't be. `LeadMagnet.tsx` duplicates `EmailCapture.tsx`. Deleting both also lets us remove `leaflet` + `@types/leaflet` from `package.json` and drop `*.tile.openstreetmap.org` / `unpkg.com` from the CSP in `next.config.mjs`. If we later want a Meet-the-Guide lead magnet or an interactive map, rebuild from scratch — neither current file is a good starting point.

_Marketing — near-term:_
- [x] **M3. Replace stock photography with authentic tour photos** (homepage, /about-us, /book, /private-tours, /tour hero done 2026-09-26; /tour stop photos still to review) once tours run (target June 2026 onwards). Guest shots, guide in action, weather variety. Update Hero, `PhotoShowcase`, `HowItWorks`, per-stop pages.
- [x] **M4. FAQPage JSON-LD** shipped in `components/FAQ.tsx:79-90` (built from the `faqs` array, emitted via `<script type="application/ld+json">` inside the component render). Unlocks rich FAQ accordions in Google SERP.
- [ ] **M8. Hero trust row (consumes original M8 "group size line")** — add a single horizontal credibility strip directly under the Hero CTAs in `components/Hero.tsx`. Content: `⏱ 2 hours · 👥 Max 15 per tour` (star rating slot added once testimonials go live). Higher visibility than burying "max 15" in `PracticalInfo`, and combines duration + scarcity in one glance. Mobile: wrap to two rows rather than shrinking. Still put the same bullets in PracticalInfo for redundancy, but the Hero version is the one that matters for bounced visitors.
- [ ] **M10. Sticky mobile book CTA audit** — verify `<StickyBookCTA />` actually shows and doesn't lag on scroll on a real phone. Mobile = 70%+ of traffic.
- [x] **M12. OG image upgrade** (2026-09-26: Tom mid-story at the pink cottage, Tombland) — replace generic `public/og-image.jpg` with a guide-on-Elm-Hill (or similar) shot once real tour photos exist. Dependent on M3.
- [ ] **M18. `/book` page — add below-widget content** — `app/book/page.tsx` is currently the iframe plus minimal surrounding copy, but it's the highest-intent page on the site. Once testimonials exist (post-launch), add below the widget: (a) 2–3 real guest quotes, (b) a "What happens after you book" 3-step explainer (confirmation email → meet at The Forum → pay what it was worth), (c) a 4-question FAQ subset pulled from `components/FAQ.tsx`: "Is it really free?", "What if it rains?", "Do I have to pay?", "Can I cancel?". Reduces pre-booking anxiety which is the #1 drop-off on free-tour booking flows. Keep the iframe itself above the fold — the new content is for users who scrolled because they're hesitating.
- [x] **M19. End-of-tour QR review card / review acquisition** — reviews are flowing (116 Google at 4.9★ + 70 TripAdvisor at 4.9★ as of 2026-08-29). Trigger items completed: (1) `lib/testimonials.ts` populated with real Google reviews, (2) `aggregateRating` + `review` re-added to JSON-LD in `app/layout.tsx`, (3) star rating surfaced in the Hero trust row on `/home-v2`.

**Longer-term / post-launch iteration:**
- [ ] **M1. Meet Your Guide page** (`/about-the-guide`) — headshot, 2–3 paragraph story, favourite stop, Q&A section. Biggest trust gap on the site today.
- [ ] **M6. Per-stop deep-dive pages** — decision deferred until Search Console has ~4–6 weeks of impression data post-GSC setup. Pick the 2 stops with highest impressions and lowest average position (signal Google is already ranking us for that query but we're not top — a dedicated page pushes us up). Candidates to watch: Elm Hill, Norwich Cathedral, Norwich Castle, The Norwich Lanes, Norwich Market, Tombland. Target format once picked: ~500 words each, per-stop OG image, internal links from `/tour`.
- [ ] **M7. Blog / editorial section** — pillar post "Norwich city guide"; long-tail: "Things to do in Norwich", "Norwich for families", "Norwich in the rain", "Self-guided Norwich walk". Monthly cadence, feeds the email list.
- [ ] **M9. Hotel / concierge partnership sheet** — printable A5 PDF for hotel front desks with QR → `/book`. Distribute to Norwich hotels, hostels, B&Bs.
- [ ] **M11. Press kit page** (`/press`) — brand assets, guide bio, high-res photos, quote sheet. Makes journalist coverage frictionless.
- [ ] **M15. Seasonal landing pages** — "Norwich in spring / autumn" etc. Decision deferred until Search Console data shows which seasonal queries are getting impressions.

---

## 11. Supabase / Email Architecture

### Email sending architecture (current, as of 2026-04-16)

| Route | Provider | From | To | Why |
|---|---|---|---|---|
| `/api/contact` | Zoho SMTP | `hello@norwichfreewalkingtours.co.uk` | `hello@norwichfreewalkingtours.co.uk` | Zoho-to-Zoho bypasses 554 5.7.7 self-spoof rule |
| `/api/subscribe` | Zoho SMTP | `hello@norwichfreewalkingtours.co.uk` | `hello@norwichfreewalkingtours.co.uk` | Same reason |
| Booking confirmations | Resend (booking widget repo) | `@norwichfreewalkingtours.co.uk` | Customer email | External inbox — no Zoho self-spoof issue |

SMTP config: `smtp.zoho.eu:465`, SSL. Helper at `lib/zohoMail.ts`. Requires `ZOHO_EMAIL` + `ZOHO_APP_PASSWORD` env vars in Vercel. App password generated at `accounts.zoho.eu` under Application-Specific Passwords — **not** the main account password. Do NOT add Resend back to these routes without also switching the verified Resend sending domain off the root (Zoho-hosted) domain.

**Project:** `https://qjinckfpvuoxllpwcadw.supabase.co`
**Anon key:** in `.env.local` (gitignored) — INSERT-only via RLS policy.
**Client:** `lib/supabase.ts` — server-side only, `persistSession: false`.

### Current state
- `app/api/subscribe/route.ts` — inserts into `subscribers` table (`email`, `source: "homepage"`), handles `23505` unique-violation as silent success, fires Resend notification only for new subscribers. **Requires `consent: true` in the request body** — rejects 400 otherwise (UK/EU GDPR opt-in requirement).
- `components/EmailCapture.tsx` — renders a required consent checkbox with a link to `/privacy`; submit button disabled until ticked.
- `lib/supabase.ts` — lazy Supabase client getter; returns `null` if env vars absent (falls back gracefully).
- **`subscribers` table is live in Supabase** with RLS INSERT-only policy. Email capture is functional.

### Deployment pipeline — do not skip
- Env var changes in Vercel **do not apply to existing deployments** — always redeploy (Deployments → latest → ⋯ → Redeploy) after editing env vars.
- The Supabase anon key is a JWT (`header.payload.signature`) — paste all three dot-separated parts. Pasting only the signature returns **401** from PostgREST.
- DNS (Vercel → Domains → DNS): root SPF is `v=spf1 include:zoho.eu ~all` (Zoho outbound via `hello@`, EU region). Resend's SPF lives on the `send` subdomain and must not be added to the root. `~all` is terminal — nothing after it parses.
- Zoho region is **`.eu`** (corrected 2026-04-14 — earlier docs incorrectly said `.com`). Admin console: `mailadmin.zoho.eu`. MX records: `mx.zoho.eu` (10), `mx2.zoho.eu` (20), `mx3.zoho.eu` (50).
- **Git CLI on Tom's Windows machine has no user identity configured globally** — he commits via GitHub Desktop / VS Code. Repo-local config was set 2026-04-15: `user.name="Tom Thornhill"`, `user.email="tomthornhill@hotmail.co.uk"` (lives in `.git/config`, scoped to this repo only).
- **Always run `npm run build` locally before `git push`.** Vercel fails builds on TS/ESLint errors that `next dev` silently tolerates. Two failed production deploys this session caught by running local build afterwards.

### Pending architectural decision — Unified contacts table
Tom asked whether to unify mailing-list signups + booking customers into a single `contacts` (email list) table rather than a standalone `subscribers` table.

**Recommendation (agreed, pending Tom's confirmation):**
- One `contacts` table with `marketing_opt_in BOOLEAN DEFAULT FALSE` and `marketing_opt_in_at TIMESTAMPTZ`.
- `bookings` table gets a FK to `contacts.id` (or we join on email).
- Booking = transactional consent only. Marketing opt-in requires explicit checkbox (unticked by default) at booking, or homepage sign-up form.
- GDPR/PECR UK law: booking email ≠ marketing consent. Must keep separate flags.
- `unsubscribe_token UUID DEFAULT gen_random_uuid()` for one-click unsubscribe links.

**Information needed before building:**
1. Schema of existing `bookings` table (run `\d bookings` in Supabase SQL Editor).
2. What `email_preferences` table currently does in booking widget (tracks transactional opt-outs?).
3. Tom's decision: implement cross-repo now, or marketing site first then migrate booking widget later?

### Suggested `contacts` table SQL (draft — do not run until decision confirmed)
```sql
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  first_name TEXT,
  last_name TEXT,
  first_source TEXT,  -- 'homepage_signup' | 'booking' | 'contact_form'
  first_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  marketing_opt_in BOOLEAN NOT NULL DEFAULT FALSE,
  marketing_opt_in_at TIMESTAMPTZ,
  marketing_opt_out_at TIMESTAMPTZ,
  unsubscribe_token UUID NOT NULL DEFAULT gen_random_uuid()
);
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anon_insert_contacts"
  ON contacts FOR INSERT TO anon WITH CHECK (true);
```

---

## 12. Deployment — Current State

Site is **live** at `https://www.norwichfreewalkingtours.co.uk` as of April 2026.

| Item | Status |
|---|---|
| Vercel env vars | Done |
| Supabase `subscribers` table + RLS | Done |
| Resend domain verified | Done |
| Favicon + OG image | Done |
| GTM `GTM-PTF5DB67` + GA4 `G-75NZL8LFG9` | Done |
| DNS cutover (Namecheap → Vercel) | Done |
| www canonical with root redirect | Done |

Booking widget hosted separately at `https://norwich-booking.vercel.app/` (repo: `thornhilltp/norwich-booking`). Embedded via `<iframe>` in both `/book` page and Hero widget slot. Do not modify the booking widget from this repo session.
