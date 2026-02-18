import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/sections/home/HeroSection";
import PopularEvents from "@/components/sections/home/PopularEvents";
import HowItWorks from "@/components/sections/home/HowItWorks";

export default function HomePage() {
  return (
    <main>
      <Navbar />

      <HeroSection />
      <PopularEvents />
      <HowItWorks />

      <Footer />
    </main>
  );
}
