
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { products as dishes } from "../data/products";

const STEP = 360 / dishes.length;
const ROTATION_SPEED = 12;

const dishPositions = [
  { left: "50%", top: "11%" },
  { left: "87.06%", top: "38.45%" },
  { left: "72.84%", top: "81.45%" },
  { left: "27.16%", top: "81.45%" },
  { left: "12.94%", top: "38.45%" },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const rotationRef = useRef(0);

  const dragRef = useRef<{
    x: number;
    rotation: number;
  } | null>(null);

  const updateRotation = useCallback((value: number) => {
    rotationRef.current = value;
    setRotation(value);
  }, []);

  // Select a dish and move it to the top position
  const selectDish = useCallback(
    (index: number) => {
      const next = (index + dishes.length) % dishes.length;

      const baseRotation = -next * STEP;

      const targetRotation =
        baseRotation +
        360 *
          Math.round(
            (rotationRef.current - baseRotation) / 360
          );

      setActive(next);
      updateRotation(targetRotation);
    },
    [updateRotation]
  );

  // CONTINUOUS AUTOMATIC ROTATION
  useEffect(() => {
    if (isDragging) return;

    let animationFrame = 0;
    let previousTime = 0;

    const animate = (time: number) => {
      if (!previousTime) previousTime = time;

      const delta = Math.min(time - previousTime, 50);
      previousTime = time;

      const nextRotation =
        rotationRef.current +
        (ROTATION_SPEED * delta) / 1000;

      rotationRef.current = nextRotation;
      setRotation(nextRotation);

      // Update the dish details as dishes rotate
      const nearest = Math.round(-nextRotation / STEP);

      const nextActive =
        ((nearest % dishes.length) + dishes.length) %
        dishes.length;

      setActive((current) =>
        current === nextActive ? current : nextActive
      );

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isDragging]);

  // DRAG START
  const handlePointerDown = (
    e: PointerEvent<HTMLDivElement>
  ) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    dragRef.current = {
      x: e.clientX,
      rotation: rotationRef.current,
    };

    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  // DRAG MOVE
  const handlePointerMove = (
    e: PointerEvent<HTMLDivElement>
  ) => {
    if (!dragRef.current) return;

    const difference = e.clientX - dragRef.current.x;

    const nextRotation =
      dragRef.current.rotation + difference * 0.35;

    updateRotation(nextRotation);

    const nearest = Math.round(-nextRotation / STEP);

    const nextActive =
      ((nearest % dishes.length) + dishes.length) %
      dishes.length;

    setActive(nextActive);
  };

  // DRAG RELEASE
  const handlePointerUp = () => {
    if (!dragRef.current) return;

    dragRef.current = null;
    setIsDragging(false);
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-100px)] overflow-hidden bg-[#49131d] pt-28 text-[#fff1dc]"
    >
      {/* BACKGROUND */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 74% 44%,rgba(216,112,54,.16),transparent 42%),repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(255,215,164,.035) 4px),repeating-linear-gradient(90deg,transparent,transparent 3px,rgba(255,215,164,.025) 4px)",
        }}
      />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-112px)] max-w-[1600px] grid-cols-1 items-center gap-8 px-6 py-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-4 lg:px-16">

        {/* LEFT CONTENT */}
        <div className="relative z-20 flex flex-col justify-center py-8">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 text-xs font-bold tracking-[5px] text-[#f4c55a]"
          >
            LE COQ O’RIZ&CO
          </motion.p>

          <div className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[3px] text-[#e2bd95]">
            <span>{String(active + 1).padStart(2, "0")}</span>
            <span className="h-px w-10 bg-[#d07d52]" />
            <span>FROM THE ROTISSERIE</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <p className="mb-3 text-xs font-bold tracking-[4px] text-[#f0a35f]">
                {dishes[active].subtitle}
              </p>

              <h1 className="text-[clamp(3.5rem,6.5vw,6.5rem)] font-black uppercase leading-[0.9] tracking-[-3px]">
                {dishes[active].name.split(" ")[0]}
                <br />
                <span className="text-[#ffb15e]">
                  {dishes[active].name
                    .split(" ")
                    .slice(1)
                    .join(" ")}
                </span>
              </h1>

              <p className="mt-7 max-w-md text-base leading-7 text-[#f1d8c6]/80">
                {dishes[active].description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <span className="text-4xl font-black text-[#fff1d7]">
                  {dishes[active].price}
                </span>

                <a
                  href="#set-your-table"
                  className="group flex items-center gap-3 rounded-full bg-[#ffe3a7] px-7 py-4 text-[11px] font-black tracking-[2px] text-[#651c24] shadow-[0_8px_24px_rgba(16,5,7,.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ffc85c]"
                >
                  VIEW THE DISH
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* NAVIGATION */}
          <div className="mt-12 flex items-center gap-5">
            <button
              onClick={() => selectDish(active - 1)}
              aria-label="Previous dish"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e4c59f]/55 text-[#ffe9c9] transition hover:bg-[#d36537] hover:text-white"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-2">
              {dishes.map((dish, index) => (
                <button
                  key={dish.subtitle}
                  onClick={() => selectDish(index)}
                  aria-label={`Show ${dish.subtitle}`}
                  className={`h-[3px] rounded-full transition-all duration-300 ${
                    active === index
                      ? "w-12 bg-[#ffc85c]"
                      : "w-6 bg-[#e8c5a2]/45"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => selectDish(active + 1)}
              aria-label="Next dish"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#bd4d2b] text-white transition hover:bg-[#d36537]"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <p className="mt-6 text-[10px] font-bold tracking-[3px] text-[#e2bd95]/75">
            CONTINUOUS ROTATION · DRAG TO CONTROL
          </p>
        </div>

        {/* RIGHT SIDE TABLE */}
        <motion.div
          className="relative mx-auto flex aspect-square w-full max-w-[680px] items-center justify-center"
          initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.25,
            ease: "easeOut",
          }}
          style={{ perspective: "1200px" }}
        >
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              transform: "rotateX(6deg)",
              transformStyle: "preserve-3d",
            }}
          >

            {/* FIXED TABLE */}
            <div
              className="absolute aspect-square w-[94%] rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%,#faf3e7 0%,#f0e3ce 70%,#e5d1b5 100%)",
                border: "1px solid rgba(175,130,85,.28)",
                boxShadow:
                  "0 20px 55px rgba(83,48,25,.12), inset 0 0 55px rgba(130,90,50,.10)",
              }}
            />

            {/* TABLE RINGS */}
            <div className="pointer-events-none absolute aspect-square w-[82%] rounded-full border border-dashed border-[#bd9775]/50" />

            <div className="pointer-events-none absolute aspect-square w-[64%] rounded-full border border-[#bd9775]/40" />

            <div className="pointer-events-none absolute aspect-square w-[43%] rounded-full border border-[#bd9775]/30" />

            {/* FIXED LOGO */}
            <div className="pointer-events-none absolute z-[2] flex aspect-square w-[26%] flex-col items-center justify-center rounded-full bg-[#f5ead9]/90 text-center">
              <span className="text-[9px] tracking-[4px] text-[#a44b2b]">
                LE COQ
              </span>

              <span className="mt-2 text-lg font-black tracking-tight text-[#492718] sm:text-2xl">
                O’RIZ&CO
              </span>

              <span className="mt-2 text-[7px] tracking-[2px] text-[#9b775a]">
                GRILL · RICE · FLAVOUR
              </span>
            </div>

            {/* ROTATING FOOD ORBIT */}
            <div
              className="absolute z-10 aspect-square w-[88%] touch-pan-y cursor-grab active:cursor-grabbing"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: "none",
              }}
            >
              {dishes.map((dish, index) => {
                const position =
                  dishPositions[index % dishPositions.length];

                return (
                  <button
                    key={dish.subtitle}
                    onClick={() => selectDish(index)}
                    aria-label={`Select ${dish.subtitle}`}
                    aria-pressed={active === index}
                    className={`absolute flex h-[clamp(78px,12vw,132px)] w-[clamp(78px,12vw,132px)] items-center justify-center rounded-full border-[5px] border-[#fffaf0] bg-[#fffaf0] transition-[box-shadow] duration-300 ${
                      active === index
                        ? "z-20 shadow-[0_0_0_5px_rgba(239,151,72,.4),0_0_34px_rgba(232,108,38,.45),0_12px_30px_rgba(70,30,15,.28)]"
                        : "shadow-[0_8px_25px_rgba(25,7,10,.34)]"
                    }`}
                    style={{
                      left: position.left,
                      top: position.top,
                      transform: `translate(-50%,-50%) rotate(${-rotation}deg) scale(${active === index ? 1.1 : 1})`,
                    }}
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      draggable={false}
                      className="pointer-events-none h-full w-full rounded-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.opacity = "0";
                      }}
                    />

                    {active === index && (
                      <span className="pointer-events-none absolute -inset-2 rounded-full border-2 border-[#ffb34e]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* OPENING HOURS */}
          <div className="absolute bottom-[5%] right-0 z-20 rounded-full bg-[#624631] px-5 py-3 text-[9px] font-bold tracking-[2px] text-white shadow-lg sm:right-2 sm:text-[10px]">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#e9b91f]" />
            OPEN DAILY · UNTIL 23:30
          </div>
        </motion.div>
      </div>
    </section>
  );
}
