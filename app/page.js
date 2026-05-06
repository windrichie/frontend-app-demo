"use client";

import { useState } from "react";

const pageStyles = {
  minHeight: "100vh",
  background:
    "radial-gradient(circle at top, rgba(59, 130, 246, 0.18), transparent 30%), #0b1120",
};

const containerStyles = {
  maxWidth: "1100px",
  margin: "0 auto",
  padding: "32px 24px 64px",
};

const cardStyles = {
  backgroundColor: "rgba(15, 23, 42, 0.85)",
  border: "1px solid rgba(148, 163, 184, 0.18)",
  borderRadius: "20px",
  padding: "24px",
  boxShadow: "0 20px 60px rgba(15, 23, 42, 0.35)",
};

const featureList = [
  {
    title: "Local Execution",
    description:
      "Run agent workflows on your own machine for fast feedback, privacy, and full control.",
  },
  {
    title: "Sub-agents",
    description:
      "Delegate focused tasks to specialized sub-agents that can inspect, reason, and fix issues independently.",
  },
  {
    title: "Production Debugging",
    description:
      "Capture real errors, inspect traces, and resolve broken user journeys with clear remediation steps.",
  },
];

export default function HomePage() {
  const [errorMessage, setErrorMessage] = useState("");

  async function handleContactClick() {
    setErrorMessage("");

    try {
      // Intentional demo bug:
      // The contact flow still fails on purpose so the app can simulate
      // a production alert and show a visible error state in the UI.
      throw new Error(
        "RoutingError: Navigation failed while resolving contact flow destination"
      );
    } catch (error) {
      const errMessage =
        error instanceof Error ? error.message : "Unknown routing error";
      const incidentId = `contact-${Date.now()}`;
      const attemptedPath = "/contact-submit";

      const alertDetails = {
        incidentId,
        errMessage,
        attemptedPath,
        currentPath: window.location.pathname,
        userAgent: window.navigator.userAgent,
        occurredAt: new Date().toISOString(),
        component: "landing-footer-contact-button",
        severity: "high",
      };

      // Send the alert immediately so Lark receives the production failure.
      try {
        await fetch("/api/contact-alert", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(alertDetails),
        });
      } catch {
        // The inline UI error below still makes the failure obvious to the user.
      }

      // Show the failure inline so the demo audience sees the error clearly.
      setErrorMessage(`We hit an unexpected error. Incident ID: ${incidentId}`);
    }
  }

  return (
    <main style={pageStyles}>
      <div style={containerStyles}>
        <section
          style={{
            ...cardStyles,
            padding: "72px 32px",
            marginBottom: "24px",
          }}
        >
          <p
            style={{
              margin: "0 0 16px",
              color: "#60a5fa",
              fontSize: "14px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            OpenClaw Platform
          </p>

          <h1
            style={{
              margin: "0 0 20px",
              fontSize: "56px",
              lineHeight: 1.05,
              maxWidth: "720px",
            }}
          >
            OpenClaw: The Open-Source AI Agent
          </h1>

          <p
            style={{
              margin: 0,
              maxWidth: "720px",
              fontSize: "20px",
              lineHeight: 1.7,
              color: "#cbd5e1",
            }}
          >
            A sleek landing page for showcasing how an autonomous AI agent can
            detect, diagnose, and fix a broken production workflow in real time.
          </p>
        </section>

        <section style={{ marginBottom: "24px" }}>
          <h2 style={{ margin: "0 0 16px", fontSize: "32px" }}>Key Features</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "16px",
            }}
          >
            {featureList.map((feature) => (
              <article key={feature.title} style={cardStyles}>
                <h3 style={{ margin: "0 0 12px", fontSize: "22px" }}>
                  {feature.title}
                </h3>
                <p style={{ margin: 0, color: "#cbd5e1", lineHeight: 1.7 }}>
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <footer
          style={{
            ...cardStyles,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2 style={{ margin: "0 0 8px", fontSize: "24px" }}>
              Ready to see OpenClaw in action?
            </h2>
            <p style={{ margin: 0, color: "#94a3b8" }}>
              Trigger the intentionally broken contact flow for the live demo.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <button
              type="button"
              onClick={handleContactClick}
              style={{
                border: 0,
                borderRadius: "999px",
                padding: "14px 24px",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                fontSize: "16px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Contact Us
            </button>

            {errorMessage ? (
              <p
                aria-live="polite"
                style={{
                  margin: 0,
                  maxWidth: "340px",
                  color: "#fca5a5",
                  fontSize: "14px",
                  lineHeight: 1.6,
                }}
              >
                {errorMessage}
              </p>
            ) : null}
          </div>
        </footer>
      </div>
    </main>
  );
}
