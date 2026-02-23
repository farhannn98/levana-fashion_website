import { useEffect } from "react";
import Lenis from "lenis";
import Hero from "./sections/Hero";
import Navbar from "./components/Navbar";
import Philosophy from "./sections/Philosophy";
import Collection from "./sections/Collection";
import Craftsmanship from "./sections/Craftsmanship";
import Muse from "./sections/Muse";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";

function App() {
  // Setup Smooth Scroll (Lenis)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // PINDAHKAN Navbar ke dalam return di bawah ini
  return (
    <main className="bg-levana-white">
      {/* 1. Kursor Kustom */}
      <CustomCursor />
      {/* 2. Navigasi ditaruh di sini agar muncul di atas semua section */}
      <Navbar />
      {/* 3. Bagian Utama Website */}
      <Hero />
      <div className="relative z-10">
        <Philosophy />
      </div>
      <Collection />
      <Craftsmanship />
      <Muse />
      <Footer />
      {/* 4. Footer */}
      <footer className="py-4 text-center border-t border-levana-stone/20 bg-[#050505]">
        <p className="font-serif italic text-levana-stone">
          © 2026 Farhan Ariyadi - LÉVANA ÉTHIQUE
        </p>
      </footer>
    </main>
  );
}

export default App;
