import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import VideoGallery from './components/VideoGallery';

export default function Videos() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: '"Noto Sans KR", sans-serif' }}>
      <Header />
      <main className="pt-16">
        <VideoGallery />
      </main>
      <Footer />
    </div>
  );
}