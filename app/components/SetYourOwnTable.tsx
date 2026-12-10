"use client";

import { assetPath } from "../lib/asset";
"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

type Category =
  | "To start"
  | "From the wok"
  | "From the roast"
  | "Noodles & rice"
  | "Something sweet";

type Dish = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
};

const categories: Category[] = [
  "To start",
  "From the wok",
  "From the roast",
  "Noodles & rice",
  "Something sweet",
];

const dishes: Dish[] = [
  {
    id: "coq-roti",
    name: "COQ RÔTI",
    description: "Our classic whole roasted chicken, beautifully golden.",
    price: 1090,
    image: assetPath("/images/coq-roti.jpg"),
    category: "From the roast",
  },
  {
    id: "coq-signature",
    name: "COQ RÔTI SIGNATURE",
    description: "Our signature whole chicken, rich in flavour.",
    price: 1190,
    image: assetPath("/images/coq-signature.jpg"),
    category: "From the roast",
  },
  {
    id: "coq-demi",
    name: "COQ DEMI",
    description: "Half roasted chicken, tender and full of flavour.",
    price: 650,
    image: assetPath("/images/coq-demi.jpg"),
    category: "From the roast",
  },
  {
    id: "coq-pilon",
    name: "COQ PILON",
    description: "Three tender chicken drumsticks, roasted until golden.",
    price: 390,
    image: assetPath("/images/coq-pilon.jpg"),
    category: "From the roast",
  },
  {
    id: "coq-cuisses",
    name: "COQ CUISSES",
    description: "Juicy roasted chicken thighs with herbs and spices.",
    price: 350,
    image: assetPath("/images/coq-cuisses.jpg"),
    category: "From the roast",
  },
];

