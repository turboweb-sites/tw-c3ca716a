import Header from './components/Header';
import Hero from './components/Hero';
import UpdateBanner from './components/UpdateBanner';
import Services from './components/Services';
import TechStack from './components/TechStack';
import Portfolio from './components/Portfolio';
import HowWeWork from './components/HowWeWork';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ParticlesBackground from './components/ParticlesBackground';

export default function App() {
  return (
    <div className="relative min-h-screen bg-dark-900">
      <ParticlesBackground />
      <Header />
      <main>
        <Hero />
        <UpdateBanner />
        <Services />
        <TechStack />
        <Portfolio />
        <HowWeWork />
        <Pricing />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}