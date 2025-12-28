"use client";
import { Drill, BarChart3, ClipboardCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { useMemo } from "react";
import {
  containerVariants,
  itemVariants,
  slideInLeft,
} from "@/src/constants/animations";
import { Card, SectionIndicator } from "@/src/components";

export default function ServiceOverviewSection() {
  const t = useTranslations("HomePage.serviceOverview");

  const servicesData = useMemo(
    () => [
      {
        id: 1,
        icon: <Drill size={26} />,
        topTitle: t("items.0.topTitle"),
        title: t("items.0.title"),
        benefits: t.raw("items.0.benefits") as string[],
        description: t("items.0.description"),
      },
      {
        id: 2,
        icon: <BarChart3 size={26} />,
        topTitle: t("items.1.topTitle"),
        title: t("items.1.title"),
        benefits: t.raw("items.1.benefits") as string[],
        description: t("items.1.description"),
      },
      {
        id: 3,
        icon: <ClipboardCheck size={26} />,
        topTitle: t("items.2.topTitle"),
        title: t("items.2.title"),
        benefits: t.raw("items.2.benefits") as string[],
        description: t("items.2.description"),
      },
    ],
    [t]
  );

  return (
    <section className="min-h-screen pt-24 pb-20 bg-[#F4F7FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionIndicator number="01" title={"Our Services"} />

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

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1, margin: "-50px" }}
          transition={{ staggerChildren: 0.4 }}
          className="grid md:grid-cols-3 gap-6 lg:gap-8 will-change-transform"
        >
          {servicesData.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="group h-full"
            >
              <Card
                variant="white"
                className="relative shadow-xl h-full bg-white overflow-hidden border border-slate-200/60 hover:border-[#C5A059]/30   hover:shadow-2xl hover:shadow-[#C5A059]/30 will-change-transform"
              >
                {/* Content wrapper with relative positioning */}
                <div className="relative z-10">
                  {/* Icon Container */}
                  <motion.div
                    className="mb-8"
                    whileHover={{ y: -4, rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="relative inline-block">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#15304b] via-[#1a3a5a] to-[#15304b] rounded-2xl flex items-center justify-center shadow-md group-hover:shadow-2xl group-hover:shadow-[#C5A059]/20 transition-all duration-500">
                        <div className="transform text-white group-hover:scale-110 transition-transform duration-500">
                          {service.icon}
                        </div>
                      </div>
                      {/* Animated ring */}
                      <div className="absolute -inset-2 border-2 border-[#C5A059]/0 group-hover:border-[#C5A059]/30 rounded-2xl transition-all duration-500 group-hover:scale-110" />
                    </div>
                  </motion.div>

                  {/* Title Section */}
                  <div className="mb-6 space-y-3">
                    <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest text-[#C5A059] uppercase px-3 py-1.5 bg-[#C5A059]/8 rounded-full group-hover:bg-[#C5A059]/12 transition-colors duration-300">
                      <span className="w-1 h-1 rounded-full bg-[#C5A059] animate-pulse" />
                      {service.title}
                    </span>
                    <h3 className="text-2xl font-bold text-[#15304b] leading-snug group-hover:text-[#C5A059] transition-colors duration-500">
                      {service.topTitle}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed mb-8 group-hover:text-slate-700 transition-colors duration-300">
                    {service.description}
                  </p>

                  {/* Benefits List */}
                  <div className="pt-6 border-t border-slate-100 group-hover:border-[#C5A059]/20 transition-all duration-500">
                    <ul className="space-y-4 flex flex-1 flex-wrap space-x-0 sm:space-x-4">
                      {service.benefits.slice(0, 3).map((benefit, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 group/item cursor-default"
                        >
                          <div className="relative mt-1.5 flex-shrink-0">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/60 group-hover/item:bg-[#C5A059] group-hover/item:scale-150 transition-all duration-300" />
                            <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-[#C5A059] opacity-0 group-hover/item:opacity-30 scale-100 group-hover/item:scale-[3] transition-all duration-300" />
                          </div>
                          <span className="text-sm text-slate-600 group-hover/item:text-[#15304b] group-hover/item:translate-x-1 transition-all duration-300 leading-relaxed">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#C5A059]/0 to-[#C5A059]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl" />
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
