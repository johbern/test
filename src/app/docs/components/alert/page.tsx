import Link from "next/link";

export const metadata = { title: "Alert – Design System" };

const alertVariants = [
  {
    variant: "info",
    title: "New features available",
    message: "We shipped several improvements this week. Check the changelog.",
    bg: "var(--color-primary-50)",
    border: "1px solid var(--color-primary-200)",
    titleColor: "var(--color-primary-800)",
    msgColor: "var(--color-primary-700)",
    iconColor: "var(--color-primary-600)",
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
      </svg>
    ),
  },
  {
    variant: "success",
    title: "Changes saved",
    message: "Your profile has been updated successfully.",
    bg: "#f0fdf4",
    border: "1px solid #bbf7d0",
    titleColor: "#14532d",
    msgColor: "#166534",
    iconColor: "#16a34a",
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    variant: "warning",
    title: "Action required",
    message: "Your subscription expires in 3 days. Renew to avoid interruption.",
    bg: "#fffbeb",
    border: "1px solid #fde68a",
    titleColor: "#78350f",
    msgColor: "#92400e",
    iconColor: "#d97706",
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    variant: "error",
    title: "Something went wrong",
    message: "We couldn't process your request. Please try again.",
    bg: "#fff1f2",
    border: "1px solid #fecdd3",
    titleColor: "#881337",
    msgColor: "#9f1239",
    iconColor: "#e11d48",
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
    ),
  },
];

export default function AlertPage() {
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
          Alert
        </h1>
        <p style={{ fontSize: "1.0625rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
          Alerts surface important messages to the user. Use the appropriate
          semantic variant so users understand the nature of the message at a glance.
        </p>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-default)", marginBottom: "2.5rem" }} />

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "1rem", color: "var(--text-primary)" }}>
          Variants
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1rem" }}>
          {alertVariants.map((a) => (
            <div
              key={a.variant}
              style={{
                background: a.bg,
                border: a.border,
                borderRadius: "var(--radius-lg)",
                padding: "0.875rem 1rem",
                display: "flex",
                gap: "0.75rem",
                alignItems: "flex-start",
              }}
            >
              <span style={{ color: a.iconColor, marginTop: "0.0625rem", flexShrink: 0 }}>
                {a.icon}
              </span>
              <div>
                <div style={{ fontWeight: 600, color: a.titleColor, fontSize: "0.9375rem", marginBottom: "0.125rem" }}>
                  {a.title}
                </div>
                <div style={{ fontSize: "0.875rem", color: a.msgColor, lineHeight: 1.5 }}>
                  {a.message}
                </div>
              </div>
            </div>
          ))}
        </div>
        <pre>{`<Alert variant="info" title="New features available">
  We shipped several improvements this week.
</Alert>

<Alert variant="success" title="Changes saved">
  Your profile has been updated successfully.
</Alert>

<Alert variant="warning" title="Action required">
  Your subscription expires in 3 days.
</Alert>

<Alert variant="error" title="Something went wrong">
  We couldn't process your request. Please try again.
</Alert>`}</pre>
      </section>

      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "0.75rem", color: "var(--text-primary)" }}>
          Accessibility
        </h2>
        <ul style={{ paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {[
            'Add role="alert" for live messages that appear after user interaction.',
            'Use role="status" for lower-priority informational messages.',
            "Don't rely on colour alone — always include an icon and text.",
            "Keep messages concise; avoid jargon or technical error codes.",
          ].map((tip) => (
            <li key={tip} style={{ fontSize: "0.9375rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              {tip}
            </li>
          ))}
        </ul>
      </section>

      <div style={{ marginTop: "2.5rem", padding: "1.25rem 1.5rem", background: "var(--bg-subtle)", border: "1px solid var(--border-default)", borderRadius: "var(--radius-xl)" }}>
        <p style={{ margin: 0, fontSize: "0.9375rem", color: "var(--text-secondary)" }}>
          You&apos;ve reached the end of the components section.{" "}
          <Link href="/docs" style={{ color: "var(--color-primary-600)", fontWeight: 600 }}>
            Back to Introduction →
          </Link>
        </p>
      </div>
    </div>
  );
}
