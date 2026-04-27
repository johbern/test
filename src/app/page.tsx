import Link from "next/link";

const features = [
  {
    title: "Design Tokens",
    description:
      "Colors, typography, spacing, and shadows defined as reusable variables.",
    href: "/docs/tokens/colors",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008z" />
      </svg>
    ),
  },
  {
    title: "Components",
    description:
      "Accessible, composable UI components ready to drop into your project.",
    href: "/docs/components/button",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6H18a2.25 2.25 0 012.25 2.25v12A2.25 2.25 0 0118 22.5H6A2.25 2.25 0 013.75 20.25V8.25A2.25 2.25 0 016 6h3.75M9.75 3.75h4.5A.75.75 0 0115 4.5v.75a.75.75 0 01-.75.75h-4.5a.75.75 0 01-.75-.75V4.5a.75.75 0 01.75-.75z" />
      </svg>
    ),
  },
  {
    title: "Guidelines",
    description:
      "Best practices for accessibility, theming, and consistent usage across products.",
    href: "/docs/getting-started",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg-page)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <header
        style={{
          borderBottom: "1px solid var(--border-default)",
          background: "var(--bg-surface)",
          padding: "0 2rem",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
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
              <path
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>
          <span
            style={{
              fontWeight: 700,
              fontSize: "0.9375rem",
              letterSpacing: "-0.01em",
              color: "var(--text-primary)",
            }}
          >
            Design System
          </span>
        </div>
        <nav style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
          <Link
            href="/docs"
            style={{
              fontSize: "0.875rem",
              color: "var(--text-secondary)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Docs
          </Link>
          <Link
            href="/docs/components/button"
            style={{
              fontSize: "0.875rem",
              color: "var(--text-secondary)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Components
          </Link>
          <Link
            href="/docs/tokens/colors"
            style={{
              fontSize: "0.875rem",
              color: "var(--text-secondary)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Tokens
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "6rem 2rem 4rem",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.375rem",
            background: "var(--color-primary-50)",
            color: "var(--color-primary-700)",
            border: "1px solid var(--color-primary-200)",
            borderRadius: "var(--radius-full)",
            padding: "0.25rem 0.75rem",
            fontSize: "0.8125rem",
            fontWeight: 500,
            marginBottom: "1.5rem",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--color-primary-500)",
              display: "inline-block",
            }}
          />
          Version 1.0
        </div>

        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.25rem)",
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
            color: "var(--text-primary)",
            maxWidth: "640px",
            marginBottom: "1.25rem",
          }}
        >
          Build with consistency.
          <br />
          <span style={{ color: "var(--color-primary-600)" }}>Ship with confidence.</span>
        </h1>

        <p
          style={{
            fontSize: "1.125rem",
            color: "var(--text-secondary)",
            maxWidth: "520px",
            lineHeight: 1.7,
            marginBottom: "2.5rem",
          }}
        >
          A shared design language for our products — tokens, components, and
          guidelines to keep every surface looking and feeling cohesive.
        </p>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
          <Link
            href="/docs/getting-started"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.375rem",
              background: "var(--color-primary-600)",
              color: "white",
              padding: "0.625rem 1.25rem",
              borderRadius: "var(--radius-lg)",
              fontSize: "0.9375rem",
              fontWeight: 600,
              textDecoration: "none",
              letterSpacing: "-0.01em",
            }}
          >
            Get started
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          <Link
            href="/docs/components/button"
            style={{
              display: "inline-flex",
              alignItems: "center",
              background: "var(--bg-surface)",
              color: "var(--text-primary)",
              padding: "0.625rem 1.25rem",
              borderRadius: "var(--radius-lg)",
              fontSize: "0.9375rem",
              fontWeight: 600,
              textDecoration: "none",
              border: "1px solid var(--border-default)",
              letterSpacing: "-0.01em",
            }}
          >
            Browse components
          </Link>
        </div>
      </section>

      {/* Feature cards */}
      <section
        style={{
          padding: "2rem 2rem 6rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1rem",
            maxWidth: "900px",
            width: "100%",
          }}
        >
          {features.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-xl)",
                padding: "1.5rem",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                transition: "box-shadow 0.15s",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  background: "var(--color-primary-50)",
                  color: "var(--color-primary-600)",
                  borderRadius: "var(--radius-lg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {f.icon}
              </div>
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: "0.9375rem",
                    color: "var(--text-primary)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {f.title}
                </div>
                <div style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  {f.description}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
