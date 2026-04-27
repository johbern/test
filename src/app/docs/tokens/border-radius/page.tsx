import Link from "next/link";

export const metadata = { title: "Border Radius – Design System" };

const radii = [
  { name: "sm",   token: "--radius-sm",   value: "0.25rem", px: "4px",    usage: "Chips, tags" },
  { name: "md",   token: "--radius-md",   value: "0.375rem", px: "6px",   usage: "Input fields" },
  { name: "lg",   token: "--radius-lg",   value: "0.5rem",  px: "8px",    usage: "Buttons, dropdowns" },
  { name: "xl",   token: "--radius-xl",   value: "0.75rem", px: "12px",   usage: "Cards, panels" },
  { name: "2xl",  token: "--radius-2xl",  value: "1rem",    px: "16px",   usage: "Modals, large containers" },
  { name: "full", token: "--radius-full", value: "9999px",  px: "9999px", usage: "Pill buttons, avatars" },
];

export default function BorderRadiusPage() {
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
          Border Radius
        </h1>
        <p style={{ fontSize: "1.0625rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
          Consistent corner radii give the UI a unified character. Pick the radius
          that matches the size and role of the element.
        </p>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-default)", marginBottom: "2.5rem" }} />

      <section style={{ marginBottom: "2.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem" }}>
          {radii.map((r) => (
            <div
              key={r.name}
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-xl)",
                padding: "1.25rem",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "64px",
                  background: "var(--color-primary-100)",
                  borderRadius: r.value === "9999px" ? "9999px" : r.value,
                  marginBottom: "1rem",
                  border: "2px solid var(--color-primary-300)",
                }}
              />
              <div style={{ fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.25rem", fontSize: "0.9375rem" }}>
                {r.name}
              </div>
              <code
                style={{
                  fontSize: "0.75rem",
                  color: "var(--color-primary-700)",
                  background: "var(--color-primary-50)",
                  padding: "0.125rem 0.375rem",
                  borderRadius: "var(--radius-sm)",
                  display: "block",
                  marginBottom: "0.375rem",
                }}
              >
                {r.token}
              </code>
              <div style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>
                {r.value} · {r.px}
              </div>
              <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                {r.usage}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Link
          href="/docs/components/button"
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
          Button component
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
