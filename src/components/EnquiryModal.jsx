import { useEffect, useState } from 'react';
import '../styles/EnquiryModal.css';

const ENQUIRY_API = 'http://localhost:5001/api/enquiries';

export default function EnquiryModal({ isOpen, onClose, selectedService, servicesList = [] }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(selectedService || '');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setService(selectedService || (servicesList[0]?.title ?? 'Inventory Management'));
      setSubmitted(false);
      setError('');
    }
  }, [isOpen, selectedService, servicesList]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !service.trim()) {
      setError('Please fill in your name, email, and select a product/service.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res = await fetch(ENQUIRY_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service: service.trim(),
          description: description.trim(),
        }),
      });

      if (!res.ok) throw new Error('Failed to submit');

      setSubmitted(true);
      setName('');
      setEmail('');
      setDescription('');
    } catch (err) {
      setError('Unable to send enquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="synvaan-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="synvaan-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="synvaan-modal-close"
          onClick={onClose}
          aria-label="Close popup"
        >
          ×
        </button>

        {submitted ? (
          <div className="synvaan-modal-success">
            <div className="synvaan-success-icon">
              <svg fill="none" height="28" viewBox="0 0 24 24" width="28" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4">
                <path d="m5 12 5 5L20 7" />
              </svg>
            </div>
            <h3>Enquiry Sent!</h3>
            <p>
              Thank you for reaching out regarding <strong>{service}</strong>. Our team will get
              back to you shortly.
            </p>
            <button type="button" className="synvaan-modal-submit" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="synvaan-modal-eyebrow">Get in Touch</p>
            <h3 className="synvaan-modal-title">Send an Enquiry</h3>
            <p className="synvaan-modal-subtitle">
              Tell us a little about what you need and our team will connect with you.
            </p>

            {error && <div className="synvaan-modal-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="synvaan-modal-field">
                <label>Your Name *</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="synvaan-modal-field">
                <label>Email Address *</label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="synvaan-modal-field">
                <label>Related Product / Service *</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  required
                >
                  {servicesList.map((s) => (
                    <option key={s.id || s.title} value={s.title}>
                      {s.title} ({s.category || 'Service'})
                    </option>
                  ))}
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>

              <div className="synvaan-modal-field">
                <label>
                  Description <span>(Optional)</span>
                </label>
                <textarea
                  rows="3"
                  placeholder="Share any specific requirements or questions..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <button type="submit" className="synvaan-modal-submit" disabled={submitting}>
                {submitting ? 'Sending...' : 'Submit Enquiry →'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
