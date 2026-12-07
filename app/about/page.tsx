import type { Metadata } from "next";
import { AboutView } from "@/components/about-view";

export const metadata: Metadata = {
  title: "关于 · About",
  description:
    "Siri 的个人介绍、专业方向与真实能力边界。Profile, focus and the honest edges of my capability.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutView />;
}
