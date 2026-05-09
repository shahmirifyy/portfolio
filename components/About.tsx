"use client";

const stats = [
  { value: "5+", label: "Years Experience", icon: "🚀", color: "#4f9eff" },
  { value: "30+", label: "Projects Shipped", icon: "📦", color: "#22d3a8" },
  { value: "10+", label: "Tech Stack", icon: "⚡", color: "#a78bfa" },
  { value: "100%", label: "Remote Ready", icon: "🌍", color: "#f97316" },
];

export default function About() {
  return (
    <section id="about" style={{ padding: "110px clamp(20px, 8vw, 120px)", background: "transparent" }}>
      <div style={{ maxWidth: "1060px", margin: "0 auto" }}>
        <p className="section-label">01. About Me</p>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "60px", letterSpacing: "-0.03em" }}>
          The Developer Behind the Code
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "56px", alignItems: "start" }}>
          <div>
            <p style={{ color: "var(--text-secondary)", marginBottom: "20px", lineHeight: 2, fontSize: "0.97rem" }}>
              I'm <span style={{ color: "#fff", fontWeight: 600 }}>Shahmir Ali</span>, a Senior Full Stack Developer
              from Lahore, Pakistan with over <span style={{ color: "var(--accent)" }}>5 years of professional experience</span> building
              modern web applications and APIs at scale.
            </p>
            <p style={{ color: "var(--text-secondary)", marginBottom: "20px", lineHeight: 2, fontSize: "0.97rem" }}>
              My expertise spans the <span style={{ color: "var(--accent-green)" }}>Node.js / NestJS</span> backend ecosystem paired with
              <span style={{ color: "var(--accent)" }}> React, Next.js and Tailwind CSS</span> on the frontend.
              I've shipped inventory management systems, CRM platforms, real-time scheduling tools,
              referral programs, and full SaaS products used by hundreds of businesses.
            </p>
            <p style={{ color: "var(--text-secondary)", lineHeight: 2, fontSize: "0.97rem" }}>
              Beyond web development, I'm actively learning <span style={{ color: "var(--accent-green)" }}>cybersecurity & ethical hacking</span> —
              driven by a passion for understanding systems at their deepest level. I believe great engineers understand how things break, not just how they're built.
            </p>

            {/* Skills tags */}
            <div style={{ marginTop: "32px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {["Node.js", "NestJS", "React.js", "Next.js", "PostgreSQL", "Prisma", "TypeScript", "Socket.io", "BullMQ", "React Native", "Tailwind", "Redis"].map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "8px" }}>
              {stats.map(({ value, label, icon, color }) => (
                <div key={label} className="glass gradient-border" style={{
                  padding: "24px 20px", textAlign: "center", cursor: "default",
                }}>
                  <div style={{ fontSize: "1.6rem", marginBottom: "6px" }}>{icon}</div>
                  <div style={{
                    fontFamily: "var(--font-mono)", fontSize: "1.9rem", fontWeight: 800,
                    color, lineHeight: 1, marginBottom: "6px",
                    textShadow: `0 0 30px ${color}55`,
                  }}>
                    {value}
                  </div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.76rem", letterSpacing: "0.03em" }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Code block */}
            <div className="glass" style={{ padding: "22px", borderRadius: "14px" }}>
              <div style={{
                fontFamily: "var(--font-mono)", fontSize: "0.76rem",
                lineHeight: 1.9, color: "var(--text-secondary)",
              }}>
                <div style={{ color: "var(--text-muted)", marginBottom: "6px" }}>// shahmir.config.ts</div>
                <div><span style={{ color: "#c792ea" }}>export const </span><span style={{ color: "var(--accent)" }}>me</span><span> = {"{"}</span></div>
                <div style={{ paddingLeft: "16px" }}>
                  <span style={{ color: "var(--accent-green)" }}>name</span><span>: </span><span style={{ color: "#f97316" }}>"Shahmir Ali"</span><span>,</span>
                </div>
                <div style={{ paddingLeft: "16px" }}>
                  <span style={{ color: "var(--accent-green)" }}>role</span><span>: </span><span style={{ color: "#f97316" }}>"Sr. Full Stack Dev"</span><span>,</span>
                </div>
                <div style={{ paddingLeft: "16px" }}>
                  <span style={{ color: "var(--accent-green)" }}>experience</span><span>: </span><span style={{ color: "#4f9eff" }}>5</span><span style={{ color: "var(--text-muted)" }}> /* years */</span><span>,</span>
                </div>
                <div style={{ paddingLeft: "16px" }}>
                  <span style={{ color: "var(--accent-green)" }}>location</span><span>: </span><span style={{ color: "#f97316" }}>"Lahore, PK 🇵🇰"</span><span>,</span>
                </div>
                <div style={{ paddingLeft: "16px" }}>
                  <span style={{ color: "var(--accent-green)" }}>openToWork</span><span>: </span><span style={{ color: "#22d3a8" }}>true</span><span>,</span>
                </div>
                <div style={{ paddingLeft: "16px" }}>
                  <span style={{ color: "var(--accent-green)" }}>remote</span><span>: </span><span style={{ color: "#22d3a8" }}>true</span>
                </div>
                <div>{"}"}<span style={{ color: "var(--accent)" }}>;</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
