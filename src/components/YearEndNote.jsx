export default function YearEndNote() {
  return (
    <section
      className="HomePageNew_section___dLsA"
      id="year-end-note"
      style={{
        background: 'linear-gradient(180deg, #fdf8fa 0%, #fffaf6 100%)',
        padding: '88px 0',
      }}
    >
      <div className="HomePageNew_shell__Q9l3Q">
        <div className="synvaan-note-grid">
          {/* Left: COO Letter */}
          <div className="synvaan-note-card">
            <div className="synvaan-note-badge">2026 Year in Review</div>
            <h2 className="synvaan-note-title">
              Gratitude, Growth &amp; Looking Ahead.
            </h2>

            <div className="synvaan-note-body">
              <p>
                <strong>Dear Team, Clients, Partners, and Well-Wishers,</strong>
              </p>
              <p>
                As 2026 draws to a close, I am filled with gratitude and pride for everything
                Synvaan has achieved in its first year. From our official launch and the unveiling
                of <strong>Project &lsquo;आई&rsquo;</strong> in January, to building a foundation
                rooted in innovation, values, collaboration, and sustainable growth, this year has
                been truly special.
              </p>
              <p>
                Synvaan was created with a simple belief: to turn bold ideas into real outcomes by
                bringing together technology, strategy, and finance. Every conversation,
                collaboration, challenge, and milestone has helped shape Synvaan into a
                purpose-driven venture focused on creating meaningful value.
              </p>
              <p>
                A special thank-you to our incredible team for your dedication, resilience, and
                belief in our vision. As we step into the holiday season, I wish you and your
                loved ones peace, joy, good health, and prosperity.{' '}
                <strong>Happy Holidays and a very Happy New Year!</strong>
              </p>
            </div>

            <div className="synvaan-note-signature">
              <div className="synvaan-note-avatar">AS</div>
              <div>
                <div className="synvaan-note-author">Arwa Sabunwala</div>
                <div className="synvaan-note-role">
                  Chief Operating Officer, Synvaan and TKJ Holdings
                </div>
              </div>
            </div>
          </div>

          {/* Right: Video Showcase */}
          <div className="synvaan-note-video-wrap">
            <div className="synvaan-note-video-frame">
              <video
                src="/videos/smart-inventory.mp4"
                controls
                playsInline
                preload="metadata"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div className="synvaan-note-video-caption">
              <span className="synvaan-note-dot" />
              <span>Synvaan 2026 — Smart Inventory &amp; Project &lsquo;आई&rsquo; Highlights</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .synvaan-note-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.85fr;
          gap: 44px;
          align-items: center;
        }
        .synvaan-note-card {
          background: #ffffff;
          border: 1px solid rgba(175, 20, 105, 0.12);
          border-radius: 24px;
          padding: 36px 34px;
          box-shadow: 0 14px 38px rgba(31, 27, 36, 0.05);
          position: relative;
          overflow: hidden;
        }
        .synvaan-note-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #af1469 0%, #e76b2c 100%);
        }
        .synvaan-note-badge {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          padding: 5px 12px;
          border-radius: 999px;
          background: #fdf2f8;
          color: #af1469;
          margin-bottom: 14px;
        }
        .synvaan-note-title {
          font-size: 28px;
          font-weight: 700;
          color: #1f1b24;
          margin-bottom: 18px;
          line-height: 1.25;
        }
        .synvaan-note-body p {
          font-size: 14.5px;
          line-height: 1.72;
          color: #4b4550;
          margin-bottom: 12px;
        }
        .synvaan-note-signature {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 22px;
          padding-top: 20px;
          border-top: 1px solid #f2eaee;
        }
        .synvaan-note-avatar {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: linear-gradient(135deg, #af1469 0%, #e76b2c 100%);
          color: #ffffff;
          font-weight: 700;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .synvaan-note-author {
          font-weight: 700;
          font-size: 15px;
          color: #1f1b24;
        }
        .synvaan-note-role {
          font-size: 12.5px;
          color: #af1469;
          font-weight: 600;
        }
        .synvaan-note-video-wrap {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .synvaan-note-video-frame {
          border-radius: 24px;
          overflow: hidden;
          background: #16121b;
          border: 1px solid rgba(175, 20, 105, 0.16);
          box-shadow: 0 20px 46px rgba(31, 27, 36, 0.14);
          max-height: 520px;
        }
        .synvaan-note-video-caption {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #5c5563;
          padding-left: 6px;
        }
        .synvaan-note-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: linear-gradient(135deg, #af1469 0%, #e76b2c 100%);
          flex-shrink: 0;
        }
        @media (max-width: 960px) {
          .synvaan-note-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
