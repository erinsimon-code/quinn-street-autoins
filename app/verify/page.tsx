import { Suspense } from 'react';
import type { Metadata } from 'next';
import VerifyFlow from './VerifyFlow';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: `Verify Your Number | ${siteConfig.brandName}`,
  description: `Confirm your mobile number with ${siteConfig.brandName}.`,
  robots: { index: false, follow: false },
};

export default function VerifyPage() {
  return (
    <Suspense fallback={null}>
      <VerifyFlow />
    </Suspense>
  );
}
