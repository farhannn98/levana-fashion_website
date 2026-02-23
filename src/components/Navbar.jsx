import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useState } from "react";

const Navbar = () => {
  const { scrollY } = useScroll();
  const [isOpen, setIsOpen] = useState(false); // State untuk mobile menu

  const navPadding = useTransform(scrollY, [0, 100], ["40px", "24px"]);
  const navBgOpacity = useTransform(scrollY, [0, 100], [0, 0.05]);
  const blurValue = useTransform(scrollY, [0, 100], [0, 10]);

  const navLinks = [
    { name: "Philosophy", id: "philosophy" },
    { name: "Collection", id: "collection" },
    { name: "Craftsmanship", id: "craftsmanship" },
    { name: "Atelier", id: "muse" },
  ];

  return (
    <>
      <motion.nav
        style={{
          paddingTop: navPadding,
          paddingBottom: navPadding,
        }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-[100] flex justify-between items-center px-8 md:px-16 mix-blend-difference text-white transition-all"
      >
        {/* LOGO */}
        <a href="#hero" className="relative overflow-hidden block">
          <span className="text-2xl font-serif tracking-[0.2em]">LÉVANA</span>
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center gap-12 text-[9px] uppercase tracking-[0.6em] font-light">
          {navLinks.map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              whileHover={{ y: -2, opacity: 0.6 }}
              className="relative group"
            >
              <span>{item.name}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-500 group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        {/* BURGER BUTTON (Mobile & Tablet) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden flex flex-col gap-2 z-[110] outline-none"
        >
          <motion.div
            animate={isOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
            className="w-6 h-[1px] bg-white"
          />
          <motion.div
            animate={isOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
            className="w-6 h-[1px] bg-white"
          />
        </button>

        {/* BACKGROUND SCROLL EFFECT */}
        <motion.div
          style={{
            opacity: navBgOpacity,
            backdropFilter: `blur(${blurValue}px)`,
          }}
          className="absolute inset-0 -z-10 bg-white"
        />
      </motion.nav>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-[#080808] z-[105] flex flex-col items-center justify-center lg:hidden"
          >
            <div className="flex flex-col gap-8 text-center">
              {navLinks.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  onClick={() => setIsOpen(false)}
                  className="text-white text-3xl font-serif tracking-widest italic"
                >
                  {item.name}
                </motion.a>
              ))}
            </div>

            {/* Footer Overlay */}
            <div className="absolute bottom-12 text-levana-stone text-[10px] uppercase tracking-[0.5em]">
              Florence — Atelier 2026
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
