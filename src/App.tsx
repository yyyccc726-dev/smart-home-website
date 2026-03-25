import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import BrandShowcase from './sections/BrandShowcase';
import Products from './sections/Products';
import VoiceControl from './sections/VoiceControl';
import DistributorCTA from './sections/DistributorCTA';
import Compatibility from './sections/Compatibility';
import Newsletter from './sections/Newsletter';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <BrandShowcase />
        <Products />
        <VoiceControl />
        <DistributorCTA />
        <Compatibility />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
