import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import Foto2 from "../assets/baju2.jpeg";
import Foto3 from "../assets/baju3.jpeg";

const products = [
  {
    id: 1,
    name: "Ethereal Silk Wrap",
    category: "Series 02",
    price: "$220",
    img: "https://images.pexels.com/photos/5709661/pexels-photo-5709661.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 2,
    name: "Pineapple Blazer",
    category: "Series 01",
    price: "$350",
    img: Foto2,
  },
  {
    id: 3,
    name: "Ocean Fiber Knit",
    category: "Series 03",
    price: "$180",
    img: Foto3,
  },
];

const ProductCard = ({ product, index, scrollYProgress }) => {
  // Parallax yang lebih halus menggunakan Spring
  const yBase = useTransform(
    scrollYProgress,
    [0, 1],
    [0, index === 1 ? -120 : -60],
  );
  const y = useSpring(yBase, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      style={{ y }}
      className={`relative group cursor-pointer ${index === 1 ? "md:mt-40" : ""}`}
    >
      {/* Image Container dengan Inner Mask */}
      <div className="relative aspect-[3/4.5] overflow-hidden bg-[#F9F9F7]">
        <motion.div
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
          className="w-full h-full"
        >
          <img
            src={product.img}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-1000 grayscale-[0.5] group-hover:grayscale-0"
          />
        </motion.div>

        {/* Floating Category Tag */}
        <div className="absolute top-6 left-6 overflow-hidden">
          <motion.p
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            className="text-[8px] tracking-[0.4em] text-white mix-blend-difference uppercase"
          >
            {product.category}
          </motion.p>
        </div>

        {/* Elegant Hover Overlay */}
        <div className="absolute inset-0 bg-levana-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-end p-8">
          <div className="overflow-hidden">
            <motion.span className="block text-white text-[10px] uppercase tracking-[0.5em] translate-y-full group-hover:translate-y-0 transition-transform duration-500 delay-100">
              Explore Piece —
            </motion.span>
          </div>
        </div>
      </div>

      {/* Info Section - Minimalist */}
      <div className="mt-10 flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <h3 className="font-serif text-3xl text-levana-charcoal leading-none">
            {product.name}
          </h3>
          <span className="text-[11px] font-sans text-levana-stone tracking-wider italic">
            {product.price}
          </span>
        </div>

        {/* Modern Progress-like line */}
        <div className="relative w-full h-[1px] bg-levana-stone/10 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            className="absolute inset-0 bg-levana-stone/40 origin-left"
            transition={{ duration: 1.5, ease: "circOut" }}
          />
          <motion.div
            whileHover={{ x: "100%" }}
            className="hidden group-hover:block absolute inset-0 bg-levana-charcoal origin-left"
            transition={{ duration: 0.6 }}
          />
        </div>
      </div>
    </motion.div>
  );
};

const Collection = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  return (
    <section
      id="collection"
      ref={targetRef}
      className="py-7 md:py-15 bg-levana-white"
    >
      <div className="container mx-auto px-6">
        {/* Header - Staggered Reveal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-40">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="ml-3 text-levana-stone text-[9px] uppercase tracking-[0.8em] block mb-8">
                Vol. 26 Archive
              </span>
              <h2 className=" ml-4 text-6xl md:text-9xl font-serif text-levana-charcoal leading-[0.85] tracking-tight">
                Selected <br />
                <span className="italic font-light text-levana-stone pl-0 md:pl-20">
                  Essence.
                </span>
              </h2>
            </motion.div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-end">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.5 }}
              transition={{ delay: 0.5 }}
              className="text-[10px] md:text-xs text-levana-stone uppercase tracking-[0.2em] leading-loose"
            >
              Setiap potongan menceritakan tentang keberlanjutan. Koleksi ini
              dirancang untuk melampaui waktu, tren, dan musim.
            </motion.p>
            <div className="mt-8 h-[1px] w-full bg-levana-stone/20 overflow-hidden">
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="h-full bg-levana-charcoal origin-left"
              />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>

        {/* Bottom Call to Action - Minimalist */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 flex justify-center"
        >
          <button className="group flex flex-col items-center gap-4">
            <span className="text-[10px] uppercase tracking-[0.6em] text-levana-stone group-hover:text-levana-charcoal transition-colors">
              View Full Lookbook
            </span>
            <div className="h-10 w-[1px] bg-levana-stone/30 relative overflow-hidden">
              <motion.div
                animate={{ y: ["-100%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-levana-charcoal"
              />
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Collection;
