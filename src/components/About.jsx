const teamQuotes = [
  {
    quote:
      'At the heart of our fintech solutions lies honesty, where every transaction is built on trust. We are committed to delivering unparalleled quality and exceptional customer service.',
    name: 'Hussein TK Jivanjee',
    role: 'CEO',
  },
  {
    quote:
      'The greatest achievement of technology is not how it changes life, but how it improves it. This is where our Synvaan mission is to convert your vision to value.',
    name: 'Arwa Sabunwala',
    role: 'COO',
  },
  {
    quote:
      "When Finance meets Technology it creates 'Fintech'. Synvaan visions integration of finance with technology to innovate digital tools that improve financial services.",
    name: 'TK Jivanjee',
    role: 'CFO',
  },
  {
    quote:
      'Being a part of Synvaan means being at the frontier of innovation — where collaboration meets purpose, and every challenge is an opportunity to deliver meaningful value.',
    name: 'Iliyaz Hassan',
    role: 'Technology Lead',
  },
];

export default function About() {
  return (
    <section className="HomePageNew_intro__CXS6M HomePageNew_section___dLsA" id="about">
      <div className="HomePageNew_shell__Q9l3Q">
        <div className="about-grid-custom">
          <div className="about-left-visual">
            <div className="about-decorative-ring" />
            <div className="about-decorative-ring-2" />
            <img src="/images/about/team-collaboration.jpg" alt="Synvaan team collaboration" />
            <div className="about-floating-stats">
              <div className="about-stat-card">
                <span className="stat-number">3+</span>
                <span className="stat-label">Years</span>
              </div>
              <div className="about-stat-card">
                <span className="stat-number">50+</span>
                <span className="stat-label">Projects</span>
              </div>
            </div>
            <div className="about-left-overlay">
              <h3>Building the Future</h3>
              <p>Where innovation meets purpose, delivering transformative solutions.</p>
            </div>
          </div>

          <div className="about-right-content">
            <p className="HomePageNew_eyebrow__jQgOh">ABOUT SYNVAAN</p>
            <h2>About Us</h2>
            <p>
              Synvaan is more than just a consultancy — we&rsquo;re your partner in turning bold
              ideas into real outcomes. Our team brings together expertise in technology, strategy,
              and finance to craft solutions that help businesses grow, scale, and thrive in a
              digital-first world.
            </p>
            <div className="about-pillars-grid">
              <div className="about-pillar">
                <div className="about-pillar-icon">
                  <svg aria-hidden="true" fill="none" height="24" width="24" viewBox="0 0 24 24" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
                    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
                <h4>Innovation-Driven</h4>
                <p>Forward-thinking solutions to keep you ahead of the curve.</p>
              </div>
              <div className="about-pillar">
                <div className="about-pillar-icon">
                  <svg aria-hidden="true" fill="none" height="24" width="24" viewBox="0 0 24 24" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
                    <circle cx="9" cy="8" r="3" />
                    <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
                    <path d="M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 5" />
                  </svg>
                </div>
                <h4>Client-Centric</h4>
                <p>Your success is our mission. We collaborate closely with you.</p>
              </div>
              <div className="about-pillar">
                <div className="about-pillar-icon">
                  <svg aria-hidden="true" fill="none" height="24" width="24" viewBox="0 0 24 24" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <h4>Results-Focused</h4>
                <p>Tangible business value, not just plans on paper.</p>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '48px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {teamQuotes.map((item, idx) => (
            <div
              key={idx}
              style={{
                background: '#ffffff',
                border: '1px solid #ede8eb',
                borderRadius: '16px',
                padding: '28px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
              }}
            >
              <p style={{ fontStyle: 'italic', color: '#4b4550', fontSize: '14px', lineHeight: 1.6, marginBottom: '16px' }}>
                &ldquo;{item.quote}&rdquo;
              </p>
              <div style={{ fontWeight: 700, color: '#1f1b24' }}>{item.name}</div>
              <div style={{ color: '#af1469', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase' }}>
                {item.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
