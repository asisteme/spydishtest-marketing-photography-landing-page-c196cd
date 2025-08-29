import { FaUtensils, FaRegStar, FaSearchLocation } from 'react-icons/fa';

export default function DinersSection() {
  return (
    <section id="diners">
      <div className="container">
        <h2>For Diners</h2>
        <p className="lead">
          Discover restaurants and dishes tailored to your cravings—all through a friendly WhatsApp
          chat.
        </p>

        <div className="grid-2">
          {/* Left: Benefits */}
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '1.05rem' }}>
            <li style={{ marginBottom: 24, display: 'flex', gap: 16 }}>
              <FaSearchLocation size={28} color="#4c4c96" />
              <span>
                <strong>Explore restaurants</strong> near you based on cuisine, budget, and mood.
              </span>
            </li>
            <li style={{ marginBottom: 24, display: 'flex', gap: 16 }}>
              <FaUtensils size={28} color="#4c4c96" />
              <span>
                <strong>Discover featured dishes</strong> and trending menus in your area.
              </span>
            </li>
            <li style={{ display: 'flex', gap: 16 }}>
              <FaRegStar size={28} color="#4c4c96" />
              <span>
                <strong>Read reviews &amp; rankings</strong> for specific dishes to choose
                confidently.
              </span>
            </li>
          </ul>

          {/* Right: Chat Illustration */}
          <div className="card">
            <img
              src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=800"
              alt="Chat with SpyDishTest bot"
            />
            <p style={{ marginTop: 12, fontSize: '.9rem', color: '#555' }}>
              Sample conversation inside WhatsApp showing personalized recommendations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
