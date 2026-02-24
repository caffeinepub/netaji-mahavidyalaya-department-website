import Header from './components/Header';
import HeroCard from './components/HeroCard';
import AboutSection from './components/AboutSection';
import FacultySection from './components/FacultySection';
import CoursesSection from './components/CoursesSection';
import EventsSection from './components/EventsSection';
import GallerySection from './components/GallerySection';
import QuickLinksCard from './components/QuickLinksCard';
import ContactInfoCard from './components/ContactInfoCard';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 max-w-site mx-auto w-full px-4 sm:px-6 py-6">
        {/* Two-column grid: main content + sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5">
          {/* Main Content Column */}
          <main>
            <HeroCard />
            <AboutSection />
            <FacultySection />
            <CoursesSection />
            <EventsSection />
            <GallerySection />
          </main>

          {/* Sidebar Column */}
          <aside className="flex flex-col">
            <QuickLinksCard />
            <ContactInfoCard />
            <ContactForm />
          </aside>
        </div>

        <Footer />
      </div>
    </div>
  );
}
