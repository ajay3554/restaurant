"use client";

import { assetPath } from "../lib/asset";
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const chapters = [
  {
    title: "COVER",
    chinese: "烤鸡",
    subtitle: "The art of fire and flavour.",
    image: assetPath("/images/coq-roti.jpg"),
    dishes: [
      { name: "Our Philosophy", description: "Fresh ingredients, honest cooking", price: "" },
      { name: "Slow Roasting", description: "Golden, tender and full of flavour", price: "" },
    ],
  },
  {
    title: "ROAST",
    chinese: "烤鸡",
    subtitle: "Slow roasted. Perfectly golden.",
    image: assetPath("/images/coq-roti.jpg"),
    dishes: [
      { name: "Coq rôti", description: "Whole signature roasted chicken", price: "₹1,090" },
      { name: "Coq rôti signature", description: "Our special house roasted chicken", price: "₹1,190" },
      { name: "Coq rôti demi", description: "Half roasted chicken", price: "₹650" },
      { name: "Coq pilon 3p", description: "Three golden chicken drumsticks", price: "₹390" },
      { name: "Coq cuisses", description: "Roasted chicken thighs", price: "₹350" },
    ],
  },
  {
    title: "SIGNATURE",
    chinese: "招牌菜",
    subtitle: "Our chef's favourite creations.",
    image: assetPath("/images/coq-signature.jpg"),
    dishes: [
      { name: "The Fire Feast", description: "Signature roast with crispy sides", price: "₹1,490" },
      { name: "Signature Roast Box", description: "Golden chicken and house flavours", price: "₹1,190" },
      { name: "The Perfect Duo", description: "A delicious meal for two", price: "₹1,690" },
      { name: "The Grand Table", description: "A feast made for sharing", price: "₹2,490" },
    ],
  },
  {
    title: "CHICKEN",
    chinese: "鸡肉",
    subtitle: "Fresh from our kitchen.",
    image: assetPath("/images/coq-cuisses.jpg"),
    dishes: [
      { name: "Roasted Chicken", description: "Herb roasted chicken", price: "₹490" },
      { name: "Golden Drumsticks", description: "Crispy golden chicken legs", price: "₹390" },
      { name: "Chicken Roast", description: "Slow cooked house special", price: "₹590" },
    ],
  },
  {
    title: "RICE",
    chinese: "米饭",
    subtitle: "Comfort in every grain.",
    image: assetPath("/images/coq-demi.jpg"),
    dishes: [
      { name: "Signature Rice", description: "Fragrant house special rice", price: "₹245" },
      { name: "Chicken Rice Bowl", description: "Chicken served over rice", price: "₹345" },
      { name: "Special Fried Rice", description: "Wok tossed aromatic rice", price: "₹295" },
    ],
  },
];

