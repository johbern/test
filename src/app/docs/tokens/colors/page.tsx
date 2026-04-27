import Link from "next/link";

export const metadata = { title: "Colors – Design System" };

const primaryScale = [
  { name: "primary-50",  hex: "#eff6ff", token: "--color-primary-50" },
  { name: "primary-100", hex: "#dbeafe", token: "--color-primary-100" },
  { name: "primary-200", hex: "#bfdbfe", token: "--color-primary-200" },
  { name: "primary-300", hex: "#93c5fd", token: "--color-primary-300" },
  { name: "primary-400", hex: "#60a5fa", token: "--color-primary-400" },
  { name: "primary-500", hex: "#3b82f6", token: "--color-primary-500" },
  { name: "primary-600", hex: "#2563eb", token: "--color-primary-600" },
  { name: "primary-700", hex: "#1d4ed8", token: "--color-primary-700" },
  { name: "primary-800", hex: "#1e40af", token: "--color-primary-800" },
  { name: "primary-900", hex: "#1e3a8a", token: "--color-primary-900" },
];

const neutralScale = [
  { name: "neutral-50",  hex: "#f8fafc", token: "--color-neutral-50" },
  { name: "neutral-100", hex: "#f1f5f9", token: "--color-neutral-100" },
  { name: "neutral-200", hex: "#e2e8f0", token: "--color-neutral-200" },
  { name: "neutral-300", hex: "#cbd5e1", token: "--color-neutral-300" },
  { name: "neutral-400", hex: "#94a3b8", token: "--color-neutral-400" },
  { name: "neutral-500", hex: "#64748b", token: "--color-neutral-500" },
  { name: "neutral-600", hex: "#475569", token: "--color-neutral-600" },
  { name: "neutral-700", hex: "#334155", token: "--color-neutral-700" },
  { name: "neutral-800", hex: "#1e293b", token: "--color-neutral-800" },
  { name: "neutral-900", hex: "#0f172a", token: "--color-neutral-900" },
];

const semanticColors = [
  { name: "Success", hex: "#22c55e", token: "--color-success-500", textDark: false },
  { name: "Warning", hex: "#f59e0b", token: "--color-warning-500", textDark: true },
  { name: "Error",   hex: "#ef4444", token: "--color-error-500",   textDark: false },
  { name: "Info",    hex: "#3b82f6", token: "--color-info-500",    textDark: false },
];

function isLight(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 140;
}

function ColorRow({ name, hex, token }: { name: string; hex: string; token: string }) {
  const light = isLight(hex);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "48px 1fr auto auto",
        alignItems: "center",
        gap: "0.75rem",
        padding: "0.5rem 0",
        borderBottom: "1px solid var(--border-default)",
      }}
    >
      <div
        style={{
          width: "48px",
          height: "32px",
          borderRadius: "var(--radius-md)",
          background: hex,
          border: light ? "1px solid var(--border-default)" : "none",
        }}
      />
      <span style={{ fontWeight: 500, color: "var(--text-primary)", fontSize: "0.875rem" }}>{name}</span>
      <code style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>{hex}</code>
      <code style={{ fontSize: "0.8125rem", color: "var(--color-primary-700)", background: "var(--color-primary-50)", padding: "0.125rem 0.5rem", borderRadius: "var(--radius-sm)" }}>
        {token}
      </code>
    </div>
  );
}

export default function ColorsPage() {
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
          Colors
        </h1>
        <p style={{ fontSize: "1.0625rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
          Our color system is built on two core palettes — primary and neutral — plus
          semantic aliases for status communication. All colors are available as CSS
          custom properties.
        </p>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-default)", marginBottom: "2.5rem" }} />

      {/* Palette strip */}
      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text-primary)", marginBottom: "1rem" }}>
          Primary palette
        </h2>
        <div style={{ display: "flex", borderRadius: "var(--radius-xl)", overflow: "hidden", marginBottom: "1.5rem" }}>
          {primaryScale.map((s) => (
            <div
              key={s.name}
              title={s.hex}
              style={{ flex: 1, height: "48px", background: s.hex }}
            />
          ))}
        </div>
        {primaryScale.map((s) => <ColorRow key={s.name} {...s} />)}
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text-primary)", marginBottom: "1rem" }}>
          Neutral palette
        </h2>
        <div style={{ display: "flex", borderRadius: "var(--radius-xl)", overflow: "hidden", marginBottom: "1.5rem" }}>
          {neutralScale.map((s) => (
            <div
              key={s.name}
              title={s.hex}
              style={{ flex: 1, height: "48px", background: s.hex, border: s.name === "neutral-50" ? "1px solid var(--border-default)" : "none" }}
            />
          ))}
        </div>
        {neutralScale.map((s) => <ColorRow key={s.name} {...s} />)}
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text-primary)", marginBottom: "1rem" }}>
          Semantic colors
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "0.75rem" }}>
          {semanticColors.map((c) => (
            <div
              key={c.name}
              style={{
                background: c.hex,
                borderRadius: "var(--radius-lg)",
                padding: "1rem",
                color: c.textDark ? "#1a1a1a" : "white",
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: "0.25rem" }}>{c.name}</div>
              <div style={{ fontSize: "0.75rem", opacity: 0.85 }}>{c.hex}</div>
              <code style={{ fontSize: "0.7rem", opacity: 0.8, display: "block", marginTop: "0.25rem" }}>
                {c.token}
              </code>
            </div>
          ))}
        </div>
      </section>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Link
          href="/docs/tokens/typography"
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
          Typography
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
