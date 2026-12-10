"use client";

import { assetPath } from "../lib/asset";
"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, Flame } from "lucide-react";

const combos = [
  {
    id: 1,
    name: "THE FIRE FEAST",
    description: "Signature roasted chicken, crispy sides and house sauce.",
    tag: "CHEF'S PICK",
    rating: "4.9",
    reviews: "128",
    price: 1490,
    oldPrice: 1890,
    image: assetPath("/images/coq-signature.jpg"),
  },
  {
    id: 2,
    name: "SIGNATURE ROAST BOX",
    description: "Golden roasted chicken with our signature flavours.",
    tag: "SIGNATURE",
    rating: "4.8",
    reviews: "96",
    price: 1190,
    oldPrice: 1490,
    image: assetPath("/images/coq-roti.jpg"),
  },
  {
    id: 3,
    name: "THE PERFECT DUO",
    description: "A delicious roasted chicken meal for two.",
    tag: "DATE NIGHT",
    rating: "4.9",
    reviews: "84",
    price: 1690,
    oldPrice: 2190,
    image: assetPath("/images/coq-demi.jpg"),
  },
  {
    id: 4,
    name: "THE GRAND TABLE",
    description: "A generous feast made for sharing with everyone.",
    tag: "GROUP",
    rating: "5.0",
    reviews: "112",
    price: 2490,
    oldPrice: 3190,
    image: assetPath("/images/coq-cuisses.jpg"),
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default function Kitchen() {
  const goToMenu = () => {
    const menu = document.getElementById("menu");

    if (menu) {
      menu.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      window.location.hash = "menu";
    }
  };

  return (
    <section
      id="kitchen"
      className="w-full overflow-hidden bg-[#f8f3e9]"
    >

      {/* =================================
          KITCHEN VIDEO HERO
      ================================= */}

      <div className="relative flex min-h-[570px] w-full items-center justify-center overflow-hidden bg-[#1b100d] md:min-h-[680px]">

        {/* BACKGROUND VIDEO */}

        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={assetPath("/images/coq-signature.jpg")}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src={assetPath("/videos/wok-station.mp4")}
            type="video/mp4"
          />
        </video>

        {/* DARK OVERLAY */}

        <div className="absolute inset-0 bg-black/55" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />

        {/* VIDEO CONTENT */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative z-10 mx-auto max-w-[1100px] px-6 py-24 text-center"
        >

          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#ffcb18]" />

            <span className="text-[10px] font-bold uppercase tracking-[5px] text-[#ffcb18] md:text-xs">
              THE ART OF FIRE
            </span>

            <span className="h-px w-10 bg-[#ffcb18]" />
          </div>

          <h2 className="text-5xl font-black uppercase leading-[0.95] tracking-[-2px] text-white sm:text-6xl md:text-7xl lg:text-[92px]">
            CLEAN FLAVOURS,
            <br />
            <span className="text-[#ffcb18]">
              FIERCE FIRE,
            </span>
            <br />
            HONEST INGREDIENTS.
          </h2>

          <p className="mx-auto mt-7 max-w-[550px] text-sm leading-7 text-white/75 md:text-base">
            From the heat of the wok to the warmth of the roast,
            every dish is made with passion, fire and fresh ingredients.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={goToMenu}
            className="mx-auto mt-10 flex items-center gap-5 rounded-full bg-[#ffcb18] py-2 pl-7 pr-2 text-[11px] font-black uppercase tracking-[1.5px] text-[#351c15] shadow-xl transition-colors hover:bg-[#ffda50]"
          >
            SEE THE MENU

            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#b91943] text-white">
              <ArrowRight size={19} />
            </span>
          </motion.button>

        </motion.div>

        {/* BOTTOM LABEL */}

        <div className="absolute bottom-7 left-0 right-0 flex justify-center">
          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[3px] text-white/65">
            <Flame size={14} className="text-[#ffcb18]" />
            LIVE FIRE · FRESH INGREDIENTS · BIG FLAVOURS
          </div>
        </div>

      </div>

      {/* =================================
          COMBO COLLECTION
      ================================= */}

      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 lg:px-14 lg:py-28">

        {/* SECTION HEADING */}

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-[10px] font-black uppercase tracking-[5px] text-[#bd2449]">
              MADE FOR EVERY OCCASION
            </p>

            <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-[-2px] text-[#351b17] md:text-7xl">
              THE COMBO
              <br />
              <span className="text-[#c52650]">
                COLLECTION.
              </span>
            </h2>
          </div>

          <p className="max-w-[330px] text-sm leading-7 text-[#806b60]">
            Good food tastes even better together.
            Discover our specially curated feasts,
            made for every kind of gathering.
          </p>

        </div>

        {/* FOUR COMBO CARDS */}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">

          {combos.map((combo, index) => {
            const savings = combo.oldPrice - combo.price;

            return (
              <motion.article
                key={combo.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-[20px] border border-[#eadfd3] bg-white shadow-[0_10px_35px_rgba(55,25,15,0.06)] transition-shadow hover:shadow-[0_20px_45px_rgba(55,25,15,0.14)]"
              >

                {/* IMAGE */}

                <div className="relative h-[250px] overflow-hidden bg-[#ead9c6]">

                  <img
                    src={combo.image}
                    alt={combo.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* IMAGE OVERLAY */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />

                  {/* TAG */}

                  <div className="absolute left-4 top-4 rounded-full bg-[#b91943] px-4 py-2 text-[9px] font-black uppercase tracking-[1.5px] text-white shadow-lg">
                    {combo.tag}
                  </div>

                  {/* SAVINGS */}

                  <div className="absolute bottom-4 right-4 rounded-full bg-[#ffcb18] px-4 py-2 text-[10px] font-black uppercase text-[#351c15] shadow-lg">
                    SAVE {formatPrice(savings)}
                  </div>

                </div>

                {/* CARD DETAILS */}

                <div className="p-5 md:p-6">

                  <div className="mb-3 flex items-center gap-1.5">

                    <Star
                      size={14}
                      fill="#e9a51b"
                      stroke="#e9a51b"
                    />

                    <span className="text-xs font-black text-[#351b17]">
                      {combo.rating}
                    </span>

                    <span className="text-[11px] text-[#9b8980]">
                      ({combo.reviews} reviews)
                    </span>

                  </div>

                  <h3 className="text-xl font-black uppercase leading-tight text-[#351b17]">
                    {combo.name}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-[12px] leading-6 text-[#8b7770]">
                    {combo.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#eee3dc] pt-5">

                    <div>

                      <div className="text-[11px] font-bold text-[#a39189] line-through">
                        {formatPrice(combo.oldPrice)}
                      </div>

                      <div className="mt-1 text-2xl font-black text-[#b91943]">
                        {formatPrice(combo.price)}
                      </div>

                    </div>

                    <button
                      onClick={() => {
                        document
                          .getElementById("set-your-table")
                          ?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                      }}
                      aria-label={`Explore ${combo.name}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#351b17] text-white transition-all hover:bg-[#b91943]"
                    >
                      <ArrowRight size={18} />
                    </button>

                  </div>

                </div>

              </motion.article>
            );
          })}

        </div>

      </div>

    </section>
  );
}
