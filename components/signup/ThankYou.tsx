import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

// On-page thank-you shown in place of the form. Front-end only.
export default function ThankYou() {
  return (
    <div className="text-center py-4" role="status">
      <h2 className="text-2xl font-bold mb-3">Request received.</h2>
      <p className="text-base lh-body mb-6" style={{ color: '#0f172a' }}>
        Thanks for signing up with {siteConfig.brandName}.
      </p>
      <Link href="/" className="btn-primary inline-flex px-8 py-4 text-base">Back to home</Link>
    </div>
  );
}
