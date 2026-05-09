"use client";
import { useEffect, useState } from "react";
import { ArrowDown, Mail, Terminal, ExternalLink } from "lucide-react";

const roles = [
  "Senior Full Stack Developer",
  "NestJS & Node.js Engineer",
  "React & Next.js Specialist",
  "API Architect & SaaS Builder",
];

const socials = [
  { icon: "GH", label: "GitHub", href: "https://github.com/shahmirifyy", color: "#e2e8f0" },
  { icon: "LI", label: "LinkedIn", href: "https://www.linkedin.com/in/shahmir-ali-5055a9315", color: "#0ea5e9" },
  { icon: "YT", label: "YouTube", href: "https://www.youtube.com/@shahmirifyy", color: "#ef4444" },
  { icon: "FB", label: "Facebook", href: "https://www.facebook.com/share/1DP8JUtyWa", color: "#3b82f6" },
  { icon: "IG", label: "Instagram", href: "https://www.instagram.com/shahmirifyy", color: "#ec4899" },
];

function SocialBtn({ item }: { item: typeof socials[0] }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      title={item.label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "44px", height: "44px", borderRadius: "10px",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: hovered ? `rgba(255,255,255,0.08)` : "rgba(255,255,255,0.04)",
        border: hovered ? `1px solid ${item.color}55` : "1px solid rgba(255,255,255,0.07)",
        color: hovered ? item.color : "var(--text-muted)",
        textDecoration: "none", transition: "all 0.25s ease",
        fontFamily: "var(--font-mono)", fontSize: "0.6rem", fontWeight: 700,
        boxShadow: hovered ? `0 4px 20px ${item.color}25` : "none",
        transform: hovered ? "translateY(-2px)" : "none",
      }}
    >
      {item.icon}
    </a>
  );
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const role = roles[roleIdx];
    let i = deleting ? role.length : 0;

    const timer = setInterval(() => {
      if (!deleting) {
        if (i <= role.length) { setDisplayed(role.slice(0, i)); i++; }
        else { clearInterval(timer); setTimeout(() => setDeleting(true), 2200); }
      } else {
        if (i >= 0) { setDisplayed(role.slice(0, i)); i--; }
        else { clearInterval(timer); setDeleting(false); setRoleIdx(p => (p + 1) % roles.length); }
      }
    }, deleting ? 35 : 65);
    return () => clearInterval(timer);
  }, [roleIdx, deleting]);

  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "center", padding: "80px clamp(20px, 8vw, 120px) 60px",
      position: "relative", overflow: "hidden",
    }}>
      {/* Animated grid dots */}
      <div className="dot-grid" style={{ position: "absolute", inset: 0, opacity: 0.6, pointerEvents: "none" }} />

      {/* Floating orbs */}
      <div style={{
        position: "absolute", top: "15%", right: "10%",
        width: "420px", height: "420px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(79,158,255,0.12) 0%, transparent 70%)",
        filter: "blur(40px)", pointerEvents: "none",
        animation: "float 6s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", bottom: "20%", left: "5%",
        width: "300px", height: "300px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
        filter: "blur(40px)", pointerEvents: "none",
        animation: "float 8s ease-in-out infinite reverse",
      }} />
      <div style={{
        position: "absolute", top: "50%", right: "30%",
        width: "200px", height: "200px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(34,211,168,0.07) 0%, transparent 70%)",
        filter: "blur(30px)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "850px", position: "relative" }}>
        {/* Terminal line */}
        <div className="fade-in-up d1" style={{
          display: "flex", alignItems: "center", gap: "10px",
          fontFamily: "var(--font-mono)", fontSize: "0.78rem",
          color: "var(--text-muted)", marginBottom: "28px",
          background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "8px", padding: "10px 16px",
          width: "fit-content",
        }}>
          <Terminal size={13} color="var(--accent-green)" />
          <span style={{ color: "var(--accent-green)" }}>shahmir@portfolio</span>
          <span style={{ color: "var(--text-muted)" }}>:</span>
          <span style={{ color: "var(--accent)" }}>~/intro</span>
          <span>$</span>
          <span style={{ color: "#fff" }}>whoami</span>
        </div>

        <p className="fade-in-up d2" style={{
          fontFamily: "var(--font-mono)", fontSize: "0.9rem",
          color: "var(--accent)", marginBottom: "10px", letterSpacing: "0.02em",
        }}>
          👋 Hello, I'm
        </p>

        <h1 className="fade-in-up d3" style={{
          fontSize: "clamp(3rem, 8vw, 5.5rem)",
          fontWeight: 800, lineHeight: 1.0,
          letterSpacing: "-0.03em", marginBottom: "16px",
        }}>
          <span style={{ color: "var(--text-primary)" }}>Shahmir</span>{" "}
          <span className="gradient-text">Ali</span>
        </h1>

        <h2 className="fade-in-up d4" style={{
          fontSize: "clamp(1.1rem, 3vw, 1.7rem)",
          fontWeight: 400, color: "var(--text-secondary)",
          fontFamily: "var(--font-mono)", marginBottom: "28px",
          minHeight: "1.6em",
        }}>
          <span style={{ color: "var(--accent-green)" }}>&#47;&#47; </span>
          <span style={{
            background: "linear-gradient(90deg, #4f9eff, #22d3a8)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>{displayed}</span>
          <span className="cursor-blink" style={{ color: "var(--accent)", WebkitTextFillColor: "var(--accent)" }}>|</span>
        </h2>

        <p className="fade-in-up d5" style={{
          fontSize: "1rem", color: "var(--text-secondary)", maxWidth: "560px",
          marginBottom: "44px", lineHeight: 1.85,
        }}>
          I craft <span style={{ color: "#fff" }}>scalable, production-ready applications</span> with
          clean architecture across the full stack. 5+ years building SaaS platforms, APIs,
          CRMs & real-time systems. Currently diving deep into{" "}
          <span style={{ color: "var(--accent-green)" }}>cybersecurity & ethical hacking</span>.
        </p>

        {/* CTA buttons */}
        <div className="fade-in-up d6" style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center", marginBottom: "44px" }}>
          <a href="#projects" style={{
            padding: "13px 32px", borderRadius: "10px",
            background: "linear-gradient(135deg, #4f9eff, #22d3a8)",
            color: "#06080f", fontFamily: "var(--font-mono)", fontSize: "0.85rem",
            fontWeight: 700, textDecoration: "none", transition: "all 0.3s ease",
            display: "inline-flex", alignItems: "center", gap: "8px",
            boxShadow: "0 4px 30px rgba(79,158,255,0.35)",
          }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 40px rgba(79,158,255,0.5)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 4px 30px rgba(79,158,255,0.35)"; e.currentTarget.style.transform = "none"; }}
          >
            View My Work <ArrowDown size={14} />
          </a>
          <a href="#contact" style={{
            padding: "13px 32px", borderRadius: "10px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "var(--text-secondary)", fontFamily: "var(--font-mono)",
            fontSize: "0.85rem", textDecoration: "none", transition: "all 0.25s",
            display: "inline-flex", alignItems: "center", gap: "8px",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(79,158,255,0.4)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.background = "rgba(79,158,255,0.08)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
          >
            <Mail size={14} /> Let's Talk
          </a>
          <a href="https://github.com/shahmirifyy" target="_blank" rel="noopener noreferrer" style={{
            padding: "13px 24px", borderRadius: "10px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "var(--text-secondary)", fontFamily: "var(--font-mono)",
            fontSize: "0.85rem", textDecoration: "none", transition: "all 0.25s",
            display: "inline-flex", alignItems: "center", gap: "8px",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
          >
            <ExternalLink size={14} /> GitHub
          </a>
        </div>

        {/* Socials */}
        <div className="fade-in-up d7" style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)", marginRight: "6px" }}>FIND ME ON</span>
          {socials.map(s => <SocialBtn key={s.label} item={s} />)}
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: "absolute", bottom: "36px", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
        color: "var(--text-muted)",
      }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.15em" }}>SCROLL DOWN</span>
        <div style={{
          width: "20px", height: "32px", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "10px", display: "flex", justifyContent: "center", paddingTop: "5px",
        }}>
          <div style={{
            width: "3px", height: "8px", background: "var(--accent)", borderRadius: "2px",
            animation: "float 1.5s ease-in-out infinite",
          }} />
        </div>
      </div>
    </section>
  );
}
