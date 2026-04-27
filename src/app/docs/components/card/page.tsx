import Link from "next/link";

export const metadata = { title: "Card – Design System" };

export default function CardPage() {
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
          Card
        </h1>
        <p style={{ fontSize: "1.0625rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
          Cards group related content and actions inside a contained surface.
          They are one of the most flexible layout primitives.
        </p>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-default)", marginBottom: "2.5rem" }} />

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          Default card
        </h2>
        <div
          style={{
            background: "var(--bg-subtle)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xl)",
            padding: "2rem",
            marginBottom: "1rem",
          }}
        >
          <div
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-xl)",
              padding: "1.5rem",
              boxShadow: "var(--shadow-sm)",
              maxWidth: "360px",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text-primary)", marginBottom: "0.375rem" }}>
              Card title
            </div>
            <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", margin: "0 0 1.25rem", lineHeight: 1.6 }}>
              A short description of what this card is about and what the user can do.
            </p>
            <button
              style={{
                background: "var(--color-primary-600)",
                color: "white",
                border: "none",
                borderRadius: "var(--radius-lg)",
                padding: "0.5rem 1rem",
                fontSize: "0.875rem",
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "var(--font-sans)",
              }}
            >
              Learn more
            </button>
          </div>
        </div>
        <pre>{`<Card>
  <CardHeader>Card title</CardHeader>
  <CardBody>A short description…</CardBody>
  <CardFooter>
    <Button variant="primary">Learn more</Button>
  </CardFooter>
</Card>`}</pre>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          Stat card
        </h2>
        <div
          style={{
            background: "var(--bg-subtle)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xl)",
            padding: "2rem",
            marginBottom: "1rem",
          }}
        >
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {[
              { label: "Total users",  value: "12,543", change: "+4.2%",  up: true },
              { label: "Active today", value: "1,890",  change: "+12.5%", up: true },
              { label: "Churn rate",   value: "2.1%",   change: "-0.3%",  up: false },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border-default)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.25rem 1.5rem",
                  boxShadow: "var(--shadow-sm)",
                  minWidth: "160px",
                }}
              >
                <div style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", marginBottom: "0.375rem" }}>
                  {s.label}
                </div>
                <div style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text-primary)", lineHeight: 1.1, marginBottom: "0.375rem" }}>
                  {s.value}
                </div>
                <div style={{ fontSize: "0.8125rem", fontWeight: 500, color: s.up ? "#16a34a" : "#dc2626" }}>
                  {s.change}
                </div>
              </div>
            ))}
          </div>
        </div>
        <pre>{`<Card variant="stat">
  <StatLabel>Total users</StatLabel>
  <StatValue>12,543</StatValue>
  <StatChange trend="up">+4.2%</StatChange>
</Card>`}</pre>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "0.75rem", color: "var(--text-primary)" }}>
          Anatomy
        </h2>
        <ul style={{ paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {[
            { part: "CardHeader", desc: "Optional. Contains the title and an optional subtitle or label." },
            { part: "CardBody",   desc: "Main content area. Can include any content." },
            { part: "CardFooter", desc: "Optional. Typically holds actions like buttons or links." },
          ].map((a) => (
            <li key={a.part} style={{ fontSize: "0.9375rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              <code style={{ color: "var(--color-primary-700)" }}>{a.part}</code> — {a.desc}
            </li>
          ))}
        </ul>
      </section>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Link
          href="/docs/components/input"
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
          Input
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
