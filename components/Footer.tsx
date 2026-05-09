"use client";

const socials = [
  { label: "GH", href: "https://github.com/shahmirifyy", color: "#e2e8f0" },
  { label: "LI", href: "https://www.linkedin.com/in/shahmir-ali-5055a9315", color: "#0ea5e9" },
  { label: "YT", href: "https://www.youtube.com/@shahmirifyy", color: "#ef4444" },
  { label: "FB", href: "https://www.facebook.com/share/1DP8JUtyWa", color: "#3b82f6" },
  { label: "IG", href: "https://www.instagram.com/shahmirifyy", color: "#ec4899" },
];

export default function Footer() {
  return (
    <footer style={{
      padding: "40px clamp(20px, 8vw, 120px)",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      background: "rgba(6,8,15,0.8)",
    }}>
      <hr className="hr-gradient" style={{ marginBottom: "32px" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.9rem", fontWeight: 700 }}>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>&lt;</span>
            <span className="gradient-text">shahmir</span>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>.</span>
            <span style={{ color: "var(--accent-green)" }}>dev</span>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>/&gt;</span>
          </span>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)", marginTop: "6px" }}>
            Built with Next.js & ❤️ by Shahmir Ali · {new Date().getFullYear()}
          </p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          {socials.map(({ label, href, color }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              style={{
                width: "36px", height: "36px", borderRadius: "8px",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)",
                color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.58rem", fontWeight: 700,
                textDecoration: "none", transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.color = color; e.currentTarget.style.borderColor = `${color}50`; e.currentTarget.style.background = `${color}12`; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.transform = "none"; }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
