import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Sofia M.',
    role: 'Foodie &amp; Blogger',
    quote:
      'SpyDishTest has become my go-to. I get spot-on dish recommendations and avoid dining disasters!'
  },
  {
    name: 'Chef Luis G.',
    role: 'Head Chef, Mercado Bistro',
    quote:
      'The competitor insights helped us refine our menu pricing and boosted sales by 18% in two months.'
  },
  {
    name: 'Karen P.',
    role: 'Restaurant Owner, Sunset Grill',
    quote:
      'Their weekly reports are invaluable—concise, visual, and actionable. It feels like having an analyst on staff.'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="container">
        <h2>Success Stories</h2>
        <div className="grid-3">
          {testimonials.map((t) => (
            <div className="card" key={t.name}>
              <FaQuoteLeft size={24} color="#fc8c05" />
              <p style={{ margin: '16px 0 24px', fontStyle: 'italic' }}>&quot;{t.quote}&quot;</p>
              <strong>{t.name}</strong>
              <p style={{ color: '#777', fontSize: '.9rem' }}>{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
