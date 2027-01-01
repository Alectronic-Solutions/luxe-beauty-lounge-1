import type { Metadata } from "next";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "How the Luxe Beauty Lounge website works with keyboards, screen readers and zoom, and who to tell when it does not.",
  alternates: { canonical: canonical("/accessibility/") },
};

export default function AccessibilityLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
