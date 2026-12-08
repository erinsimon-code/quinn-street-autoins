import { siteConfig } from '@/lib/siteConfig';

// Company contact block with tel: and mailto: links.
export default function CompanyContact() {
  return (
    <address className="not-italic lh-body" style={{ color: '#0f172a' }}>
      <strong>{siteConfig.legalEntity}</strong>
      <br />
      {siteConfig.addressLine1}
      <br />
      {siteConfig.addressLine2}, {siteConfig.addressCountry}
      <br />
      Phone: <a href={siteConfig.supportPhoneTel}>{siteConfig.supportPhone}</a>
      <br />
      Email: <a href={siteConfig.supportEmailHref}>{siteConfig.supportEmail}</a>
    </address>
  );
}
