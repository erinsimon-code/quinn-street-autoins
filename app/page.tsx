import Link from 'next/link';
import { CalendarClock, BellRing, BookOpen, ClipboardCheck } from 'lucide-react';
import SiteShell from '@/components/SiteShell';
import { siteConfig } from '@/lib/siteConfig';

const FEATURES = [
  {
    icon: CalendarClock,
    title: 'Renewal Radar',
    desc: "Pick your renewal month and we'll remind you ahead of time, so you can review your coverage before it renews.",
  },
  {
    icon: BellRing,
    title: 'Glovebox Reminders',
    desc: 'Save the months your insurance ID card and vehicle registration expire, and get a heads-up before they do.',
  },
  {
    icon: BookOpen,
    title: 'Policy Decoder',
    desc: 'Liability, collision, comprehensive, uninsured motorist and deductibles, explained in plain English.',
  },
  {
    icon: ClipboardCheck,
    title: 'Fender-Bender Playbook',
    desc: 'A step-by-step checklist for what to do, photograph and exchange after an accident.',
  },
];

export default function HomePage() {
  return (
    <SiteShell>
      {/* HERO */}
      <section className="on-navy px-4 sm:px-6 py-20 sm:py-28 text-center" style={{ background: '#1e3a5f' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold lh-snug">
            Your digital glovebox for car insurance.
          </h1>
          <p className="mt-6 text-lg sm:text-xl lh-body max-w-2xl mx-auto text-white">
            Know your policy before you need it. Plain-English guides, reminders for the dates that are easy to miss, and
            a calm checklist for the worst day on the road.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup" className="btn-primary px-8 py-4 text-base">
              Create your account
            </Link>
            <Link href="/decoder" className="btn-outline-light px-8 py-4 text-base">
              Decode your policy
            </Link>
          </div>
          <p className="mt-10 text-sm lh-body max-w-3xl mx-auto" style={{ color: '#fdba74' }}>
            {siteConfig.positioning}
          </p>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="px-4 sm:px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What you get</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card glass-card-hover p-6 h-full">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: '#1e3a5f' }}
                >
                  <Icon width={24} height={24} color="#fdba74" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-sm lh-body" style={{ color: '#475569' }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE DON'T DO */}
      <section className="px-4 sm:px-6 pb-20">
        <div className="max-w-4xl mx-auto glass-card p-8 md:p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">What we don&apos;t do</h2>
          <p className="text-base lh-body" style={{ color: '#0f172a' }}>
            {siteConfig.whatWeDontDo}
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="on-navy px-4 sm:px-6 py-20 text-center" style={{ background: '#1e3a5f' }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 lh-snug">Get your glovebox in order.</h2>
          <Link href="/signup" className="btn-primary px-10 py-4 text-base">
            Create your account
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
