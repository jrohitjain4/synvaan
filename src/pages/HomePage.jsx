import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import YearEndNote from '../components/YearEndNote';
import Services from '../components/Services';
import Expenses from '../components/Expenses';
import AccountsPayable from '../components/AccountsPayable';
import Proof from '../components/Proof';
import Testimonial from '../components/Testimonial';
import FAQ from '../components/FAQ';
import Airwallex from '../components/Airwallex';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <div
          id="top"
          className="HomePageNew_root___N4cW"
          style={{ fontFamily: 'var(--font-dm-sans), "DM Sans", sans-serif' }}
        >
          <Hero />
          <About />
          <YearEndNote />
          <Services />
          <Expenses />
          <AccountsPayable />
          <Proof />
          <Testimonial />
          <FAQ />
          <Airwallex />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
