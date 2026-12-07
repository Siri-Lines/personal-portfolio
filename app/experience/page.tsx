import type { Metadata } from "next";
import { ExperienceView } from "@/components/experience-view";

export const metadata: Metadata = {
  title: "经历 · Experience",
  description: "真实的教育、实践与团队经历。Verified education, practice and team experience.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return <ExperienceView />;
}
