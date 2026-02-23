import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Efek Parallax: Background bergerak lebih lambat (turun 200px)
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  // Efek Fade Out: Teks menghilang perlahan saat scroll ke bawah
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-levana-charcoal"
    >
      {/* 1. Background Image dengan Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000"
          alt="Lévana Silk"
          className="h-full w-full object-cover opacity-60 scale-110"
        />
        {/* Overlay agar teks kontras (Luxury Vignette) */}
        <div className="absolute inset-0 bg-gradient-to-b from-levana-charcoal/40 via-transparent to-levana-white" />
      </motion.div>

      {/* 2. Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4"
      >
        <motion.span
          initial={{ opacity: 0, letterSpacing: "1em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-6 text-[10px] uppercase text-levana-white/80 md:text-xs"
        >
          Est. 2026 — Paris
        </motion.span>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[18vw] leading-none tracking-tighter text-levana-white md:text-[15vw]"
          >
            LÉVANA
          </motion.h1>
        </div>

        <div className="mt-8 flex flex-col items-center">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 1.2 }}
            className="h-[1px] w-24 bg-levana-stone/50 mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="max-w-[280px] font-sans text-[10px] uppercase leading-relaxed tracking-[0.3em] text-levana-white/70 md:max-w-md md:text-xs"
          >
            A Symphony of Sustainable Elegance <br />& Ancestral Craftsmanship
          </motion.p>
        </div>
      </motion.div>

      {/* 3. Scroll Indicator (Elemen pemanis di bawah) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[8px] uppercase tracking-[0.2em] text-levana-charcoal/50">
            Scroll
          </span>
          <div className="h-10 w-[1px] bg-gradient-to-b from-levana-charcoal/50 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
