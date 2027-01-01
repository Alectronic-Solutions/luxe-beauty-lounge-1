import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHeader photo="nails" title="That one isn’t on the menu" subtitle="That page has moved or never existed.">
          <p className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
            <Link href="/" className="underline decoration-rose-gold underline-offset-4">Home page</Link>
            <Link href="/services" className="underline decoration-rose-gold underline-offset-4">All six services</Link>
          </p>
        </PageHeader>
      </main>
      <Footer />
    </>
  );
}
