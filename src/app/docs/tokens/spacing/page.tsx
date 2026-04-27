import Link from "next/link";

export const metadata = { title: "Spacing – Design System" };

const spacingScale = [
  { name: "space-1",  value: "0.25rem", px: "4px",   token: "--space-1" },
  { name: "space-2",  value: "0.5rem",  px: "8px",   token: "--space-2" },
  { name: "space-3",  value: "0.75rem", px: "12px",  token: "--space-3" },
  { name: "space-4",  value: "1rem",    px: "16px",  token: "--space-4" },
  { name: "space-6",  value: "1.5rem",  px: "24px",  token: "--space-6" },
  { name: "space-8",  value: "2rem",    px: "32px",  token: "--space-8" },
  { name: "space-12", value: "3rem",    px: "48px",  token: "--space-12" },
  { name: "space-16", value: "4rem",    px: "64px",  token: "--space-16" },
];

export default function SpacingPage() {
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
          Design Tokens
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
          Spacing
        </h1>
        <p style={{ fontSize: "1.0625rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
          A consistent spacing scale keeps layouts predictable. Use the named tokens
          rather than raw values to make future changes easier.
        </p>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-default)", marginBottom: "2.5rem" }} />

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          Scale
        </h2>
        <div
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "100px 80px 60px 1fr auto",
              padding: "0.625rem 1rem",
              background: "var(--bg-subtle)",
              borderBottom: "1px solid var(--border-default)",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              gap: "1rem",
            }}
          >
            <span>Token</span>
            <span>Value</span>
            <span>px</span>
            <span>Visual</span>
            <span></span>
          </div>
          {spacingScale.map((s) => (
            <div
              key={s.name}
              style={{
                display: "grid",
                gridTemplateColumns: "100px 80px 60px 1fr auto",
                alignItems: "center",
                padding: "0.75rem 1rem",
                borderBottom: "1px solid var(--border-default)",
                gap: "1rem",
              }}
            >
              <code style={{ fontSize: "0.8125rem", color: "var(--color-primary-700)" }}>
                {s.token}
              </code>
              <code style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>{s.value}</code>
              <code style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>{s.px}</code>
              <div style={{ display: "flex", alignItems: "center" }}>
                <div
                  style={{
                    height: "12px",
                    width: s.value,
                    background: "var(--color-primary-400)",
                    borderRadius: "2px",
                    maxWidth: "100%",
                  }}
                />
              </div>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}></span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          Usage guidelines
        </h2>
        <ul style={{ paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {[
            "Use space-1 and space-2 for tight internal component spacing (e.g. icon-to-label gaps).",
            "Use space-3 and space-4 for standard padding inside components like buttons and inputs.",
            "Use space-6 and space-8 for spacing between sections within a page.",
            "Use space-12 and space-16 for large layout gaps between major sections.",
            "Always reference tokens, not raw pixel or rem values, in component styles.",
          ].map((tip) => (
            <li key={tip} style={{ fontSize: "0.9375rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              {tip}
            </li>
          ))}
        </ul>
      </section>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Link
          href="/docs/tokens/shadows"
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
          Shadows
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
