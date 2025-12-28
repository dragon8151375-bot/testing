"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Linkedin,
  Twitter,
  Facebook,
  Youtube,
  ArrowRight,
} from "lucide-react";
import {
  ultraSmoothFadeUp,
  containerVariants,
} from "@/src/constants/animations";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "#" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Why Choose Us", href: "#why-choose-us" },
    { label: "Contact", href: "#contact" },
  ];

  const socialMedia = [
    { name: "LinkedIn", href: "#", icon: <Linkedin size={18} /> },
    { name: "X", href: "#", icon: <Twitter size={18} /> },
    { name: "Facebook", href: "#", icon: <Facebook size={18} /> },
    { name: "YouTube", href: "#", icon: <Youtube size={18} /> },
  ];

  return (
    <section
      id="footer"
      className="h-screen w-full flex flex-col items-center justify-center snap-start relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#0B1E3F]/40 backdrop-blur-md z-0" />

      {/* Top Divider Accent */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/50 to-transparent z-10" />

      <div className="container mx-auto max-w-8xl px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20"
        >
          {/* Column 1: Brand */}
          <motion.div variants={ultraSmoothFadeUp} className="space-y-6">
            <h3 className="text-4xl font-black tracking-tighter text-white">
              ALSABR<span className="text-[#C5A059]">-PETRO</span>
            </h3>
            <p className="text-white/80 text-lg font-light leading-relaxed">
              Expert consulting and strategic solutions for the energy sector in
              Saudi Arabia.
            </p>
            <div className="flex gap-4">
              {socialMedia.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-11 h-11 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm flex items-center justify-center text-white/60 hover:bg-[#C5A059] hover:text-[#1A365D] hover:border-[#C5A059] transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Links */}
          <motion.div
            variants={ultraSmoothFadeUp}
            className="space-y-6 lg:pl-10"
          >
            <h4 className="text-[#C5A059] font-bold uppercase tracking-widest text-xs">
              Navigation
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-[#C5A059] flex items-center gap-2 group transition-colors text-base font-light"
                  >
                    <ArrowRight
                      size={14}
                      className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Contact */}
          <motion.div variants={ultraSmoothFadeUp} className="space-y-6">
            <h4 className="text-[#C5A059] font-bold uppercase tracking-widest text-xs">
              Contact
            </h4>
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-[#1A365D] transition-all duration-500">
                  <Mail size={20} />
                </div>
                <span className="text-white/70 font-light">
                  info@alsabrpetro.com
                </span>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-[#1A365D] transition-all duration-500">
                  <Phone size={20} />
                </div>
                <span className="text-white/70 font-light">
                  +966 50 000 0000
                </span>
              </div>
            </div>
          </motion.div>

          {/* Column 4: Location */}
          <motion.div variants={ultraSmoothFadeUp} className="space-y-6">
            <h4 className="text-[#C5A059] font-bold uppercase tracking-widest text-xs">
              Location
            </h4>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
              <p className="text-white font-bold mb-2">Saudi Arabia HQ</p>
              <p className="text-white/50 text-sm font-light leading-relaxed">
                Riyadh Business District, Level 5, Main Energy Tower.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          variants={ultraSmoothFadeUp}
          initial="hidden"
          whileInView="visible"
          className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <p className="text-white/30 text-xs tracking-widest uppercase">
            © {currentYear} ALSABR-PETRO. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-10">
            <Link
              href="#"
              className="text-white/30 hover:text-[#C5A059] text-xs uppercase tracking-widest transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="text-white/30 hover:text-[#C5A059] text-xs uppercase tracking-widest transition-colors"
            >
              Terms
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom Accent Decoration */}
      <div className="absolute bottom-0 left-0 w-full h-[6px] bg-[#C5A059]/20 z-10" />
    </section>
  );
};
