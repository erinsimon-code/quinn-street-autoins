import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import SampleMessages from '@/components/legal/SampleMessages';
import CompanyContact from '@/components/legal/Contact';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.brandName}`,
  description: `How ${siteConfig.brandName}, a brand of ${siteConfig.legalEntity}, collects, uses and protects your information.`,
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <PageHero title="Privacy Policy" subtitle={`Last updated: ${siteConfig.lastUpdated}`} />

      <section className="px-4 sm:px-6 py-12">
        <div className="max-w-3xl mx-auto legal">
          <p>
            {siteConfig.brandName} ({siteConfig.websiteUrl}) is a brand of {siteConfig.legalEntity}, {siteConfig.address}.
            This policy explains what we collect, how we use it and the choices you have. See also our{' '}
            <Link href="/terms">Terms of Service</Link> and <Link href="/sms-policy">SMS Policy</Link>.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>Your name and email address</li>
            <li>Your mobile number, if you choose to give it (optional)</li>
            <li>
              The reminder months you choose to save: policy renewal month, insurance ID card expiration month and
              vehicle registration month (optional)
            </li>
            <li>Records of your SMS consent, such as which boxes you checked and when</li>
            <li>Messages you send us through the contact form or by email</li>
          </ul>
          <p>
            We do <strong>not</strong> collect VINs, policy numbers, dates of birth or Social Security numbers.
          </p>

          <h2>How we use it</h2>
          <ul>
            <li>To send the reminders and texts you chose</li>
            <li>To run your account and provide account support</li>
            <li>To respond to your messages</li>
            <li>To keep the service secure and working properly</li>
          </ul>

          <h2>Sharing</h2>
          <p>
            We share information only with service providers who help us run the service, such as hosting and message
            delivery, and only as needed for that purpose. We never sell or share your information with insurers, agents,
            lead buyers or data brokers. We may also disclose information if the law requires it.
          </p>
          <p>{siteConfig.noSharingSentence}</p>
          <p>{siteConfig.mobileSharingSentence}</p>

          <h2>Text messages (SMS)</h2>
          <p>
            If you opt in, we send the text messages described in our <Link href="/sms-policy">SMS Policy</Link>. Both text
            boxes on the sign-up page are optional and unchecked by default. Message frequency varies. Msg &amp; data
            rates may apply. Consent to receive text messages is not a condition of purchase.
          </p>
          <h3>Sample messages</h3>
          <SampleMessages />
          <h3>Opting out</h3>
          <p>
            Reply <strong>STOP</strong> to any text to opt out. Reply HELP for help, or START to resubscribe. You can also
            email <a href={siteConfig.supportEmailHref}>{siteConfig.supportEmail}</a>.
          </p>
          <p>{siteConfig.textsNeverLine}</p>

          <h2>Cookies</h2>
          <p>
            We use essential cookies only, which the site needs in order to work. We do not use advertising or analytics
            cookies and we do not use tracking tags.
          </p>

          <h2>Your California privacy rights</h2>
          <p>
            If you live in California, you have the right to know what personal information we collect and how we use it,
            to ask us to delete it, to correct it, and to not be treated differently for using these rights. We do not
            sell personal information and we do not share it for cross-context behavioral advertising. To make a request,
            email <a href={siteConfig.supportEmailHref}>{siteConfig.supportEmail}</a>. We may need to confirm your identity
            before we act on a request.
          </p>

          <h2>Data deletion requests</h2>
          <p>
            To ask us to delete your information, email <a href={siteConfig.supportEmailHref}>{siteConfig.supportEmail}</a>{' '}
            from the address on your account. {siteConfig.hours}
          </p>

          <h2>Security and retention</h2>
          <p>
            We use reasonable safeguards to protect your information. We keep it only as long as we need it to run your
            account and meet our legal obligations.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this policy from time to time. The date at the top of this page shows when it last changed.
          </p>

          <h2>Contact us</h2>
          <CompanyContact />
        </div>
      </section>
    </SiteShell>
  );
}
