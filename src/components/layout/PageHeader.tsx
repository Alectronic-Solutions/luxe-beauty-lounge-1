import { VisitPhoto, type VisitPhotoName } from "@/components/ui/VisitPhoto";

interface PageHeaderProps {
  title: React.ReactNode;
  subtitle?: string;
  children?: React.ReactNode;
  /** Show this treatment photo beside the title. */
  photo?: VisitPhotoName;
}

export function PageHeader({ title, subtitle, children, photo }: PageHeaderProps) {
  return (
    <section className="bg-blush" style={{ paddingTop: "var(--nav-h)" }}>
      <div className={photo ? "grid lg:min-h-[30rem] lg:grid-cols-[1.25fr_1fr]" : ""}>
      <div className={`flex flex-col justify-center py-12 lg:py-20 ${photo ? "px-[clamp(1.5rem,6vw,4.5rem)] lg:pl-[max(4.5rem,calc((100vw-1280px)/2+4.5rem))] lg:pr-12" : "container-luxury"}`}>
        <h1 className="max-w-4xl text-balance font-display text-[clamp(2.5rem,5.5vw,5rem)] text-plum">{title}</h1>
        {subtitle && <p className="mt-5 max-w-xl text-lg leading-relaxed text-plum">{subtitle}</p>}
        {children && <div className="mt-8 text-plum">{children}</div>}
      </div>
      {photo && <VisitPhoto show={photo} className="h-72 sm:h-80 lg:h-auto" />}
      </div>
    </section>
  );
}
