"use client";

import { SectionIndicator } from "@/src/components";
import { slideInLeft } from "@/src/constants/animations";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export default function AboutSnapshotSection() {
  const t = useTranslations("HomePage.aboutSnapshot");
  return (
    <section className="min-h-screen pt-24 pb-20 bg-[#F4F7FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionIndicator number="03" title={"about Snapshot"} />

        {/* header */}
        <div className="mb-16">
          <motion.h2
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter text-[#15304b] leading-[1.1] mb-4"
          >
            {t("title")}
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
