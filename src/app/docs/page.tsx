import Link from "next/link";

export const metadata = { title: "Introduction – Design System" };

export default function DocsIntroPage() {
  return (
    <div>
      <div style={{ marginBottom: "2.5rem" }}>
        <div
          style={{
            fontSize: "0.8125rem",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "var(--color-primary-600)",
            marginBottom: "0.5rem",
          }}
        >
          Overview
        </div>
        <h1
          style={{
            fontSize: "2.25rem",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            color: "var(--text-primary)",
            marginBottom: "1rem",
          }}
        >
          Introduction
        </h1>
        <p
          style={{
            fontSize: "1.0625rem",
            color: "var(--text-secondary)",
            lineHeight: 1.75,
            maxWidth: "640px",
          }}
        >
          Our design system is the single source of truth for how our products look and
          behave. It covers design tokens, reusable components, and usage guidelines
          — everything a designer or developer needs to ship consistent, accessible
          interfaces.
        </p>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-default)", marginBottom: "2.5rem" }} />

      <section style={{ marginBottom: "2.5rem" }}>
        <h2
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--text-primary)",
            marginBottom: "0.75rem",
          }}
        >
          What&apos;s inside
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem",
          }}
        >
          {[
            {
              title: "Design Tokens",
              desc: "Color palettes, spacing scales, type sizes, shadows, and radii as CSS custom properties.",
              href: "/docs/tokens/colors",
            },
            {
              title: "Components",
              desc: "Buttons, inputs, badges, cards, and more — documented with code examples and prop tables.",
              href: "/docs/components/button",
            },
            {
              title: "Getting Started",
              desc: "Installation, setup, and how to integrate the system into your project.",
              href: "/docs/getting-started",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              style={{
                display: "block",
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-xl)",
                padding: "1.25rem",
                textDecoration: "none",
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  color: "var(--color-primary-700)",
                  marginBottom: "0.375rem",
                }}
              >
                {card.title} →
              </div>
              <div
                style={{
                  fontSize: "0.875rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                {card.desc}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--text-primary)",
            marginBottom: "0.75rem",
          }}
        >
          Principles
        </h2>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          {[
            {
              title: "Accessibility first",
              desc: "All components meet WCAG 2.1 AA standards. Focus states, contrast ratios, and ARIA attributes are always considered.",
            },
            {
              title: "Composable",
              desc: "Small, focused primitives that compose into larger patterns. Avoid one-size-fits-all monoliths.",
            },
            {
              title: "Token-driven",
              desc: "Visual decisions are expressed as tokens, not hardcoded values. Theming is a first-class concern.",
            },
            {
              title: "Documentation as code",
              desc: "Components and their documentation live together. If it can't be documented, it shouldn't be in the system.",
            },
          ].map((p) => (
            <li
              key={p.title}
              style={{
                display: "flex",
                gap: "0.75rem",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: "20px",
                  height: "20px",
                  minWidth: "20px",
                  background: "var(--color-primary-100)",
                  color: "var(--color-primary-600)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: "0.125rem",
                }}
              >
                <svg width="10" height="10" fill="none" viewBox="0 0 16 16">
                  <path d="M3 8l4 4 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <span
                  style={{
                    fontWeight: 600,
                    color: "var(--text-primary)",
                    fontSize: "0.9375rem",
                  }}
                >
                  {p.title}
                </span>{" "}
                <span style={{ color: "var(--text-secondary)", fontSize: "0.9375rem" }}>
                  — {p.desc}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Link
          href="/docs/getting-started"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.375rem",
            color: "var(--color-primary-600)",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "0.9375rem",
          }}
        >
          Getting Started
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
