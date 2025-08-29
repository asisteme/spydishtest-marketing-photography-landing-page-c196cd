export default function ContactSection() {
  return (
    <section id="contact" style={{ background: '#fff' }}>
      <div className="container">
        <h2>Contact Us</h2>
        <p className="lead">
          Ready to elevate your dining experience or want to see SpyDishTest in action? Drop us a
          message—our team will respond within one business day.
        </p>

        <form
          className="card"
          style={{ maxWidth: 600, margin: '0 auto' }}
          action="https://formsubmit.co/gaorgaoe@gmail.com"
          method="POST"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <input
              type="text"
              name="name"
              required
              placeholder="Your Name"
              style={{
                padding: 12,
                borderRadius: 'var(--radius)',
                border: '1px solid #ccc',
                fontSize: '1rem'
              }}
            />
            <input
              type="email"
              name="email"
              required
              placeholder="Your Email"
              style={{
                padding: 12,
                borderRadius: 'var(--radius)',
                border: '1px solid #ccc',
                fontSize: '1rem'
              }}
            />
            <textarea
              name="message"
              rows="5"
              placeholder="How can we help you?"
              style={{
                padding: 12,
                borderRadius: 'var(--radius)',
                border: '1px solid #ccc',
                fontSize: '1rem'
              }}
              required
            ></textarea>
            <button type="submit">Send Message</button>
          </div>
        </form>
      </div>
    </section>
  );
}