export default function MenuBook() {
  const [isOpen, setIsOpen] = useState(false);
  const [page, setPage] = useState(0);

  const current = chapters[page];

  const nextPage = () => {
    if (page < chapters.length - 1) {
      setPage((prev) => prev + 1);
    }
  };

  const previousPage = () => {
    if (page > 0) {
      setPage((prev) => prev - 1);
    } else {
      setIsOpen(false);
    }
  };

  const selectChapter = (index: number) => {
    setPage(index);
    setIsOpen(true);
  };

  return (
    <section
      id="menu"
      className="relative w-full overflow-hidden bg-[#fffdfb] px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-[1200px]">

        {/* SECTION HEADING */}

        <div className="mb-9 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[5px] text-[#a17d69]">
            A JOURNEY THROUGH OUR FLAVOURS
          </p>

          <h2 className="mt-3 text-4xl font-black uppercase tracking-tight text-[#a8173d] md:text-5xl">
            {isOpen ? "EXPLORE THE " : "OPEN THE "}
            <span className="text-[#f8b900]">
              {isOpen ? "MENU" : "BOOK"}
            </span>
          </h2>
        </div>

        {/* BOOK CONTAINER */}

        <div
          className="relative mx-auto w-full max-w-[900px]"
          style={{ perspective: "1500px" }}
        >

          <AnimatePresence mode="wait">

            {!isOpen ? (

              /* CLOSED BOOK */

              <motion.div
                key="closed-book"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, rotateY: -80 }}
                transition={{ duration: 0.65 }}
                onClick={() => setIsOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setIsOpen(true);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label="Open the menu book"
                className="relative mx-auto flex aspect-[0.7/1] w-full max-w-[410px] cursor-pointer items-center justify-center overflow-hidden rounded-[5px] border-[8px] border-[#321015] bg-gradient-to-br from-[#591523] via-[#3b1018] to-[#260b11] shadow-[16px_22px_40px_rgba(30,8,12,.42),inset_5px_0_6px_rgba(255,230,190,.12)] outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4aa59]"
                style={{ transformOrigin: "left center" }}
              >
                <div className="pointer-events-none absolute inset-[10px] rounded-sm border border-[#e2b65a]/75" />
                <div className="pointer-events-none absolute inset-[17px] rounded-sm border border-[#e2b65a]/35" />

                <div className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: "radial-gradient(#f4c56b 0.55px, transparent 0.55px)",
                    backgroundSize: "6px 6px",
                  }}
                />

                <div className="relative z-10 flex flex-col items-center text-center">

                  <span className="text-3xl text-[#ffc928] sm:text-4xl md:text-5xl">
                    烤鸡
                  </span>

                  <div className="my-4 h-px w-20 bg-[#d5a94e]" />

                  <h3 className="text-3xl font-black tracking-tight text-[#fff0d2] sm:text-4xl md:text-5xl">
                    LE COQ
                  </h3>

                  <p className="mt-2 text-xs font-bold tracking-[5px] text-[#f4d18c] sm:text-sm sm:tracking-[7px]">
                    O'RIZ&CO
                  </p>

                  <h4 className="mt-6 text-lg font-semibold italic text-[#f3dfc1] sm:text-xl">
                    The Menu
                  </h4>

                  <div className="my-5 h-px w-28 bg-[#d5a94e]" />

                  <p className="text-[8px] font-bold tracking-[3px] text-[#f4d18c] sm:text-[10px] sm:tracking-[5px]">
                    GRILL · RICE · FLAVOUR
                  </p>

                  <span className="mt-8 flex items-center gap-3 rounded-full bg-[#ffc51b] px-7 py-3 text-[10px] font-black tracking-[2px] text-[#35150d] shadow-lg transition-transform hover:scale-105 sm:mt-10 sm:px-8 sm:py-4 sm:text-[11px]">
                    <BookOpen size={18} />
                    OPEN MENU
                  </span>

                  <p className="mt-3 text-[8px] tracking-[3px] text-white/50 sm:text-[9px] sm:tracking-[4px]">
                    TAP TO DISCOVER
                  </p>

                </div>
              </motion.div>

            ) : (

              /* OPEN BOOK */

              <motion.div
                key={`open-book-${page}`}
                initial={{ opacity: 0, rotateY: -15, scale: 0.94 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: 8, scale: 0.98 }}
                transition={{ duration: 0.45 }}
                className="relative"
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                }}
              >

                <div className="grid min-h-[430px] grid-cols-1 overflow-hidden rounded-md bg-[#e9d7b8] shadow-[0_25px_55px_rgba(55,15,20,0.25)] sm:min-h-[470px] sm:grid-cols-2 md:min-h-[520px]">

                  {/* LEFT PAGE */}

                  <div className="relative hidden flex-col border-r border-[#c8ad88] bg-[#f1e3ca] p-4 sm:flex sm:p-7 md:p-10">

                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm shadow-md">
                      <img
                        src={current.image}
                        alt={current.title}
                        className="h-full w-full object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                      <span className="absolute bottom-3 left-3 text-[9px] font-bold tracking-[3px] text-white">
                        LE COQ O'RIZ&CO
                      </span>
                    </div>

                    <p className="mt-5 text-2xl font-bold text-[#e54c20] md:text-4xl">
                      {current.chinese}
                    </p>

                    <h3 className="mt-2 text-xl font-black uppercase leading-tight text-[#951b3e] sm:text-2xl md:text-4xl">
                      {page === 0 ? "WELCOME TO LE COQ" : current.title}
                    </h3>

                    <p className="mt-4 text-xs font-semibold italic text-[#806553] md:text-sm">
                      {current.subtitle}
                    </p>

                    <p className="mt-4 text-[11px] leading-6 text-[#806e5e] md:text-sm md:leading-7">
                      Discover our passion for perfectly roasted chicken,
                      fresh ingredients and unforgettable flavours.
                    </p>

                    <div className="mt-auto border-t border-[#d6c2a2] pt-4">
                      <p className="text-[8px] font-bold tracking-[3px] text-[#b47c59] md:text-[10px]">
                        GRILL · RICE · FLAVOUR
                      </p>
                    </div>

                  </div>

                  {/* RIGHT PAGE */}

                  <div className="relative flex flex-col bg-[#f8ecd6] p-4 sm:p-7 md:p-10">

                    <div className="mb-5">
                      <p className="text-[8px] font-bold uppercase tracking-[3px] text-[#e24e24] md:text-[10px]">
                        CHAPTER {String(page).padStart(2, "0")}
                      </p>

                      <h3 className="mt-1 text-xl font-black uppercase text-[#971b3d] sm:text-2xl md:text-4xl">
                        {current.title}
                      </h3>

                      <p className="mt-4 text-xs italic text-[#806553] md:text-sm">
                        {current.subtitle}
                      </p>
                    </div>

                    <div className="mb-5 h-[2px] w-full bg-[#b98b65]/50" />

                    <div className="flex-1 space-y-5">

                      {current.dishes.map((dish, index) => (
                        <div key={dish.name}>

                          <div className="flex items-baseline gap-2">

                            <span className="text-[9px] text-[#e34e25]">
                              ▣
                            </span>

                            <h4 className="text-[11px] font-black text-[#941b3d] sm:text-sm md:text-base">
                              {dish.name}
                            </h4>

                            <div className="min-w-2 flex-1 border-b border-dotted border-[#bca68a]" />

                            <span className="text-[10px] font-black text-[#e34e25] sm:text-xs">
                              {dish.price}
                            </span>

                          </div>

                          <p className="ml-4 mt-1 text-[9px] leading-4 text-[#806e5e] sm:text-[10px] md:text-xs">
                            {dish.description}
                          </p>

                        </div>
                      ))}

                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#d6c2a2] pt-4">
                      <span className="text-[8px] font-bold tracking-[2px] text-[#a88d71]">
                        VEG ▣ NON-VEG ▣
                      </span>

                      <span className="text-[9px] font-bold tracking-[2px] text-[#a88d71]">
                        {String(page + 1).padStart(2, "0")}
                      </span>
                    </div>

                  </div>

                </div>

                {/* BOOK CENTER SPINE */}

                <div className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-10 w-[10px] -translate-x-1/2 bg-gradient-to-r from-black/10 via-[#fff3dc]/80 to-black/10" />

              </motion.div>

            )}

          </AnimatePresence>

          {/* NAVIGATION */}

          {isOpen && (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">

              <button
                onClick={previousPage}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#b71943] text-white transition hover:bg-[#86102e]"
                aria-label="Previous page"
              >
                <ChevronLeft />
              </button>

              {chapters.map((chapter, index) => (
                <button
                  key={chapter.title}
                  onClick={() => selectChapter(index)}
                  className={`rounded-full px-4 py-3 text-[8px] font-black uppercase tracking-[1.5px] transition sm:px-5 sm:text-[10px] ${
                    page === index
                      ? "bg-[#ffc51b] text-[#35150d] shadow-md"
                      : "border border-[#ead9ce] bg-white text-[#9a1b3c] hover:bg-[#f8e8dc]"
                  }`}
                >
                  {chapter.title}
                </button>
              ))}

              <button
                onClick={nextPage}
                disabled={page === chapters.length - 1}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#b71943] text-white transition hover:bg-[#86102e] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="ml-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#d9c5b7] text-[#951b3e] transition hover:bg-[#f8e8dc]"
                aria-label="Close book"
              >
                <X size={17} />
              </button>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
