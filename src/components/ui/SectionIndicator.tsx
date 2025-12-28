"use client";
import { SectionIndicatorProps } from "@/src/types";
import { motion } from "framer-motion";

export const SectionIndicator = ({
  number,
  title,
  color = "bg-blue-600",
}: SectionIndicatorProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.5 }}
      className="flex items-center gap-4 mb-8 select-none"
    >
      {/* Number and Animated Line */}
      <div className="flex items-center gap-2">
        <motion.span
          variants={{
            hidden: { opacity: 0, x: -10 },
            visible: { opacity: 1, x: 0 },
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-mono text-xs font-bold text-slate-400 tracking-tighter"
        >
          {number}
        </motion.span>

        <motion.div
          variants={{
            hidden: { width: 0, opacity: 0 },
            visible: { width: "40px", opacity: 1 },
          }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className={`h-[1px] ${color}`}
        />
      </div>

      {/* Section Title with Reveal Animation */}
      <div className="overflow-hidden">
        <motion.span
          variants={{
            hidden: { y: "100%" },
            visible: { y: 0 },
          }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="block text-[10px] uppercase tracking-[0.3em] font-bold text-slate-500"
        >
          {title}
        </motion.span>
      </div>
    </motion.div>
  );
};
