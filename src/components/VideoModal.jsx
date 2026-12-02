export default function VideoModal({ isOpen, onClose, title, videoSrc }) {
  if (!isOpen) return null;

  return (
    <div
      className="synvaan-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Product Demo Video'}
    >
      <div
        className="synvaan-modal"
        style={{ maxWidth: '780px', padding: '24px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="synvaan-modal-close"
          onClick={onClose}
          aria-label="Close video"
        >
          ×
        </button>

        <p className="synvaan-modal-eyebrow">Product Showcase</p>
        <h3 className="synvaan-modal-title" style={{ marginBottom: '16px' }}>
          {title || 'Smart Inventory'}
        </h3>

        <div
          style={{
            borderRadius: '16px',
            overflow: 'hidden',
            background: '#111111',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.18)',
          }}
        >
          <video
            src={videoSrc}
            controls
            autoPlay
            playsInline
            style={{ width: '100%', maxHeight: '70vh', display: 'block' }}
          />
        </div>
      </div>
    </div>
  );
}
