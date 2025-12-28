"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedSection from "@/src/constants/AnimatedSection";
import {
  itemVariants,
  scaleFadeIn,
  textSlideUp,
} from "@/src/constants/animations";
import { useTranslations } from "next-intl";
import { Button } from "@/src/components";

export default function HeroSection({
  scrollContainerRef,
}: {
  scrollContainerRef: React.RefObject<HTMLElement>;
}) {
  const t = useTranslations("HomePage.hero");
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  //  parallax
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center snap-start justify-center overflow-hidden"
    >
      {/* PARALLAX BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{
            backgroundImage: "url('/assets/images/hero.jpg')",
            y: yBg,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
      </div>

      <motion.div style={{ y: yContent }} className="relative z-10 w-full">
        <AnimatedSection className="w-full px-6">
          <div className="max-w-6xl mx-auto flex flex-col items-center">
            <div className="text-center">
              {/* Accent line above heading */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "80px" }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="h-[2px] bg-gradient-to-r from-transparent via-[hsl(var(--gold))] to-transparent mx-auto mb-6"
              />

              <motion.h1
                variants={itemVariants}
                className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight"
              >
                <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/80">
                  {t("headline")}
                </span>
              </motion.h1>

              <motion.span
                variants={itemVariants}
                className="inline-block text-[hsl(var(--gold))] text-xs sm:text-sm font-bold tracking-[0.3em] uppercase mb-6 relative"
              >
                <span className="relative z-10">{t("tagLine")}</span>
              </motion.span>

              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg lg:text-xl text-gray-200/90 mb-12 max-w-2xl mx-auto leading-relaxed font-light"
              >
                {t("subheading")}
              </motion.p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <motion.div
                  variants={scaleFadeIn}
                  initial="hidden"
                  whileInView="visible"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button variant="gold" size="sm">
                    <motion.span
                      variants={textSlideUp}
                      className="inline-block relative z-10"
                    >
                      {t("ctaServices") || "Get Started"}
                    </motion.span>
                  </Button>
                </motion.div>

                <motion.div
                  variants={scaleFadeIn}
                  initial="hidden"
                  whileInView="visible"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button variant="secondary" outline size="sm">
                    <motion.span
                      variants={textSlideUp}
                      className="inline-block relative z-10"
                    >
                      {t("ctaConsultation") || "Schedule a Consultation"}
                    </motion.span>
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </motion.div>
    </section>
  );
}
