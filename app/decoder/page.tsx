import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: `Policy Decoder | ${siteConfig.brandName}`,
  description:
    'Plain-English explanations of liability, collision, comprehensive, uninsured motorist, medical payments and deductibles.',
};

const TERMS = [
  {
    title: 'Liability coverage',
    intro:
      "Liability coverage pays for harm you cause to other people when you're at fault in an accident. It does not pay for your own injuries or your own car. It usually comes in two parts:",
    items: [
      {
        label: 'Bodily injury liability',
        text: "Helps cover medical bills and related costs for other people who are hurt in an accident you cause.",
      },
      {
        label: 'Property damage liability',
        text: "Helps cover damage you cause to someone else's property, most often their vehicle, but also things like fences or buildings.",
      },
    ],
  },
  {
    title: 'Collision coverage',
    intro:
      "Collision coverage helps pay to repair or replace your own car after it hits another vehicle or an object, like a pole or a guardrail, no matter who was at fault. A deductible usually applies.",
  },
  {
    title: 'Comprehensive coverage',
    intro:
      "Comprehensive coverage helps pay for damage to your own car from things other than a collision, such as theft, vandalism, fire, hail, flooding or hitting an animal. A deductible usually applies.",
  },
  {
    title: 'Uninsured / underinsured motorist coverage',
    intro:
      "If a driver who hits you has no insurance, or not enough to cover your costs, this coverage can help pay for your injuries and, depending on your state and policy, damage to your car. Rules differ from state to state.",
  },
  {
    title: 'Medical payments / personal injury protection (PIP)',
    intro:
      "Medical payments coverage and PIP help pay medical costs for you and your passengers after an accident, regardless of who was at fault. PIP can also cover related costs, like lost income, in some states. Which of these is available depends on where you live.",
  },
  {
    title: 'Deductibles',
    intro:
      "A deductible is the amount you pay out of pocket on a claim before your insurer pays the rest. Collision and comprehensive coverage usually each have their own deductible. A higher deductible generally means a lower premium, and a lower deductible generally means a higher premium, so it helps to pick an amount you could comfortably pay on short notice.",
  },
];

const QUESTIONS = [
  'Which coverages are on my policy right now, and what are my limits for each?',
  'What deductible applies to collision and to comprehensive?',
  'Do I have uninsured/underinsured motorist coverage? Does it include my car or just injuries?',
  'Do I have medical payments or PIP coverage, and what does it include in my state?',
  'Does my policy include rental car coverage or roadside help?',
  'What happens to my coverage if I add a driver, move, or buy a new car?',
  'How do I report a claim, and what information will you ask for?',
];

export default function DecoderPage() {
  return (
    <SiteShell>
      <PageHero
        title="Policy Decoder"
        subtitle="Car insurance terms, explained in plain English. Use these as a starting point, then confirm the details with your own insurer."
      />

      <section className="px-4 sm:px-6 py-14">
        <div className="max-w-4xl mx-auto space-y-6">
          {TERMS.map((term) => (
            <article key={term.title} className="glass-card p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-3">{term.title}</h2>
              <p className="text-base lh-body" style={{ color: '#0f172a' }}>
                {term.intro}
              </p>
              {term.items && (
                <ul className="mt-4 space-y-3">
                  {term.items.map((item) => (
                    <li key={item.label} className="rounded-xl p-4" style={{ background: '#f7f9fc', border: '1px solid #e2e8f0' }}>
                      <p className="font-bold" style={{ color: '#1e3a5f' }}>
                        {item.label}
                      </p>
                      <p className="text-sm lh-body mt-1" style={{ color: '#0f172a' }}>
                        {item.text}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}

          <article className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl font-bold mb-3">Questions to ask your insurer</h2>
            <p className="text-base lh-body mb-4" style={{ color: '#475569' }}>
              Your policy documents and your insurer are the final word on what you&apos;re covered for. These questions
              can help you get clear answers.
            </p>
            <ul className="space-y-3">
              {QUESTIONS.map((q) => (
                <li key={q} className="flex items-start gap-3">
                  <span aria-hidden="true" style={{ color: '#c2410c' }}>
                    &#9633;
                  </span>
                  <span className="text-base lh-body" style={{ color: '#0f172a' }}>
                    {q}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <div className="text-center pt-4">
            <Link href="/checklist" className="btn-primary px-8 py-4 text-base">
              See the renewal checklist
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
