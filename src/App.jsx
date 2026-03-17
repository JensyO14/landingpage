import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problems from './components/Problems';
import Solution from './components/Solution';
import Benefits from './components/Benefits';
import Products from './components/Products';
import HowToBuy from './components/HowToBuy';
import Branches from './components/Branches';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Solution />
        <Benefits />
        <Products />
        <HowToBuy />
        <Branches />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

export default App;
