import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import CompanyContact from '@/components/legal/Contact';
import ContactForm from './ContactForm';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: `Contact | ${siteConfig.brandName}`,
  description: `Contact ${siteConfig.brandName} with questions about our guides, reminders or account.`,
};

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero title="Contact us" subtitle={siteConfig.hours} />

      <section className="px-4 sm:px-6 py-14">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <div className="glass-card p-8">
              <h2 className="text-xl font-bold mb-4">Company information</h2>
              <CompanyContact />
              <p className="text-sm lh-body mt-4" style={{ color: '#475569' }}>{siteConfig.hours}</p>
            </div>

            <div className="rounded-2xl p-6" style={{ background: '#fff', border: '1px solid #e2e8f0' }}>
              <p className="text-sm lh-body" style={{ color: '#0f172a' }}>{siteConfig.noSharingSentence}</p>
            </div>
          </div>

          <ContactForm />
        </div>

        <div className="max-w-5xl mx-auto mt-10">
          <p className="text-xs lh-body" style={{ color: '#475569' }}>{siteConfig.disclaimer}</p>
        </div>
      </section>
    </SiteShell>
  );
}
