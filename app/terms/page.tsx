import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import SampleMessages from '@/components/legal/SampleMessages';
import CompanyContact from '@/components/legal/Contact';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: `Terms of Service | ${siteConfig.brandName}`,
  description: `Terms of Service for ${siteConfig.brandName}, a brand of ${siteConfig.legalEntity}.`,
};

export default function TermsPage() {
  return (
    <SiteShell>
      <PageHero title="Terms of Service" subtitle={`Last updated: ${siteConfig.lastUpdated}`} />

      <section className="px-4 sm:px-6 py-12">
        <div className="max-w-3xl mx-auto legal">
          <h2>1. Who we are</h2>
          <p>
            {siteConfig.brandName} ({siteConfig.websiteUrl}) is operated by {siteConfig.legalEntity}, {siteConfig.address}.
            In these terms, &ldquo;we,&rdquo; &ldquo;us&rdquo; and &ldquo;our&rdquo; mean {siteConfig.legalEntity}. By using
            this site or creating an account, you agree to these Terms of Service and our{' '}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>

          <h2>2. What the service is</h2>
          <p>
            {siteConfig.brandName} is a free car insurance organizer and reminder service. We provide plain-English
            education about car insurance, reminders for dates you choose to save (such as your policy renewal month,
            insurance ID card expiration and vehicle registration renewal), and general after-accident checklists.
          </p>
          <p>
            The service is education and reminders only. It is not insurance, and it is not insurance or legal advice. Our
            content is general and may not fit your situation or your state. Always check the details with your own insurer.
          </p>

          <h2>3. Disclaimer</h2>
          <p>{siteConfig.disclaimer}</p>

          <h2>4. Subscriber Login and your account</h2>
          <ul>
            <li>Your Subscriber Login is provided when you subscribe. Keep it private.</li>
            <li>Give us accurate information when you create your account and keep it up to date.</li>
            <li>You are responsible for activity under your account.</li>
            <li>
              Do not misuse the service, attempt to access other people&apos;s accounts, or interfere with how the site
              works.
            </li>
            <li>
              We may suspend or close an account that breaks these terms. You can ask us to close your account at any time
              at <a href={siteConfig.supportEmailHref}>{siteConfig.supportEmail}</a>.
            </li>
          </ul>

          <h2>5. SMS Terms</h2>
          <h3>Program description</h3>
          <p>
            {siteConfig.programName} sends account notifications (renewal, ID card and registration reminders you set,
            account updates and verification codes) and, if you opt in to them, promotional messages (car insurance
            education tips and new guides). See our <Link href="/sms-policy">SMS Policy</Link> for full details.
          </p>
          <h3>Opt-in</h3>
          <p>
            You opt in by providing your mobile number on our <Link href="/signup">sign-up page</Link> and checking the box
            for the kind of texts you want. Both text boxes are optional and unchecked by default. Consent to receive text
            messages is not a condition of purchase.
          </p>
          <h3>Message frequency and rates</h3>
          <p>Message frequency varies. Msg &amp; data rates may apply.</p>
          <h3>HELP, STOP and START</h3>
          <p>
            Reply HELP for help. Reply STOP to opt out at any time. Reply START to resubscribe. You can also email{' '}
            <a href={siteConfig.supportEmailHref}>{siteConfig.supportEmail}</a>.
          </p>
          <h3>Sample messages</h3>
          <SampleMessages />
          <h3>Carrier liability</h3>
          <p>Carriers are not liable for delayed or undelivered messages.</p>
          <h3>Mobile information</h3>
          <p>{siteConfig.noSharingSentence}</p>
          <p>{siteConfig.textsNeverLine}</p>

          <h2>6. Content and intellectual property</h2>
          <p>
            The site, its guides and its design belong to {siteConfig.legalEntity} or its licensors. You may use them for
            your own personal, non-commercial use. You may not copy, resell or republish them without our written
            permission.
          </p>

          <h2>7. Limitation of liability</h2>
          <p>
            The service and its content are provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; We cannot
            promise that reminders or texts will be sent, delivered or received on time, so please do not rely on them as
            your only way to track your policy, ID card or registration dates. To the fullest extent allowed by law,{' '}
            {siteConfig.legalEntity} is not liable for any indirect, incidental, special or consequential damages, or for
            any coverage, claim or renewal decision you make based on our content. Some states do not allow certain
            limits, so parts of this section may not apply to you.
          </p>

          <h2>8. Changes to these terms</h2>
          <p>
            We may update these terms from time to time. The &ldquo;Last updated&rdquo; date above shows when they last
            changed. Continuing to use the service after an update means you accept the new terms.
          </p>

          <h2>9. Governing law</h2>
          <p>
            These terms are governed by the laws of the State of California, without regard to its conflict-of-law rules.
          </p>

          <h2>10. Contact us</h2>
          <CompanyContact />
          <p style={{ marginTop: '0.75rem' }}>{siteConfig.hours}</p>
        </div>
      </section>
    </SiteShell>
  );
}
