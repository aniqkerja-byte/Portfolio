import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import Pricing from "@/components/Pricing";

const FAQ = dynamic(() => import("@/components/FAQ"));
const CTA = dynamic(() => import("@/components/CTA"));

export const metadata: Metadata = {
  // No "| JomBina" — layout.tsx applies the "%s | JomBina Digital" template.
  // (openGraph.title below is standalone and keeps its own branding.)
  title: "Website Design Pricing in Malaysia",
  description:
    "Landing page from RM199, online store from RM499, corporate website from RM990. Compare package inclusions, domain and hosting options, and typical delivery times.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Website Design Pricing in Malaysia | JomBina Digital",
    description:
      "Clear budget from day one. See what is included in our landing page, online store and corporate website packages.",
  },
};

// No FAQPage JSON-LD here on purpose — <FAQ /> is reused visually, but the
// schema stays on the homepage. The same FAQ markup on two URLs is the kind of
// duplication Google flags.
export default function PricingPage() {
  return (
    <main className="bg-white pt-20">
      <header className="mx-auto max-w-6xl px-6 pt-12 pb-10 md:pt-20">
        <h1 className="mb-5 text-4xl font-semibold tracking-tighter text-zinc-950 md:text-6xl">
          Website Design Pricing in Malaysia
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-600">
          Compare landing pages, online stores and company websites. Each package shows what is
          included, with a domain and hosting option if you need them.
        </p>
      </header>
      <Pricing />
      <section className="border-y border-zinc-200 bg-zinc-50 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-3xl font-semibold tracking-tight text-zinc-950">
            Timeline and costs after launch
          </h2>
          <dl className="grid gap-8 text-zinc-600 md:grid-cols-3">
            <div>
              <dt className="mb-2 font-semibold text-zinc-950">Typical delivery times</dt>
              <dd>
                Landing pages usually take 3 to 7 working days once the basic content is ready.
                Company websites usually take 2 to 4 weeks, depending on scope. Ask for a timeline
                for your online store or custom system.
              </dd>
            </div>
            <div>
              <dt className="mb-2 font-semibold text-zinc-950">Domain and hosting</dt>
              <dd>
                The Basic package excludes hosting. The Complete package includes domain and
                hosting. Ask us to confirm the renewal costs for the domain and hosting you choose.
              </dd>
            </div>
            <div>
              <dt className="mb-2 font-semibold text-zinc-950">Ongoing maintenance</dt>
              <dd>
                If you need updates, backups or regular content changes after launch, ask for a
                separate maintenance quote.
              </dd>
            </div>
          </dl>
          <Link
            href="/services"
            className="mt-8 inline-flex font-semibold text-zinc-950 underline underline-offset-4 transition-colors hover:text-orange-600"
          >
            Explore Website Services and Project Examples
          </Link>
        </div>
      </section>
      <FAQ />
      <CTA />
    </main>
  );
}
