import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Highlights } from './components/Highlights';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OrderBand } from './components/OrderBand';
import { Products } from './components/Products';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Products />
        <OrderBand />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
