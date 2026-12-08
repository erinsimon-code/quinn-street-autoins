// Navy page header used on inner pages.
export default function PageHero({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="on-navy py-14 sm:py-16 px-4 sm:px-6 text-center" style={{ background: '#1e3a5f' }}>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold lh-snug">{title}</h1>
        {subtitle && <p className="mt-4 text-lg lh-body text-white">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}
