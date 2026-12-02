import { useEffect, useState } from 'react';
import EnquiryModal from './EnquiryModal';
import VideoModal from './VideoModal';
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
    linkText: 'Get in Touch',
    linkUrl: '#contact',
  },
  {
    id: '2',
    title: 'DocSmart',
    category: 'Product',
    icon: 'file',
    description:
      'Intelligent document management and automation platform to organize, digitize, and streamline business workflows effortlessly.',
    linkText: 'Get in Touch',
    linkUrl: '#contact',
  },
  {
    id: '3',
    title: 'Crown Comfort',
    category: 'Product',
    icon: 'sparkles',
    description:
      'Smart comfort and lifestyle solution crafted for superior quality, reliability, and everyday excellence.',
    linkText: 'Get in Touch',
    linkUrl: '#contact',
  },
  {
    id: '4',
    title: 'App Development',
    category: 'Service',
    icon: 'users',
    description:
      'Custom iOS, Android, and cross-platform mobile applications engineered for smooth performance, intuitive UX, and scale.',
    linkText: 'Get in Touch',
    linkUrl: '#contact',
  },
  {
    id: '5',
    title: 'Web Development',
    category: 'Service',
    icon: 'code',
    description:
      'Modern, high-converting websites, dashboards, and full-stack web platforms built with clean architecture and speed.',
    linkText: 'Get in Touch',
    linkUrl: '#contact',
  },
  {
    id: '6',
    title: 'All Tech Works',
    category: 'Service',
    icon: 'shield',
    description:
      'End-to-end technology solutions including cloud setup, API integrations, workflow automation, and ongoing technical support.',
    linkText: 'Get in Touch',
    linkUrl: '#contact',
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
    case 'leaf':
      return (
        <svg aria-hidden="true" fill="none" height="24" viewBox="0 0 24 24" width="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
          <path d="M20 4C11 4 5 8.5 5 15c0 2.5 1.5 4 4 4 6.5 0 11-6 11-15Z" />
          <path d="M4 21c2.5-5.5 6.5-8.5 12-11" />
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
      .catch(() => {
        // Fallback to DEFAULT_ITEMS if backend is offline
      });
  }, []);

  const openEnquiry = (title) => {
    setSelectedService(title);
    setModalOpen(true);
  };

  const products = items.filter((s) => s.category === 'Product');
  const serviceItems = items.filter((s) => s.category !== 'Product');

  const renderCard = (s, idx) => {
    const isProduct = s.category === 'Product';
    const isSmartInventory = s.title?.toLowerCase().includes('smart inventory');
    return (
      <article
        className="synvaan-service-card"
        key={s.id || idx}
        style={isSmartInventory ? { cursor: 'pointer' } : undefined}
        onClick={isSmartInventory ? () => setVideoModalOpen(true) : undefined}
      >
        <div>
          <div className="synvaan-card-top">
            <div className="synvaan-card-icon-wrap">
              <div
                className={`synvaan-card-icon ${
                  isProduct ? 'synvaan-icon-product' : 'synvaan-icon-service'
                }`}
              >
                {renderIcon(s.icon)}
              </div>
              {s.category && (
                <span
                  className={`synvaan-card-badge ${
                    isProduct ? 'synvaan-badge-product' : 'synvaan-badge-service'
                  }`}
                >
                  {s.category}
                </span>
              )}
              {isSmartInventory && (
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '5px 10px',
                    borderRadius: '999px',
                    background: '#1f1b24',
                    color: '#ffffff',
                  }}
                >
                  ▶ Watch Demo
                </span>
              )}
            </div>
            <span className="synvaan-card-num">
              {String(idx + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="synvaan-card-body">
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </div>
        </div>

        <div className="synvaan-card-footer">
          <button
            type="button"
            className="synvaan-touch-btn"
            onClick={(e) => {
              e.stopPropagation();
              openEnquiry(s.title);
            }}
          >
            <span>Get in Touch</span>
            <svg aria-hidden="true" fill="none" height="17" viewBox="0 0 24 24" width="17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </button>
        </div>
      </article>
    );
  };

  return (
    <>
      {/* SECTION 1: OUR PRODUCTS */}
      <section
        className="HomePageNew_hrSection__8VnhW HomePageNew_section___dLsA synvaan-services-section"
        id="products"
      >
        <div className="HomePageNew_shell__Q9l3Q">
          <div className="HomePageNew_sectionHeading__Xfprd HomePageNew_sectionHeadingCentered__ZdUIn">
            <p className="HomePageNew_eyebrow__jQgOh">Our Products</p>
            <h2>Flagship products built for modern teams.</h2>
            <p>
              Smart, reliable, and easy-to-adopt products—Smart Inventory, DocSmart, and
              Crown Comfort—crafted to elevate everyday operations.
            </p>
          </div>

          <div className="synvaan-services-grid">
            {products.map((s, idx) => renderCard(s, idx))}
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR SERVICES */}
      <section
        className="HomePageNew_section___dLsA synvaan-services-section synvaan-services-section--white"
        id="services"
      >
        <div className="HomePageNew_shell__Q9l3Q">
          <div className="HomePageNew_sectionHeading__Xfprd HomePageNew_sectionHeadingCentered__ZdUIn">
            <p className="HomePageNew_eyebrow__jQgOh">Our Services</p>
            <h2>Technology services tailored to your vision.</h2>
            <p>
              From custom mobile apps and web platforms to complete end-to-end tech works,
              we build scalable digital solutions for your growth.
            </p>
          </div>

          <div className="synvaan-services-grid">
            {serviceItems.map((s, idx) => renderCard(s, idx))}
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
