import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { AboutSection } from "./components/sections/AboutSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { ProcessSection } from "./components/sections/ProcessSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ExpertsSection } from "./components/sections/ExpertsSection";
import { TestimonialsSection } from "./components/sections/TestimonialsSection";
import { JournalSection } from "./components/sections/JournalSection";
import { FaqSection } from "./components/sections/FaqSection";
import { ConsultationSection } from "./components/sections/ConsultationSection";

export function App() {
  return (
    <div className="min-h-screen bg-[#09090B] text-white selection:bg-white selection:text-black">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <ProjectsSection />
        <ExpertsSection />
        <TestimonialsSection />
        <JournalSection />
        <FaqSection />
        <div id="contact" />
        <ConsultationSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
