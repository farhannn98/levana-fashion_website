import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Foto1 from "../assets/baju1.jpg";

const Philosophy = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Animasi responsif: di Mobile kita kurangi jarak parallax-nya
  const imgY1 = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const imgY2 = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["20px", "-20px"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section
      id="philosophy"
      ref={containerRef}
      className="min-h-screen bg-levana-white flex items-center relative overflow-hidden py-10 md:py-20"
    >
      {/* 1. Background Watermark - Animasi Lambat */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full opacity-[0.02] pointer-events-none select-none overflow-hidden whitespace-nowrap z-0">
        <motion.h2
          style={{ x: useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]) }}
          className="text-[30vw] md:text-[25vw] font-serif leading-none italic uppercase"
        >
          LÉVANA ETHIQUE
        </motion.h2>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* 2. Visual Composition (Kiri) - Tampilan bertumpuk yang mewah */}
          <div className=" ml-5 lg:col-span-6 relative h-[450px] md:h-[600px] lg:h-[700px] flex items-center justify-center lg:block">
            {/* Main Image (Linen/Silk Texture) */}
            <motion.div
              style={{ y: imgY1 }}
              className="w-2/3 md:w-3/4 lg:col-span-8 relative z-10 lg:absolute lg:left-0 lg:top-0"
            >
              <div className="aspect-[2/3] overflow-hidden rounded-t-full border border-levana-stone/10 shadow-2xl bg-levana-stone/5">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.5 }}
                  src={Foto1}
                  alt="Organic Fabric Texture"
                  className="w-full h-full object-cover grayscale-[0.3]"
                />
              </div>

              {/* Floating Badge - Muncul hanya di Desktop agar tidak menutupi teks di mobile */}
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                className="hidden md:flex absolute -top-8 -right-8 w-28 h-28 bg-levana-charcoal rounded-full items-center justify-center text-white text-[7px] uppercase tracking-[0.3em] text-center p-4 border-4 border-levana-white shadow-xl"
              >
                Truly <br /> Sustainable
              </motion.div>
            </motion.div>

            {/* Secondary Image (Model/Muse) - Offset yang artistik */}
            <motion.div
              style={{ y: imgY2 }}
              className="w-1/2 md:w-1/2 lg:col-span-5 absolute -right-2 md:right-10 bottom-0 lg:bottom-10 z-20"
            >
              <div className="aspect-[4/5] overflow-hidden border-[8px] md:border-[12px] border-levana-white shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/5709661/pexels-photo-5709661.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Minimalist Fashion Model"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* 3. Narrative Content (Kanan) */}
          <motion.div
            style={{ y: textY, opacity }}
            className="mr-5 lg:col-span-5 lg:col-start-8 mt-10 lg:mt-0"
          >
            <div className="flex items-center gap-4 mb-8 md:mb-12">
              <span className="h-[1px] w-8 md:w-12 bg-levana-stone" />
              <span className="text-levana-stone uppercase tracking-[0.4em] text-[9px] md:text-[10px] font-medium">
                Our Manifesto
              </span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-6xl lg:text-7xl font-serif text-levana-charcoal leading-[1.1] mb-8 md:mb-12"
            >
              Elegance <br />
              <span className="italic font-light text-levana-stone">
                Reimagined.
              </span>
            </motion.h2>

            <div className="space-y-8 md:space-y-10">
              <p className="text-base md:text-lg lg:text-xl text-levana-charcoal/90 font-light leading-relaxed font-sans border-l border-levana-stone/30 pl-6 md:pl-8">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam
                nostrum repellat optio et.
              </p>

              <div className="grid grid-cols-2 gap-6 md:gap-8 pt-4">
                <div className="group">
                  <h4 className="text-[9px] md:text-[10px] uppercase tracking-widest text-levana-stone mb-2 transition-colors group-hover:text-levana-charcoal">
                    Heritage
                  </h4>
                  <p className="text-[10px] md:text-xs text-levana-charcoal/60 leading-relaxed uppercase">
                    Tenun tangan lintas generasi.
                  </p>
                </div>
                <div className="group">
                  <h4 className="text-[9px] md:text-[10px] uppercase tracking-widest text-levana-stone mb-2 transition-colors group-hover:text-levana-charcoal">
                    Ethics
                  </h4>
                  <p className="text-[10px] md:text-xs text-levana-charcoal/60 leading-relaxed uppercase">
                    Sutra organik bersertifikat.
                  </p>
                </div>
              </div>

              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 1.5 }}
                className="h-[1px] bg-levana-stone/20"
              />

              {/* Responsive Button */}
              <motion.button
                whileHover={{ x: 10 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-4 md:gap-6 group pt-4"
              >
                <div className="relative">
                  <span className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-levana-charcoal font-semibold">
                    The Atelier Journey
                  </span>
                  <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-levana-charcoal group-hover:w-full transition-all duration-500" />
                </div>
                <div className="w-8 h-8 rounded-full border border-levana-stone/30 flex items-center justify-center group-hover:bg-levana-charcoal group-hover:text-white transition-all duration-500">
                  <span className="text-xs">→</span>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
