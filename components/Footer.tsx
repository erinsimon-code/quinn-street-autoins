import Link from 'next/link';
import { siteConfig, FOOTER_GROUPS } from '@/lib/siteConfig';

export default function Footer() {
  return (
    <footer className="on-navy text-white py-14" style={{ background: '#1e3a5f' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-10">
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: '#fdba74' }}>
                {group.title}
              </h4>
              <ul className="space-y-2 text-sm">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: '#fdba74' }}>
              {siteConfig.legalEntity}
            </h4>
            <address className="not-italic text-sm lh-body space-y-2 text-white">
              <p>
                {siteConfig.addressLine1}
                <br />
                {siteConfig.addressLine2}
                <br />
                {siteConfig.addressCountry}
              </p>
              <p>
                <a href={siteConfig.supportPhoneTel} className="text-white underline">
                  {siteConfig.supportPhone}
                </a>
              </p>
              <p>
                <a href={siteConfig.supportEmailHref} className="text-white underline">
                  {siteConfig.supportEmail}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="border-t pt-8" style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
          <p className="text-sm lh-body text-white mb-4">{siteConfig.positioning}</p>
          <p className="text-xs lh-body mb-6" style={{ color: '#e2e8f0' }}>
            {siteConfig.disclaimer}
          </p>
          <p className="text-sm text-white">
            &copy; {new Date().getFullYear()} {siteConfig.legalEntity}. {siteConfig.brandName} is a brand of{' '}
            {siteConfig.legalEntity}.
          </p>
        </div>
      </div>
    </footer>
  );
}
