import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: `Fender-Bender Playbook | ${siteConfig.brandName}`,
  description: 'A step-by-step checklist for what to do, photograph and exchange after a car accident.',
};

const STEPS = [
  { title: 'Check for injuries and call 911 if needed', desc: 'Your safety and everyone else’s comes first. If anyone may be hurt, call 911 right away.' },
  { title: 'Move to safety if you can', desc: 'If the cars can be driven and it is safe, move out of traffic and turn on your hazard lights.' },
  { title: 'Take photos before moving the cars, if safe', desc: 'Photograph all vehicles, the damage, license plates, the road and any signs or signals nearby.' },
  { title: 'Exchange information with the other driver', desc: 'Share and collect name, contact details, insurance company and policy information.' },
  { title: 'Note the location, time and any witnesses', desc: 'Write down where and when it happened, and get names and contact details for anyone who saw it.' },
  { title: 'File a police report if required in your state', desc: 'Requirements differ by state and by situation. If you are unsure, you can ask the responding officer or check your state’s rules.' },
  { title: 'Call your own insurer to report the claim', desc: 'Let your insurer know what happened as soon as you can. They will explain the next steps for your policy.' },
];

const GLOVEBOX = [
  'Your current insurance ID card (paper or digital copy)',
  'Your vehicle registration',
  'A pen and a small notepad',
  'Your insurer’s claims phone number',
  'An emergency contact',
  'A phone charger',
  'A flashlight',
];

export default function PlaybookPage() {
  return (
    <SiteShell>
      <PageHero
        title="Fender-Bender Playbook"
        subtitle="A calm, step-by-step checklist for the worst day on the road. This is general information, not legal advice."
      />

      <section className="px-4 sm:px-6 py-14">
        <div className="max-w-3xl mx-auto">
          <ol className="space-y-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="glass-card p-6 flex items-start gap-5">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ background: '#1e3a5f' }}
                >
                  {i + 1}
                </div>
                <div>
                  <h2 className="text-lg font-bold mb-1">{step.title}</h2>
                  <p className="text-sm lh-body" style={{ color: '#475569' }}>
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 glass-card p-8">
            <h2 className="text-2xl font-bold mb-4">Keep in your glovebox</h2>
            <ul className="space-y-3">
              {GLOVEBOX.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span aria-hidden="true" style={{ color: '#c2410c' }}>
                    &#9633;
                  </span>
                  <span className="text-base lh-body" style={{ color: '#0f172a' }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Set your glovebox reminders</h2>
            <p className="text-base lh-body mb-6" style={{ color: '#475569' }}>
              Save the months your insurance ID card and registration expire, and get a heads-up before they do.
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
