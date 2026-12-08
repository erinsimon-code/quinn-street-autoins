'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import SiteShell from '@/components/SiteShell';
import { siteConfig } from '@/lib/siteConfig';

export default function LoginPage() {
  const [showPw, setShowPw] = useState(false);
  const [showNotice, setShowNotice] = useState(false);

  // Front-end only: inputs are uncontrolled, never stored, logged or sent anywhere.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setShowPw(false);
    setShowNotice(true);
  };

  return (
    <SiteShell>
      <div className="flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-2xl p-8 sm:p-10" style={{ background: '#ffffff', border: '1px solid #e2e8f0' }}>
          <h1 className="text-2xl font-bold mb-1 text-center">Subscriber Login</h1>
          <p className="text-sm mb-8 text-center" style={{ color: '#475569' }}>
            Sign in to your {siteConfig.brandName} account.
          </p>

          <form className="space-y-5" onSubmit={handleSubmit} autoComplete="off">
            <div>
              <label htmlFor="login-subscriber" className="field-label">Subscriber Login</label>
              <input id="login-subscriber" type="text" name="subscriberLogin" autoComplete="off" className="field-input" />
            </div>

            <div>
              <label htmlFor="login-password" className="field-label">Password</label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPw ? 'text' : 'password'}
                  name="password"
                  autoComplete="off"
                  className="field-input"
                  style={{ paddingRight: '44px' }}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: '#475569' }}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPw(!showPw)}
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-4 text-base">Sign in</button>

            {showNotice && (
              <p
                role="status"
                className="px-4 py-3 rounded-xl text-sm lh-body"
                style={{ background: '#f7f9fc', border: '1px solid #e2e8f0', borderLeft: '4px solid #1e3a5f', color: '#0f172a' }}
              >
                Your reminder dashboard opens once your subscription is active. New here?{' '}
                <Link href="/signup" className="link-navy">Create your account</Link>.
              </p>
            )}
          </form>
        </div>
      </div>
    </SiteShell>
  );
}
