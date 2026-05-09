"use client";

const experiences = [
  {
    role: "Senior Full Stack Developer",
    company: "Tech Company",
    period: "Jan 2022 — Present",
    duration: "3+ yrs",
    location: "Remote / Lahore, PK",
    color: "#4f9eff",
    highlights: [
      "Architected a multi-tenant SaaS platform from scratch serving 500+ active businesses using NestJS + Next.js + PostgreSQL",
      "Designed optimized database schemas with Prisma ORM, reducing critical query times by 40% via advanced indexing strategies",
      "Built real-time notification system and live dashboards with Socket.io, handling 10k+ concurrent connections",
      "Implemented async job processing pipelines with BullMQ + Redis, processing 50k+ jobs/day with 99.9% reliability",
      "Led frontend performance overhaul with Next.js App Router and Tailwind CSS, improving Core Web Vitals by 38%",
      "Mentored 3 junior developers, established code review standards and CI/CD workflows with GitHub Actions",
    ],
    stack: ["NestJS", "PostgreSQL", "Prisma", "Next.js", "Socket.io", "BullMQ", "Redis", "Docker"],
  },
  {
    role: "Full Stack Developer",
    company: "Software Agency",
    period: "Mar 2020 — Dec 2021",
    duration: "1 yr 10 mo",
    location: "Lahore, PK",
    color: "#22d3a8",
    highlights: [
      "Delivered 15+ client projects including CRM systems, inventory tools and e-commerce platforms used by 200+ businesses",
      "Built RESTful APIs with Node.js/Express integrated with Stripe, Twilio and various third-party services",
      "Migrated legacy PHP monolith to modern Node.js microservices, cutting infrastructure costs by 30%",
      "Developed cross-platform mobile apps with React Native deployed to both iOS and Android",
      "Implemented role-based authentication using JWT + Passport.js across multiple enterprise applications",
    ],
    stack: ["Node.js", "MySQL", "React.js", "React Native", "Express", "Stripe", "Twilio"],
  },
  {
    role: "Junior Web Developer",
    company: "Freelance & Startups",
    period: "Jan 2019 — Feb 2020",
    duration: "1 yr 2 mo",
    location: "Remote",
    color: "#a78bfa",
    highlights: [
      "Delivered 12+ freelance projects — landing pages, dashboards and full-stack web apps for local and international clients",
      "Built first production-grade Node.js + MySQL full-stack apps with React frontend",
      "Integrated payment gateways (JazzCash, EasyPaisa, Stripe) for Pakistani e-commerce clients",
      "Established strong version control practices and responsive UI development skills",
    ],
    stack: ["Node.js", "React", "MySQL", "JavaScript", "HTML/CSS", "Bootstrap"],
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "110px clamp(20px, 8vw, 120px)" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <p className="section-label">04. Experience</p>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "60px", letterSpacing: "-0.03em" }}>
          Work History
        </h2>

        <div style={{ position: "relative", paddingLeft: "40px" }}>
          {/* Timeline line */}
          <div style={{
            position: "absolute", left: "0", top: "12px", bottom: "0",
            width: "1px",
            background: "linear-gradient(to bottom, #4f9eff, #a78bfa, rgba(255,255,255,0.05))",
          }} />

          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {experiences.map((exp, i) => (
              <div key={i} style={{ position: "relative" }}>
                {/* Timeline dot */}
                <div style={{ position: "relative" }}>
                  <div style={{
                    position: "absolute", left: "-46px", top: "20px",
                    width: "12px", height: "12px", borderRadius: "50%",
                    background: exp.color, boxShadow: `0 0 16px ${exp.color}80`,
                    border: `2px solid ${exp.color}`,
                  }} />
                  {i === 0 && <div style={{
                    position: "absolute", left: "-50px", top: "16px",
                    width: "20px", height: "20px", borderRadius: "50%",
                    border: `1px solid ${exp.color}40`,
                    animation: "pulse-ring 2s ease-out infinite",
                  }} />}
                </div>

                <div className="glass" style={{
                  padding: "30px 28px", borderRadius: "16px",
                  background: `linear-gradient(135deg, ${exp.color}08, transparent)`,
                  border: `1px solid ${exp.color}20`,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px", marginBottom: "8px" }}>
                    <div>
                      <h3 style={{ fontSize: "1.08rem", fontWeight: 700, color: "#fff", marginBottom: "3px" }}>{exp.role}</h3>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.83rem", color: exp.color }}>
                        @ {exp.company}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{
                        fontFamily: "var(--font-mono)", fontSize: "0.72rem",
                        color: "var(--text-muted)", background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.07)", padding: "4px 10px",
                        borderRadius: "6px", marginBottom: "4px",
                      }}>
                        {exp.period}
                      </div>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: exp.color, textAlign: "right" }}>
                        {exp.duration} · {exp.location}
                      </div>
                    </div>
                  </div>

                  <hr className="hr-gradient" style={{ margin: "16px 0" }} />

                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", marginBottom: "20px" }}>
                    {exp.highlights.map((h, j) => (
                      <li key={j} style={{ display: "flex", gap: "10px", color: "var(--text-secondary)", fontSize: "0.87rem", lineHeight: 1.75 }}>
                        <span style={{ color: exp.color, marginTop: "5px", flexShrink: 0, fontSize: "0.6rem" }}>◆</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {exp.stack.map(s => (
                      <span key={s} className="tag" style={{ background: `${exp.color}12`, borderColor: `${exp.color}28`, color: exp.color }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
