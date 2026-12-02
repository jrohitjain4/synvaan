import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EnquiryModal from './EnquiryModal';
import VideoModal from './VideoModal';
import { getItemExtras, slugify } from '../data/catalogExtras';
import '../styles/Services.css';

const API_URL = 'http://localhost:5001/api/services';

const DEFAULT_ITEMS = [
  {
    id: '1',
    title: 'Smart Inventory',
    category: 'Product',
    icon: 'box',
    description:
      'Role-based barcode and smart inventory management system designed specifically for SMEs to streamline stock, operations, and efficiency.',
  },
  {
    id: '2',
    title: 'DocSmart',
    category: 'Product',
    icon: 'file',
    description:
      'Intelligent document management and automation platform to organize, digitize, and streamline business workflows effortlessly.',
  },
  {
    id: '3',
    title: 'Crown Comfort',
    category: 'Product',
    icon: 'sparkles',
    description:
      'Smart comfort and lifestyle solution crafted for superior quality, reliability, and everyday excellence.',
  },
  {
    id: '4',
    title: 'App Development',
    category: 'Service',
    icon: 'users',
    description:
      'Custom iOS, Android, and cross-platform mobile applications engineered for smooth performance, intuitive UX, and scale.',
  },
  {
    id: '5',
    title: 'Web Development',
    category: 'Service',
    icon: 'code',
    description:
      'Modern, high-converting websites, dashboards, and full-stack web platforms built with clean architecture and speed.',
  },
  {
    id: '6',
    title: 'All Tech Works',
    category: 'Service',
    icon: 'shield',
    description:
      'End-to-end technology solutions including cloud setup, API integrations, workflow automation, and ongoing technical support.',
  },
];