const tablePositions = [
  { left: "50%", top: "15%" },
  { left: "82%", top: "35%" },
  { left: "72%", top: "75%" },
  { left: "28%", top: "75%" },
  { left: "18%", top: "35%" },
  { left: "50%", top: "50%" },
  { left: "50%", top: "85%" },
  { left: "25%", top: "15%" },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export function SetYourOwnTable() {
  const [activeCategory, setActiveCategory] =
    useState<Category>("From the roast");

  const [cart, setCart] = useState<Record<string, number>>({});

  const selectedDishes = useMemo(
    () =>
      dishes
        .filter((dish) => (cart[dish.id] || 0) > 0)
        .map((dish) => ({
          ...dish,
          quantity: cart[dish.id],
        })),
    [cart]
  );

  const totalItems = selectedDishes.reduce(
    (sum, dish) => sum + dish.quantity,
    0
  );

  const totalPrice = selectedDishes.reduce(
    (sum, dish) => sum + dish.price * dish.quantity,
    0
  );

  const visibleDishes = dishes.filter(
    (dish) => dish.category === activeCategory
  );

  const addDish = (id: string) => {
    setCart((previous) => ({
      ...previous,
      [id]: (previous[id] || 0) + 1,
    }));
  };

  const removeDish = (id: string) => {
    setCart((previous) => {
      const updated = { ...previous };

      if (updated[id] > 1) {
        updated[id] -= 1;
      } else {
        delete updated[id];
      }

      return updated;
    });
  };

  const clearTable = () => setCart({});

  const orderWithBooking = () => {
    if (selectedDishes.length === 0) return;

    const order = {
      items: selectedDishes.map((dish) => ({
        id: dish.id,
        name: dish.name,
        quantity: dish.quantity,
        price: dish.price,
      })),
      totalItems,
      totalPrice,
    };

    sessionStorage.setItem(
      "lecoq-table-order",
      JSON.stringify(order)
    );

    window.dispatchEvent(
      new CustomEvent("lecoq-order-updated", {
        detail: order,
      })
    );

    const booking = document.getElementById("booking");

    if (booking) {
      booking.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      window.location.hash = "booking";
    }
  };

  return (
    <section
      id="set-your-table"
      className="relative w-full overflow-hidden bg-white text-[#351b17]"
    >
      <div className="mx-auto max-w-[1800px] px-5 py-16 md:px-10 lg:px-14 lg:py-24">

        {/* MOBILE HEADING */}
        <div className="mb-10 lg:hidden">
          <p className="mb-3 text-[11px] font-bold tracking-[5px] text-[#b9274e]">
            LE COQ O’RIZ&CO
          </p>

          <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-tight text-[#b91943]">
            SET YOUR
            <br />
            OWN TABLE
          </h2>
        </div>

        {/* MAIN LAYOUT */}
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[0.95fr_1fr_0.55fr] xl:gap-10">

          {/* LEFT - ROUND TABLE */}
          <div className="relative mx-auto w-full max-w-[650px]">

            <div
              className="relative aspect-square w-full overflow-hidden rounded-full border-[12px] border-[#593019] p-3 shadow-[0_25px_60px_rgba(65,35,20,0.25)]"
              style={{ backgroundColor: "#c99b79" }}
            >

              {/* LINEN TEXTURE */}
              <div
                className="absolute inset-3 rounded-full border border-[#f3d7bd]/60"
                style={{
                  backgroundImage: `
                    repeating-linear-gradient(
                      0deg,
                      rgba(255,255,255,.08) 0px,
                      transparent 1px,
                      transparent 3px
                    ),
                    repeating-linear-gradient(
                      90deg,
                      rgba(70,35,20,.05) 0px,
                      transparent 1px,
                      transparent 3px
                    )
                  `,
                }}
              />

              {/* TABLE INNER CIRCLE */}
              <div className="pointer-events-none absolute inset-5 rounded-full border border-[#f5d9c0]/60" />

              {/* CENTER LOGO */}
              <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center">
                <span className="text-[9px] tracking-[5px] text-[#873f27]">
                  LE COQ
                </span>

                <span className="mt-1 text-xl font-black tracking-tight text-[#4b2518] md:text-2xl">
                  O’RIZ&CO
                </span>

                <span className="mt-2 text-[7px] tracking-[3px] text-[#865b43]">
                  GRILL · RICE · FLAVOUR
                </span>
              </div>

              {/* DISHES ON TABLE */}
              <AnimatePresence mode="popLayout">
                {selectedDishes.map((dish, index) => {
                  const position =
                    tablePositions[index % tablePositions.length];

                  return (
                    <motion.div
                      key={dish.id}
                      initial={{
                        opacity: 0,
                        scale: 0.2,
                        y: -60,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.3,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 18,
                      }}
                      className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        left: position.left,
                        top: position.top,
                      }}
                    >
                      <div className="relative flex h-[clamp(75px,11vw,145px)] w-[clamp(75px,11vw,145px)] items-center justify-center rounded-full border-[5px] border-[#f8e9d7] bg-white p-1 shadow-[0_8px_25px_rgba(55,25,10,0.25)]">

                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="h-full w-full rounded-full object-cover"
                        />

                        {dish.quantity > 1 && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#35170f] px-3 py-1 text-[10px] font-black text-white shadow-lg"
                          >
                            × {dish.quantity}
                          </motion.span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            <p className="mt-6 text-center text-[10px] font-bold uppercase tracking-[3px] text-[#a77d65]">
              YOUR TABLE · YOUR CHOICE
            </p>
          </div>

          {/* MIDDLE - MENU */}
          <div className="relative w-full">

            {/* DESKTOP HEADING */}
            <div className="mb-6 hidden lg:block">
              <p className="mb-3 text-[11px] font-bold tracking-[5px] text-[#b9274e]">
                LE COQ O’RIZ&CO
              </p>

              <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-[-2px] text-[#b91943] xl:text-6xl">
                SET YOUR OWN
                <br />
                TABLE
              </h2>
            </div>

            {/* CATEGORY TABS */}
            <div className="mb-5 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-[9px] font-bold uppercase tracking-[1.2px] transition-all duration-300 ${
                    activeCategory === category
                      ? "border-[#c52650] bg-[#c52650] text-white shadow-md"
                      : "border-[#e9dfdc] bg-white text-[#816c68] hover:border-[#c52650] hover:text-[#c52650]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mb-3 border-b border-[#e9dfdc]" />

            {/* DISH LIST */}
            <div className="min-h-[300px]">
              <AnimatePresence mode="wait">
                {visibleDishes.length > 0 ? (
                  <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {visibleDishes.map((dish) => (
                      <div
                        key={dish.id}
                        className="flex items-center gap-3 border-b border-[#e9dfdc] py-4"
                      >

                        {/* THUMBNAIL */}
                        <div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-full border-[3px] border-[#f2e6d7] bg-[#f7eee5] shadow-md">
                          <img
                            src={dish.image}
                            alt={dish.name}
                            className="h-full w-full object-cover"
                          />

                          {cart[dish.id] > 0 && (
                            <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c52650] px-1 text-[10px] font-bold text-white">
                              {cart[dish.id]}
                            </span>
                          )}
                        </div>

                        {/* DETAILS */}
                        <div className="min-w-0 flex-1">
                          <h3 className="text-[15px] font-black uppercase leading-tight tracking-[-0.5px] text-[#421d20] md:text-[17px]">
                            {dish.name}
                            <span className="ml-1 text-[#d34c28]">•</span>
                          </h3>

                          <p className="mt-1 line-clamp-2 text-[12px] leading-5 text-[#887878] md:text-[13px]">
                            {dish.description}
                          </p>
                        </div>

                        {/* PRICE */}
                        <p className="whitespace-nowrap text-[16px] font-black text-[#381b1c] md:text-[18px]">
                          {formatPrice(dish.price)}
                        </p>

                        {/* ADD */}
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => addDish(dish.id)}
                          aria-label={`Add ${dish.name}`}
                          className="ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d9c9c6] text-[#421d20] transition-all hover:border-[#c52650] hover:bg-[#c52650] hover:text-white"
                        >
                          <Plus size={17} />
                        </motion.button>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[300px] flex-col items-center justify-center text-center"
                  >
                    <ShoppingBag
                      size={35}
                      className="mb-4 text-[#c52650]"
                    />

                    <h3 className="text-lg font-black uppercase text-[#421d20]">
                      Coming soon
                    </h3>

                    <p className="mt-2 max-w-[240px] text-sm leading-6 text-[#887878]">
                      More delicious dishes are being prepared for this category.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <p className="mt-5 text-[9px] font-bold uppercase tracking-[2px] text-[#aa8978]">
              SELECT YOUR FAVOURITES · BUILD YOUR TABLE
            </p>
          </div>

          {/* RIGHT - YOUR TABLE TICKET */}
          <div className="relative w-full">
            <div className="sticky top-8 overflow-hidden rounded-t-[22px] rounded-b-md bg-[#fff7ed] shadow-[0_20px_55px_rgba(65,30,15,0.15)]">

              {/* TICKET HEADER */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#c51e4b] to-[#84251e] px-6 py-5 text-white">

                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg,transparent,transparent 8px,white 9px,transparent 10px)",
                  }}
                />

                <div className="relative flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase tracking-[2px] text-[#ffd44d]">
                    — {totalItems} ITEMS
                  </span>

                  <button
                    onClick={clearTable}
                    className="text-[9px] font-bold uppercase tracking-wider text-white/80 underline underline-offset-4 hover:text-white"
                  >
                    CLEAR TABLE
                  </button>
                </div>

                <h3 className="relative mt-2 text-4xl font-black uppercase leading-none tracking-[-1px]">
                  YOUR TABLE
                </h3>
              </div>

              {/* TICKET ITEMS */}
              <div className="min-h-[180px] px-5 py-2">
                {selectedDishes.length === 0 ? (
                  <div className="flex min-h-[175px] flex-col items-center justify-center text-center">
                    <ShoppingBag
                      size={30}
                      className="mb-3 text-[#c52650]"
                    />

                    <p className="text-sm font-bold text-[#492a28]">
                      Your table is waiting!
                    </p>

                    <p className="mt-1 text-xs text-[#997e72]">
                      Add your favourite dishes.
                    </p>
                  </div>
                ) : (
                  <AnimatePresence>
                    {selectedDishes.map((dish) => (
                      <motion.div
                        key={dish.id}
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        className="flex items-center gap-2 border-b border-dashed border-[#e8d4c7] py-3"
                      >
                        <span className="min-w-[26px] text-[11px] font-bold text-[#a37c6c]">
                          {dish.quantity} ×
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12px] font-bold text-[#4b2927]">
                            {dish.name}
                          </p>
                        </div>

                        <p className="whitespace-nowrap text-[13px] font-black text-[#421d20]">
                          {formatPrice(dish.price * dish.quantity)}
                        </p>

                        <button
                          onClick={() => removeDish(dish.id)}
                          aria-label={`Remove one ${dish.name}`}
                          className="ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#dfc7b9] text-[#9c6555] transition hover:bg-[#c52650] hover:text-white"
                        >
                          <Minus size={13} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>

              {/* TOTAL AND CHECKOUT */}
              <div className="border-t-2 border-dashed border-[#dcbda9] bg-[#f8e9dc] px-5 py-5">

                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase tracking-[2px] text-[#59382d]">
                    TOTAL
                  </span>

                  <motion.span
                    key={totalPrice}
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    className="text-3xl font-black tracking-tight text-[#c52650]"
                  >
                    {formatPrice(totalPrice)}
                  </motion.span>
                </div>

                <button
                  onClick={orderWithBooking}
                  disabled={selectedDishes.length === 0}
                  className="mt-5 flex w-full items-center justify-between rounded-full bg-[#ffcb18] px-5 py-3 text-[10px] font-black uppercase tracking-[1px] text-[#351c15] shadow-[0_7px_20px_rgba(255,180,0,0.25)] transition-all hover:bg-[#ffd942] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                >
                  ORDER WITH MY BOOKING

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#bd1748] text-white">
                    <ArrowRight size={17} />
                  </span>
                </button>

                <p className="mt-3 text-center text-[9px] tracking-wider text-[#a18778]">
                  YOUR FOOD · YOUR EXPERIENCE
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SetYourOwnTable;
