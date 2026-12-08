// Route-specific layout for /verify. This page intentionally has no
// shared site Nav or Footer — it renders standalone, matching the
// reference verification flow layout.
export default function VerifyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
