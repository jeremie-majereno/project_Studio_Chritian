import { useState, useRef, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { api } from "@/lib/api";
import type { PortfolioItem } from "@/lib/types";
import Lightbox from "./components/Lightbox";

type Category = "all" | "portrait" | "corporate" | "family" | "event" | "maternity";

const categories: { key: Category; labelKey: string }[] = [
  { key: "all", labelKey: "portfolio.filter_all" },
  { key: "portrait", labelKey: "portfolio.filter_portrait" },
  { key: "corporate", labelKey: "portfolio.filter_corporate" },
  { key: "family", labelKey: "portfolio.filter_family" },
  { key: "event", labelKey: "portfolio.filter_event" },
  { key: "maternity", labelKey: "portfolio.filter_maternity" },
];

export default function Portfolio() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "en" | "ru";
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const fetchItems = async () => {
      setIsLoading(true);
      try {
        const data = await api.getPortfolioItems();
        setPortfolioItems(data);
      } catch (error) {
        console.error("Failed to load portfolio items:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchItems();
  }, []);

  const filtered =
    activeCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category.toLowerCase() === activeCategory);

  const openLightbox = useCallback((item: PortfolioItem) => {
    setLightboxItem(item);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxItem(null);
  }, []);

  const goNext = useCallback(() => {
    if (!lightboxItem) return;
    const idx = filtered.findIndex((i) => i.id === lightboxItem.id);
    const next = filtered[(idx + 1) % filtered.length];
    setLightboxItem(next);
  }, [lightboxItem, filtered]);

  const goPrev = useCallback(() => {
    if (!lightboxItem) return;
    const idx = filtered.findIndex((i) => i.id === lightboxItem.id);
    const prev = filtered[(idx - 1 + filtered.length) % filtered.length];
    setLightboxItem(prev);
  }, [lightboxItem, filtered]);

  return (
    <div className="min-h-screen pt-20 md:pt-24" style={{ backgroundColor: "#FFFFFF" }}>
      {/* Header */}
      <div ref={ref} className="w-full px-4 md:px-8 lg:px-12 pt-8 md:pt-12 pb-6 md:pb-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <span className="eyebrow block mb-2">{t("portfolio.title")}</span>
            <h1 className="font-heading font-light text-3xl md:text-5xl" style={{ color: "#0D0D0D" }}>
              {t("portfolio.title")}
            </h1>
          </motion.div>

          {/* Filter pills */}
          <motion.div
            className="flex items-center gap-2 mt-6 md:mt-8 overflow-x-auto pb-2 -mx-1 px-1"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className="font-body text-sm font-normal px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 focus-ring flex-shrink-0"
                  style={{
                    backgroundColor: isActive ? "#C9A84C" : "transparent",
                    color: isActive ? "#0D0D0D" : "#7A7570",
                    border: isActive ? "1px solid #C9A84C" : "1px solid #C9A84C",
                  }}
                >
                  {t(cat.labelKey)}
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="w-full px-4 md:px-8 lg:px-12 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: "#C9A84C" }}></div>
            </div>
          ) : (
            <div
              className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-5"
              style={{ columnFill: "balance" }}
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  className="break-inside-avoid mb-4 md:mb-5 group cursor-pointer portfolio-item"
                  onClick={() => openLightbox(item)}
                >
                  <div className="relative overflow-hidden rounded-lg">
                    <motion.img
                      src={item.thumbnailUrl}
                      alt={lang === "en" ? item.altTextEn : item.altTextRu}
                      className="w-full object-cover"
                      style={{ aspectRatio: item.aspectRatio.replace(":", "/") }}
                      loading="lazy"
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.4 }}
                    />
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      style={{ backgroundColor: "rgba(13,13,13,0.5)" }}
                    >
                      <span className="font-body text-xs font-semibold tracking-widest uppercase" style={{ color: "#F5F0E8" }}>
                        VIEW
                      </span>
                    </motion.div>
                  </div>
                  <div className="mt-3">
                    <h3 className="font-heading font-normal text-base" style={{ color: "#0D0D0D" }}>
                      {lang === "en" ? item.titleEn : item.titleRu}
                    </h3>
                    <p className="font-body text-xs font-light mt-0.5" style={{ color: "#7A7570" }}>
                      {item.location} · {item.year}
                    </p>
                  </div>
                </motion.div>
              ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        item={lightboxItem}
        onClose={closeLightbox}
        onNext={goNext}
        onPrev={goPrev}
      />
    </div>
  );
}