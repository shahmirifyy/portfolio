"use client";
import { useState } from "react";
import { Mail, MapPin, Send, ExternalLink } from "lucide-react";

const socials = [
  { label: "GitHub", handle: "@shahmirifyy", href: "https://github.com/shahmirifyy", color: "#e2e8f0", bg: "rgba(226,232,240,0.08)", icon: "GH" },
  { label: "LinkedIn", handle: "Shahmir Ali", href: "https://www.linkedin.com/in/shahmir-ali-5055a9315", color: "#0ea5e9", bg: "rgba(14,165,233,0.08)", icon: "LI" },
  { label: "YouTube", handle: "@shahmirifyy", href: "https://www.youtube.com/@shahmirifyy", color: "#ef4444", bg: "rgba(239,68,68,0.08)", icon: "YT" },
  { label: "Facebook", handle: "Shahmir Ali", href: "https://www.facebook.com/share/1DP8JUtyWa", color: "#3b82f6", bg: "rgba(59,130,246,0.08)", icon: "FB" },
  { label: "Instagram", handle: "@shahmirifyy", href: "https://www.instagram.com/shahmirifyy", color: "#ec4899", bg: "rgba(236,72,153,0.08)", icon: "IG" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSend = () => {
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inputStyle = (field: string) => ({
    width: "100%", padding: "13px 16px",
    background: focused === field ? "rgba(79,158,255,0.05)" : "rgba(255,255,255,0.03)",
    border: focused === field ? "1px solid rgba(79,158,255,0.4)" : "1px solid rgba(255,255,255,0.07)",
    borderRadius: "10px", color: "var(--text-primary)",
    fontFamily: "var(--font-sans)", fontSize: "0.9rem",
    outline: "none", transition: "all 0.2s",
    boxShadow: focused === field ? "0 0 0 3px rgba(79,158,255,0.08)" : "none",
  });

  return (
    <section id="contact" style={{ padding: "110px clamp(20px, 8vw, 120px)" }}>
      <div style={{ maxWidth: "1060px", margin: "0 auto" }}>
        <p className="section-label">05. Contact</p>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "16px", letterSpacing: "-0.03em" }}>
          Let's Work Together
        </h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: "56px", maxWidth: "520px", lineHeight: 1.8 }}>
          Have a project idea, a job opportunity, or just want to chat about tech?
          I'm always open to new conversations. Drop me a message!
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "40px" }}>
          {/* Form */}
          <div className="glass" style={{ padding: "32px", borderRadius: "18px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
              {[
                { key: "name", label: "NAME", placeholder: "John Doe" },
                { key: "email", label: "EMAIL", placeholder: "john@email.com" },
              ].map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)", display: "block", marginBottom: "7px", letterSpacing: "0.08em" }}>{label}</label>
                  <input
                    value={(form as any)[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    placeholder={placeholder}
                    style={inputStyle(key)}
                    onFocus={() => setFocused(key)}
                    onBlur={() => setFocused(null)}
                  />
                </div>
              ))}
            </div>
            <div>
              <label style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)", display: "block", marginBottom: "7px", letterSpacing: "0.08em" }}>SUBJECT</label>
              <input
                value={form.subject}
                onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                placeholder="Project inquiry / Collaboration / Just saying hi..."
                style={inputStyle("subject")}
                onFocus={() => setFocused("subject")}
                onBlur={() => setFocused(null)}
              />
            </div>
            <div>
              <label style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)", display: "block", marginBottom: "7px", letterSpacing: "0.08em" }}>MESSAGE</label>
              <textarea
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                placeholder="Tell me about your project or idea..."
                rows={5}
                style={{ ...inputStyle("message"), resize: "vertical" as const }}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
              />
            </div>
            <button
              onClick={handleSend}
              style={{
                padding: "13px 28px", borderRadius: "10px",
                background: sent
                  ? "linear-gradient(135deg, #22d3a8, #16a34a)"
                  : "linear-gradient(135deg, #4f9eff, #22d3a8)",
                color: "#06080f", border: "none", cursor: "pointer",
                fontFamily: "var(--font-mono)", fontSize: "0.85rem", fontWeight: 700,
                display: "flex", alignItems: "center", gap: "8px",
                justifyContent: "center", transition: "all 0.3s ease",
                boxShadow: sent ? "0 4px 24px rgba(34,211,168,0.4)" : "0 4px 24px rgba(79,158,255,0.35)",
                transform: "none",
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 40px rgba(79,158,255,0.5)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 4px 24px rgba(79,158,255,0.35)"; e.currentTarget.style.transform = "none"; }}
            >
              {sent ? "✓ Message Sent!" : <><Send size={14} /> Send Message</>}
            </button>
          </div>

          {/* Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Quick contact */}
            <div className="glass" style={{ padding: "24px", borderRadius: "14px", display: "flex", gap: "14px", alignItems: "center" }}>
              <div style={{
                width: "46px", height: "46px", borderRadius: "12px", flexShrink: 0,
                background: "rgba(79,158,255,0.12)", border: "1px solid rgba(79,158,255,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Mail size={18} color="#4f9eff" />
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)", marginBottom: "3px", letterSpacing: "0.08em" }}>EMAIL</div>
                <a href="mailto:shahmir@example.com" style={{ color: "#fff", textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}>
                  shahmir@example.com
                </a>
              </div>
            </div>

            <div className="glass" style={{ padding: "24px", borderRadius: "14px", display: "flex", gap: "14px", alignItems: "center" }}>
              <div style={{
                width: "46px", height: "46px", borderRadius: "12px", flexShrink: 0,
                background: "rgba(34,211,168,0.12)", border: "1px solid rgba(34,211,168,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <MapPin size={18} color="#22d3a8" />
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)", marginBottom: "3px", letterSpacing: "0.08em" }}>LOCATION</div>
                <div style={{ color: "#fff", fontSize: "0.9rem", fontWeight: 500 }}>Lahore, Pakistan 🇵🇰</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--accent-green)", marginTop: "2px" }}>✓ Available for remote work</div>
              </div>
            </div>

            {/* Social links */}
            <div className="glass" style={{ padding: "24px", borderRadius: "14px" }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)", marginBottom: "16px", letterSpacing: "0.08em" }}>
                FIND ME ONLINE
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {socials.map(({ label, handle, href, color, bg, icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    style={{
                      display: "flex", alignItems: "center", gap: "12px",
                      padding: "10px 12px", borderRadius: "10px",
                      background: bg, border: `1px solid ${color}20`,
                      textDecoration: "none", transition: "all 0.2s",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = `${color}18`; e.currentTarget.style.borderColor = `${color}40`; e.currentTarget.style.transform = "translateX(4px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = bg; e.currentTarget.style.borderColor = `${color}20`; e.currentTarget.style.transform = "none"; }}
                  >
                    <div style={{
                      width: "32px", height: "32px", borderRadius: "8px",
                      background: `${color}15`, border: `1px solid ${color}30`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-mono)", fontSize: "0.58rem", fontWeight: 700, color, flexShrink: 0,
                    }}>
                      {icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "0.82rem", color: "#fff", fontWeight: 500 }}>{label}</div>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)" }}>{handle}</div>
                    </div>
                    <ExternalLink size={12} color="var(--text-muted)" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
