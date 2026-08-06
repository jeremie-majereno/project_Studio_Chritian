import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import photographerPic from '../../assets/aboutImage.jpg';

export default function About() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div className="min-h-screen pt-20 md:pt-24" style={{ backgroundColor: "#FFFFFF" }}>
      <div ref={ref} className="w-full px-4 md:px-8 lg:px-12 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 md:gap-14 items-start">
            {/* Photo */}
            <motion.div
              className="relative overflow-hidden rounded-lg order-1 lg:order-1"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <img
                src={photographerPic}
                alt="Anastasia Petushenko - NASTIA Studio"
                className="w-full h-auto object-cover rounded-lg"
                style={{ aspectRatio: "4/5", objectPosition: "center top" }}
                loading="lazy"
              />
            </motion.div>

            {/* Text content */}
            <motion.div
              className="flex flex-col gap-6 order-2 lg:order-2 lg:pl-8"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <span className="eyebrow">{t("nav.about")}</span>

              <h1 className="font-heading font-light italic text-3xl md:text-5xl" style={{ color: "#0D0D0D" }}>
                {t("about.greeting")}
              </h1>

              <div className="flex flex-col gap-4">
                <p className="font-body text-sm font-light leading-relaxed" style={{ color: "#7A7570" }}>
                  {t("about.bio_p1")}
                </p>
                <p className="font-body text-sm font-light leading-relaxed" style={{ color: "#7A7570" }}>
                  {t("about.bio_p2")}
                </p>
                <p className="font-body text-sm font-light leading-relaxed" style={{ color: "#7A7570" }}>
                  {t("about.bio_p3")}
                </p>
              </div>

              {/* Pull quote */}
              <blockquote
                className="font-heading italic text-lg md:text-xl pl-5 py-2 border-l-2 my-2"
                style={{ borderColor: "#C9A84C", color: "#0D0D0D" }}
              >
                {t("about.pull_quote")}
              </blockquote>

              {/* Stats */}
              <div
                className="flex items-center gap-2 font-body text-sm font-light"
                style={{ color: "#7A7570" }}
              >
                <span style={{ color: "#C9A84C" }} className="font-semibold">8</span> {t("about.stats")}
              </div>

              {/* Equipment */}
              <div>
                <span
                  className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2"
                  style={{ color: "#C9A84C" }}
                >
                  {t("about.equipment")}
                </span>
                <p className="font-body text-sm font-light" style={{ color: "#7A7570" }}>
                  {t("about.equipment_list")}
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 font-body text-sm font-normal transition-colors duration-300 focus-ring rounded px-2 py-1 w-fit mt-2"
                style={{ color: "#C9A84C" }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "#8B7355"; }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "#C9A84C"; }}
              >
                {t("about.connect")}
                <i className="ri-arrow-right-line" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}