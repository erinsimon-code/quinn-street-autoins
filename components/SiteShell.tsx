import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

// Standard page wrapper: fixed navy nav, content, footer (which carries the
// disclaimer above the copyright line).
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#f7f9fc' }}>
      <Nav />
      <main className="flex-1 pt-[72px]">{children}</main>
      <Footer />
    </div>
  );
}
