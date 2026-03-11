import { useState, useEffect } from "react";

const services = [
  {
    icon: "🌐",
    title: "Websites & Landing Pages",
    desc: "High-converting, responsive sites built with modern frameworks. From sleek one-pagers to full web apps.",
    price: "from $150",
    tags: ["React", "HTML/CSS", "Responsive", "SEO"],
  },
  {
    icon: "🎬",
    title: "Scripts & Content",
    desc: "YouTube scripts, ad copy, brand narratives. Research-backed writing that hooks viewers in 3 seconds.",
    price: "from $50",
    tags: ["YouTube", "Ads", "Copywriting", "Reels"],
  },
  {
    icon: "📊",
    title: "Pitch Decks & Presentations",
    desc: "Investor-ready decks that tell your story with data. Custom design, not template garbage.",
    price: "from $120",
    tags: ["Pitch Deck", "Keynote", "PPTX", "Design"],
  },
  {
    icon: "🤖",
    title: "Telegram Bots",
    desc: "Custom bots for community management, notifications, payments, and automation workflows.",
    price: "from $200",
    tags: ["Python", "Aiogram", "API", "Automation"],
  },
];

const portfolio = [
  { title: "DeFi Dashboard", category: "Website", color: "#0ff" },
  { title: "Series A Pitch Deck", category: "Presentation", color: "#f5c542" },
  { title: "YouTube Channel Launch", category: "Content", color: "#ff6b6b" },
  { title: "Community Bot — 12K Users", category: "Telegram Bot", color: "#7c4dff" },
  { title: "SaaS Landing Page", category: "Website", color: "#00e676" },
  { title: "Token Launch Script", category: "Content", color: "#ff9100" },
];

const stats = [
  { num: "150+", label: "Projects Delivered" },
  { num: "48h", label: "Avg. Turnaround" },
  { num: "4.9", label: "Client Rating" },
  { num: "100%", label: "Completion Rate" },
];

