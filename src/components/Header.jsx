import { FaWhatsapp } from 'react-icons/fa';

export default function Header() {
  return (
    <header
      style={{
        background: `linear-gradient(rgba(50,50,97,.7), rgba(50,50,97,.7)), url('https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1600') center/cover no-repeat`,
        padding: '120px 20px',
        color: '#ffffff',
        textAlign: 'center'
      }}
    >
      <div className="container">
        <img
          src="https://storage.googleapis.com/tapthetable/assets/1406217/inbox/1000860753445699232/logo_spydish.png"
          alt="SpyDishTest logo"
          style={{ maxWidth: 120, margin: '0 auto 24px' }}
        />
        <h1 style={{ fontSize: '2.5rem', marginBottom: 24, color: '#f1f1f6' }}>
          SpyDishTest: Smart Dining, Powered by Data
        </h1>
        <p style={{ maxWidth: 700, margin: '0 auto 40px', fontSize: '1.125rem' }}>
          Connect with restaurants via WhatsApp, explore dishes you love, and empower restaurateurs
          with actionable insights—all in one innovative platform.
        </p>
        <a
          href="https://wa.me/11234567890?text=Hi%20SpyDishTest%20bot!"
          className="cta-btn"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
        >
          <FaWhatsapp size={20} />
          Start Now
        </a>
      </div>
    </header>
  );
}
