import Link from "next/link";

export const metadata = { title: "Button – Design System" };

function PropRow({ name, type, defaultVal, description }: { name: string; type: string; defaultVal: string; description: string }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "120px 140px 100px 1fr",
        padding: "0.625rem 1rem",
        borderBottom: "1px solid var(--border-default)",
        alignItems: "start",
        gap: "0.5rem",
        fontSize: "0.875rem",
      }}
    >
      <code style={{ color: "var(--color-primary-700)", fontWeight: 600 }}>{name}</code>
      <code style={{ color: "var(--text-secondary)" }}>{type}</code>
      <code style={{ color: "var(--text-muted)" }}>{defaultVal}</code>
      <span style={{ color: "var(--text-secondary)", lineHeight: 1.5 }}>{description}</span>
    </div>
  );
}

export default function ButtonPage() {
  const variants = [
    { label: "Primary", bg: "var(--color-primary-600)", color: "white", border: "none" },
    { label: "Secondary", bg: "var(--bg-surface)", color: "var(--color-primary-700)", border: "1px solid var(--color-primary-300)" },
    { label: "Ghost", bg: "transparent", color: "var(--text-secondary)", border: "1px solid var(--border-default)" },
    { label: "Destructive", bg: "#ef4444", color: "white", border: "none" },
  ];

  const sizes = [
    { label: "sm",  padding: "0.375rem 0.75rem",  fontSize: "0.8125rem", radius: "var(--radius-md)" },
    { label: "md",  padding: "0.5rem 1rem",       fontSize: "0.9375rem", radius: "var(--radius-lg)" },
    { label: "lg",  padding: "0.625rem 1.25rem",  fontSize: "1rem",      radius: "var(--radius-lg)" },
  ];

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
          Button
        </h1>
        <p style={{ fontSize: "1.0625rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
          Buttons trigger actions or navigate. Choose the variant that reflects the
          importance of the action within its context.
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
            gap: "1rem",
            flexWrap: "wrap",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          {variants.map((v) => (
            <button
              key={v.label}
              style={{
                background: v.bg,
                color: v.color,
                border: v.border,
                borderRadius: "var(--radius-lg)",
                padding: "0.5rem 1rem",
                fontSize: "0.9375rem",
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "var(--font-sans)",
              }}
            >
              {v.label}
            </button>
          ))}
        </div>
        <pre>{`<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>`}</pre>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          Sizes
        </h2>
        <div
          style={{
            background: "var(--bg-subtle)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xl)",
            padding: "2rem",
            display: "flex",
            gap: "1rem",
            alignItems: "center",
            flexWrap: "wrap",
            marginBottom: "1rem",
          }}
        >
          {sizes.map((s) => (
            <button
              key={s.label}
              style={{
                background: "var(--color-primary-600)",
                color: "white",
                border: "none",
                borderRadius: s.radius,
                padding: s.padding,
                fontSize: s.fontSize,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "var(--font-sans)",
              }}
            >
              Size {s.label}
            </button>
          ))}
        </div>
        <pre>{`<Button size="sm">Small</Button>
<Button size="md">Medium</Button>  {/* default */}
<Button size="lg">Large</Button>`}</pre>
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
            gap: "1rem",
            flexWrap: "wrap",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          <button
            style={{
              background: "var(--color-primary-600)",
              color: "white",
              border: "none",
              borderRadius: "var(--radius-lg)",
              padding: "0.5rem 1rem",
              fontSize: "0.9375rem",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "var(--font-sans)",
            }}
          >
            Default
          </button>
          <button
            disabled
            style={{
              background: "var(--color-neutral-200)",
              color: "var(--color-neutral-400)",
              border: "none",
              borderRadius: "var(--radius-lg)",
              padding: "0.5rem 1rem",
              fontSize: "0.9375rem",
              fontWeight: 600,
              cursor: "not-allowed",
              fontFamily: "var(--font-sans)",
            }}
          >
            Disabled
          </button>
          <button
            style={{
              background: "var(--color-primary-600)",
              color: "white",
              border: "none",
              borderRadius: "var(--radius-lg)",
              padding: "0.5rem 1rem",
              fontSize: "0.9375rem",
              fontWeight: 600,
              cursor: "wait",
              fontFamily: "var(--font-sans)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              opacity: 0.8,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round"/>
            </svg>
            Loading
          </button>
        </div>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "0.75rem", color: "var(--text-primary)" }}>
          Props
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
              gridTemplateColumns: "120px 140px 100px 1fr",
              padding: "0.625rem 1rem",
              background: "var(--bg-subtle)",
              borderBottom: "1px solid var(--border-default)",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              gap: "0.5rem",
            }}
          >
            <span>Prop</span><span>Type</span><span>Default</span><span>Description</span>
          </div>
          <PropRow name="variant"  type='"primary" | "secondary" | "ghost" | "destructive"' defaultVal='"primary"'  description="Visual style of the button." />
          <PropRow name="size"     type='"sm" | "md" | "lg"'                                 defaultVal='"md"'      description="Size variant controlling padding and font size." />
          <PropRow name="disabled" type="boolean"                                             defaultVal="false"     description="Disables interaction and applies muted styling." />
          <PropRow name="loading"  type="boolean"                                             defaultVal="false"     description="Shows a spinner and prevents repeated clicks." />
          <PropRow name="onClick"  type="() => void"                                          defaultVal="—"         description="Click handler." />
          <PropRow name="children" type="React.ReactNode"                                     defaultVal="—"         description="Button label content." />
        </div>
      </section>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Link
          href="/docs/components/badge"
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
          Badge
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
