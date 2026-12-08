'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import DetailsFields from '@/components/signup/DetailsFields';
import TextPreview from '@/components/signup/TextPreview';
import ConsentFields from '@/components/signup/ConsentFields';
import ThankYou from '@/components/signup/ThankYou';
import { siteConfig } from '@/lib/siteConfig';

const PHONE_ERROR = 'Enter a valid mobile number to receive texts.';
const SUBSCRIBER_LOGIN_ERROR = "That Subscriber Login wasn't recognized.";

// Valid 10-digit US number (an optional country code 1 prefix is tolerated)
function isValidMobile(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

export default function SignupPage() {
  const [done, setDone] = useState(false);
  const [subscriberLogin, setSubscriberLogin] = useState('');
  const [subscriberLoginError, setSubscriberLoginError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    renewalMonth: '',
    idCardMonth: '',
    registrationMonth: '',
    smsTransactional: false,
    smsPromotional: false,
    termsAccepted: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, type, checked, value } = e.target as HTMLInputElement;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (phoneError && (name === 'phone' || name.startsWith('sms'))) setPhoneError('');
  };

  // Front-end only: nothing is sent anywhere and there is NO redirect to /verify.
  // noValidate lets the Subscriber Login show our inline error first (validated on
  // submit only); the other required fields are then checked with reportValidity().
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (subscriberLogin.trim() !== siteConfig.demoSubscriberLogin) {
      setSubscriberLoginError(SUBSCRIBER_LOGIN_ERROR);
      document.getElementById('subscriberLogin')?.focus();
      return;
    }
    setSubscriberLoginError('');

    if (!e.currentTarget.reportValidity()) return;

    const wantsTexts = formData.smsTransactional || formData.smsPromotional;
    if (wantsTexts && !isValidMobile(formData.phone)) {
      setPhoneError(PHONE_ERROR);
      document.getElementById('phone')?.focus();
      return;
    }
    if (!formData.termsAccepted) return;
    setPhoneError('');
    setDone(true);
  };

  return (
    <SiteShell>
      <section className="on-navy py-12 px-4 sm:px-6 text-center" style={{ background: '#1e3a5f' }}>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold lh-snug">Create your {siteConfig.brandName} account</h1>
          <p className="mt-3 text-base lh-body text-white">Your Subscriber Login is provided when you subscribe.</p>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-4 py-10">
        <div className="rounded-2xl p-6 sm:p-10" style={{ background: '#ffffff', border: '1px solid #e2e8f0' }}>
          {done ? (
            <ThankYou />
          ) : (
            <>
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <p className="text-sm lh-body" style={{ color: '#475569' }}>
                  Enter your Subscriber Login, your details, and choose your reminder and text preferences.
                </p>

                <div>
                  <label htmlFor="subscriberLogin" className="field-label">Subscriber Login</label>
                  <input
                    id="subscriberLogin"
                    name="subscriberLogin"
                    type="text"
                    required
                    aria-required="true"
                    placeholder="Subscriber Login"
                    value={subscriberLogin}
                    onChange={(e) => { setSubscriberLogin(e.target.value); if (subscriberLoginError) setSubscriberLoginError(''); }}
                    autoComplete="off"
                    aria-invalid={subscriberLoginError ? true : undefined}
                    aria-describedby={subscriberLoginError ? 'subscriberLoginError' : undefined}
                    className={`field-input ${subscriberLoginError ? 'has-error' : ''}`}
                  />
                  {subscriberLoginError && (
                    <p id="subscriberLoginError" role="alert" className="field-error">{subscriberLoginError}</p>
                  )}
                </div>

                <DetailsFields values={formData} phoneError={phoneError} onChange={handleChange} />
                <TextPreview />
                <ConsentFields
                  smsTransactional={formData.smsTransactional}
                  smsPromotional={formData.smsPromotional}
                  termsAccepted={formData.termsAccepted}
                  onChange={handleChange}
                />

                <button type="submit" className="btn-primary w-full py-4 text-base">Create account</button>
              </form>

              <p className="mt-8 pt-6 text-center text-sm" style={{ borderTop: '1px solid #e2e8f0', color: '#475569' }}>
                Already have an account?{' '}
                <Link href="/login" className="link-navy">Subscriber Login</Link>
              </p>
            </>
          )}
        </div>

        <div className="mt-8 space-y-3">
          <p className="text-sm lh-body font-semibold" style={{ color: '#0f172a' }}>{siteConfig.positioning}</p>
          <p className="text-xs lh-body" style={{ color: '#475569' }}>{siteConfig.disclaimer}</p>
        </div>
      </section>
    </SiteShell>
  );
}
