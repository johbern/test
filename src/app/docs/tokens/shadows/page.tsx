import Link from "next/link";

export const metadata = { title: "Shadows – Design System" };

const shadows = [
  {
    name: "sm",
    token: "--shadow-sm",
    value: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    usage: "Subtle lift for cards, inputs, and small surfaces.",
  },
  {
    name: "md",
    token: "--shadow-md",
    value: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    usage: "Standard elevation for dropdowns and popovers.",
  },
  {
    name: "lg",
    token: "--shadow-lg",
    value: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    usage: "High elevation for modals and dialogs.",
  },
];

export default function ShadowsPage() {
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
          Shadows
        </h1>
        <p style={{ fontSize: "1.0625rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
          Shadows communicate elevation and help users understand spatial hierarchy.
          Use the lowest elevation that serves the purpose.
        </p>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-default)", marginBottom: "2.5rem" }} />

      <section style={{ marginBottom: "2.5rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {shadows.map((s) => (
            <div
              key={s.name}
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: "1.5rem",
                alignItems: "start",
              }}
            >
              <div
                style={{
                  height: "80px",
                  background: "var(--bg-surface)",
                  borderRadius: "var(--radius-xl)",
                  boxShadow: s.value,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{s.name}</span>
              </div>
              <div>
                <code
                  style={{
                    display: "inline-block",
                    background: "var(--color-primary-50)",
                    color: "var(--color-primary-700)",
                    padding: "0.125rem 0.5rem",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "0.875rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  {s.token}
                </code>
                <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", margin: "0 0 0.375rem" }}>
                  {s.usage}
                </p>
                <code style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>{s.value}</code>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Link
          href="/docs/tokens/border-radius"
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
          Border Radius
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
