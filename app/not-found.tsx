"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="shell flex min-h-[78vh] flex-col justify-center pt-24">
      <div className="site-inner">
        <span className="tab">404</span>
        <h1 className="page-title mt-4">{t.projects.notFound}</h1>
        <p className="page-intro">{t.projects.notFoundText}</p>
        <Link href="/projects" className="ink-button mt-8">
          <ArrowLeft size={14} aria-hidden="true" />
          {t.common.back}
        </Link>
      </div>
    </section>
  );
}
