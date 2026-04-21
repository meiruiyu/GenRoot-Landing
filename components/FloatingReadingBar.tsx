"use client";

import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { LanguageToggle } from "@/components/LanguageToggle";

type ReadingItem = {
  id: string;
  href: string;
  label: ReactNode;
};

type FloatingReadingBarProps = {
  items: ReadingItem[];
  ctaHref: string;
  ctaLabel?: ReactNode;
};

export function FloatingReadingBar({ items, ctaHref, ctaLabel }: FloatingReadingBarProps) {
  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const [activeId, setActiveId] = useState(ids[0] ?? "");

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries[0]?.target?.id) {
          setActiveId(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-12% 0px -55% 0px",
        threshold: [0.2, 0.45, 0.7]
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, [ids]);

  return (
    <div className="reading-bar-wrap">
      <div className="glass-panel reading-bar">
        <div className="reading-brand">
          <img
            src="/icon.svg"
            alt="GenRoot logo"
            className="reading-logo"
          />
          <p className="reading-wordmark">GenRoot</p>
        </div>

        <div className="reading-pill-row">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`reading-pill ${item.id === activeId ? "reading-pill-active" : ""}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="reading-actions">
          <LanguageToggle className="reading-lang-toggle" />
          <a href={ctaHref} className="glass-button reading-cta">
            {ctaLabel ?? "开始记录"}
          </a>
        </div>
      </div>
    </div>
  );
}
