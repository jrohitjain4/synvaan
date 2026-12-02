import { useEffect, useState } from 'react';
import EnquiryModal from './EnquiryModal';
import '../styles/Services.css';

const API_URL = 'http://localhost:5000/api/services';

const DEFAULT_SERVICES = [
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
    title: 'App, Web & All Tech Works',
    category: 'Service',
    icon: 'code',
    description:
      'Custom web applications, mobile apps, cloud integrations, and end-to-end technology solutions tailored to accelerate your business growth.',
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
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
          <path d="M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 5" />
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
  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setServices(data);
        }
      })
      .catch(() => {
        // Fallback to DEFAULT_SERVICES if backend is offline
      });
  }, []);

  const openEnquiry = (title) => {
    setSelectedService(title);
    setModalOpen(true);
  };

  const products = services.filter((s) => s.category === 'Product');
  const serviceItems = services.filter((s) => s.category !== 'Product');

  const renderCard = (s, idx) => {
    const isProduct = s.category === 'Product';
    return (
      <article className="synvaan-service-card" key={s.id || idx}>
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
            onClick={() => openEnquiry(s.title)}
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
    <section
      className="HomePageNew_hrSection__8VnhW HomePageNew_section___dLsA synvaan-services-section"
      id="services"
    >
      <div className="HomePageNew_shell__Q9l3Q">
        <div className="HomePageNew_sectionHeading__Xfprd HomePageNew_sectionHeadingCentered__ZdUIn">
          <p className="HomePageNew_eyebrow__jQgOh">Our Products &amp; Services</p>
          <h2>Solutions built to power your business growth.</h2>
          <p>
            Explore our products—Smart Inventory, DocSmart, and Crown Comfort—alongside
            App, Web &amp; All Tech Works services tailored for modern businesses.
          </p>
        </div>

        {products.length > 0 && (
          <div className="synvaan-group-block">
            <div className="synvaan-group-label">Our Products</div>
            <div className="synvaan-services-grid">
              {products.map((s, idx) => renderCard(s, idx))}
            </div>
          </div>
        )}

        {serviceItems.length > 0 && (
          <div className="synvaan-group-block" style={{ marginTop: products.length > 0 ? '48px' : 0 }}>
            <div className="synvaan-group-label">Our Services</div>
            <div
              className={
                serviceItems.length === 1
                  ? 'synvaan-services-grid synvaan-services-grid--single'
                  : 'synvaan-services-grid'
              }
            >
              {serviceItems.map((s, idx) => renderCard(s, idx))}
            </div>
          </div>
        )}
      </div>

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedService={selectedService}
        servicesList={services}
      />
    </section>
  );
}
