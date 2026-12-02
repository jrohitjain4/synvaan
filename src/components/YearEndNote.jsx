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
              <img
                src="/images/arwa-sabunwala.jpg"
                alt="Arwa Sabunwala"
                className="synvaan-note-avatar-img"
              />
              <div>
                <div className="synvaan-note-author">Arwa Sabunwala</div>
                <div className="synvaan-note-role">
                  Chief Operating Officer, Synvaan and TKJ Holdings
                </div>
              </div>
            </div>
          </div>

          {/* Right: COO Portrait Card */}
          <div className="synvaan-note-photo-wrap">
            <div className="synvaan-note-photo-frame">
              <img
                src="/images/arwa-sabunwala.jpg"
                alt="Arwa Sabunwala — Chief Operating Officer, Synvaan and TKJ Holdings"
              />
              <div className="synvaan-note-photo-overlay">
                <strong>Arwa Sabunwala</strong>
                <span>Chief Operating Officer, Synvaan and TKJ Holdings</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .synvaan-note-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.85fr;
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
        .synvaan-note-avatar-img {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          object-fit: cover;
          object-position: center top;
          border: 2px solid #af1469;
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
        .synvaan-note-photo-wrap {
          display: flex;
          justify-content: center;
        }
        .synvaan-note-photo-frame {
          position: relative;
          width: 100%;
          max-width: 420px;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid rgba(175, 20, 105, 0.16);
          box-shadow: 0 22px 48px rgba(31, 27, 36, 0.14);
          aspect-ratio: 4 / 5;
        }
        .synvaan-note-photo-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
        }
        .synvaan-note-photo-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 36px 24px 22px;
          background: linear-gradient(to top, rgba(26, 22, 32, 0.88) 0%, rgba(26, 22, 32, 0.45) 60%, transparent 100%);
          color: #ffffff;
        }
        .synvaan-note-photo-overlay strong {
          display: block;
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 2px;
        }
        .synvaan-note-photo-overlay span {
          font-size: 12.5px;
          color: rgba(255, 255, 255, 0.85);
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
