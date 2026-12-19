import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectShowcase } from './components/ProjectShowcase';
import { TechStackMatrix } from './components/TechStackMatrix';
import { TerminalWidget } from './components/TerminalWidget';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const handleOpenTerminal = () => {
    const elem = document.getElementById('terminal');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <a
        href="#applications"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:border-2 focus:border-ink focus:bg-mustard focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase"
      >
        Skip to apps
      </a>

      <Navbar />

      <main className="flex-1">
        <Hero onOpenTerminal={handleOpenTerminal} />
        <ProjectShowcase />
        <TechStackMatrix />
        <TerminalWidget />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
