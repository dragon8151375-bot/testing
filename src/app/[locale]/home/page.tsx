"use client";
import { useRef, useEffect } from "react";
import HeroSection from "@/src/components/sections/HeroSection";
import ServiceOverviewSection from "@/src/components/sections/ServiceOverviewSection";
import AboutSnapshotSection from "@/src/components/sections/AboutSnapshotSection";
import WhyChooseUsSection from "@/src/components/sections/WhyChooseUsSection";

export default function HomePage() {
  const scrollContainerRef = useRef<HTMLElement>(null!);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <main
      ref={scrollContainerRef}
      id="page"
      className="relative h-screen overflow-y-auto bg-[#050505] snap-y snap-mandatory scroll-smooth"
    >
      <div className="relative z-10">
        <section className="snap-start min-h-screen">
          <HeroSection scrollContainerRef={scrollContainerRef} />
        </section>

        <section className="snap-start min-h-screen">
          <ServiceOverviewSection />
        </section>

        <section className="snap-start min-h-screen">
          <AboutSnapshotSection />
        </section>

        <section className="snap-start min-h-screen">
          <WhyChooseUsSection />
        </section>
      </div>
    </main>
  );
}
