import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

const Craftsmanship = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Animasi Smooth & Parallax
  const scale = useSpring(useTransform(scrollYProgress, [0.1, 0.6], [1.3, 1]), {
    stiffness: 60,
    damping: 20,
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const floatImgY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const imgReveal = useTransform(scrollYProgress, [0.1, 0.5], ["100%", "0%"]);

  return (
    <section
      id="craftsmanship"
      ref={containerRef}
      className="py-40 md:py-10 bg-[#080808] text-levana-white overflow-hidden relative"
    >
      {/* 1. Large Background Texture (Abstrak) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none">
        <h1 className="text-[40vw] font-serif leading-none absolute -bottom-20 -left-20 italic">
          Art
        </h1>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-16 lg:gap-0 items-center">
          {/* --- LEFT SIDE: NARRATIVE --- */}
          <motion.div
            style={{ y: textY }}
            className="w-full lg:col-span-5 relative z-30"
          >
            <header className="mb-12">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "60px" }}
                className="h-[1px] bg-levana-stone mb-6"
              />
              <span className="text-levana-stone uppercase text-[9px] tracking-[0.8em] font-medium block mb-4">
                The Heritage Protocol
              </span>
              <h2 className="text-6xl md:text-8xl font-serif leading-[0.9] tracking-tighter">
                Purity <br />
                <span className="italic font-light text-levana-stone ml-8 md:ml-16">
                  Defined.
                </span>
              </h2>
            </header>

            <div className="space-y-12">
              <div className="relative">
                <p className="text-levana-white/60 leading-relaxed font-light text-xl md:text-2xl font-serif italic max-w-sm">
                  "Kami tidak mengejar kecepatan. Kami mengejar keabadian
                  melalui setiap serat yang ditenun dengan tangan."
                </p>
                <div className="absolute -left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-levana-stone/40 to-transparent" />
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-10 pt-4 max-w-sm">
                <div className="group">
                  <p className="text-levana-stone text-[10px] uppercase tracking-widest mb-3 group-hover:text-white transition-colors">
                    Thread Count
                  </p>
                  <p className="text-xl font-serif italic">800+ Organic</p>
                </div>
                <div className="group">
                  <p className="text-levana-stone text-[10px] uppercase tracking-widest mb-3 group-hover:text-white transition-colors">
                    Origin
                  </p>
                  <p className="text-xl font-serif italic">Como, Italy</p>
                </div>
              </div>

              {/* Minimalist Action */}
              <motion.button
                whileHover={{ gap: "2.5rem" }}
                className="flex items-center gap-6 group border-b border-levana-stone/20 pb-4 transition-all"
              >
                <span className="text-[10px] uppercase tracking-[0.5em] font-bold">
                  Discover The Atelier
                </span>
                <span className="text-xl group-hover:translate-x-2 transition-transform duration-500">
                  →
                </span>
              </motion.button>
            </div>
          </motion.div>

          {/* --- RIGHT SIDE: VISUAL COMPOSITION --- */}
          <div className="w-full lg:col-span-6 lg:col-start-7 relative">
            {/* Main Visual Frame */}
            <div className="relative aspect-[3/4.5] md:aspect-[4/5.5] overflow-hidden group">
              <motion.div style={{ scale }} className="w-full h-full">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000"
                  alt="Atelier Process"
                  className="w-full h-full object-cover grayscale-[0.6] group-hover:grayscale-0 transition-all duration-[1.5s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#080808] via-transparent to-transparent opacity-80" />
              </motion.div>

              {/* Elegant Reveal Mask */}
              <motion.div
                style={{ height: imgReveal }}
                className="absolute inset-0 bg-[#080808] z-20 top-0 bottom-auto"
              />
            </div>

            {/* Secondary Floating Image (Detail Shot) */}
            <motion.div
              style={{ y: floatImgY }}
              className="absolute -left-12 md:-left-24 bottom-20 w-1/2 hidden md:block z-40"
            >
              <div className="aspect-square overflow-hidden border-[12px] border-[#080808] shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/3735641/pexels-photo-3735641.jpeg?auto=compress&cs=tinysrgb&w=600"
                  className="w-full h-full object-cover"
                  alt="Fabric Detail"
                />
              </div>

              <div className="mt-4">
                <span className="text-[8px] tracking-[0.4em] uppercase text-levana-stone">
                  Close-up / Texture 04
                </span>
              </div>
            </motion.div>

            {/* Vertical Caption */}
            <div className="absolute -right-12 top-1/2 -rotate-90 origin-right hidden lg:block">
              <p className="text-[9px] uppercase tracking-[1em] text-levana-stone/40 whitespace-nowrap">
                ESTABLISHED — MMXXVI
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Decorative Border Animation */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 2, ease: "circOut" }}
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-levana-stone/20 to-transparent"
      />
    </section>
  );
};

export default Craftsmanship;
