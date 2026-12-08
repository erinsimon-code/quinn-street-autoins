'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CircleCheckBig } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  const len = digits.length;
  if (len === 0) return '';
  if (len < 4) return `(${digits}`;
  if (len < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function digitsOf(value: string): string {
  return value.replace(/\D/g, '');
}

// Accept an absolute http(s) URL or a same-site path. Anything else (javascript:,
// protocol-relative //host, etc.) is rejected.
function parseDestination(raw: string | null): URL | null {
  if (!raw) return null;
  try {
    if (raw.startsWith('/') && !raw.startsWith('//')) {
      return new URL(raw, window.location.origin);
    }
    const url = new URL(raw);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url : null;
  } catch {
    return null;
  }
}

// Build the redirect target: keep every query param except `destination` and the
// phone number (which is dropped and never forwarded).
function buildRedirect(destination: URL, params: URLSearchParams): string {
  const target = new URL(destination.toString());
  params.forEach((value, key) => {
    if (key === 'destination' || key === 'phone') return;
    target.searchParams.append(key, value);
  });
  return target.toString();
}

export default function VerifyFlow() {
  const searchParams = useSearchParams();
  const rawDestination = searchParams.get('destination');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [destinationError, setDestinationError] = useState(
    rawDestination ? '' : 'This page needs a destination to continue. Please return to where you started.'
  );
  const [submitting, setSubmitting] = useState(false);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhone(e.target.value));
    if (phoneError) setPhoneError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Missing or invalid destination: show an error and do not redirect.
    const destination = parseDestination(rawDestination);
    if (!destination) {
      setDestinationError(
        rawDestination
          ? 'The destination link is not valid. Please return to where you started.'
          : 'This page needs a destination to continue. Please return to where you started.'
      );
      return;
    }
    setDestinationError('');

    const digits = digitsOf(phone);
    if (digits.length === 0) {
      setPhoneError('Enter your mobile number.');
      return;
    }
    if (digits.length !== 10) {
      setPhoneError('Enter a valid 10-digit mobile number.');
      return;
    }
    setPhoneError('');
    setSubmitting(true);

    // The phone number is dropped here: it is not stored and not added to the URL.
    window.location.assign(buildRedirect(destination, searchParams));
  };

  const inputClass = `w-full bg-[#f7f9fc] border-2 ${phoneError ? 'border-red-400' : 'border-[#e2e8f0]'} rounded-lg px-4 py-4 text-lg sm:text-xl font-bold text-[#0f172a] tracking-wider text-center h-16 focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/30 transition-colors`;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8" style={{ background: '#f7f9fc' }}>
      <div className="verify-card w-full max-w-xl bg-white rounded-2xl shadow-xl p-4 sm:p-6 md:p-8">
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#1e3a5f' }}>
          <CircleCheckBig width={48} height={48} color="#fdba74" aria-hidden="true" />
        </div>

        <h2 className="text-2xl font-bold text-center mb-6">Validate your number.</h2>

        {destinationError && (
          <p role="alert" className="text-sm text-center mb-4 font-medium" style={{ color: '#b91c1c' }}>
            {destinationError}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <input
            type="tel"
            placeholder="Enter phone number"
            aria-label="Mobile phone number"
            autoComplete="tel"
            inputMode="numeric"
            value={phone}
            onChange={handlePhoneChange}
            className={inputClass}
          />
          {phoneError && (
            <p role="alert" className="text-sm text-center mt-2 font-medium" style={{ color: '#b91c1c' }}>
              {phoneError}
            </p>
          )}

          <p className="text-xs lh-body mt-3" style={{ color: '#475569' }}>
            By entering your number, you agree to receive text messages from {siteConfig.brandName}. Msg frequency varies.
            Msg &amp; data rates may apply. Reply HELP for help. Reply STOP to opt out. Consent is not a condition of
            purchase. See our{' '}
            <Link href="/terms" className="link-navy">Terms of Service</Link> and{' '}
            <Link href="/privacy" className="link-navy">Privacy Policy</Link>.
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full mt-5 h-[60px] rounded-lg text-lg"
          >
            Verify Number
          </button>
        </form>

        <div className="mt-6 pt-4 border-t text-center" style={{ borderColor: '#e2e8f0' }}>
          <p className="text-xs" style={{ color: '#475569' }}>Secured by {siteConfig.brandName}</p>
        </div>
      </div>
    </div>
  );
}
