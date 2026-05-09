"use client";
import { useState, useEffect } from "react";

const links = ["about", "skills", "projects", "experience", "contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(6,8,15,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(24px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      transition: "all 0.4s ease",
      padding: "0 clamp(20px, 5vw, 80px)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: "68px",
    }}>
      <a href="#" style={{ textDecoration: "none" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.95rem", fontWeight: 700 }}>
          <span style={{ color: "var(--text-muted)" }}>&lt;</span>
          <span className="gradient-text">shahmir</span>
          <span style={{ color: "var(--text-muted)" }}>.</span>
          <span style={{ color: "var(--accent-green)" }}>dev</span>
          <span style={{ color: "var(--text-muted)" }}>/&gt;</span>
        </span>
      </a>

      <div style={{ display: "flex", gap: "36px", alignItems: "center" }}>
        {links.map((link, i) => (
          <a key={link} href={`#${link}`} className="nav-link">
            <span style={{ color: "var(--accent)", marginRight: "4px", fontSize: "0.7rem" }}>0{i+1}.</span>
            {link}
          </a>
        ))}
        <a href="/resume.pdf" download style={{
          padding: "8px 20px", borderRadius: "8px",
          background: "linear-gradient(135deg, rgba(79,158,255,0.15), rgba(34,211,168,0.1))",
          border: "1px solid rgba(79,158,255,0.3)",
          color: "var(--accent)", fontFamily: "var(--font-mono)",
          fontSize: "0.75rem", fontWeight: 600, textDecoration: "none",
          transition: "all 0.25s",
        }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "linear-gradient(135deg, rgba(79,158,255,0.25), rgba(34,211,168,0.15))";
            e.currentTarget.style.boxShadow = "0 4px 20px rgba(79,158,255,0.2)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "linear-gradient(135deg, rgba(79,158,255,0.15), rgba(34,211,168,0.1))";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          Resume ↗
        </a>
      </div>
    </nav>
  );
}
