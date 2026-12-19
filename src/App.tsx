import { Header } from "./components/layout/Header";
import { Hero } from "./components/sections/Hero";

export function App() {
  return (
    <div className="min-h-screen bg-[#09090B] text-white selection:bg-white selection:text-black">
      <Header />
      <main>
        <Hero />
      </main>
    </div>
  );
}

export default App;
