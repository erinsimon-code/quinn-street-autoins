import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

type Props = {
  smsTransactional: boolean;
  smsPromotional: boolean;
  termsAccepted: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const boxStyle = { background: '#ffffff', border: '1px solid #e2e8f0' };
const labelColor = { color: '#0f172a' };

// Links open in the same tab (no target attribute).
function TermsPrivacyLinks() {
  return (
    <>
      <Link href="/terms" className="link-navy">Terms of Service</Link> and{' '}
      <Link href="/privacy" className="link-navy">Privacy Policy</Link>.
    </>
  );
}

// Checkboxes A and B are optional and UNCHECKED by default; C is required.
export default function ConsentFields({ smsTransactional, smsPromotional, termsAccepted, onChange }: Props) {
  return (
    <>
      <div className="space-y-3">
        <div className="rounded-xl p-4" style={boxStyle}>
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="smsTransactional"
              name="smsTransactional"
              className="check-box"
              checked={smsTransactional}
              onChange={onChange}
            />
            <label htmlFor="smsTransactional" className="text-sm lh-body" style={labelColor}>
              <strong>{siteConfig.consent.transactionalLabel}:</strong> {siteConfig.consent.transactionalText}{' '}
              <TermsPrivacyLinks />
            </label>
          </div>
        </div>

        <div className="rounded-xl p-4" style={boxStyle}>
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="smsPromotional"
              name="smsPromotional"
              className="check-box"
              checked={smsPromotional}
              onChange={onChange}
            />
            <label htmlFor="smsPromotional" className="text-sm lh-body" style={labelColor}>
              <strong>{siteConfig.consent.promotionalLabel}:</strong> {siteConfig.consent.promotionalText}{' '}
              <TermsPrivacyLinks />
            </label>
          </div>
        </div>
      </div>

      <div className="rounded-xl p-4" style={boxStyle}>
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="termsAccepted"
            name="termsAccepted"
            className="check-box"
            required
            checked={termsAccepted}
            onChange={onChange}
          />
          <label htmlFor="termsAccepted" className="text-sm lh-body" style={labelColor}>
            I agree to the <Link href="/terms" className="link-navy">Terms of Service</Link> and{' '}
            <Link href="/privacy" className="link-navy">Privacy Policy</Link>.
          </label>
        </div>
      </div>
    </>
  );
}
