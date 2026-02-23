import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-levana-white pt-12 pb-6 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Upper Footer: Links & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-32">
          {/* Column 1: Newsletter */}
          <div className="md:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.6em] text-levana-stone mb-8">
              Stay in the Circle
            </p>
            <div className="relative group max-w-sm">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="w-full bg-transparent border-b border-levana-stone/20 py-4 text-xs tracking-widest outline-none focus:border-white transition-colors duration-500 placeholder:text-levana-stone/40"
              />
              <button className="absolute right-0 bottom-4 text-[10px] uppercase tracking-widest opacity-0 group-focus-within:opacity-100 transition-opacity duration-500">
                Subscribe
              </button>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3 md:col-start-8">
            <p className="text-[9px] uppercase tracking-[0.5em] text-levana-stone mb-8">
              Navigation
            </p>
            <ul className="space-y-4">
              {["Archive", "Collection", "Atelier", "Ethics"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-xs uppercase tracking-widest hover:text-levana-stone transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social */}
          <div className="md:col-span-2">
            <p className="text-[9px] uppercase tracking-[0.5em] text-levana-stone mb-8">
              Social
            </p>
            <ul className="space-y-4">
              {["Instagram", "Pinterest", "Vogue Runway"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-xs uppercase tracking-widest hover:text-levana-stone transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lower Footer: The Grand Logo */}
        <div className="relative">
          <div className="flex justify-between items-end mb-8 relative z-10">
            <p className="text-[8px] uppercase tracking-[0.4em] text-levana-stone">
              Designed in Florence / Made for Eternity
            </p>
            <p className="text-[8px] uppercase tracking-[0.4em] text-levana-stone">
              © 2026 LÉVANA
            </p>
          </div>

          {/* Oversized Signature Typography */}
          <div className="overflow-hidden text-[22vw] ">
            <motion.h1
              initial={{ y: "100%" }}
              whileInView={{ y: "10%" }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-[22vw] font-serif leading-none tracking-tighter text-white opacity-[0.03] select-none pointer-events-none"
            >
              LÉVANA
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Thin Bottom Accent Line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent mt-8" />
    </footer>
  );
};

export default Footer;
