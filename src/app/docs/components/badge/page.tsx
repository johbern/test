import Link from "next/link";

export const metadata = { title: "Badge – Design System" };

const variants = [
  { label: "Default",  bg: "var(--color-neutral-100)", color: "var(--color-neutral-700)", border: "1px solid var(--color-neutral-200)" },
  { label: "Primary",  bg: "var(--color-primary-100)", color: "var(--color-primary-800)", border: "1px solid var(--color-primary-200)" },
  { label: "Success",  bg: "#dcfce7", color: "#166534", border: "1px solid #bbf7d0" },
  { label: "Warning",  bg: "#fef9c3", color: "#854d0e", border: "1px solid #fef08a" },
  { label: "Error",    bg: "#fee2e2", color: "#991b1b", border: "1px solid #fecaca" },
];

export default function BadgePage() {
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
          Components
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
          Badge
        </h1>
        <p style={{ fontSize: "1.0625rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
          Badges label and categorise content. They are non-interactive and should
          be used sparingly to avoid visual noise.
        </p>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-default)", marginBottom: "2.5rem" }} />

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          Variants
        </h2>
        <div
          style={{
            background: "var(--bg-subtle)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xl)",
            padding: "2rem",
            display: "flex",
            gap: "0.75rem",
            flexWrap: "wrap",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          {variants.map((v) => (
            <span
              key={v.label}
              style={{
                background: v.bg,
                color: v.color,
                border: v.border,
                borderRadius: "var(--radius-full)",
                padding: "0.25rem 0.625rem",
                fontSize: "0.8125rem",
                fontWeight: 500,
                display: "inline-flex",
                alignItems: "center",
                gap: "0.3125rem",
              }}
            >
              {v.label}
            </span>
          ))}
        </div>
        <pre>{`<Badge variant="default">Default</Badge>
<Badge variant="primary">Primary</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>`}</pre>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          With dot indicator
        </h2>
        <div
          style={{
            background: "var(--bg-subtle)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xl)",
            padding: "2rem",
            display: "flex",
            gap: "0.75rem",
            flexWrap: "wrap",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          {[
            { label: "Active",   dot: "#22c55e", bg: "#dcfce7", color: "#166534", border: "1px solid #bbf7d0" },
            { label: "Pending",  dot: "#f59e0b", bg: "#fef9c3", color: "#854d0e", border: "1px solid #fef08a" },
            { label: "Archived", dot: "#94a3b8", bg: "var(--color-neutral-100)", color: "var(--color-neutral-600)", border: "1px solid var(--color-neutral-200)" },
          ].map((v) => (
            <span
              key={v.label}
              style={{
                background: v.bg,
                color: v.color,
                border: v.border,
                borderRadius: "var(--radius-full)",
                padding: "0.25rem 0.625rem",
                fontSize: "0.8125rem",
                fontWeight: 500,
                display: "inline-flex",
                alignItems: "center",
                gap: "0.375rem",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: v.dot,
                  display: "inline-block",
                }}
              />
              {v.label}
            </span>
          ))}
        </div>
        <pre>{`<Badge variant="success" dot>Active</Badge>
<Badge variant="warning" dot>Pending</Badge>
<Badge variant="default" dot>Archived</Badge>`}</pre>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          Usage guidelines
        </h2>
        <ul style={{ paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {[
            "Use badges to communicate status, category, or a count — not for interactive actions.",
            "Limit badges per page; too many competing labels create visual noise.",
            "Prefer semantic colour variants (success/warning/error) for status information.",
            "Keep badge text short — ideally one or two words.",
          ].map((tip) => (
            <li key={tip} style={{ fontSize: "0.9375rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              {tip}
            </li>
          ))}
        </ul>
      </section>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Link
          href="/docs/components/card"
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
          Card
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
