import Link from "next/link";

export const metadata = { title: "Getting Started – Design System" };

function CodeBlock({ code }: { code: string }) {
  return <pre>{code}</pre>;
}

export default function GettingStartedPage() {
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
          Overview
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
          Getting Started
        </h1>
        <p
          style={{
            fontSize: "1.0625rem",
            color: "var(--text-secondary)",
            lineHeight: 1.75,
          }}
        >
          Follow these steps to add the design system to your project and start
          building with shared tokens and components.
        </p>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--border-default)", marginBottom: "2.5rem" }} />

      {[
        {
          step: "1",
          title: "Install the package",
          body: (
            <>
              <p style={{ color: "var(--text-secondary)", marginBottom: "0.75rem" }}>
                Add the design system to your project via npm or your preferred package manager:
              </p>
              <CodeBlock code={`npm install @yourorg/design-system`} />
              <p style={{ color: "var(--text-secondary)", marginTop: "0.75rem", fontSize: "0.875rem" }}>
                Requires <code>react</code> {">="} 18 and <code>react-dom</code> {">="} 18 as peer dependencies.
              </p>
            </>
          ),
        },
        {
          step: "2",
          title: "Import the stylesheet",
          body: (
            <>
              <p style={{ color: "var(--text-secondary)", marginBottom: "0.75rem" }}>
                Import the global stylesheet once at your app root (e.g. <code>_app.tsx</code> or <code>layout.tsx</code>):
              </p>
              <CodeBlock
                code={`import '@yourorg/design-system/styles/tokens.css';`}
              />
              <p style={{ color: "var(--text-secondary)", marginTop: "0.75rem", fontSize: "0.875rem" }}>
                This loads all CSS custom properties (tokens) into <code>:root</code>.
              </p>
            </>
          ),
        },
        {
          step: "3",
          title: "Use a component",
          body: (
            <>
              <p style={{ color: "var(--text-secondary)", marginBottom: "0.75rem" }}>
                Import components by name from the package:
              </p>
              <CodeBlock
                code={`import { Button, Badge } from '@yourorg/design-system';\n\nexport default function Page() {\n  return <Button variant="primary">Save changes</Button>;\n}`}
              />
            </>
          ),
        },
        {
          step: "4",
          title: "Use design tokens directly",
          body: (
            <>
              <p style={{ color: "var(--text-secondary)", marginBottom: "0.75rem" }}>
                All tokens are available as CSS custom properties. Reference them in your own styles:
              </p>
              <CodeBlock
                code={`.my-card {\n  background: var(--color-neutral-50);\n  border: 1px solid var(--border-default);\n  border-radius: var(--radius-xl);\n  padding: var(--space-6);\n  box-shadow: var(--shadow-sm);\n}`}
              />
            </>
          ),
        },
      ].map(({ step, title, body }) => (
        <section key={step} style={{ marginBottom: "2.5rem" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                minWidth: "32px",
                background: "var(--color-primary-600)",
                color: "white",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "0.875rem",
                marginTop: "0.125rem",
              }}
            >
              {step}
            </div>
            <div style={{ flex: 1 }}>
              <h2
                style={{
                  fontSize: "1.125rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "var(--text-primary)",
                  marginBottom: "0.75rem",
                }}
              >
                {title}
              </h2>
              {body}
            </div>
          </div>
        </section>
      ))}

      <div
        style={{
          background: "var(--color-primary-50)",
          border: "1px solid var(--color-primary-200)",
          borderRadius: "var(--radius-xl)",
          padding: "1.25rem 1.5rem",
          marginBottom: "2rem",
        }}
      >
        <div
          style={{
            fontWeight: 600,
            color: "var(--color-primary-800)",
            marginBottom: "0.25rem",
          }}
        >
          Need help?
        </div>
        <p style={{ color: "var(--color-primary-700)", fontSize: "0.9rem", margin: 0 }}>
          Open an issue in the repository, post in the <strong>#design-system</strong> Slack channel,
          or reach out to the team directly.
        </p>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Link
          href="/docs/tokens/colors"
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
          Colors
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
