import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import SampleMessages from '@/components/legal/SampleMessages';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: `SMS Policy | ${siteConfig.brandName}`,
  description: `How the ${siteConfig.programName} text message program works: what you'll receive, how to opt in, and how to opt out.`,
};

export default function SmsPolicyPage() {
  return (
    <SiteShell>
      <PageHero title="SMS Policy" subtitle={`Program name: ${siteConfig.programName}`} />

      <section className="px-4 sm:px-6 py-12">
        <div className="max-w-3xl mx-auto legal">
          <p style={{ color: '#475569' }}>Last updated: {siteConfig.lastUpdated}</p>
          <p>
            This SMS Policy explains the {siteConfig.programName} text message program from {siteConfig.brandName}, a
            brand of {siteConfig.legalEntity}. {siteConfig.brandName} is an educational resource and reminder service. We
            are not an insurance company, agent or broker.
          </p>

          <h2>What you&apos;ll receive</h2>
          <p>
            The program has two kinds of messages. They match the two optional boxes on our{' '}
            <Link href="/signup">sign-up page</Link>.
          </p>
          <ul>
            <li>
              <strong>Account notifications</strong> (the &ldquo;Transactional Account Notification&rdquo; box): renewal
              reminders, ID card and registration reminders you set, account updates and verification codes.
            </li>
            <li>
              <strong>Promotional messages</strong> (the &ldquo;Promotional Marketing&rdquo; box): plain-English car
              insurance education tips and new guides.
            </li>
          </ul>

          <h2>How to opt in</h2>
          <p>
            Create an account at <Link href="/signup">{siteConfig.websiteUrl}/signup</Link>, enter your mobile number, and
            check the box for the kind of texts you want. Both text boxes are optional and unchecked by default, and you
            can choose one, both or neither. You can use {siteConfig.brandName} without signing up for texts.
          </p>

          <h2>Message frequency</h2>
          <p>Message frequency varies.</p>

          <h2>Message and data rates</h2>
          <p>Msg &amp; data rates may apply. Check with your mobile carrier about your plan.</p>

          <h2>HELP, STOP and START</h2>
          <ul>
            <li>Reply <strong>HELP</strong> at any time for help.</li>
            <li>Reply <strong>STOP</strong> at any time to opt out and stop receiving messages.</li>
            <li>Reply <strong>START</strong> to resubscribe after you have opted out.</li>
          </ul>
          <h3>Keyword responses</h3>
          <div className="space-y-3 my-3">
            {(['start', 'help', 'stop'] as const).map((key) => (
              <div key={key} className="rounded-xl p-4 text-sm lh-body" style={{ background: '#fff', border: '1px solid #e2e8f0' }}>
                <p className="font-bold mb-1" style={{ color: '#1e3a5f', marginBottom: '0.25rem' }}>{key.toUpperCase()}</p>
                <p style={{ marginBottom: 0 }}>{siteConfig.keywordResponses[key]}</p>
              </div>
            ))}
          </div>

          <h2>Sample messages</h2>
          <SampleMessages />

          <h2>Carrier liability</h2>
          <p>
            Carriers are not liable for delayed or undelivered messages. Delivery depends on your mobile carrier and your
            coverage area.
          </p>

          <h2>What we will never ask for by text</h2>
          <p>{siteConfig.textsNeverLine}</p>

          <h2>Your information</h2>
          <p>{siteConfig.noSharingSentence}</p>
          <p>
            See our <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Service</Link> for more.
          </p>

          <h2>Support</h2>
          <p>
            Email <a href={siteConfig.supportEmailHref}>{siteConfig.supportEmail}</a> or call{' '}
            <a href={siteConfig.supportPhoneTel}>{siteConfig.supportPhone}</a>. {siteConfig.hours}
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
