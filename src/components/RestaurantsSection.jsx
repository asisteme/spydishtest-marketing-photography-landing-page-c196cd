import { FaChartLine, FaBullhorn, FaMailBulk } from 'react-icons/fa';

export default function RestaurantsSection() {
  return (
    <section id="restaurants" style={{ background: '#ffffff' }}>
      <div className="container">
        <h2>For Restaurants</h2>
        <p className="lead">
          Take the guesswork out of decision-making. SpyDishTest Pro arms you with real-time
          competitor intelligence, AI-driven marketing tools, and insightful reports.
        </p>

        <div className="grid-3">
          <div className="card">
            <FaChartLine size={36} color="#4c4c96" />
            <h3 style={{ margin: '16px 0' }}>Data Analysis Suite</h3>
            <ul style={{ paddingLeft: 20 }}>
              <li>Competitor Pricing Intelligence</li>
              <li>Dish Ranking &amp; Sentiment Insights</li>
              <li>Diner Interest Heatmaps</li>
            </ul>
          </div>

          <div className="card">
            <FaBullhorn size={36} color="#4c4c96" />
            <h3 style={{ margin: '16px 0' }}>AI Campaigns</h3>
            <p>
              Personalize promotions, optimize ad spend, and trigger smart pricing adjustments based
              on demand and feedback.
            </p>
          </div>

          <div className="card">
            <FaMailBulk size={36} color="#4c4c96" />
            <h3 style={{ margin: '16px 0' }}>Weekly Executive Reports</h3>
            <p>
              Receive concise summaries of market movements, reviews, and actionable takeaways right
              in your inbox.
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <a
            href="https://wa.me/11234567890?text=I%20want%20SpyDishTest%20Pro"
            className="cta-btn"
          >
            Request Pro Demo
          </a>
        </div>
      </div>
    </section>
  );
}
