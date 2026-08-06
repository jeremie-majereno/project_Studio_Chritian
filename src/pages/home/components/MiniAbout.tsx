import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import photographerPic from '../../../assets/aboutImage.jpg';

export default function MiniAbout() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="w-full py-16 md:py-24 px-4 md:px-8 lg:px-12" style={{ backgroundColor: "#FFFFFF" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 items-center">
          {/* Photo */}
          <motion.div
            className="relative overflow-hidden rounded-lg"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <img
              src={photographerPic}
              alt="Anastasia Petushenko - NASTIA Studio Photographer"
              className="w-full h-auto object-cover rounded-lg"
              style={{ aspectRatio: "4/5", objectPosition: "center top" }}
              loading="lazy"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            className="flex flex-col gap-5"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <span className="eyebrow">{t("about_section.title")}</span>
            <h2 className="font-heading font-light text-3xl md:text-4xl" style={{ color: "#0D0D0D" }}>
              {t("about_section.title")}
            </h2>
            <p className="font-body text-sm font-light leading-relaxed" style={{ color: "#7A7570" }}>
              {t("about_section.text")}
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 font-body text-sm font-normal transition-colors duration-300 focus-ring rounded px-2 py-1 w-fit"
              style={{ color: "#C9A84C" }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "#8B7355"; }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "#C9A84C"; }}
            >
              {t("about_section.cta")}
              <i className="ri-arrow-right-line" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}