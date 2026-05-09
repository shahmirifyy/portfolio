"use client";

const categories = [
  {
    label: "Backend",
    icon: "⚙️",
    gradient: "linear-gradient(135deg, #4f9eff33, #4f9eff11)",
    borderColor: "rgba(79,158,255,0.25)",
    accentColor: "#4f9eff",
    skills: [
      { name: "Node.js", level: 96 },
      { name: "NestJS", level: 93 },
      { name: "Express.js", level: 92 },
      { name: "REST APIs", level: 96 },
      { name: "BullMQ", level: 82 },
      { name: "Socket.io", level: 87 },
      { name: "GraphQL", level: 72 },
    ],
  },
  {
    label: "Frontend",
    icon: "🎨",
    gradient: "linear-gradient(135deg, #22d3a833, #22d3a811)",
    borderColor: "rgba(34,211,168,0.25)",
    accentColor: "#22d3a8",
    skills: [
      { name: "React.js", level: 93 },
      { name: "Next.js", level: 91 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 90 },
      { name: "React Native", level: 80 },
      { name: "Framer Motion", level: 72 },
    ],
  },
  {
    label: "Database & Cloud",
    icon: "🗄️",
    gradient: "linear-gradient(135deg, #a78bfa33, #a78bfa11)",
    borderColor: "rgba(167,139,250,0.25)",
    accentColor: "#a78bfa",
    skills: [
      { name: "PostgreSQL", level: 90 },
      { name: "MySQL", level: 87 },
      { name: "Prisma ORM", level: 92 },
      { name: "Redis", level: 78 },
      { name: "Docker", level: 74 },
      { name: "AWS S3", level: 70 },
    ],
  },
];

const tools = [
  { name: "Git & GitHub", icon: "🔧" },
  { name: "Postman", icon: "📡" },
  { name: "VS Code", icon: "💻" },
  { name: "Linux / Bash", icon: "🐧" },
  { name: "JWT / OAuth", icon: "🔐" },
  { name: "Stripe", icon: "💳" },
  { name: "Twilio", icon: "📱" },
  { name: "Nginx", icon: "🌐" },
  { name: "CI/CD", icon: "🚀" },
  { name: "Ethical Hacking", icon: "🛡️" },
  { name: "Figma", icon: "🎯" },
  { name: "Jira", icon: "📋" },
];

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "110px clamp(20px, 8vw, 120px)" }}>
      <div style={{ maxWidth: "1060px", margin: "0 auto" }}>
        <p className="section-label">02. Skills</p>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "60px", letterSpacing: "-0.03em" }}>
          My Tech Arsenal
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "24px" }}>
          {categories.map(({ label, icon, gradient, borderColor, accentColor, skills }) => (
            <div key={label} className="glass" style={{
              padding: "28px", borderRadius: "16px",
              background: gradient, border: `1px solid ${borderColor}`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "22px" }}>
                <span style={{ fontSize: "1.3rem" }}>{icon}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: accentColor, fontWeight: 600, letterSpacing: "0.06em" }}>
                  {label.toUpperCase()}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {skills.map(({ name, level }) => (
                  <div key={name}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                      <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>{name}</span>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: accentColor }}>{level}%</span>
                    </div>
                    <div style={{ height: "3px", borderRadius: "2px", background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                      <div className="skill-bar-fill" style={{
                        height: "100%", borderRadius: "2px", width: `${level}%`,
                        background: `linear-gradient(90deg, ${accentColor}, ${accentColor}88)`,
                        boxShadow: `0 0 8px ${accentColor}55`,
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools */}
        <div className="glass" style={{ padding: "28px", borderRadius: "16px" }}>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", marginBottom: "18px", letterSpacing: "0.1em" }}>
            // TOOLS & WORKFLOW
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {tools.map(({ name, icon }) => (
              <span key={name} className="tag" style={{ display: "flex", gap: "6px", alignItems: "center", cursor: "default" }}>
                <span>{icon}</span> {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
