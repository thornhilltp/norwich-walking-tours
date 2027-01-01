import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { EDITIONS } from "../editions";
import { KeepReading } from "../KeepReading";

// Issue 1 as a web page: the link to share, and the start of the archive.
// The sign-up page links here once it is out (see ../editions.ts). On the live
// site it does not exist until the email has gone out; previews and local builds
// always show it.
const OUT = EDITIONS.find((e) => e.slug === "cow-tower")!.out;
// Checked on every visit: a page cached as "not found" at build time never opens.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The cow at the top of the tower | Our Norwich",
  description: "Why is it called Cow Tower? The pub story, and what was really up there. From Our Norwich, the free email by the guides at Norwich Free Walking Tours.",
  alternates: { canonical: "https://www.norwichfreewalkingtours.co.uk/our-norwich/cow-tower" },
};

const lora = { fontFamily: "var(--font-lora), Georgia, serif" } as const;

function Divider() {
  return <Image src="/images/our-norwich/divider.png" alt="" width={1280} height={128} className="my-7 w-full h-auto" />;
}

function H2({ children }: { children: React.ReactNode }) {
  // Inline because the site-wide h2 colour is too pale at this size.
  return <h2 style={{ color: "#1F8054" }}>{children}</h2>;
}

function Photo({ src, alt, width, height, credit, priority, children }: {
  src: string; alt: string; width: number; height: number; credit?: React.ReactNode; priority?: boolean; children: React.ReactNode;
}) {
  return (
    <figure className="mx-0 my-6">
      <Image src={`/images/our-norwich/${src}`} alt={alt} width={width} height={height} priority={priority} className="w-full h-auto rounded-2xl" sizes="(max-width: 640px) 100vw, 576px" />
      <figcaption className="mt-2 text-center text-sm italic leading-relaxed text-muted-foreground">
        {children}
        {credit && <span className="block text-xs">{credit}</span>}
      </figcaption>
    </figure>
  );
}

