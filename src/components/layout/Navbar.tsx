"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { CalendarCheck, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "../ui";
import { ROUTES } from "../utils/routes";
import { motion } from "framer-motion";
import {
  fadeInDownByIndex,
  revealDown,
  scaleFadeIn,
  staggerContainer,
} from "@/src/constants/animations";
import { NavItem } from "@/src/types";

const NAV_ITEMS: NavItem[] = [
  { type: "link", label: "Home", path: "#hero" },
  { type: "link", label: "Services", path: "#services" },
  { type: "link", label: "About", path: "#about" },
  { type: "link", label: "Contact", path: "#contact" },
];

/* ----------------------------------
   NAVBAR COMPONENT
----------------------------------- */

export const Navbar = () => {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const scrollContainer = document.getElementById("page");

    const handleScroll = () => {
      if (scrollContainer) {
        if (scrollContainer.scrollTop > 50) {
          setIsScrolled(true);
        } else {
          setIsScrolled(false);
        }
      }
    };

    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  const isActive = (path: string) => {
    if (path === ROUTES.home) {
      return pathname === "/" || pathname === ROUTES.home
        ? "text-[#2BA84A] font-semibold"
        : "";
    }
    return pathname?.includes(path) ? "text-[#2BA84A] font-semibold" : "";
  };

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-lg border-b border-[#EDEDED] shadow-sm py-2"
          : "bg-transparent py-4"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between w-full">
          {/* LOGO */}
          <Link href="/" aria-label="Home">
            <motion.div
              variants={revealDown}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`rounded-lg transition-all duration-300 ${
                isScrolled ? "bg-white p-1 shadow-md" : "bg-transparent"
              }`}
            >
              <div className="w-36 h-11 overflow-hidden">
                <Image
                  src={
                    isScrolled
                      ? "/assets/svgs/logo.png"
                      : "/assets/svgs/logoW.png"
                  }
                  alt="Logo"
                  width={144}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>
          </Link>

          {/* DESKTOP NAV */}
          <div
            className={`hidden md:flex items-center px-6 py-4 rounded-sm border border-gray-200/10 gap-8 transition-color ${
              isScrolled ? "bg-gray-100 " : "bg-white/10"
            }`}
          >
            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-8"
            >
              {NAV_ITEMS.map((item, index) => {
                if (item.type !== "link") return null;

                return (
                  <motion.li
                    key={index}
                    variants={fadeInDownByIndex}
                    custom={index}
                  >
                    <Link
                      href={item.path}
                      className={`text-base font-medium px-3 py-1 rounded-full transition-all duration-300
                    ${
                      isScrolled
                        ? "text-gray-800 hover:text-[#2BA84A]"
                        : "text-white hover:text-[#2BA84A]"
                    }
                    ${
                      isActive(item.path)
                        ? "bg-[#2BA84A]/10 text-[#2BA84A]"
                        : ""
                    }
                  `}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>

          {/* CTA */}
          <Link href={ROUTES.contact}>
            <motion.div
              variants={scaleFadeIn}
              initial="hidden"
              animate="visible"
              className="hidden md:block"
            >
              <Button
                icon={<CalendarCheck size={16} />}
                iconPosition="left"
                variant="gold"
                size="sm"
              >
                Get in touch
              </Button>
            </motion.div>
          </Link>

          {/* MOBILE TOGGLE */}
          <button
            className="md:hidden text-gray-800"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="md:hidden mt-4 rounded-2xl bg-white shadow-lg p-4 space-y-4">
            <ul className="flex flex-col gap-4">
              {NAV_ITEMS.map((item, index) => {
                if (item.type === "link") {
                  return (
                    <li key={index}>
                      <Link
                        href={item.path}
                        className={`text-base font-medium block px-2 py-1 rounded-md ${
                          isActive(item.path)
                            ? "text-[#2BA84A] bg-[#2BA84A]/10"
                            : "text-gray-800"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={item.title}>
                    <button
                      className="flex items-center justify-between w-full text-base font-medium text-gray-800"
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === item.title ? null : item.title
                        )
                      }
                    >
                      {item.title}
                      <ChevronDown size={18} />
                    </button>

                    {openDropdown === item.title && (
                      <ul className="ml-3 mt-2 space-y-2 border-l border-[#2BA84A] pl-3">
                        {item.items.map((sub, subIndex) => (
                          <li key={subIndex}>
                            <Link
                              href={sub.path}
                              className="block text-sm text-[#2BA84A] px-2 py-1 rounded-md hover:bg-[#E6F7EC]"
                              onClick={() => setIsOpen(false)}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            <Link href={ROUTES.contact} onClick={() => setIsOpen(false)}>
              <Button
                icon={<CalendarCheck size={16} />}
                iconPosition="left"
                variant="primary"
                outline
                size="sm"
                className="w-full"
              >
                Book a Consultation
              </Button>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};