const testimonials = [
  { text: "Fastest turnaround I've ever seen. The landing page converted at 12% from day one.", author: "— Marcus T., SaaS Founder" },
  { text: "Our pitch deck helped us close a $2M seed round. Worth every penny.", author: "— Lina K., CEO" },
  { text: "The Telegram bot handles 500+ daily users without a single hiccup.", author: "— Alex R., Community Lead" },
];

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [activeService, setActiveService] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <div style={{
      fontFamily: "'Courier New', monospace",
      background: "#0a0a0a",
      color: "#e0e0e0",
      minHeight: "100vh",
      overflow: "hidden",
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }

        .hero-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(2.5rem, 8vw, 6rem);
          line-height: 0.95;
          letter-spacing: -0.03em;
          background: linear-gradient(135deg, #fff 0%, #888 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1.5rem;
        }

        .hero-sub {
          font-family: 'Space Mono', monospace;
          font-size: clamp(0.75rem, 1.5vw, 0.95rem);
          color: #666;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-bottom: 2rem;
        }

        .grid-line {
          position: absolute;
          background: rgba(255,255,255,0.03);
        }
        .grid-line.h { height: 1px; width: 100%; }
        .grid-line.v { width: 1px; height: 100%; }

        .service-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.06);
          padding: 2rem;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
        }
        .service-card:hover {
          background: rgba(255,255,255,0.05);
          border-color: rgba(255,255,255,0.15);
          transform: translateY(-4px);
        }
        .service-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 2px;
          background: linear-gradient(90deg, transparent, #fff, transparent);
          opacity: 0;
          transition: opacity 0.4s;
        }
        .service-card:hover::before { opacity: 0.3; }

        .tag {
          display: inline-block;
          padding: 0.2rem 0.6rem;
          font-size: 0.65rem;
          font-family: 'Space Mono', monospace;
          border: 1px solid rgba(255,255,255,0.1);
          color: #888;
          margin: 0.15rem;
          letter-spacing: 0.05em;
        }

        .portfolio-item {
          padding: 1.2rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: all 0.3s;
        }
        .portfolio-item:hover {
          padding-left: 1rem;
          border-color: rgba(255,255,255,0.2);
        }
        .portfolio-item:hover .portfolio-dot {
          transform: scale(1.5);
        }

        .portfolio-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          transition: transform 0.3s;
          flex-shrink: 0;
        }

        .stat-block {
          text-align: center;
          padding: 2rem 1rem;
        }
        .stat-num {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(2rem, 5vw, 3.5rem);
          color: #fff;
          line-height: 1;
        }
        .stat-label {
          font-family: 'Space Mono', monospace;
          font-size: 0.7rem;
          color: #555;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          margin-top: 0.5rem;
        }

        .cta-btn {
          display: inline-block;
          padding: 1rem 3rem;
          font-family: 'Space Mono', monospace;
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          background: #fff;
          color: #0a0a0a;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
          text-decoration: none;
        }
        .cta-btn:hover {
          background: #e0e0e0;
          transform: scale(1.02);
          box-shadow: 0 0 40px rgba(255,255,255,0.1);
        }

        .section-label {
          font-family: 'Space Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #444;
          margin-bottom: 2rem;
        }

        .section-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: clamp(1.8rem, 4vw, 3rem);
          color: #fff;
          margin-bottom: 3rem;
          letter-spacing: -0.02em;
        }

        .testimonial {
          padding: 2rem;
          border-left: 2px solid rgba(255,255,255,0.1);
          margin-bottom: 2rem;
          transition: border-color 0.3s;
        }
        .testimonial:hover {
          border-color: rgba(255,255,255,0.4);
        }
        .testimonial-text {
          font-family: 'Syne', sans-serif;
          font-size: 1.1rem;
          color: #ccc;
          line-height: 1.6;
          margin-bottom: 0.75rem;
        }
        .testimonial-author {
          font-family: 'Space Mono', monospace;
          font-size: 0.75rem;
          color: #555;
        }

        .noise {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          pointer-events: none;
          opacity: 0.03;
          z-index: 100;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
        }

        .glow-orb {
          position: fixed;
          width: 300px; height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%);
          pointer-events: none;
          z-index: 1;
          transition: left 0.5s ease-out, top 0.5s ease-out;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in { animation: fadeInUp 0.8s ease-out forwards; }
        .fade-in-d1 { animation-delay: 0.1s; opacity: 0; }
        .fade-in-d2 { animation-delay: 0.2s; opacity: 0; }
        .fade-in-d3 { animation-delay: 0.3s; opacity: 0; }
        .fade-in-d4 { animation-delay: 0.4s; opacity: 0; }

        .process-step {
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
          margin-bottom: 2rem;
        }
        .process-num {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 2.5rem;
          color: rgba(255,255,255,0.08);
          line-height: 1;
          flex-shrink: 0;
          width: 3rem;
        }
        .process-content h4 {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          color: #fff;
          margin-bottom: 0.3rem;
        }
        .process-content p {
          font-family: 'Space Mono', monospace;
          font-size: 0.8rem;
          color: #666;
          line-height: 1.6;
        }
      `}</style>

      {/* Noise overlay */}
      <div className="noise" />

      {/* Mouse glow */}
      <div className="glow-orb" style={{
        left: mousePos.x - 150,
        top: mousePos.y - 150,
      }} />

      {/* Grid lines */}
      {[20, 40, 60, 80].map(p => (
        <div key={`h${p}`} className="grid-line h" style={{ top: `${p}%` }} />
      ))}
      {[25, 50, 75].map(p => (
        <div key={`v${p}`} className="grid-line v" style={{ left: `${p}%` }} />
      ))}

      {/* ─── HERO ─── */}
      <section style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 clamp(2rem, 8vw, 8rem)",
        position: "relative",
        zIndex: 2,
      }}>
        <div className="fade-in">
          <div className="hero-sub">AI-Powered Creative Studio</div>
        </div>
        <div className="fade-in fade-in-d1">
          <h1 className="hero-title">
            Build faster.<br />
            Launch smarter.
          </h1>
        </div>
        <div className="fade-in fade-in-d2" style={{ maxWidth: "500px" }}>
          <p style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "0.85rem",
            color: "#777",
            lineHeight: 1.8,
            marginBottom: "2.5rem",
          }}>
            Websites, scripts, pitch decks & bots — delivered in hours, not weeks.
            Powered by cutting-edge AI. Refined by human craft.
          </p>
        </div>
        <div className="fade-in fade-in-d3">
          <button className="cta-btn" onClick={() => {
            document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            View Services →
          </button>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute",
          bottom: "3rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          opacity: 0.3,
        }}>
          <div style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(to bottom, transparent, #fff)",
          }} />
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "0.6rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}>Scroll</span>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        position: "relative",
        zIndex: 2,
      }}>
        {stats.map((s, i) => (
          <div key={i} className="stat-block" style={{
            borderRight: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none",
          }}>
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" style={{
        padding: "6rem clamp(2rem, 8vw, 8rem)",
        position: "relative",
        zIndex: 2,
      }}>
        <div className="section-label">01 — Services</div>
        <div className="section-title">What I deliver</div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1px",
          background: "rgba(255,255,255,0.05)",
        }}>
          {services.map((s, i) => (
            <div
              key={i}
              className="service-card"
              onMouseEnter={() => setActiveService(i)}
              onMouseLeave={() => setActiveService(null)}
              style={{ background: "#0a0a0a" }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{s.icon}</div>
              <h3 style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "1.2rem",
                color: "#fff",
                marginBottom: "0.75rem",
              }}>{s.title}</h3>
              <p style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.78rem",
                color: "#777",
                lineHeight: 1.7,
                marginBottom: "1rem",
              }}>{s.desc}</p>
              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                color: "#fff",
                fontSize: "1rem",
                marginBottom: "1rem",
              }}>{s.price}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0" }}>
                {s.tags.map((t, j) => (
                  <span key={j} className="tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── PORTFOLIO ─── */}
      <section style={{
        padding: "6rem clamp(2rem, 8vw, 8rem)",
        position: "relative",
        zIndex: 2,
      }}>
        <div className="section-label">02 — Selected Work</div>
        <div className="section-title">Recent projects</div>
        <div>
          {portfolio.map((p, i) => (
            <div key={i} className="portfolio-item">
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div className="portfolio-dot" style={{ background: p.color }} />
                <span style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 600,
                  fontSize: "1.1rem",
                  color: "#fff",
                }}>{p.title}</span>
              </div>
              <span style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.7rem",
                color: "#555",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}>{p.category}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section style={{
        padding: "6rem clamp(2rem, 8vw, 8rem)",
        position: "relative",
        zIndex: 2,
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}>
        <div className="section-label">03 — Process</div>
        <div className="section-title">How it works</div>
        <div style={{ maxWidth: "600px" }}>
          {[
            { title: "Share your brief", desc: "Send me your requirements, references, and deadline. The more detail, the better." },
            { title: "Receive draft in 24-48h", desc: "I deliver a polished first version fast. Most simple projects ship same-day." },
            { title: "Revise & refine", desc: "Two rounds of revisions included. I iterate until you're 100% satisfied." },
            { title: "Launch", desc: "Get production-ready files, source code, and deployment support." },
          ].map((step, i) => (
            <div key={i} className="process-step">
              <div className="process-num">{String(i + 1).padStart(2, '0')}</div>
              <div className="process-content">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section style={{
        padding: "6rem clamp(2rem, 8vw, 8rem)",
        position: "relative",
        zIndex: 2,
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}>
        <div className="section-label">04 — Testimonials</div>
        <div className="section-title">Client words</div>
        <div style={{ maxWidth: "700px" }}>
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial">
              <p className="testimonial-text">"{t.text}"</p>
              <p className="testimonial-author">{t.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{
        padding: "8rem clamp(2rem, 8vw, 8rem)",
        textAlign: "center",
        position: "relative",
        zIndex: 2,
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}>
        <div className="section-title" style={{ marginBottom: "1rem" }}>
          Ready to build?
        </div>
        <p style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "0.85rem",
          color: "#666",
          marginBottom: "3rem",
          maxWidth: "400px",
          margin: "0 auto 3rem",
          lineHeight: 1.7,
        }}>
          Let's turn your idea into something real. First response within 2 hours.
        </p>
        <button className="cta-btn">Contact me on Fiverr →</button>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{
        padding: "2rem clamp(2rem, 8vw, 8rem)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "relative",
        zIndex: 2,
      }}>
        <span style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "0.7rem",
          color: "#333",
        }}>© 2026 — AI-Powered Creative Studio</span>
        <span style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "0.7rem",
          color: "#333",
        }}>Built with precision</span>
      </footer>
    </div>
  );
}
