"use client";

import { useEffect, useMemo, useState } from "react";

type MenuItem = {
  id: string;
  href: string;
  title: string;
  subtitle: string;
};

type ProductLink = {
  href: string;
  label: string;
};

type LandingSidebarProps = {
  items: MenuItem[];
  productLinks: ProductLink[];
};

export function LandingSidebar({ items, productLinks }: LandingSidebarProps) {
  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const [activeId, setActiveId] = useState(ids[0] ?? "");
  const [open, setOpen] = useState(false);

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
        rootMargin: "-18% 0px -42% 0px",
        threshold: [0.2, 0.45, 0.7]
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, [ids]);

  const handleNavigate = () => {
    setOpen(false);
  };

  return (
    <>
      <div className="mobile-sidebar-toggle">
        <button
          type="button"
          className="glass-button glass-button-ghost mobile-nav-button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-sidebar-panel"
        >
          导航目录
        </button>
      </div>

      <aside className={`sidebar-wrap ${open ? "sidebar-open" : ""}`}>
        <div id="mobile-sidebar-panel" className="glass-panel sidebar-panel">
          <div className="sidebar-brand">
            <img
              src="/Print_Transparent__2_.svg"
              alt="GenRoot 标志"
              className="sidebar-logo"
            />
            <div>
              <p className="sidebar-wordmark">GenRoot</p>
              <p className="label-eyebrow sidebar-heritage">HERITAGE</p>
            </div>
          </div>

          <nav className="sidebar-menu" aria-label="Landing page sections">
            {items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={handleNavigate}
                className={`sidebar-item ${activeId === item.id ? "nav-item-active" : ""}`}
              >
                <span className="sidebar-title">{item.title}</span>
                <span className="sidebar-subtitle">{item.subtitle}</span>
              </a>
            ))}
          </nav>

          <div className="sidebar-footer">
            <p className="label-eyebrow">PRODUCT ENTRY</p>
            <div className="sidebar-product-links">
              {productLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="glass-button glass-button-ghost sidebar-product-button"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
