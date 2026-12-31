import { ShadeFan, type ShadeSet } from "@/components/ui/ShadeFan";

interface PageHeaderProps {
  title: React.ReactNode;
  subtitle?: string;
  children?: React.ReactNode;
  /** Lay this set of shades beside the title. */
  shades?: ShadeSet;
}

export function PageHeader({ title, subtitle, children, shades }: PageHeaderProps) {
  return (
    <section className="bg-blush" style={{ paddingTop: "var(--nav-h)" }}>
      <div className={shades ? "grid lg:min-h-[30rem] lg:grid-cols-[1.25fr_1fr]" : ""}>
      <div className={`flex flex-col justify-center py-12 lg:py-20 ${shades ? "px-6 sm:px-10 lg:pl-[max(4.5rem,calc((100vw-1280px)/2+4.5rem))] lg:pr-12" : "container-luxury"}`}>
        <h1 className="max-w-4xl text-balance font-display text-[clamp(2.5rem,5.5vw,5rem)] text-plum">{title}</h1>
        {subtitle && <p className="mt-5 max-w-xl text-lg leading-relaxed text-plum">{subtitle}</p>}
        {children && <div className="mt-8 text-plum">{children}</div>}
      </div>
      {shades && <ShadeFan set={shades} className="relative h-72 [--fit:0.46] sm:h-80 lg:h-auto lg:[--fit:0.78]" />}
      </div>
    </section>
  );
}
