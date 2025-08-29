import Header from './components/Header.jsx';
import DinersSection from './components/DinersSection.jsx';
import RestaurantsSection from './components/RestaurantsSection.jsx';
import Testimonials from './components/Testimonials.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <DinersSection />
        <RestaurantsSection />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
