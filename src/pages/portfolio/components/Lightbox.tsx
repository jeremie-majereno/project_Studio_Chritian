import { useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import type { PortfolioItem } from "@/lib/types";

interface LightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function Lightbox({ item, onClose, onNext, onPrev }: LightboxProps) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "en" | "ru";

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    },
    [onClose, onNext, onPrev]
  );

  useEffect(() => {
    if (item) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, handleKeyDown]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(13,13,13,0.92)" }}
            onClick={onClose}
          />

          {/* Content */}
          <motion.div
            className="relative z-10 w-full max-w-5xl mx-4 flex flex-col"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 w-10 h-10 flex items-center justify-center rounded-full focus-ring transition-colors duration-300"
              style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
              aria-label={t("common.close")}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(201,168,76,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.1)";
              }}
            >
              <i className="ri-close-line text-xl" style={{ color: "#F5F0E8" }} />
            </button>

            {/* Image */}
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={item.fullsizeUrl}
                alt={lang === "en" ? item.altTextEn : item.altTextRu}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
            </div>

            {/* Info */}
            <div className="mt-4 md:mt-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <h3 className="font-heading font-normal text-xl md:text-2xl" style={{ color: "#F5F0E8" }}>
                  {lang === "en" ? item.titleEn : item.titleRu}
                </h3>
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <span className="font-body text-xs font-light" style={{ color: "#7A7570" }}>
                    {t("portfolio.location")}: {item.location}
                  </span>
                  <span style={{ color: "#7A7570" }}>·</span>
                  <span className="font-body text-xs font-light" style={{ color: "#7A7570" }}>
                    {t("portfolio.year")}: {item.year}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-body text-[10px] font-normal uppercase tracking-wide px-2 py-0.5 rounded"
                      style={{
                        color: "#C9A84C",
                        border: "1px solid rgba(201,168,76,0.3)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="/contact"
                className="btn-gold text-xs py-2 px-4 w-fit"
              >
                {t("portfolio.lightbox_cta")}
              </a>
            </div>
          </motion.div>

          {/* Nav arrows */}
          <button
            onClick={onPrev}
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full focus-ring transition-colors duration-300"
            style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            aria-label={t("common.prev")}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(201,168,76,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.1)";
            }}
          >
            <i className="ri-arrow-left-line text-lg" style={{ color: "#F5F0E8" }} />
          </button>
          <button
            onClick={onNext}
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full focus-ring transition-colors duration-300"
            style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            aria-label={t("common.next")}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(201,168,76,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.1)";
            }}
          >
            <i className="ri-arrow-right-line text-lg" style={{ color: "#F5F0E8" }} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}