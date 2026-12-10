
import { MotionConfig } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import BrandIntro from "./components/BrandIntro";
import SetYourOwnTable from "./components/SetYourOwnTable";
import Kitchen from "./components/Kitchen";
import MenuBook from "./components/MenuBook";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full overflow-x-hidden">
        <BrandIntro />
        {/* 1. Website Header */}
        <Header />

        {/* 2. Hero - Rotating Dish Table */}
        <Hero />

        {/* 4. Set Your Own Table */}
        <SetYourOwnTable />

        {/* 5. Kitchen - Video & Combo Collection */}
        <Kitchen />

        {/* 6. Interactive Menu Book */}
        <MenuBook />
      </main>
    </MotionConfig>
  );
}
