import React from "react";

export default function App() {
  const styles = {
    page: {
      minHeight: "100vh",
      background:
        "linear-gradient(135deg, #0f172a 0%, #1e293b 45%, #2563eb 100%)",
      fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      padding: "20px",
      boxSizing: "border-box",
      color: "#fff",
    },

    container: {
      maxWidth: "1200px",
      margin: "0 auto",
    },

    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "20px",
      padding: "20px 0",
    },

    logo: {
      fontSize: "32px",
      fontWeight: "700",
      letterSpacing: "1px",
    },

    navLinks: {
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
      alignItems: "center",
    },

    navLink: {
      color: "#e2e8f0",
      textDecoration: "none",
      fontSize: "15px",
    },

    button: {
      background: "#3b82f6",
      color: "#fff",
      border: "none",
      padding: "12px 22px",
      borderRadius: "12px",
      cursor: "pointer",
      fontWeight: "600",
    },

    hero: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      gap: "50px",
      alignItems: "center",
      minHeight: "80vh",
      padding: "40px 0",
    },

    left: {
      width: "100%",
    },

    badge: {
      display: "inline-block",
      padding: "8px 16px",
      borderRadius: "999px",
      background: "rgba(255,255,255,0.12)",
      border: "1px solid rgba(255,255,255,0.15)",
      marginBottom: "20px",
      fontSize: "14px",
    },

    heading: {
      fontSize: "clamp(2.5rem, 7vw, 5rem)",
      fontWeight: "800",
      lineHeight: "1.1",
      margin: "0 0 20px",
    },

    gradientText: {
      background: "linear-gradient(90deg, #60a5fa, #93c5fd)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },

    description: {
      fontSize: "clamp(1rem, 2vw, 1.2rem)",
      color: "#cbd5e1",
      lineHeight: "1.8",
      maxWidth: "600px",
      marginBottom: "30px",
    },

    actionRow: {
      display: "flex",
      flexWrap: "wrap",
      gap: "15px",
    },

    primaryBtn: {
      background: "#2563eb",
      color: "#fff",
      border: "none",
      padding: "14px 28px",
      borderRadius: "14px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "600",
      boxShadow: "0 10px 30px rgba(37,99,235,0.35)",
    },

    secondaryBtn: {
      background: "rgba(255,255,255,0.08)",
      color: "#fff",
      border: "1px solid rgba(255,255,255,0.15)",
      padding: "14px 28px",
      borderRadius: "14px",
      cursor: "pointer",
      fontSize: "16px",
    },

    card: {
      background: "rgba(255,255,255,0.08)",
      backdropFilter: "blur(20px)",
      borderRadius: "28px",
      padding: "25px",
      border: "1px solid rgba(255,255,255,0.1)",
      boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
    },

    cardTop: {
      height: "280px",
      borderRadius: "20px",
      background:
        "linear-gradient(135deg, #60a5fa 0%, #3b82f6 50%, #1d4ed8 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "90px",
    },

    stats: {
      marginTop: "20px",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
      gap: "12px",
    },

    statBox: {
      background: "rgba(255,255,255,0.08)",
      padding: "16px",
      borderRadius: "14px",
      textAlign: "center",
    },

    statNumber: {
      fontSize: "22px",
      fontWeight: "700",
    },

    statLabel: {
      color: "#cbd5e1",
      marginTop: "5px",
      fontSize: "14px",
    },

    features: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px",
      marginTop: "50px",
      paddingBottom: "40px",
    },

    featureCard: {
      background: "rgba(255,255,255,0.08)",
      borderRadius: "20px",
      padding: "25px",
      border: "1px solid rgba(255,255,255,0.1)",
    },

    icon: {
      fontSize: "42px",
      marginBottom: "15px",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Navbar */}
        <nav style={styles.navbar}>
          <div style={styles.logo}>NovaUI</div>

          <div style={styles.navLinks}>
            <a href="#" style={styles.navLink}>
              Home
            </a>
            <a href="#" style={styles.navLink}>
              Features
            </a>
            <a href="#" style={styles.navLink}>
              Pricing
            </a>
            <button style={styles.button}>Get Started</button>
          </div>
        </nav>

        {/* Hero */}
        <section style={styles.hero}>
          <div style={styles.left}>
            <div style={styles.badge}>🚀 Next Generation UI Components</div>

            <h1 style={styles.heading}>
              Build Modern
              <br />
              <span style={styles.gradientText}>React Experiences</span>
            </h1>

            <p style={styles.description}>
              Create beautiful, responsive, and high-performance applications
              with elegant layouts and modern user experiences that work
              perfectly across desktop, tablet, and mobile devices.
            </p>

            <div style={styles.actionRow}>
              <button style={styles.primaryBtn}>Start Building</button>
              <button style={styles.secondaryBtn}>View Demo</button>
            </div>
          </div>

          <div style={styles.card}>
            <div style={styles.cardTop}>✨</div>

            <div style={styles.stats}>
              <div style={styles.statBox}>
                <div style={styles.statNumber}>50K+</div>
                <div style={styles.statLabel}>Users</div>
              </div>

              <div style={styles.statBox}>
                <div style={styles.statNumber}>99.9%</div>
                <div style={styles.statLabel}>Uptime</div>
              </div>

              <div style={styles.statBox}>
                <div style={styles.statNumber}>4.9★</div>
                <div style={styles.statLabel}>Rating</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section style={styles.features}>
          <div style={styles.featureCard}>
            <div style={styles.icon}>⚡</div>
            <h3>Lightning Fast</h3>
            <p style={{ color: "#cbd5e1", lineHeight: 1.7 }}>
              Optimized performance with smooth animations and rapid rendering.
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.icon}>🎨</div>
            <h3>Beautiful Design</h3>
            <p style={{ color: "#cbd5e1", lineHeight: 1.7 }}>
              Modern aesthetics, gradients, glassmorphism, and premium layouts.
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.icon}>📱</div>
            <h3>Fully Responsive</h3>
            <p style={{ color: "#cbd5e1", lineHeight: 1.7 }}>
              Automatically adapts to mobile, tablet, laptop, and desktop.
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.icon}>🔒</div>
            <h3>Secure & Reliable</h3>
            <p style={{ color: "#cbd5e1", lineHeight: 1.7 }}>
              Built with best practices for reliability and maintainability.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}