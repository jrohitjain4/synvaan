import { useEffect, useState } from 'react';
import '../styles/Preloader.css';

const LETTERS = ['S', 'Y', 'N', 'V', 'A', 'A', 'N'];

export default function Preloader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 1550;

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            onFinish?.();
          }, 700);
        }, 180);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [onFinish]);

  const statusText =
    progress < 38
      ? 'Fusing Vision...'
      : progress < 78
      ? 'Crafting Strategy...'
      : 'Delivering Value.';

  return (
    <div
      className={`synvaan-preloader ${exiting ? 'synvaan-preloader--exit' : ''}`}
      aria-label="Loading Synvaan"
    >
      <div className="synvaan-preloader-grid" />

      <div className="synvaan-orbit-wrap">
        <svg className="synvaan-orbit-svg" viewBox="0 0 132 132" fill="none">
          <defs>
            <linearGradient id="synvaanOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#af1469" />
              <stop offset="55%" stopColor="#e76b2c" />
              <stop offset="100%" stopColor="#e76b2c" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="66"
            cy="66"
            r="61"
            stroke="url(#synvaanOrbitGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="240 150"
          />
        </svg>

        <div className="synvaan-orbit-inner" />

        <div className="synvaan-core-badge">
          <img src="/images/logo2.png" alt="Synvaan" />
        </div>
      </div>

      <div className="synvaan-loader-brand" aria-hidden="true">
        {LETTERS.map((char, idx) => (
          <span
            key={idx}
            className="synvaan-loader-letter"
            style={{ animationDelay: `${idx * 65}ms` }}
          >
            {char}
          </span>
        ))}
      </div>

      <p className="synvaan-loader-tagline">
        Vision to <span>Value.</span>
      </p>

      <div className="synvaan-progress-box">
        <div className="synvaan-progress-track">
          <div className="synvaan-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="synvaan-progress-meta">
          <span>{statusText}</span>
          <span className="synvaan-progress-pct">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
