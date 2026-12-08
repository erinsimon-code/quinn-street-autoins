import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: `Renewal Checklist | ${siteConfig.brandName}`,
  description: 'A simple checklist to review before your car insurance policy renews.',
};

const CHECKLIST = [
  {
    title: 'Confirm the drivers and vehicles listed',
    desc: 'Make sure every driver in your household and every car you own is listed correctly, and that no one who has moved out or sold a car is still on the policy.',
  },
  {
    title: 'Check your mileage and garaging address',
    desc: 'If the way you use your car has changed, such as a new commute or working from home, or the address where the car is parked overnight is different, tell your insurer.',
  },
  {
    title: 'Review your deductibles',
    desc: 'Look at the deductible for collision and for comprehensive coverage, and confirm it is an amount you could comfortably pay if you needed to file a claim.',
  },
  {
    title: 'Check for life changes',
    desc: 'A new driver in the house, a move, or a new car can all change your coverage needs. Mention them to your insurer before your renewal date.',
  },
  {
    title: 'Ask which discounts you may be eligible for',
    desc: 'Your insurer is the only one who can tell you which discounts apply to your policy. Ask what is already on it and what else you may be eligible for.',
  },
];

export default function ChecklistPage() {
  return (
    <SiteShell>
      <PageHero
        title="Before your policy renews"
        subtitle="A calm, five-step checklist to run through with your own policy documents. It takes about ten minutes."
      />

      <section className="px-4 sm:px-6 py-14">
        <div className="max-w-3xl mx-auto">
          <ol className="space-y-4">
            {CHECKLIST.map((item, i) => (
              <li key={item.title} className="glass-card p-6 flex items-start gap-5">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ background: '#1e3a5f' }}
                >
                  {i + 1}
                </div>
                <div>
                  <h2 className="text-lg font-bold mb-1">{item.title}</h2>
                  <p className="text-sm lh-body" style={{ color: '#475569' }}>
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-2xl p-6" style={{ background: '#fff', border: '1px solid #e2e8f0' }}>
            <p className="text-sm lh-body" style={{ color: '#475569' }}>
              Not sure what a term on your policy means? Our{' '}
              <Link href="/decoder" className="link-navy">
                Policy Decoder
              </Link>{' '}
              explains the most common ones in plain English.
            </p>
          </div>

          <div className="mt-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Want a reminder before it renews?</h2>
            <p className="text-base lh-body mb-6" style={{ color: '#475569' }}>
              Save your renewal month and we&apos;ll remind you ahead of time.
            </p>
            <Link href="/signup" className="btn-primary px-8 py-4 text-base">
              Create your account
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
