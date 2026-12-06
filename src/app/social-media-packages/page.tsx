import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { Background } from "@/components/site/Background";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { MonthPlan } from "@/components/sections/MonthPlan";
import { cn } from "@/lib/utils";
import {
  ADDONS,
  EVERY_PLAN,
  MIN_PRICE,
  PLANS,
  SETUP,
  SOCIAL_FAQS,
  SOCIAL_PATH,
  STEPS,
  TERMS,
  inr,
} from "@/lib/social-packages";

const SITE = "https://zainasolutions.com";
const URL = `${SITE}${SOCIAL_PATH}`;

const TITLE = "Social Media Marketing Packages in Calicut, Kerala | Zaina Productions";
const DESCRIPTION = `Social media packages from ${inr(MIN_PRICE)} a month: Reels, posters, stories and posting on Instagram and Facebook. You approve every post. Based in Calicut (Kozhikode), Kerala.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "social media marketing Calicut",
    "social media management Kozhikode",
    "social media agency Kerala",
    "Instagram marketing Calicut",
    "Reels editing Kerala",
    "social media packages price",
    "social media marketing packages India",
    "digital marketing Calicut",
    "Zaina Productions",
  ],
  alternates: { canonical: SOCIAL_PATH },
  openGraph: {
    type: "website",
    siteName: "Zaina Solutions™",
    locale: "en_IN",
    url: SOCIAL_PATH,
    title: `Social media packages from ${inr(MIN_PRICE)} a month · Zaina Productions`,
    description:
      "Reels, posters, stories and posting on Instagram and Facebook, every month. You approve every post on WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Social media packages from ${inr(MIN_PRICE)} a month · Zaina Productions`,
    description:
      "Reels, posters, stories and posting on Instagram and Facebook, every month. You approve every post on WhatsApp.",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Social Media Packages", item: URL },
      ],
    },
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Social media management packages",
      serviceType: "Social media marketing",
      description:
        "Monthly social media management for Instagram and Facebook: content calendar, posters, Reels, stories, captions, posting, Meta ad campaigns and a monthly report.",
      url: URL,
      brand: { "@type": "Brand", name: "Zaina Productions" },
      provider: {
        "@type": "ProfessionalService",
        name: "Zaina Solutions",
        legalName: "Zaina Innovators LLP",
        url: SITE,
        telephone: "+918714313489",
        address: {
          "@type": "PostalAddress",
          streetAddress: "HiLITE Business Park",
          addressLocality: "Calicut",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
      },
      areaServed: [
        { "@type": "City", name: "Kozhikode" },
        { "@type": "State", name: "Kerala" },
      ],
      offers: PLANS.map((p) => ({
        "@type": "Offer",
        name: `${p.name} package`,
        description: p.for,
        url: `${URL}#packages`,
        price: p.price,
        priceCurrency: "INR",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: p.price,
          priceCurrency: "INR",
          unitText: "month",
          referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
        },
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Add-ons and setup",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Profile setup (one time)",
            price: SETUP.price,
            priceCurrency: "INR",
          },
          ...ADDONS.map((a) => ({
            "@type": "Offer",
            name: a.title,
            description: a.desc,
            price: a.price,
            priceCurrency: "INR",
          })),
        ],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: SOCIAL_FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const H2 =
  "mt-5 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-balance";
const WRAP = "mx-auto max-w-[88rem] px-5 sm:px-8";
const SECTION = "border-t border-line py-16 sm:py-24";

export default function SocialMediaPackagesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Background />
      <Nav />
      <SmoothScroll />

      <main>
        {/* ---------------- header ---------------- */}
        <header className={cn(WRAP, "pb-16 pt-32 sm:pb-24 sm:pt-36")}>
          <Reveal>
            <nav aria-label="Breadcrumb">
              <ol className="label-mono flex flex-wrap items-center gap-2 text-[0.62rem]">
                <li>
                  <Link href="/" className="transition-colors hover:text-paper">
                    HOME
                  </Link>
                </li>
                <li aria-hidden className="text-muted/40">
                  /
                </li>
                <li className="text-paper">SOCIAL MEDIA PACKAGES</li>
              </ol>
            </nav>
          </Reveal>

          <Reveal delay={0.05}>
            <SectionLabel className="mt-10">ZAINA PRODUCTIONS</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.4rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-balance">
              Social media packages, <span className="text-signal">handled every month.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-muted sm:text-lg">
              We plan, write, design, edit and post your{" "}
              <span className="text-paper">Reels, posters and stories</span> on Instagram and
              Facebook. You approve every post on WhatsApp before it goes live. Based in Calicut
              (Kozhikode), working with shops and brands across Kerala.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#packages"
                className="group inline-flex items-center gap-2.5 rounded-full bg-signal px-5 py-2.5 font-sans text-sm font-medium text-paper shadow-[0_2px_20px_-8px_rgba(242,87,74,0.55)] transition-colors hover:bg-signal-lit"
              >
                See the packages
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <span className="font-display text-lg font-medium">
                From <span className="tabular-nums">{inr(MIN_PRICE)}</span> a month
              </span>
            </div>
          </Reveal>
        </header>

        {/* ---------------- packages ---------------- */}
        <section id="packages" aria-labelledby="plans-h" className={cn(SECTION, "scroll-mt-16")}>
          <div className={WRAP}>
            <Reveal>
              <SectionLabel>MONTHLY PACKAGES</SectionLabel>
              <h2 id="plans-h" className={H2}>
                Three packages, priced per month
              </h2>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-5 md:mx-auto md:max-w-xl lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {PLANS.map((p, i) => (
                <Reveal
                  key={p.key}
                  delay={i * 0.06}
                  className={cn(
                    "relative flex flex-col rounded-2xl border p-6 sm:p-7 lg:grid lg:[grid-row:span_14] lg:grid-rows-subgrid lg:gap-0",
                    p.recommended
                      ? "order-first border-signal/70 bg-elevated shadow-glow lg:order-none"
                      : "border-line bg-surface/80"
                  )}
                >
                  {p.recommended && (
                    <span className="label-mono absolute -top-3 left-6 rounded-full bg-signal px-2.5 py-1 text-[0.54rem] text-paper">
                      Recommended
                    </span>
                  )}
                  <h3 className="font-display text-2xl font-medium tracking-tight">{p.name}</h3>
                  <p className="pb-5 pt-1.5 font-sans text-sm leading-relaxed text-muted">{p.for}</p>
                  <p className="mb-1 flex items-baseline gap-1.5 border-b border-line pb-5">
                    <span className="font-display text-[2.6rem] font-semibold leading-none tracking-[-0.02em] tabular-nums">
                      {inr(p.price)}
                    </span>
                    <span className="font-sans text-sm text-muted">/ month</span>
                  </p>
                  <dl className="contents">
                    {p.rows.map((r) => (
                      <div
                        key={r.label}
                        className="flex items-baseline justify-between gap-3 border-b border-line py-2.5 font-sans text-sm"
                      >
                        <dt className="text-muted">{r.label}</dt>
                        <dd
                          className={cn(
                            "text-right tabular-nums",
                            r.value ? "font-medium text-paper" : "text-paper/30"
                          )}
                        >
                          {r.value ?? r.note ?? "None"}
                          {r.value && r.note && (
                            <span className="block text-xs font-normal text-muted">{r.note}</span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="pt-6">
                    <WhatsAppLink
                      text={`Hi Zaina, I'm interested in the ${p.name} social media package (${inr(p.price)}/month).`}
                      label={`Social ${p.name} package`}
                      className={cn(
                        "group inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-sans text-sm font-medium transition-colors",
                        p.recommended
                          ? "bg-signal text-paper hover:bg-signal-lit"
                          : "border border-line-strong text-paper hover:border-paper/40 hover:bg-paper/[0.04]"
                      )}
                    >
                      Choose {p.name} on WhatsApp
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </WhatsAppLink>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10">
              <h3 className="label-mono text-[0.62rem]">Included in every package</h3>
              <ul className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {EVERY_PLAN.map((e) => (
                  <li key={e.title} className="bg-surface p-5 sm:p-6">
                    <p className="font-sans text-[0.95rem] font-medium text-paper">{e.title}</p>
                    <p className="mt-1.5 font-sans text-sm leading-relaxed text-muted">{e.desc}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ---------------- sample month ---------------- */}
        <section aria-labelledby="month-h" className={SECTION}>
          <div className={WRAP}>
            <Reveal>
              <SectionLabel>WHAT A MONTH LOOKS LIKE</SectionLabel>
              <h2 id="month-h" className={H2}>
                Four weeks of posts, planned in advance
              </h2>
              <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-muted sm:text-base">
                A sample posting plan. We set the exact days around your offers, festivals and busy
                hours.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="mt-8">
              <MonthPlan />
            </Reveal>
          </div>
        </section>

        {/* ---------------- setup + add-ons ---------------- */}
        <section aria-labelledby="extra-h" className={SECTION}>
          <div className={WRAP}>
            <Reveal>
              <SectionLabel>SETUP AND ADD-ONS</SectionLabel>
              <h2 id="extra-h" className={H2}>
                Start clean, add more when you need it
              </h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[5fr_7fr]">
              <Reveal className="flex flex-col gap-4 rounded-2xl border border-line bg-surface/80 p-6 sm:p-7">
                <h3 className="font-display text-xl font-medium tracking-tight">Profile setup</h3>
                <p className="flex items-baseline gap-1.5">
                  <span className="font-display text-[2.2rem] font-semibold leading-none tabular-nums">
                    {inr(SETUP.price)}
                  </span>
                  <span className="font-sans text-sm text-muted">one time</span>
                </p>
                <ul className="grid gap-2.5 font-sans text-sm text-paper/90">
                  {SETUP.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <span className="mt-[0.45rem] size-1.5 shrink-0 bg-signal" aria-hidden />
                      {it}
                    </li>
                  ))}
                </ul>
                <p className="rounded-lg border border-signal/35 bg-signal/10 px-3 py-2.5 font-sans text-sm text-paper">
                  {SETUP.note}
                </p>
              </Reveal>
              <Reveal delay={0.08} className="overflow-hidden rounded-2xl border border-line">
                <h3 className="px-6 pb-3 pt-6 font-display text-xl font-medium tracking-tight sm:px-7">
                  Add-ons for any package
                </h3>
                <ul>
                  {ADDONS.map((a) => (
                    <li
                      key={a.title}
                      className="flex items-center justify-between gap-4 border-t border-line px-6 py-4 sm:px-7"
                    >
                      <div className="min-w-0">
                        <p className="font-sans text-[0.95rem] font-medium text-paper">{a.title}</p>
                        <p className="mt-0.5 font-sans text-sm text-muted">{a.desc}</p>
                      </div>
                      <span className="shrink-0 font-display text-xl font-semibold tabular-nums">
                        {inr(a.price)}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------------- how it works ---------------- */}
        <section aria-labelledby="how-h" className={SECTION}>
          <div className={WRAP}>
            <Reveal>
              <SectionLabel>HOW EACH MONTH RUNS</SectionLabel>
              <h2 id="how-h" className={H2}>
                You approve, we make and post
              </h2>
            </Reveal>
            <ol className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {STEPS.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.05} className="border-t border-line-strong pt-4">
                  <span className="font-mono text-xs tracking-widest text-signal-lit">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="label-mono mt-2 text-[0.6rem]">{s.when}</p>
                  <h3 className="mt-2 font-display text-lg font-medium tracking-tight">{s.title}</h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-muted">{s.desc}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- FAQ ---------------- */}
        <section aria-labelledby="faq-h" className={SECTION}>
          <div className={cn(WRAP, "grid gap-10 lg:grid-cols-12")}>
            <Reveal className="lg:col-span-4">
              <SectionLabel>QUESTIONS</SectionLabel>
              <h2 id="faq-h" className={H2}>
                Social media packages, answered
              </h2>
            </Reveal>
            <div className="lg:col-span-8">
              {SOCIAL_FAQS.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="font-display text-lg font-medium tracking-tight">{f.q}</h3>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-paper/70 transition-transform duration-300 group-open:rotate-45">
                      <Plus className="size-4" strokeWidth={1.75} />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 font-sans text-sm leading-relaxed text-muted sm:text-base">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- terms ---------------- */}
        <section aria-labelledby="terms-h" className={SECTION}>
          <div className={WRAP}>
            <Reveal>
              <SectionLabel>GOOD TO KNOW</SectionLabel>
              <h2 id="terms-h" className={H2}>
                Terms
              </h2>
            </Reveal>
            <dl className="mt-8 grid grid-cols-1 gap-x-10 md:grid-cols-2">
              {TERMS.map((t) => (
                <div key={t.title} className="border-b border-line py-4">
                  <dt className="font-sans text-[0.95rem] font-medium text-paper">{t.title}</dt>
                  <dd className="mt-1 font-sans text-sm leading-relaxed text-muted">{t.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------------- CTA ---------------- */}
        <section aria-labelledby="go-h" className={SECTION}>
          <div className={cn(WRAP, "grid items-end gap-8 lg:grid-cols-[1fr_auto]")}>
            <Reveal>
              <SectionLabel>START</SectionLabel>
              <h2 id="go-h" className={cn(H2, "max-w-2xl text-[clamp(2rem,4.4vw,3.25rem)]")}>
                Pick a package and message us
              </h2>
              <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-muted sm:text-base">
                Tell us your business and which package you like. We&apos;ll reply with a
                first-month plan.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col gap-3">
              <span className="label-mono text-[0.6rem]">WhatsApp</span>
              <span className="select-all font-display text-2xl font-medium tabular-nums sm:text-3xl">
                +91 87143 13489
              </span>
              <div className="flex flex-wrap gap-3">
                <WhatsAppLink
                  text="Hi Zaina, I'd like to know more about your social media packages."
                  label="Social packages CTA"
                  className="group inline-flex items-center gap-2 rounded-full bg-signal px-5 py-2.5 font-sans text-sm font-medium text-paper transition-colors hover:bg-signal-lit"
                >
                  Message on WhatsApp
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </WhatsAppLink>
                <Link
                  href="/#contact"
                  className="inline-flex items-center rounded-full border border-line-strong px-5 py-2.5 font-sans text-sm font-medium text-paper transition-colors hover:border-paper/40"
                >
                  Use the contact form
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
