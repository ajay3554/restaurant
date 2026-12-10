
"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Menu", href: "#menu" },
  { name: "Our Story", href: "#story" },
  { name: "Offers", href: "#offers" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-4 pt-5 md:px-8">

      {/* MAIN NAVIGATION PILL */}
      <nav
        className="mx-auto grid max-w-[1320px] grid-cols-[1fr_auto_1fr]
          items-center rounded-full border border-[#F6C52C]
          bg-gradient-to-r from-[#9d2528] via-[#941c30] to-[#76182b]
          px-5 py-3 shadow-[0_8px_35px_rgba(0,0,0,0.3)]
          md:px-7 lg:px-8"
      >

        {/* LOGO */}
        <a
          href="#home"
          onClick={() => setActiveLink("Home")}
          className="flex w-fit flex-col justify-center leading-none"
        >
          <span className="text-[22px] font-black tracking-[-1.5px]
            text-[#FFD34A] md:text-[26px]">
            LE COQ
          </span>

          <span className="mt-1 text-[12px] font-extrabold
            tracking-[3px] text-white md:text-[14px]">
            O’RIZ&CO
          </span>

          <span className="mt-1.5 whitespace-nowrap text-[7px]
            font-medium tracking-[2px] text-white/60">
            GRILL · RICE · FLAVOUR
          </span>
        </a>

        {/* DESKTOP NAV LINKS */}
        <div className="hidden items-center justify-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setActiveLink(link.name)}
              className={`whitespace-nowrap rounded-full px-4 py-3
                text-[11px] font-extrabold uppercase
                tracking-[1px] transition-all duration-300
                xl:px-5 xl:text-[12px]
                ${
                  activeLink === link.name
                    ? "bg-gradient-to-b from-[#FFE45C] to-[#FFBD16] text-[#32100C] shadow-[0_3px_15px_rgba(255,195,30,0.35)]"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* RIGHT ACTION BUTTONS */}
        <div className="hidden items-center justify-end gap-3 lg:flex">

          {/* BOOK IN 3D */}
          <a
            href="#booking-3d"
            className="flex h-[39px] items-center justify-center
              whitespace-nowrap rounded-full border-[1.5px]
              border-white px-5 text-[11px] font-extrabold
              uppercase tracking-[0.7px] text-white
              transition-all duration-300
              hover:bg-white hover:text-[#921D2A]"
          >
            Book in 3D
          </a>

          {/* BOOK A TABLE */}
          <a
            href="#contact"
            className="group flex h-[45px] items-center gap-3
              whitespace-nowrap rounded-full bg-gradient-to-b
              from-[#FFE45C] to-[#FFC72C] pl-5 pr-2
              text-[11px] font-black uppercase tracking-[0.8px]
              text-[#30100B] shadow-[0_3px_15px_rgba(255,195,30,0.2)]
              transition-all duration-300 hover:scale-[1.04]"
          >
            Book a Table

            <span className="flex h-[30px] w-[30px]
              items-center justify-center rounded-full
              bg-[#B51D3A] text-white transition-transform
              duration-300 group-hover:translate-x-0.5">
              <ArrowRight size={16} />
            </span>
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="col-start-3 ml-auto flex h-10 w-10
            items-center justify-center rounded-full
            border border-white/30 text-white lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-3 max-w-[1320px]
              overflow-hidden rounded-3xl border
              border-[#F6C52C]/70 bg-[#851B2B]
              shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-2 p-5">

              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => {
                    setActiveLink(link.name);
                    setIsOpen(false);
                  }}
                  className={`rounded-xl px-5 py-3
                    text-sm font-bold uppercase tracking-wider
                    transition-colors
                    ${
                      activeLink === link.name
                        ? "bg-[#FFD33D] text-[#32100C]"
                        : "text-white hover:bg-white/10"
                    }`}
                >
                  {link.name}
                </motion.a>
              ))}

              <div className="mt-3 grid grid-cols-2 gap-3">

                <a
                  href="#booking-3d"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center
                    rounded-full border border-white
                    px-3 py-4 text-xs font-bold
                    uppercase text-white"
                >
                  Book in 3D
                </a>

                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center
                    gap-2 rounded-full bg-[#FFD33D]
                    px-3 py-4 text-xs font-black
                    uppercase text-[#32100C]"
                >
                  Book a Table
                  <ArrowUpRight size={15} />
                </a>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
