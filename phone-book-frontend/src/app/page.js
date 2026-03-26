"use client";
import Link from "next/link";



export default function LandingPage() {
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)", display: "flex", flexDirection: "column", width: "100%" }}>

      {/* ── Top Nav Bar ── */}
      <header style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 48px",
        background: "rgba(255,255,255,0.04)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(10px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <img
            src="/singer-logo.png"
            alt="Singer Logo"
            width={52}
            height={52}
            style={{ borderRadius: 10, background: "#fff", padding: 4 }}
          />
          <div>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 18, letterSpacing: 0.5 }}>SINGER</div>
            <div style={{ color: "#94a3b8", fontSize: 11 }}>Sri Lanka Corporation</div>
          </div>
        </div>

        <nav style={{ display: "flex", gap: 8 }}>
          <Link href="/dashboard" style={navLink}>Dashboard</Link>
          <Link href="/employees" style={navLink}>Employees</Link>
          <Link href="/departments" style={navLink}>Departments</Link>
          <Link href="/positions" style={navLink}>Positions</Link>
        </nav>

        <Link href="/dashboard" style={ctaBtn}>
          Open Phone Book →
        </Link>
      </header>

      {/* ── Hero Section ── */}
      <section style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 32px",
        textAlign: "center",
      }}>
        {/* Logo feature */}
        <div style={{
          width: 120,
          height: 120,
          borderRadius: 28,
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 32,
          boxShadow: "0 20px 60px rgba(230,57,70,0.35)",
          padding: 8,
        }}>
          <img src="/singer-logo.png" alt="Singer" width={104} height={104} style={{ borderRadius: 20 }} />
        </div>

        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(230,57,70,0.15)",
          border: "1px solid rgba(230,57,70,0.3)",
          borderRadius: 20,
          padding: "5px 16px",
          marginBottom: 24,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#e63946", display: "inline-block" }}></span>
          <span style={{ color: "#e63946", fontSize: 12, fontWeight: 600, letterSpacing: 1 }}>EMPLOYEE DIRECTORY</span>
        </div>

        <h1 style={{
          color: "#fff",
          fontSize: "clamp(36px, 5vw, 62px)",
          fontWeight: 800,
          lineHeight: 1.15,
          marginBottom: 20,
          maxWidth: 700,
        }}>
          Singer ABC <br />
          <span style={{
            background: "linear-gradient(90deg, #e63946, #ff6b81)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            Employee Phone Book
          </span>
        </h1>

        <p style={{
          color: "#94a3b8",
          fontSize: 17,
          maxWidth: 520,
          lineHeight: 1.7,
          marginBottom: 40,
        }}>
          A modern, centralized contact management system for ABC Company.
          Find, manage, and connect with every employee — instantly.
        </p>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
          <Link href="/dashboard" style={{
            ...ctaBtn,
            fontSize: 15,
            padding: "14px 32px",
            boxShadow: "0 8px 32px rgba(230,57,70,0.4)",
          }}>
            🚀 Get Started
          </Link>
          <Link href="/employees" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "14px 32px", borderRadius: 10,
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "#fff", fontSize: 15, fontWeight: 600,
            textDecoration: "none",
          }}>
            👤 View Employees
          </Link>
        </div>
      </section>

      {/* ── Feature Cards ── */}
      <section style={{ padding: "20px 48px 64px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, maxWidth: 1100, margin: "0 auto", width: "100%" }}>
        {features.map(({ icon, title, desc, href }) => (
          <Link key={title} href={href} style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: 16,
            padding: "28px 24px",
            textDecoration: "none",
            transition: "transform 0.2s, background 0.2s",
            display: "block",
          }}
            onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.09)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}
          >
            <div style={{ fontSize: 32, marginBottom: 14 }}>{icon}</div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{title}</div>
            <div style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.6 }}>{desc}</div>
          </Link>
        ))}
      </section>

      {/* ── Footer ── */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.07)",
        padding: "20px 48px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "#475569",
        fontSize: 13,
      }}>
        <span>© 2026 Singer Sri Lanka Corporation. All rights reserved.</span>
        <span>ABC Company – Employee Contact Management</span>
      </footer>
    </div>
  );
}

const navLink = {
  color: "#94a3b8",
  textDecoration: "none",
  fontSize: 14,
  fontWeight: 500,
  padding: "8px 14px",
  borderRadius: 8,
  transition: "color 0.2s",
};

const ctaBtn = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "10px 22px",
  background: "#e63946",
  color: "#fff",
  borderRadius: 10,
  fontWeight: 700,
  fontSize: 14,
  textDecoration: "none",
  transition: "background 0.2s",
};

const features = [
  {
    icon: "👤",
    title: "Employee Management",
    desc: "Add, edit, search and manage complete employee contact details including photo, department and position.",
    href: "/employees",
  },
  {
    icon: "🏢",
    title: "Departments",
    desc: "Organize employees by department. Create and manage all company departments in one place.",
    href: "/departments",
  },
  {
    icon: "🪑",
    title: "Positions",
    desc: "Define and manage job positions across your organization. Assign roles to employees easily.",
    href: "/positions",
  },
];
