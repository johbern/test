import Link from "next/link";

export const metadata = { title: "Input – Design System" };

export default function InputPage() {
  const inputBase: React.CSSProperties = {
    width: "100%",
    padding: "0.5rem 0.75rem",
    fontSize: "0.9375rem",
    borderRadius: "var(--radius-md)",
    border: "1px solid var(--border-default)",
    background: "var(--bg-surface)",
    color: "var(--text-primary)",
    fontFamily: "var(--font-sans)",
    outline: "none",
    boxSizing: "border-box",
  };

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
          Input
        </h1>
        <p style={{ fontSize: "1.0625rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
          Text inputs let users enter and edit data. Always pair them with a visible
          label to ensure accessibility.
        </p>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-default)", marginBottom: "2.5rem" }} />

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          Default
        </h2>
        <div
          style={{
            background: "var(--bg-subtle)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xl)",
            padding: "2rem",
            marginBottom: "1rem",
            maxWidth: "400px",
          }}
        >
          <label
            style={{
              display: "block",
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "var(--text-primary)",
              marginBottom: "0.375rem",
            }}
          >
            Email address
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            style={inputBase}
          />
          <p style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", marginTop: "0.375rem" }}>
            We&apos;ll never share your email.
          </p>
        </div>
        <pre>{`<Field>
  <Label>Email address</Label>
  <Input type="email" placeholder="you@example.com" />
  <HelpText>We'll never share your email.</HelpText>
</Field>`}</pre>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          States
        </h2>
        <div
          style={{
            background: "var(--bg-subtle)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xl)",
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            maxWidth: "400px",
            marginBottom: "1rem",
          }}
        >
          {[
            { label: "Default", placeholder: "Placeholder text", extra: { border: "1px solid var(--border-default)" } },
            { label: "Focused", placeholder: "Currently focused", extra: { border: "2px solid var(--color-primary-500)", outline: "2px solid var(--color-primary-100)" } },
            { label: "Error",   placeholder: "Invalid value",     extra: { border: "1px solid #ef4444", background: "#fff5f5" } },
            { label: "Disabled", placeholder: "Disabled field",   extra: { background: "var(--color-neutral-100)", color: "var(--color-neutral-400)", cursor: "not-allowed" } },
          ].map((s) => (
            <div key={s.label}>
              <label
                style={{
                  display: "block",
                  fontSize: "0.8125rem",
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                  marginBottom: "0.25rem",
                }}
              >
                {s.label}
              </label>
              <input
                placeholder={s.placeholder}
                disabled={s.label === "Disabled"}
                style={{ ...inputBase, ...s.extra }}
              />
              {s.label === "Error" && (
                <p style={{ fontSize: "0.8125rem", color: "#dc2626", marginTop: "0.25rem" }}>
                  This field is required.
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          With icon
        </h2>
        <div
          style={{
            background: "var(--bg-subtle)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xl)",
            padding: "2rem",
            maxWidth: "400px",
            marginBottom: "1rem",
          }}
        >
          <label
            style={{
              display: "block",
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "var(--text-primary)",
              marginBottom: "0.375rem",
            }}
          >
            Search
          </label>
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: "0.75rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--text-muted)",
                display: "flex",
              }}
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <input
              type="search"
              placeholder="Search components…"
              style={{ ...inputBase, paddingLeft: "2.25rem" }}
            />
          </div>
        </div>
        <pre>{`<Field>
  <Label>Search</Label>
  <Input
    type="search"
    placeholder="Search components…"
    leadingIcon={<SearchIcon />}
  />
</Field>`}</pre>
      </section>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Link
          href="/docs/components/alert"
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
          Alert
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
