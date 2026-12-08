import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import CompanyContact from '@/components/legal/Contact';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: `About | ${siteConfig.brandName}`,
  description: `About ${siteConfig.brandName}, a free car insurance organizer and reminder service for drivers, a brand of ${siteConfig.legalEntity}.`,
};

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero title={`About ${siteConfig.brandName}`} subtitle={siteConfig.tagline} />

      <section className="px-4 sm:px-6 py-14">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="glass-card p-8">
            <p className="text-base lh-body font-semibold" style={{ color: '#0f172a' }}>
              {siteConfig.positioning}
            </p>
            <p className="text-base lh-body mt-4" style={{ color: '#0f172a' }}>
              {siteConfig.brandName} is a brand of {siteConfig.legalEntity}.
            </p>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-3">Our mission</h2>
            <p className="text-base lh-body" style={{ color: '#0f172a' }}>
              Our mission is to help drivers understand the policy they already have. Think of us as your digital
              glovebox: plain-English explanations of your coverage, reminders for the dates that are easy to miss
              (your policy renewal month, your insurance ID card expiration and your vehicle registration renewal), and a
              calm checklist for what to do after an accident.
            </p>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-3">What we don&apos;t do</h2>
            <p className="text-base lh-body" style={{ color: '#0f172a' }}>
              {siteConfig.whatWeDontDo}
            </p>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-3">Company information</h2>
            <CompanyContact />
          </div>

          <div className="rounded-2xl p-6" style={{ background: '#fff', border: '1px solid #e2e8f0' }}>
            <p className="text-sm lh-body" style={{ color: '#475569' }}>
              {siteConfig.disclaimer}
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
