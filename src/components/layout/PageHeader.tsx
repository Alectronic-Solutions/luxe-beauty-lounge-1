interface PageHeaderProps {
  title: React.ReactNode;
  subtitle?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <section className="bg-blush" style={{ paddingTop: "var(--nav-h)" }}>
      <div className="container-luxury py-12 lg:py-20">
        <h1 className="max-w-4xl text-balance font-display text-[clamp(2.5rem,5.5vw,5rem)] text-plum">{title}</h1>
        {subtitle && <p className="mt-5 max-w-xl text-lg leading-relaxed text-plum">{subtitle}</p>}
        {children && <div className="mt-8 text-plum">{children}</div>}
      </div>
    </section>
  );
}
