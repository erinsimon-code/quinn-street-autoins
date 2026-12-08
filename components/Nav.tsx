'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/Logo';
import { NAV_LINKS } from '@/lib/siteConfig';

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav" aria-label="Main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between">
        <Link href="/" aria-label="Insure My Auto Help home" onClick={() => setOpen(false)}>
          <Logo onDark />
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm font-medium text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="px-3 py-2 text-sm font-medium text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            Subscriber Login
          </Link>
          <Link href="/signup" className="btn-primary ml-2 px-5 py-2.5 text-sm">
            Create account
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X width={22} height={22} /> : <Menu width={22} height={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden px-4 pb-4" style={{ background: '#1e3a5f' }}>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-3 text-base font-medium text-white rounded-lg hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="block px-3 py-3 text-base font-medium text-white rounded-lg hover:bg-white/10"
          >
            Subscriber Login
          </Link>
          <Link
            href="/signup"
            onClick={() => setOpen(false)}
            className="btn-primary w-full mt-3 px-5 py-3 text-base"
          >
            Create account
          </Link>
        </div>
      )}
    </nav>
  );
}
