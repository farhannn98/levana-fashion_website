import {
  motion,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import { useState } from "react";

const Muse = () => {
  const [isHovered, setIsHovered] = useState(false);

  // Koordinat mouse
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Konfigurasi spring untuk pergerakan spotlight yang sangat halus
  const spotlightX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const spotlightY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  // Membuat template string untuk gradient agar tidak terjadi error render
  const background = useMotionTemplate`radial-gradient(600px circle at ${spotlightX}px ${spotlightY}px, rgba(255,255,255,0.12), transparent 80%)`;

  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();

    // Set posisi mouse relatif terhadap container
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <section
      id="muse"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="h-screen flex flex-col items-center justify-center bg-[#050505] relative overflow-hidden group"
    >
      {/* 1. Background Image (Static & Subdued) */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src="https://images.pexels.com/photos/5709661/pexels-photo-5709661.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Muse Background"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 3, ease: "linear" }}
          className="w-full h-full object-cover opacity-20 grayscale transition-all"
        />
        {/* Subtle Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/50 to-[#050505]" />
      </div>

      {/* 2. Spotlight Masking - Menggunakan useMotionTemplate untuk stabilitas */}
      <motion.div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ background }}
      />

      {/* 3. Central Content */}
      <div className="relative z-20 pointer-events-none px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <span className="text-levana-stone uppercase tracking-[1em] text-[9px] mb-12 block opacity-40">
            A Final Invitation
          </span>

          <h2 className="text-[9vw] md:text-[7vw] font-serif text-white leading-[0.85] tracking-tighter">
            <span className="block font-light">BECOME THE</span>
            <span className="block italic text-levana-stone font-light">
              LÉVANA MUSE
            </span>
          </h2>
        </motion.div>
      </div>

      {/* 4. Elegant CTA - Scanning Line */}
      <div className="mt-24 relative z-20">
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="group flex flex-col items-center gap-6"
        >
          <span className="text-[10px] uppercase tracking-[0.6em] text-white/40 group-hover:text-white transition-colors duration-700">
            Request Access
          </span>
          <div className="h-16 w-[1px] bg-white/10 relative overflow-hidden">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-white"
            />
          </div>
        </motion.button>
      </div>

      {/* 5. Minimalist Corner Signature */}
      <div className="absolute bottom-12 left-12 overflow-hidden hidden md:block">
        <p className="text-[8px] uppercase tracking-[0.4em] text-white/20">
          Atelier MMXXVI / LÉVANA
        </p>
      </div>
    </section>
  );
};

export default Muse;