export default function CowTowerPage() {
  if (process.env.VERCEL_ENV === "production" && new Date() < OUT) notFound();
  return (
    <>
      <main className="bg-brand-bg pt-24">
        {/* Section headings are the size of the text, just bold and green (Tom 2026-12-30). */}
        <article
          className="brand-container pt-5 pb-14 md:pt-12 md:pb-20 text-lg leading-relaxed text-brand-text [&_p]:mb-4 [&_h2]:!mb-2 [&_h2]:!text-lg [&_h2]:!font-bold [&_h2]:![font-family:inherit]"
          style={lora}
        >
          <div className="max-w-xl mx-auto">
            <Link href="/our-norwich" className="inline-flex items-center min-h-11 font-caveat font-bold text-3xl text-brand-accent-text hover:text-brand-accent">
              Our Norwich
            </Link>
            <h1 className="mt-1 text-3xl font-bold leading-tight text-brand-text" style={lora}>
              The cow at the top of the tower.
            </h1>
            <p className="mt-1 text-muted-foreground">And what was really up there. Told by Tom.</p>
            <Photo
              priority
              src="cow-tower-susan.jpg"
              width={1100}
              height={755}
              alt="Cow Tower beside the River Wensum, with a cow drawn on top. Hand-written labels: Susan, moo?, and not a cow, pointing at a swan."
              credit={<>Photo: <a className="underline" href="https://commons.wikimedia.org/wiki/File:-2021-08-30_Cow_Tower,_Norwich,_Norfolk.jpg">Mary and Angus Hogg</a>, <a className="underline" href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>. We added the cow. Our version has the same licence.</>}
            >
              Susan, enjoying the view. She hasn&apos;t thought about the stairs.
            </Photo>
            <p>
              This is one of my favourite Norwich stories, and it&apos;s exactly the sort of thing you&apos;d hear in a Norfolk pub.
            </p>
            <p>
              Somebody leans over, taps the table and says, &quot;You know why they call it Cow Tower, don&apos;t you?&quot; And you don&apos;t, so now you&apos;re stuck there until they&apos;ve finished.
            </p>
            <p>
              You&apos;ll know the tower. Big round brick thing by the river, looks like a chess piece that&apos;s been through a divorce.
            </p>
            <p>
              Well, years ago, somebody walked a cow up the stairs, all the way to the top. Nobody says why. I can only assume she&apos;d asked to see the view.
            </p>
            <KeepReading from="cow-tower">
              <p>
                Now, a cow will go <em>up</em> a flight of stairs no problem. What she won&apos;t do is come back <em>down</em>, and you can&apos;t reason with a cow, so that&apos;s where she lived now.
              </p>
              <p>
                One cow, fine, we all make mistakes. But the story says <em>cows</em>. Plural. Which means somebody stood at the bottom, looked up at a cow who was very clearly stuck, and thought: &quot;She looks lonely.&quot;
              </p>
              <Divider />
              <H2>Sorry, Susan.</H2>
              <p>
                It&apos;s almost certainly tosh. I know. I&apos;m gutted too. The stairs were a spiral, for a start, and I&apos;d like to see you get a cow round that. And cows <em>can</em> come back down stairs. They just hate every second of it. (Please don&apos;t let that stop you telling it. It&apos;s never stopped anybody in a pub.)
              </p>
              <p>
                The field it&apos;s standing in used to be called Cowholme, which is an old way of saying &quot;that bit by the river with the cows in&quot;. So it was never the tower <em>for</em> cows. It&apos;s the tower <em>in the cow field</em>.
              </p>
              <p>
                All that mystery, and it&apos;s basically a postcode.
              </p>
              <Divider />
              <H2>The answer is guns.</H2>
              <p>
                So why build a fifty-foot tower in a field full of cows? Guns. Loads of guns.
              </p>
              <p>
                In 1398 cannons were the must-have gadget, and Norwich already had about fifty little ones. Obviously they needed their own house.
              </p>
              <p>
                It&apos;s one of the first towers in England built specially for guns, and the council kept the receipts, so there&apos;s a bill for 36,850 bricks. These days you can&apos;t get them to look at a pothole.
              </p>
              <Photo src="cow-tower-bricks.jpg" width={1100} height={834} alt="Close-up of Cow Tower with hand-written labels: 36,850 bricks, gun goes here pointing at a slot in the wall, and cows, 0" credit={<>Photo: <a className="underline" href="https://commons.wikimedia.org/wiki/File:Cow_Tower_-_Norwich.jpg">Jim Linwood</a>, <a className="underline" href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Cropped, and we added the labels.</>}>
                36,850, according to the bill. Somebody counted, and I bet nobody thanked them.
              </Photo>
              <Divider />
              <H2>150 years of nothing.</H2>
              <p>
                So. Brand new tower, brand new guns, everybody very pleased with themselves.
              </p>
              <p>
                And then, as far as I can tell, nobody came. For a hundred and fifty years.
              </p>
              <Photo src="cow-tower-autumn.jpg" width={1100} height={688} alt="Cow Tower on an autumn day, with grass in front and orange leaves on the tree beside it" credit={<>Photo: <a className="underline" href="https://commons.wikimedia.org/wiki/File:Cow_Tower_20201007_132326_(50436156242).jpg">Irid Escent</a>, <a className="underline" href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>. Cropped.</>}>
                Year 87. Still nothing.
              </Photo>
              <p>
                Imagine being the bloke on guard. Day one, you&apos;re buzzing. You&apos;ve got a cannon <em>and</em> a river view. Fifty years later your grandson&apos;s got the job, he&apos;s named all the ducks, and he&apos;s fallen out with one of them.
              </p>
              <p>
                Then, in July 1549, it finally happens. Robert Kett turns up with thousands of furious Norfolk rebels. This is what it&apos;s all been for.
              </p>
              <p>
                And Kett&apos;s brought cannons too, which nobody seems to have planned for.
              </p>
              <p>
                The rebels knocked bits off the top and took the city anyway. It had 150 years to get ready, and it had <em>one job</em>.
              </p>
              <Divider />
              <H2>Go and find it.</H2>
              <p>
                Follow the river from Fye Bridge and stop when you see something far too big for its field. Then say sorry to Susan, out loud, and see who moves away from you.
              </p>
              <Divider />
              <H2>Hello, by the way.</H2>
              <Photo src="tom-ducking-stool-labelled.jpg" width={1100} height={770} alt="Tom in a green walking tours T-shirt, smiling and holding up a drawing of a ducking stool, with hand-written labels: Tom, and not a spa" >
                Nobody has ever looked this pleased about a ducking stool.
              </Photo>
              <p>
                I&apos;m Tom. I probably should have said that before the cow.
              </p>
              <p>
                I came here for a history degree about thirteen years ago, which in Norwich terms means I&apos;ve just arrived. Last year was my first as a tour guide, but I&apos;ve been a Norwich geek for a lot longer than that. I&apos;m the one in the green T-shirt getting far too excited about a wall.
              </p>
              <p>
                I tell these on Instagram too, but putting them on paper is a different art. And it&apos;s January, there aren&apos;t many walks on, and we&apos;re all huddled indoors anyway.
              </p>
              <p>
                So this is our Norwich: our favourite weird, old and daft things about the place, one at a time. Holly, Clara and Joolz are taking turns too, and they&apos;ve all got opinions.
              </p>
              <p>
                I just want to help you love and discover this place, even if you were born here. <em>Especially</em> if you were born here.
              </p>
            </KeepReading>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
