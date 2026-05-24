"use client";

export default function PageHeader() {
  return (
    <header className="dashboard-header">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <p
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: 4,
            }}
          >
            Student Dashboard
          </p>
          <p style={{ fontSize: 22, fontWeight: 700, color: "var(--text-primary)" }}>
            Your Learning Hub
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background:
                "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 16,
              color: "white",
              boxShadow: "0 0 20px var(--glow-primary)",
              flexShrink: 0,
            }}
            aria-label="User avatar: Alex"
          >
            A
          </div>
        </div>
      </div>
    </header>
  );
}