function renderIcon(iconName) {
  switch (iconName) {
    case 'box':
      return (
        <svg aria-hidden="true" fill="none" height="24" viewBox="0 0 24 24" width="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      );
    case 'file':
      return (
        <svg aria-hidden="true" fill="none" height="24" viewBox="0 0 24 24" width="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M16 13H8" />
          <path d="M16 17H8" />
          <path d="M10 9H8" />
        </svg>
      );
    case 'code':
      return (
        <svg aria-hidden="true" fill="none" height="24" viewBox="0 0 24 24" width="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
          <path d="m16 18 6-6-6-6" />
          <path d="m8 6-6 6 6 6" />
        </svg>
      );
    case 'users':
      return (
        <svg aria-hidden="true" fill="none" height="24" viewBox="0 0 24 24" width="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
          <rect x="6" y="2" width="12" height="20" rx="2.5" />
          <path d="M11 18h2" />
        </svg>
      );
    case 'shield':
      return (
        <svg aria-hidden="true" fill="none" height="24" viewBox="0 0 24 24" width="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
          <path d="M12 3 4.5 6v5c0 5 3 8.5 7.5 10 4.5-1.5 7.5-5 7.5-10V6Z" />
          <path d="m8.5 12 2.2 2.2 4.8-5" />
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" fill="none" height="24" viewBox="0 0 24 24" width="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
          <path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7Z" />
          <path d="M19 16c.2 1.5 1 2.3 2.5 2.5-1.5.2-2.3 1-2.5 2.5-.2-1.5-1-2.3-2.5-2.5 1.5-.2 2.3-1 2.5-2.5Z" />
        </svg>
      );
  }
}

export default function Services() {
  const [items, setItems] = useState(DEFAULT_ITEMS);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      })
      .catch(() => {});
  }, []);

  const openEnquiry = (title) => {
    setSelectedService(title);
    setModalOpen(true);
  };

  const products = items.filter((s) => s.category === 'Product');
  const serviceItems = items.filter((s) => s.category !== 'Product');

  const featuredProduct =
    products.find((p) => p.title?.toLowerCase().includes('smart inventory')) || products[0];
  const otherProducts = products.filter((p) => p !== featuredProduct);

  return (
    <>
      {/* SECTION 1: OUR PRODUCTS (BENTO SHOWCASE) */}
      <section className="synvaan-products-section" id="products">
        <div className="HomePageNew_shell__Q9l3Q">
          <div className="HomePageNew_sectionHeading__Xfprd HomePageNew_sectionHeadingCentered__ZdUIn">
            <p className="HomePageNew_eyebrow__jQgOh">Our Products</p>
            <h2>Flagship products built for modern teams.</h2>
            <p>
              Explore Smart Inventory, DocSmart, and Crown Comfort—each crafted to simplify
              operations and deliver measurable value.
            </p>
          </div>

          <div className="synvaan-products-bento">
            {featuredProduct && (() => {
              const extras = getItemExtras(featuredProduct);
              const slug = slugify(featuredProduct.title);
              return (
                <article className="synvaan-bento-featured">
                  <div>
                    <div className="synvaan-featured-top">
                      <span className="synvaan-pill-flagship">{extras.badge}</span>
                      <span className="synvaan-pill-soft">Product</span>
                    </div>
                    <h3>{featuredProduct.title}</h3>
                    <p>{featuredProduct.description}</p>

                    <div className="synvaan-chips-row">
                      {extras.chips.map((chip) => (
                        <span className="synvaan-chip" key={chip}>{chip}</span>
                      ))}
                    </div>

                    <div className="synvaan-card-actions">
                      <button
                        type="button"
                        className="synvaan-btn-gradient"
                        onClick={() => openEnquiry(featuredProduct.title)}
                      >
                        <span>Get in Touch →</span>
                      </button>
                      <button
                        type="button"
                        className="synvaan-btn-outline"
                        onClick={() => setVideoModalOpen(true)}
                      >
                        <span>▶ Watch Demo</span>
                      </button>
                      <Link className="synvaan-btn-outline" to={`/item/${slug}`}>
                        <span>Explore Details →</span>
                      </Link>
                    </div>
                  </div>

                  {/* Interactive Demo Stage */}
                  <div
                    className="synvaan-featured-stage"
                    onClick={() => setVideoModalOpen(true)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setVideoModalOpen(true)}
                  >
                    <div className="synvaan-stage-top">
                      <span className="synvaan-stage-live">
                        <i /> Product Demo Video
                      </span>
                      <span>Click to Play</span>
                    </div>

                    <div className="synvaan-stage-play" aria-hidden="true">
                      <svg fill="#ffffff" height="28" viewBox="0 0 24 24" width="28">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>

                    <div className="synvaan-stage-metrics">
                      <div className="synvaan-stage-metric">
                        <strong>Barcode Ready</strong>
                        <span>Instant SKU &amp; batch scan</span>
                      </div>
                      <div className="synvaan-stage-metric">
                        <strong>Role-Based</strong>
                        <span>SME team controls</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })()}

            {otherProducts.map((p) => {
              const extras = getItemExtras(p);
              const slug = slugify(p.title);
              return (
                <article className="synvaan-bento-card" key={p.id || p.title}>
                  <div>
                    <div className="synvaan-bento-card-head">
                      <div className="synvaan-card-icon">{renderIcon(p.icon)}</div>
                      <span className="synvaan-pill-soft">{extras.badge}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <div className="synvaan-chips-row">
                      {extras.chips.map((chip) => (
                        <span className="synvaan-chip" key={chip}>{chip}</span>
                      ))}
                    </div>
                  </div>

                  <div className="synvaan-card-actions">
                    <button
                      type="button"
                      className="synvaan-btn-gradient"
                      onClick={() => openEnquiry(p.title)}
                    >
                      <span>Get in Touch →</span>
                    </button>
                    <Link className="synvaan-btn-outline" to={`/item/${slug}`}>
                      <span>Explore Page →</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR SERVICES (DARK GLASSMORPHISM SHOWCASE) */}
      <section className="synvaan-services-dark" id="services">
        <div className="HomePageNew_shell__Q9l3Q">
          <div className="HomePageNew_sectionHeading__Xfprd HomePageNew_sectionHeadingCentered__ZdUIn">
            <p className="HomePageNew_eyebrow__jQgOh HomePageNew_eyebrowLight__2MJ0N">
              Our Services
            </p>
            <h2 style={{ color: '#ffffff' }}>
              Technology services tailored to your vision.
            </h2>
            <p style={{ color: 'rgba(255, 255, 255, 0.72)' }}>
              From custom mobile apps and web platforms to complete end-to-end tech works,
              we build scalable digital solutions for your growth.
            </p>
          </div>

          <div className="synvaan-services-dark-grid">
            {serviceItems.map((s, idx) => {
              const extras = getItemExtras(s);
              const slug = slugify(s.title);
              return (
                <article className="synvaan-glass-card" key={s.id || idx}>
                  <div>
                    <div className="synvaan-glass-top">
                      <div className="synvaan-glass-icon">{renderIcon(s.icon)}</div>
                      <span className="synvaan-glass-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>

                    <div className="synvaan-dark-chips">
                      {extras.chips.map((chip) => (
                        <span className="synvaan-dark-chip" key={chip}>{chip}</span>
                      ))}
                    </div>
                  </div>

                  <div className="synvaan-glass-footer">
                    <button
                      type="button"
                      className="synvaan-btn-gradient"
                      style={{ width: '100%' }}
                      onClick={() => openEnquiry(s.title)}
                    >
                      <span>Get in Touch →</span>
                    </button>
                    <Link className="synvaan-dark-link" to={`/item/${slug}`}>
                      <span>Explore Service Page →</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <EnquiryModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          selectedService={selectedService}
          servicesList={items}
        />

        <VideoModal
          isOpen={videoModalOpen}
          onClose={() => setVideoModalOpen(false)}
          title="Smart Inventory — Product Demo"
          videoSrc="/videos/smart-inventory.mp4"
        />
      </section>
    </>
  );
}
