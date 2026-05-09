"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com/shahmirifyy", initials: "GH", color: "#e8ecf0" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shahmir-ali-5055a9315", initials: "IN", color: "#0077b5" },
  { label: "YouTube", href: "https://www.youtube.com/@shahmirifyy", initials: "YT", color: "#ff0000" },
  { label: "Instagram", href: "https://www.instagram.com/shahmirifyy", initials: "IG", color: "#e1306c" },
  { label: "Facebook", href: "https://www.facebook.com/share/1DP8JUtyWa/", initials: "FB", color: "#1877f2" },
];

export default function SocialSidebar() {
  const [showTop, setShowTop] = useState(false);
  const [hover, setHover] = useState("");

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Left sidebar - social links */}
      <div style={{
        position: "fixed", left: "24px", bottom: "80px", zIndex: 50,
        display: "flex", flexDirection: "column", alignItems: "center", gap: "10px",
      }}>
        {socials.map(({ label, href, initials, color }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer"
            title={label}
            onMouseEnter={() => setHover(label)}
            onMouseLeave={() => setHover("")}
            style={{
              width: "36px", height: "36px", borderRadius: "8px",
              border: `1px solid ${hover === label ? color : "var(--border)"}`,
              background: hover === label ? `${color}15` : "var(--bg-card)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "var(--font-mono)", fontSize: "0.6rem", fontWeight: 700,
              color: hover === label ? color : "var(--text-muted)",
              textDecoration: "none", transition: "all 0.2s",
              transform: hover === label ? "translateX(4px)" : "translateX(0)",
            }}
          >
            {initials}
          </a>
        ))}
        <div style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, var(--border), transparent)", marginTop: "4px" }} />
      </div>

      {/* Right sidebar - email */}
      <div style={{
        position: "fixed", right: "24px", bottom: "80px", zIndex: 50,
        display: "flex", flexDirection: "column", alignItems: "center", gap: "12px",
      }}>
        <a href="mailto:shahmir.dev@gmail.com" style={{
          writingMode: "vertical-rl", textOrientation: "mixed",
          fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.12em",
          color: "var(--text-muted)", textDecoration: "none", transition: "color 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.color = "var(--accent)"}
          onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}
        >
          shahmir.dev@gmail.com
        </a>
        <div style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, var(--border), transparent)" }} />
      </div>

      {/* Scroll to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        style={{
          position: "fixed", bottom: "24px", right: "24px", zIndex: 50,
          width: "40px", height: "40px", borderRadius: "8px",
          border: "1px solid var(--border-accent)",
          background: "var(--bg-card)", color: "var(--text-secondary)",
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", transition: "all 0.3s",
          opacity: showTop ? 1 : 0, pointerEvents: showTop ? "all" : "none",
          transform: showTop ? "translateY(0)" : "translateY(10px)",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = "var(--accent)";
          e.currentTarget.style.color = "var(--accent)";
          e.currentTarget.style.background = "rgba(79,158,255,0.1)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = "var(--border-accent)";
          e.currentTarget.style.color = "var(--text-secondary)";
          e.currentTarget.style.background = "var(--bg-card)";
        }}
      >
        <ArrowUp size={16} />
      </button>
    </>
  );
}
