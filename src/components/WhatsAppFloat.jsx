export default function WhatsAppFloat() {
  return (
    <>
      <a
        href="https://wa.me/918180885474?text=Hi%20Synvaan%20team%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="synvaan-whatsapp-float"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          width="30"
          height="30"
          fill="#ffffff"
          aria-hidden="true"
        >
          <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.356.615 4.656 1.784 6.683L2.56 29.333l6.822-1.789A13.28 13.28 0 0 0 16.002 29.333C23.36 29.333 29.333 23.36 29.333 16c0-7.36-5.973-13.333-13.331-13.333zm7.768 18.817c-.325.917-1.91 1.753-2.64 1.855-.68.095-1.54.135-2.487-.166-.575-.183-1.312-.426-2.256-.834-3.972-1.714-6.565-5.71-6.763-5.975-.197-.265-1.615-2.148-1.615-4.097 0-1.949 1.022-2.907 1.384-3.303.362-.396.79-.495 1.054-.495.264 0 .527.002.758.014.243.012.569-.092.89.679.329.792 1.12 2.737 1.219 2.935.099.198.165.429.033.693-.132.265-.198.43-.395.661-.198.23-.416.515-.594.691-.198.198-.404.413-.173.81.23.396 1.024 1.69 2.199 2.738 1.51 1.347 2.783 1.765 3.179 1.963.396.198.627.165.858-.099.231-.264.99-1.156 1.254-1.553.264-.396.528-.33.89-.198.363.132 2.309 1.089 2.705 1.287.396.198.66.297.759.462.099.165.099.957-.226 1.874z" />
        </svg>
      </a>

      <style>{`
        .synvaan-whatsapp-float {
          position: fixed;
          bottom: 24px;
          right: 24px;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: #25D366;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 24px rgba(37, 211, 102, 0.42);
          z-index: 900;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .synvaan-whatsapp-float:hover {
          transform: translateY(-3px) scale(1.06);
          box-shadow: 0 12px 30px rgba(37, 211, 102, 0.55);
        }
      `}</style>
    </>
  );
}
