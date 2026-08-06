import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";

export default function HeroSection() {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 180]);

  const prefersReduced = typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  const staggerDelay = prefersReduced ? 0 : 0.2;

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ height: "100dvh", minHeight: "600px" }}
    >
      {/* Background image with parallax */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y: prefersReduced ? 0 : y }}
      >
        <img
          src="https://readdy.ai/api/search-image?query=A%20dark%20cinematic%20portrait%20photograph%20of%20a%20woman%20with%20elegant%20features%20in%20dramatic%20soft%20studio%20lighting%20against%20a%20dark%20moody%20background%2C%20high-end%20fashion%20photography%20style%20with%20warm%20golden%20rim%20light%2C%20professional%20editorial%20quality%2C%20dark%20charcoal%20and%20warm%20gold%20tones&width=1920&height=1080&seq=1&orientation=landscape"
          alt="NASTIA Studio Photography"
          className="w-full h-full object-cover"
          style={{ objectPosition: "center top" }}
        />
      </motion.div>

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, rgba(13,13,13,0.72), rgba(13,13,13,0.28))",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full px-4 text-center">
        <motion.span
          className="eyebrow mb-4 md:mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {t("hero.eyebrow")}
        </motion.span>

        <motion.h1
          className="font-heading font-light italic text-white max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: staggerDelay, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ fontSize: "clamp(32px, 5vw, 72px)", lineHeight: 1.1 }}
        >
          {t("hero.title")}
        </motion.h1>

        <motion.p
          className="font-body font-light mt-4 md:mt-6 max-w-xl"
          style={{ color: "rgba(255,255,255,0.75)", fontSize: "clamp(14px, 1.5vw, 18px)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: staggerDelay * 2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {t("hero.subtitle")}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-8 md:mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: staggerDelay * 3, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Link to="/contact" className="btn-gold">
            {t("hero.cta_primary")}
          </Link>
          <Link to="/portfolio" className="btn-ghost">
            {t("hero.cta_secondary")}
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <i className="ri-arrow-down-s-line text-2xl" style={{ color: "rgba(255,255,255,0.5)" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}