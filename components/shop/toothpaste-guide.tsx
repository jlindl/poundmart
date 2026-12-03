import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Crawlable buying guide on /collections/toothpaste. Gives the page real text
 * for "flavoured toothpaste" searches and links out to the toothpaste guides.
 * Facts only from the listings and NHS guidance: no fluoride ppm is claimed
 * for Nice Smile because the listings don't state one.
 */

const linkClass = "font-semibold text-ink underline decoration-sun decoration-2 underline-offset-4 hover:decoration-ink";

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

const blocks: { title: string; body: ReactNode }[] = [
  {
    title: "Is flavoured toothpaste as good as mint?",
    body: (
      <>
        Mint is only a flavour. Brushing removes plaque and fluoride helps protect against decay, so a fruity or sweet toothpaste with fluoride
        does the same job as a mint one. For kids who say mint feels &quot;spicy&quot;, a flavour they like is often what ends the bedtime battle.
        Our guide to the <A href="/blog/best-flavoured-toothpaste-for-kids">best flavoured toothpaste for kids</A> covers which flavours fussy
        brushers tend to accept.
      </>
    ),
  },
  {
    title: "Flavoured toothpaste for kids: check the fluoride for their age",
    body: (
      <>
        The NHS recommends fluoride toothpaste from the first tooth: a smear for under-threes and a pea-sized amount from three to six. Check the
        ppm figure on the tube against your child&apos;s age, and supervise younger children so they spit rather than swallow. See{" "}
        <A href="/blog/how-to-read-fluoride-levels-on-toothpaste">how to read fluoride levels on toothpaste</A> and{" "}
        <A href="/blog/how-much-toothpaste-should-kids-use">how much toothpaste a child should use</A>.
      </>
    ),
  },
  {
    title: "Fruity toothpaste for adults too",
    body: (
      <>
        Nice Smile isn&apos;t only for children. Every tube is a whitening fluoride toothpaste described as vegan, cruelty-free and
        enamel-safe, so the whole family can share one flavour. Whitening toothpaste lifts surface stains rather than changing the natural shade
        of teeth: <A href="/blog/does-whitening-toothpaste-work">does whitening toothpaste work?</A> explains what to expect.
      </>
    ),
  },
  {
    title: "Why buy toothpaste in a multipack?",
    body: (
      <>
        A household gets through toothpaste steadily, so buying several 60g tubes at once usually costs less per tube than buying singles. Our{" "}
        <A href="/shop/nice-smile-12-pack-toothpaste-bundle">12 pack</A> and <A href="/shop/nice-smile-6-pack-toothpaste-bundle">6 pack</A> mix
        Watermelon Fresh, Feelin&apos; Grape and Peachy Clean. Read{" "}
        <A href="/blog/toothpaste-multipack-uk">are toothpaste multipacks worth it?</A> and{" "}
        <A href="/blog/how-long-does-a-tube-of-toothpaste-last">how long a tube of toothpaste lasts</A> to pick the right size.
      </>
    ),
  },
];

export const toothpasteFaqs: { question: string; answer: string }[] = [
  {
    question: "What flavours does Nice Smile toothpaste come in?",
    answer:
      "Six: Watermelon Fresh, Feelin' Grape, Peachy Clean, Berry Burst, Yummy Gummy and Candy Clean. Every tube is 60g, sold as single tubes and multipacks on Amazon.",
  },
  {
    question: "Does flavoured toothpaste contain fluoride?",
    answer:
      "Many do, but not all, so check the label. Nice Smile is a whitening fluoride toothpaste; the listings highlight sodium fluoride for enamel protection and hydrated silica for gentle whitening.",
  },
  {
    question: "Can adults use flavoured toothpaste?",
    answer:
      "Yes. Flavour doesn't change how a fluoride toothpaste protects teeth, so adults who find mint too strong can use a fruity or sweet flavour instead.",
  },
  {
    question: "Is Nice Smile toothpaste vegan?",
    answer: "Yes. Nice Smile toothpaste is listed as vegan, cruelty-free and enamel-safe.",
  },
];

export function ToothpasteGuide() {
  return (
    <section className="border-t border-line bg-cream py-24 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Buying guide"
            title="Flavoured toothpaste, *explained*."
            intro="What to check before you switch from mint, for kids and grown-ups."
          />
        </div>
        <div className="flex flex-col gap-12 lg:col-span-8">
          {blocks.map((b) => (
            <Reveal key={b.title} y={12}>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{b.title}</h2>
              <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-ink-muted">{b.body}</p>
            </Reveal>
          ))}
          <Reveal y={12}>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">Flavoured toothpaste FAQs</h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {toothpasteFaqs.map((f) => (
                <div key={f.question} className="py-5">
                  <dt className="font-semibold text-ink">{f.question}</dt>
                  <dd className="mt-2 max-w-[68ch] leading-relaxed text-ink-muted">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
