import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#323261',
        color: '#f1f1f6',
        padding: '40px 20px',
        textAlign: 'center'
      }}
    >
      <div className="container">
        <p style={{ marginBottom: 12 }}>
          &copy; {new Date().getFullYear()} SpyDishTest. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 16 }}>
          <a
            href="#"
            aria-label="Facebook"
            style={{ color: '#f1f1f6', transition: 'var(--transition)' }}
          >
            <FaFacebook size={24} />
          </a>
          <a
            href="#"
            aria-label="Instagram"
            style={{ color: '#f1f1f6', transition: 'var(--transition)' }}
          >
            <FaInstagram size={24} />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            style={{ color: '#f1f1f6', transition: 'var(--transition)' }}
          >
            <FaLinkedin size={24} />
          </a>
        </div>
        <small>Contact: <a href="mailto:gaorgaoe@gmail.com" style={{ color: '#fc8c05' }}>gaorgaoe@gmail.com</a></small>
      </div>
    </footer>
  );
}
