// "What Insure My Auto Help will text you" list shown above the consent boxes.
import { siteConfig } from '@/lib/siteConfig';

export default function TextPreview() {
  return (
    <div className="rounded-xl p-5" style={{ background: '#f7f9fc', border: '1px solid #e2e8f0' }}>
      <h3 className="text-base font-bold mb-3">What {siteConfig.brandName} will text you</h3>
      <ul className="list-disc pl-5 space-y-1.5 text-sm lh-body" style={{ color: '#0f172a' }}>
        <li>Renewal reminders</li>
        <li>ID card and registration reminders</li>
        <li>Account updates</li>
        <li>Verification codes</li>
      </ul>
      <p className="mt-3 text-sm lh-body" style={{ color: '#0f172a' }}>
        And, only if you opt in to promotional texts: plain-English coverage tips and new guides.
      </p>
    </div>
  );
}
