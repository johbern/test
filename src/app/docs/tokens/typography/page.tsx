import Link from "next/link";

export const metadata = { title: "Typography – Design System" };

const typeScale = [
  { name: "xs",   size: "0.75rem",   lineHeight: "1rem",    usage: "Labels, captions, helper text" },
  { name: "sm",   size: "0.875rem",  lineHeight: "1.25rem", usage: "Secondary body text, metadata" },
  { name: "base", size: "1rem",      lineHeight: "1.5rem",  usage: "Primary body copy" },
  { name: "lg",   size: "1.125rem",  lineHeight: "1.75rem", usage: "Lead paragraphs, large body" },
  { name: "xl",   size: "1.25rem",   lineHeight: "1.75rem", usage: "Small headings, section titles" },
  { name: "2xl",  size: "1.5rem",    lineHeight: "2rem",    usage: "Card titles, dialog headings" },
  { name: "3xl",  size: "1.875rem",  lineHeight: "2.25rem", usage: "Page headings" },
  { name: "4xl",  size: "2.25rem",   lineHeight: "2.5rem",  usage: "Hero headings" },
  { name: "5xl",  size: "3rem",      lineHeight: "1",       usage: "Display / marketing" },
];

const fontWeights = [
  { name: "Regular", value: "400", css: "font-weight: 400" },
  { name: "Medium",  value: "500", css: "font-weight: 500" },
  { name: "Semibold",value: "600", css: "font-weight: 600" },
  { name: "Bold",    value: "700", css: "font-weight: 700" },
  { name: "Extrabold",value: "800", css: "font-weight: 800" },
];

export default function TypographyPage() {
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
          Typography
        </h1>
        <p style={{ fontSize: "1.0625rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
          Our type system uses <strong>Inter</strong> as the primary sans-serif typeface and
          a monospace stack for code. The scale follows a modular ratio designed for
          readability across screen sizes.
        </p>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-default)", marginBottom: "2.5rem" }} />

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          Typefaces
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {[
            {
              label: "Sans-serif",
              token: "--font-sans",
              value: "Inter, system-ui, -apple-system, sans-serif",
              sample: "The quick brown fox jumps",
              mono: false,
            },
            {
              label: "Monospace",
              token: "--font-mono",
              value: "JetBrains Mono, Fira Code, monospace",
              sample: "const x = fn(a, b);",
              mono: true,
            },
          ].map((f) => (
            <div
              key={f.label}
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-xl)",
                padding: "1.25rem",
              }}
            >
              <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "0.5rem" }}>
                {f.label}
              </div>
              <div style={{ fontSize: "1.375rem", fontFamily: f.mono ? "var(--font-mono)" : undefined, marginBottom: "0.75rem", color: "var(--text-primary)" }}>
                {f.sample}
              </div>
              <code style={{ fontSize: "0.75rem", color: "var(--color-primary-700)", background: "var(--color-primary-50)", padding: "0.125rem 0.5rem", borderRadius: "var(--radius-sm)", display: "block", marginBottom: "0.25rem" }}>
                {f.token}
              </code>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{f.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          Type scale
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
              gridTemplateColumns: "60px 80px 80px 1fr 1fr",
              padding: "0.625rem 1rem",
              background: "var(--bg-subtle)",
              borderBottom: "1px solid var(--border-default)",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            <span>Size</span>
            <span>Value</span>
            <span>Line-height</span>
            <span>Preview</span>
            <span>Usage</span>
          </div>
          {typeScale.map((t) => (
            <div
              key={t.name}
              style={{
                display: "grid",
                gridTemplateColumns: "60px 80px 80px 1fr 1fr",
                alignItems: "center",
                padding: "0.625rem 1rem",
                borderBottom: "1px solid var(--border-default)",
                gap: "0.5rem",
              }}
            >
              <code style={{ fontSize: "0.8125rem", color: "var(--color-primary-700)" }}>{t.name}</code>
              <code style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>{t.size}</code>
              <code style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>{t.lineHeight}</code>
              <span style={{ fontSize: t.size, lineHeight: t.lineHeight, color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                Aa
              </span>
              <span style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>{t.usage}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          Font weights
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {fontWeights.map((w) => (
            <div
              key={w.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1.5rem",
                padding: "0.75rem 1rem",
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-lg)",
              }}
            >
              <span style={{ fontWeight: parseInt(w.value), fontSize: "1.125rem", color: "var(--text-primary)", minWidth: "180px" }}>
                {w.name}
              </span>
              <code style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>{w.value}</code>
              <code style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>{w.css}</code>
            </div>
          ))}
        </div>
      </section>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Link
          href="/docs/tokens/spacing"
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
          Spacing
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
