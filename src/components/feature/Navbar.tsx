import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const toggleLang = useCallback(() => {
    const next = i18n.language === "en" ? "ru" : "en";
    i18n.changeLanguage(next);
    localStorage.setItem("i18nextLng", next);
    document.documentElement.lang = next;
  }, [i18n]);

  const isHome = location.pathname === "/";
  const isTransparent = !scrolled && isHome;

  const navLinks = [
    { to: "/portfolio", label: t("nav.portfolio") },
    { to: "/services", label: t("nav.services") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ];

  const mobileVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
    }),
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: isTransparent ? "transparent" : "#FFFFFF",
          borderBottom: isTransparent ? "none" : "1px solid #EDEAE4",
        }}
      >
        <div className="w-full px-4 md:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex flex-col items-start leading-none focus-ring rounded"
              aria-label="NASTIA Studio Home"
            >
              <span
                className="font-heading font-semibold text-xl md:text-2xl tracking-logo"
                style={{
                  color: isTransparent ? "#FFFFFF" : "#C9A84C",
                  letterSpacing: "0.3em",
                }}
              >
                NASTIA
              </span>
              <span
                className="font-body font-light text-[10px] md:text-xs mt-0.5"
                style={{
                  color: isTransparent ? "rgba(255,255,255,0.7)" : "#7A7570",
                  letterSpacing: "0.15em",
                }}
              >
                by Anastasia Petushenko
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-body text-sm font-normal tracking-wide uppercase transition-colors duration-300 focus-ring rounded px-1 py-1"
                  style={{
                    color: isTransparent ? "rgba(255,255,255,0.85)" : "#0D0D0D",
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "#C9A84C";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = isTransparent
                      ? "rgba(255,255,255,0.85)"
                      : "#0D0D0D";
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side: Lang + CTA */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={toggleLang}
                className="font-body text-sm font-normal tracking-wide focus-ring rounded px-2 py-1 transition-colors duration-300"
                style={{
                  color: isTransparent ? "rgba(255,255,255,0.85)" : "#7A7570",
                }}
                aria-label="Toggle language"
              >
                <span style={{ color: i18n.language === "en" ? "#C9A84C" : undefined }}>EN</span>
                <span className="mx-1" style={{ opacity: 0.4 }}>|</span>
                <span style={{ color: i18n.language === "ru" ? "#C9A84C" : undefined }}>RU</span>
              </button>
              <Link
                to="/contact"
                className="btn-gold text-xs py-2 px-4"
              >
                {t("nav.book")}
              </Link>
            </div>

            {/* Mobile burger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2 focus-ring rounded"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <motion.span
                animate={{
                  rotate: mobileOpen ? 45 : 0,
                  y: mobileOpen ? 8 : 0,
                  backgroundColor: mobileOpen ? "#F5F0E8" : isTransparent ? "#FFFFFF" : "#0D0D0D",
                }}
                className="block w-6 h-[1.5px] transition-colors duration-300"
              />
              <motion.span
                animate={{
                  opacity: mobileOpen ? 0 : 1,
                  backgroundColor: mobileOpen ? "#F5F0E8" : isTransparent ? "#FFFFFF" : "#0D0D0D",
                }}
                className="block w-6 h-[1.5px] transition-colors duration-300"
              />
              <motion.span
                animate={{
                  rotate: mobileOpen ? -45 : 0,
                  y: mobileOpen ? -8 : 0,
                  backgroundColor: mobileOpen ? "#F5F0E8" : isTransparent ? "#FFFFFF" : "#0D0D0D",
                }}
                className="block w-6 h-[1.5px] transition-colors duration-300"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{ backgroundColor: "#0D0D0D" }}
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div key={link.to} custom={i} variants={mobileVariants} initial="hidden" animate="visible" exit="exit">
                  <Link
                    to={link.to}
                    className="font-heading text-3xl font-light"
                    style={{ color: "#F5F0E8" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div custom={4} variants={mobileVariants} initial="hidden" animate="visible" exit="exit">
                <Link to="/contact" className="btn-gold mt-4">
                  {t("nav.book")}
                </Link>
              </motion.div>
              <motion.div custom={5} variants={mobileVariants} initial="hidden" animate="visible" exit="exit">
                <button
                  onClick={toggleLang}
                  className="font-body text-sm tracking-wide mt-6"
                  style={{ color: "#7A7570" }}
                >
                  <span style={{ color: i18n.language === "en" ? "#C9A84C" : "#F5F0E8" }}>EN</span>
                  <span className="mx-2" style={{ color: "#7A7570" }}>|</span>
                  <span style={{ color: i18n.language === "ru" ? "#C9A84C" : "#F5F0E8" }}>RU</span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}