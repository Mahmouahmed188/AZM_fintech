"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/contexts/I18nContext";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, locale, isRTL } = useI18n();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: t("navigation.about"), href: "/about" },
    { label: t("navigation.sectors"), href: "/sectors" },
    { label: t("navigation.objectives"), href: "/objectives" },
    { label: t("navigation.services"), href: "/services" },
    { label: t("navigation.projects"), href: "/projects" },
    { label: t("navigation.references"), href: "/references" },
    { label: t("navigation.partners"), href: "/partners" },
    { label: t("navigation.contact"), href: "/contact" },
  ];

  return (
    <>
      {/* Glassmorphism backdrop for header transparency */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          backdropFilter: scrolled
            ? "blur(12px) saturate(180%)"
            : "blur(8px) saturate(180%)",
          backgroundColor: scrolled
            ? "rgba(255, 255, 255, 0.95)"
            : "rgba(255, 255, 255, 0.7)",
          transition: "all 0.3s ease-in-out",
        }}
      />

      <motion.header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50"
            : "bg-transparent border-b border-white/10"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/"
                className={`flex items-center ${isRTL ? "space-x-reverse space-x-3" : "space-x-3"}`}
              >
                <span className="text-xl font-bold text-gradient">
                  {scrolled ? (
                    <span className="text-primary">AZM Fintech</span>
                  ) : (
                    <Logo size="md" priority={true} />
                  )}
                </span>
              </Link>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8 ">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className={`font-medium transition-colors hover:text-primary ${
                      scrolled
                        ? "text-gray-700"
                        : "text-white/90 hover:text-white"
                    }
                    ${index == 0 ? "ml-7" : ""}`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: menuItems.length * 0.1 }}
              >
                <LanguageSwitcher />
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <div
              className={`lg:hidden flex items-center ${isRTL ? "space-x-reverse" : "space-x-3"}`}
            >
              <LanguageSwitcher />
              <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isOpen ? (
                  <X
                    className={`w-6 h-6 ${scrolled ? "text-gray-700" : "text-white"}`}
                  />
                ) : (
                  <Menu
                    className={`w-6 h-6 ${scrolled ? "text-gray-700" : "text-white"}`}
                  />
                )}
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <motion.div
              className="lg:hidden mt-4 py-4 border-t border-gray-200"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block py-2 font-medium text-gray-700 hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </motion.div>
          )}
        </nav>
      </motion.header>
    </>
  );
};

export default Header;
