"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, toggleLang } = useLanguage();
  const next = lang === "en" ? "中文" : "EN";

  return (
    <button
      type="button"
      className={["glass-button language-toggle", className].filter(Boolean).join(" ")}
      onClick={toggleLang}
      aria-label={lang === "en" ? "Switch to Chinese" : "切换到英文"}
    >
      {next}
    </button>
  );
}

