"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { products } from "../data/products";
import { useProductExperience } from "./ProductExperience";

const STEP = 360 / products.length;

const positions = [
  { left: "50%", top: "11%" },
  { left: "87.06%", top: "38.45%" },
  { left: "72.84%", top: "81.45%" },
  { left: "27.16%", top: "81.45%" },
  { left: "12.94%", top: "38.45%" },
];

export default function ProductShowcase() {
  const { activeProduct, setActiveProduct } = useProductExperience();
  const selectedProduct = products[activeProduct];

  return (
    <section
      id="product-showcase"
      className="relative scroll-mt-24 overflow-hidden bg-[#43121c] px-5 py-20 text-[#fff2df] sm:px-8 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(183,71,36,0.22),transparent_42%)]" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="relative z-10 order-2 lg:order-1">
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[5px] text-[#f4c55a]">
            FROM OUR ROTISSERIE
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <p className="mb-3 text-xs font-bold tracking-[3px] text-[#f1a86c]">
                {selectedProduct.subtitle}
              </p>
              <h2 className="text-[clamp(2.8rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.05em] text-[#fff2df]">
                {selectedProduct.name}
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-[#f0d7c3]/75">
                {selectedProduct.description}
              </p>
              <p className="mt-7 text-3xl font-black text-[#ffd46e]">
                {selectedProduct.price}
              </p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex flex-wrap gap-3">
            {products.map((product, index) => (
              <button
                key={product.subtitle}
                type="button"
                onClick={() => setActiveProduct(index)}
                aria-label={`Show ${product.subtitle}`}
                aria-pressed={activeProduct === index}
                className={`h-2 rounded-full transition-all ${
                  activeProduct === index
                    ? "w-10 bg-[#ffc84c]"
                    : "w-5 bg-white/35 hover:bg-white/65"
                }`}
              />
            ))}
          </div>
          <a
            href="#menu"
            className="mt-9 inline-flex items-center gap-3 rounded-full border border-[#f1c979]/55 px-6 py-3 text-[10px] font-bold uppercase tracking-[2px] text-[#fff0d4] transition-colors hover:bg-[#f1c979] hover:text-[#43121c]"
          >
            EXPLORE THE MENU
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div
          className="relative order-1 mx-auto aspect-square w-full max-w-[660px] lg:order-2"
          style={{ perspective: "1200px" }}
        >
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="absolute aspect-square w-[94%] rounded-full border border-[#d9b891]/45"
              style={{
                background:
                  "radial-gradient(circle at 50% 40%,#fff5e3 0%,#f0dfc4 68%,#d1b995 100%)",
                boxShadow:
                  "0 35px 75px rgba(8,3,4,.38), inset 0 0 55px rgba(122,76,37,.12)",
                transform: "rotateX(5deg)",
              }}
            />
            <div className="pointer-events-none absolute aspect-square w-[82%] rounded-full border border-dashed border-[#9d7958]/35" />
            <div className="pointer-events-none absolute aspect-square w-[60%] rounded-full border border-[#9d7958]/30" />
            <div className="pointer-events-none absolute z-[2] flex aspect-square w-[28%] flex-col items-center justify-center rounded-full bg-[#f7ead5]/90 text-center shadow-inner">
              <span className="text-[8px] tracking-[3px] text-[#9b482b]">LE COQ</span>
              <span className="mt-1 text-sm font-black text-[#482619] sm:text-lg">
                O’RIZ&CO
              </span>
              <span className="mt-1 text-[6px] tracking-[1.5px] text-[#9b775a]">
                GRILL · RICE · FLAVOUR
              </span>
            </div>
            <div
              className="absolute z-10 aspect-square w-[88%] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
              style={{ transform: `rotate(${-activeProduct * STEP}deg)` }}
            >
              {products.map((product, index) => (
                <button
                  key={product.subtitle}
                  type="button"
                  onClick={() => setActiveProduct(index)}
                  aria-label={`Select ${product.subtitle}`}
                  aria-pressed={activeProduct === index}
                  className={`absolute flex h-[clamp(76px,11vw,126px)] w-[clamp(76px,11vw,126px)] items-center justify-center rounded-full border-[5px] border-[#fffaf0] bg-[#fffaf0] transition-all duration-500 ${
                    activeProduct === index
                      ? "z-20 scale-110 shadow-[0_0_0_5px_rgba(242,144,61,.38),0_0_34px_rgba(243,115,38,.68),0_14px_30px_rgba(50,20,10,.34)]"
                      : "shadow-[0_10px_28px_rgba(50,20,10,.25)] hover:scale-105"
                  }`}
                  style={{
                    left: positions[index].left,
                    top: positions[index].top,
                    transform: `translate(-50%,-50%) rotate(${activeProduct * STEP}deg)`,
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    draggable={false}
                    className="h-full w-full rounded-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
