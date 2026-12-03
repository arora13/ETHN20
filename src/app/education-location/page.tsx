import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { SectionView } from "@/components/section-view";
import { getSection } from "@/content/site";

const section = getSection("education-location");

export const metadata: Metadata = {
  title: section.title,
  description: section.kicker,
};

export default function Page() {
  return (
    <PageTransition>
      <SectionView section={section} />
    </PageTransition>
  );
}
