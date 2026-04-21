"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/components/LanguageProvider";

type BilingualProps = {
  zh: ReactNode;
  en: ReactNode;
  className?: string;
};

export function Bilingual({ zh, en, className }: BilingualProps) {
  const { lang } = useLanguage();
  const content = lang === "zh" ? zh : en;

  return (
    <span className={["bilingual", className].filter(Boolean).join(" ")}>{content}</span>
  );
}

