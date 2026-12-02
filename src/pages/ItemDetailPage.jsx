import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EnquiryModal from '../components/EnquiryModal';
import VideoModal from '../components/VideoModal';
import { getItemExtras, slugify } from '../data/catalogExtras';

const API_URL = 'http://localhost:5001/api/services';

const FALLBACK_ITEMS = [
  {
    id: '1',
    title: 'Smart Inventory',
    category: 'Product',
    description:
      'Role-based barcode and smart inventory management system designed specifically for SMEs to streamline stock, operations, and efficiency.',
  },
  {
    id: '2',
    title: 'DocSmart',
    category: 'Product',
    description:
      'Intelligent document management and automation platform to organize, digitize, and streamline business workflows effortlessly.',
  },
  {
    id: '3',
    title: 'Crown Comfort',
    category: 'Product',
    description:
      'Smart comfort and lifestyle solution crafted for superior quality, reliability, and everyday excellence.',
  },
  {
    id: '4',
    title: 'App Development',
    category: 'Service',
    description:
      'Custom iOS, Android, and cross-platform mobile applications engineered for smooth performance, intuitive UX, and scale.',
  },
  {
    id: '5',
    title: 'Web Development',
    category: 'Service',
    description:
      'Modern, high-converting websites, dashboards, and full-stack web platforms built with clean architecture and speed.',
  },
  {
    id: '6',
    title: 'All Tech Works',
    category: 'Service',
    description:
      'End-to-end technology solutions including cloud setup, API integrations, workflow automation, and ongoing technical support.',
  },
];

export default function ItemDetailPage() {
  const { slug } = useParams();
  const [items, setItems] = useState(FALLBACK_ITEMS);
  const [modalOpen, setModalOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    fetch(API_URL)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setItems(data);
      })
      .catch(() => {});
  }, [slug]);

  const item =
    items.find((i) => slugify(i.title) === slug || i.id === slug) || items[0];
  const extras = getItemExtras(item);
  const related = items.filter((i) => i.title !== item.title).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Banner */}
        <section
          style={{
            background:
              'radial-gradient(circle at 18% 20%, rgba(175, 20, 105, 0.25), transparent 45%), radial-gradient(circle at 82% 80%, rgba(231, 107, 44, 0.2), transparent 45%), #16121b',
            color: '#ffffff',
            padding: '76px 0 84px',
          }}
        >
          <div className="HomePageNew_shell__Q9l3Q">
            <div style={{ marginBottom: '20px', fontSize: '13px', color: 'rgba(255,255,255,0.65)' }}>
              <Link to="/" style={{ color: 'rgba(255,255,255,0.8)' }}>Home</Link>
              {' / '}
              <span>{item.category}s</span>
              {' / '}
              <span style={{ color: '#ffffff', fontWeight: 600 }}>{item.title}</span>
            </div>

            <span className="synvaan-pill-flagship" style={{ display: 'inline-block', marginBottom: '16px' }}>
              {extras.badge}
            </span>
            <h1 style={{ fontSize: 'clamp(34px, 5vw, 52px)', fontWeight: 800, marginBottom: '16px', lineHeight: 1.12 }}>
              {item.title}
            </h1>
            <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.78)', maxWidth: '680px', lineHeight: 1.65, marginBottom: '24px' }}>
              {extras.tagline || item.description}
            </p>

            <div className="synvaan-dark-chips" style={{ marginBottom: '30px' }}>
              {extras.chips.map((c) => (
                <span className="synvaan-dark-chip" key={c}>{c}</span>
              ))}
            </div>

            <div className="synvaan-card-actions">
              <button
                type="button"
                className="synvaan-btn-gradient"
                onClick={() => setModalOpen(true)}
              >
                <span>Get in Touch →</span>
              </button>
              {extras.videoSrc && (
                <button
                  type="button"
                  className="synvaan-dark-link"
                  style={{ cursor: 'pointer', padding: '12px 22px', background: 'rgba(255,255,255,0.08)' }}
                  onClick={() => setVideoOpen(true)}
                >
                  <span>▶ Watch Product Demo</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Key Capabilities */}
        <section style={{ padding: '80px 0', background: '#fdf8f5' }}>
          <div className="HomePageNew_shell__Q9l3Q">
            <p className="HomePageNew_eyebrow__jQgOh">Key Capabilities</p>
            <h2 style={{ fontSize: '32px', fontWeight: 700, color: '#1f1b24', margin: '8px 0 36px' }}>
              What makes {item.title} stand out
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '22px' }}>
              {extras.highlights.map((h, i) => (
                <div
                  key={i}
                  style={{
                    background: '#ffffff',
                    border: '1px solid rgba(175, 20, 105, 0.1)',
                    borderRadius: '20px',
                    padding: '28px',
                    boxShadow: '0 8px 24px rgba(31, 27, 36, 0.04)',
                  }}
                >
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#af1469', marginBottom: '10px' }}>
                    0{i + 1}
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1f1b24', marginBottom: '8px' }}>
                    {h.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#5c5563', lineHeight: 1.65 }}>
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Explore Other Products & Services */}
        <section style={{ padding: '72px 0', background: '#ffffff' }}>
          <div className="HomePageNew_shell__Q9l3Q">
            <h2 style={{ fontSize: '26px', fontWeight: 700, color: '#1f1b24', marginBottom: '24px' }}>
              Explore More from Synvaan
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
              {related.map((r) => (
                <Link
                  key={r.title}
                  to={`/item/${slugify(r.title)}`}
                  style={{
                    background: '#faf7f9',
                    border: '1px solid #ede4e8',
                    borderRadius: '18px',
                    padding: '24px',
                    textDecoration: 'none',
                    display: 'block',
                  }}
                >
                  <span className="synvaan-pill-soft" style={{ display: 'inline-block', marginBottom: '10px' }}>
                    {r.category}
                  </span>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1f1b24', marginBottom: '6px' }}>
                    {r.title}
                  </h3>
                  <p style={{ fontSize: '13.5px', color: '#5c5563', lineHeight: 1.55 }}>
                    {r.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedService={item.title}
        servicesList={items}
      />

      {extras.videoSrc && (
        <VideoModal
          isOpen={videoOpen}
          onClose={() => setVideoOpen(false)}
          title={`${item.title} — Product Demo`}
          videoSrc={extras.videoSrc}
        />
      )}
    </div>
  );
}
