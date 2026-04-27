"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  {
    section: "Overview",
    items: [
      { label: "Introduction", href: "/docs" },
      { label: "Getting Started", href: "/docs/getting-started" },
    ],
  },
  {
    section: "Design Tokens",
    items: [
      { label: "Colors", href: "/docs/tokens/colors" },
      { label: "Typography", href: "/docs/tokens/typography" },
      { label: "Spacing", href: "/docs/tokens/spacing" },
      { label: "Shadows", href: "/docs/tokens/shadows" },
      { label: "Border Radius", href: "/docs/tokens/border-radius" },
    ],
  },
  {
    section: "Components",
    items: [
      { label: "Button", href: "/docs/components/button" },
      { label: "Badge", href: "/docs/components/badge" },
      { label: "Card", href: "/docs/components/card" },
      { label: "Input", href: "/docs/components/input" },
      { label: "Alert", href: "/docs/components/alert" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: "260px",
        minWidth: "260px",
        borderRight: "1px solid var(--border-default)",
        background: "var(--bg-surface)",
        height: "100vh",
        position: "sticky",
        top: 0,
        overflowY: "auto",
        padding: "1.5rem 0",
      }}
    >
      <div style={{ padding: "0 1.5rem 1.5rem" }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div
              style={{
                width: "28px",
                height: "28px",
                background: "var(--color-primary-600)",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            </div>
            <span
              style={{
                fontWeight: 700,
                fontSize: "0.9375rem",
                color: "var(--text-primary)",
                letterSpacing: "-0.01em",
              }}
            >
              Design System
            </span>
          </div>
        </Link>
      </div>

      {nav.map((group) => (
        <div key={group.section} style={{ marginBottom: "0.25rem" }}>
          <div
            style={{
              padding: "0.375rem 1.5rem",
              fontSize: "0.6875rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--text-muted)",
            }}
          >
            {group.section}
          </div>
          {group.items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: "block",
                  padding: "0.375rem 1.5rem",
                  fontSize: "0.875rem",
                  textDecoration: "none",
                  borderRadius: "0 var(--radius-lg) var(--radius-lg) 0",
                  marginRight: "0.75rem",
                  color: active ? "var(--color-primary-700)" : "var(--text-secondary)",
                  background: active ? "var(--color-primary-50)" : "transparent",
                  fontWeight: active ? 500 : 400,
                  transition: "background 0.1s, color 0.1s",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      ))}
    </aside>
  );
}
