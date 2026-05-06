export const metadata = {
  title: "OpenClaw: The Open-Source AI Agent",
  description: "A simple landing page used for a live autonomous AI agent demo.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: "#0b1120",
          color: "#e5e7eb",
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        {children}
      </body>
    </html>
  );
}
