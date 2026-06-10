
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import HeroSection from './components/HeroSection';
import TechnologySection from './components/TechnologySection';
import ProductsSection from './components/ProductsSection';
import ResearchSection from './components/ResearchSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: '"Noto Sans KR", sans-serif' }}>
      <Header />
      <main>
        <HeroSection />
        <TechnologySection />
        <ProductsSection />
        <ResearchSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
