const pageStyles = {
  minHeight: "100vh",
  background:
    "radial-gradient(circle at top, rgba(16, 185, 129, 0.16), transparent 28%), #0b1120",
  padding: "32px 24px 64px",
};

const containerStyles = {
  maxWidth: "760px",
  margin: "0 auto",
};

const cardStyles = {
  backgroundColor: "rgba(15, 23, 42, 0.9)",
  border: "1px solid rgba(148, 163, 184, 0.18)",
  borderRadius: "20px",
  padding: "32px",
  boxShadow: "0 20px 60px rgba(15, 23, 42, 0.35)",
};

export const metadata = {
  title: "Contact OpenClaw",
  description: "Contact page for the OpenClaw demo application.",
};

export default function ContactPage() {
  return (
    <main style={pageStyles}>
      <div style={containerStyles}>
        <section style={cardStyles}>
          <p
            style={{
              margin: "0 0 16px",
              color: "#34d399",
              fontSize: "14px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            Contact OpenClaw
          </p>

          <h1 style={{ margin: "0 0 16px", fontSize: "44px", lineHeight: 1.1 }}>
            Contact the OpenClaw team
          </h1>

          <p
            style={{
              margin: "0 0 24px",
              color: "#cbd5e1",
              fontSize: "18px",
              lineHeight: 1.7,
            }}
          >
            Reach out to the OpenClaw team to discuss deployments, workflows,
            and developer tooling.
          </p>

          <form style={{ display: "grid", gap: "16px" }}>
            <label style={{ display: "grid", gap: "8px", color: "#e5e7eb" }}>
              Name
              <input
                type="text"
                placeholder="Jane Developer"
                style={{
                  borderRadius: "12px",
                  border: "1px solid #334155",
                  backgroundColor: "#020617",
                  color: "#e5e7eb",
                  padding: "12px 14px",
                }}
              />
            </label>

            <label style={{ display: "grid", gap: "8px", color: "#e5e7eb" }}>
              Email
              <input
                type="email"
                placeholder="jane@example.com"
                style={{
                  borderRadius: "12px",
                  border: "1px solid #334155",
                  backgroundColor: "#020617",
                  color: "#e5e7eb",
                  padding: "12px 14px",
                }}
              />
            </label>

            <label style={{ display: "grid", gap: "8px", color: "#e5e7eb" }}>
              Message
              <textarea
                rows="5"
                placeholder="Tell us how you want to use OpenClaw."
                style={{
                  borderRadius: "12px",
                  border: "1px solid #334155",
                  backgroundColor: "#020617",
                  color: "#e5e7eb",
                  padding: "12px 14px",
                  resize: "vertical",
                }}
              />
            </label>

            <button
              type="submit"
              style={{
                width: "fit-content",
                border: 0,
                borderRadius: "999px",
                padding: "14px 24px",
                backgroundColor: "#10b981",
                color: "#03130d",
                fontSize: "16px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Send Message
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
