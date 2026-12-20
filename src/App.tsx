import { Header } from "./components/layout/Header";
import { Hero } from "./components/sections/Hero";
import { AboutSection } from "./components/sections/AboutSection";
import { ServicesSection } from "./components/sections/ServicesSection";

export function App() {
  return (
    <div className="min-h-screen bg-[#09090B] text-white selection:bg-white selection:text-black">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ServicesSection />
      </main>
    </div>
  );
}

export default App;
