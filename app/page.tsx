import type { Metadata } from "next";
import { HomeView } from "@/components/home-view";

export const metadata: Metadata = {
  title: "Siri — Field Notes",
  description:
    "Siri 的双语个人作品集：跨学科的学习记录、真实经历与联系入口。A bilingual portfolio of field notes and verified experience.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomeView />;
}
