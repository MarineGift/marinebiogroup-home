import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import HeroSection from './components/HeroSection';
import ApplicationSection from './components/ApplicationSection';
import ValuePropositionSection from './components/ValuePropositionSection';
import ContactSection from './components/ContactSection';

export default function PaperFiller() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: '"Inter", "Roboto", sans-serif' }}>
      <Header />
      <main>
        <HeroSection />
        <ApplicationSection />
        <ValuePropositionSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
