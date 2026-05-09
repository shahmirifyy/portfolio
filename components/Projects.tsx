"use client";
import { ExternalLink, GitFork, Star } from "lucide-react";

const projects = [
  {
    title: "Inventory Management System",
    desc: "Multi-warehouse inventory platform with real-time stock tracking, purchase orders, supplier management, low-stock alerts and role-based access control.",
    stack: ["NestJS", "PostgreSQL", "Prisma", "React", "Socket.io", "BullMQ"],
    color: "#4f9eff",
    gradient: "linear-gradient(135deg, rgba(79,158,255,0.12), rgba(79,158,255,0.03))",
    featured: true,
    stars: 42,
    github: "https://github.com/shahmirifyy",
    live: "#",
  },
  {
    title: "CRM Platform",
    desc: "Full CRM with lead pipeline, email automation, activity tracking, custom reporting dashboards and multi-tenant support.",
    stack: ["Node.js", "MySQL", "Next.js", "Tailwind", "TypeScript"],
    color: "#22d3a8",
    gradient: "linear-gradient(135deg, rgba(34,211,168,0.12), rgba(34,211,168,0.03))",
    featured: true,
    stars: 28,
    github: "https://github.com/shahmirifyy",
    live: "#",
  },
  {
    title: "SaaS Scheduling Platform",
    desc: "Multi-tenant scheduling tool with calendar sync, automated SMS/email reminders, Stripe billing and subscription management.",
    stack: ["NestJS", "BullMQ", "Redis", "React Native", "Stripe", "Twilio"],
    color: "#a78bfa",
    gradient: "linear-gradient(135deg, rgba(167,139,250,0.12), rgba(167,139,250,0.03))",
    featured: true,
    stars: 35,
    github: "https://github.com/shahmirifyy",
    live: "#",
  },
  {
    title: "Referral Rewards Engine",
    desc: "Tiered referral tracking with automated reward payouts, analytics dashboard and fraud detection.",
    stack: ["Node.js", "Prisma", "PostgreSQL", "Next.js"],
    color: "#f97316",
    gradient: "linear-gradient(135deg, rgba(249,115,22,0.1), rgba(249,115,22,0.02))",
    github: "https://github.com/shahmirifyy",
    live: "#",
  },
  {
    title: "Real-Time Chat App",
    desc: "WebSocket-based messaging with rooms, typing indicators, read receipts and full message history.",
    stack: ["NestJS", "Socket.io", "React", "Redis"],
    color: "#ec4899",
    gradient: "linear-gradient(135deg, rgba(236,72,153,0.1), rgba(236,72,153,0.02))",
    github: "https://github.com/shahmirifyy",
    live: "#",
  },
  {
    title: "API Rate Limiter Package",
    desc: "NestJS rate-limiting middleware with Redis backend, sliding window algorithm and per-route config.",
    stack: ["NestJS", "Redis", "TypeScript", "npm"],
    color: "#22d3a8",
    gradient: "linear-gradient(135deg, rgba(34,211,168,0.1), rgba(34,211,168,0.02))",
    github: "https://github.com/shahmirifyy",
    live: "#",
  },
];

export default function Projects() {
  const featured = projects.filter(p => p.featured);
  const rest = projects.filter(p => !p.featured);

  return (
    <section id="projects" style={{ padding: "110px clamp(20px, 8vw, 120px)" }}>
      <div style={{ maxWidth: "1060px", margin: "0 auto" }}>
        <p className="section-label">03. Projects</p>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "60px", letterSpacing: "-0.03em" }}>
          Things I've Built
        </h2>

        {/* Featured */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "24px" }}>
          {featured.map((p) => (
            <div key={p.title} className="glass" style={{
              padding: "32px", borderRadius: "16px",
              background: p.gradient,
              border: `1px solid ${p.color}30`,
              display: "grid", gridTemplateColumns: "1fr auto",
              gap: "24px", alignItems: "start",
            }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                  <div style={{
                    width: "8px", height: "8px", borderRadius: "50%",
                    background: p.color, boxShadow: `0 0 10px ${p.color}`,
                  }} />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: p.color, letterSpacing: "0.12em", textTransform: "uppercase" }}>
                    Featured Project
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", marginLeft: "auto" }}>
                    <Star size={11} color="#f97316" fill="#f97316" />
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)" }}>{p.stars}</span>
                  </div>
                </div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: "10px", color: "#fff" }}>{p.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.8, marginBottom: "20px" }}>{p.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {p.stack.map(s => (
                    <span key={s} className="tag" style={{ background: `${p.color}15`, borderColor: `${p.color}30`, color: p.color }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                {[
                  { icon: <GitFork size={16} />, href: p.github },
                  { icon: <ExternalLink size={16} />, href: p.live },
                ].map(({ icon, href }, i) => (
                  <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                    style={{
                      width: "36px", height: "36px", borderRadius: "8px",
                      background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "var(--text-muted)", transition: "all 0.2s",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = p.color; e.currentTarget.style.borderColor = `${p.color}50`; e.currentTarget.style.background = `${p.color}15`; }}
                    onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Other projects grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          {rest.map((p) => (
            <div key={p.title} className="glass" style={{
              padding: "24px", borderRadius: "14px",
              background: p.gradient, border: `1px solid ${p.color}25`,
              display: "flex", flexDirection: "column", gap: "12px",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: `${p.color}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: p.color, boxShadow: `0 0 8px ${p.color}` }} />
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  {[p.github, p.live].map((href, i) => (
                    <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                      style={{ color: "var(--text-muted)", transition: "color 0.2s" }}
                      onMouseEnter={e => e.currentTarget.style.color = p.color}
                      onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}
                    >
                      {i === 0 ? <GitFork size={15} /> : <ExternalLink size={15} />}
                    </a>
                  ))}
                </div>
              </div>
              <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#fff" }}>{p.title}</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.82rem", lineHeight: 1.75, flex: 1 }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {p.stack.map(s => (
                  <span key={s} className="tag" style={{ fontSize: "0.65rem", background: `${p.color}12`, borderColor: `${p.color}28`, color: p.color }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div style={{ textAlign: "center", marginTop: "48px" }}>
          <a href="https://github.com/shahmirifyy" target="_blank" rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: "10px",
              padding: "13px 32px", borderRadius: "10px",
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
              color: "var(--text-secondary)", fontFamily: "var(--font-mono)", fontSize: "0.82rem",
              textDecoration: "none", transition: "all 0.25s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(79,158,255,0.4)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.background = "rgba(79,158,255,0.08)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
          >
            <GitFork size={15} />
            View All Projects on GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}
