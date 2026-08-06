import { useState, useRef, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import { type PortfolioItem } from "@/lib/types";
import Lightbox from "@/pages/portfolio/components/Lightbox";

export default function SelectedWorks() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [featured, setFeatured] = useState<PortfolioItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await api.getFeaturedPortfolioItems();
        setFeatured(data.slice(0, 6));
      } catch (error) {
        console.error("Failed to load featured items:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const openLightbox = useCallback((item: PortfolioItem) => {
    setLightboxItem(item);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxItem(null);
  }, []);

  const goNext = useCallback(() => {
    if (!lightboxItem) return;
    const idx = featured.findIndex((i) => i.id === lightboxItem.id);
    const next = featured[(idx + 1) % featured.length];
    setLightboxItem(next);
  }, [lightboxItem, featured]);

  const goPrev = useCallback(() => {
    if (!lightboxItem) return;
    const idx = featured.findIndex((i) => i.id === lightboxItem.id);
    const prev = featured[(idx - 1 + featured.length) % featured.length];
    setLightboxItem(prev);
  }, [lightboxItem, featured]);

  return (
    <section ref={ref} className="w-full py-16 md:py-24 px-4 md:px-8 lg:px-12" style={{ backgroundColor: "#FFFFFF" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex items-center justify-between mb-10 md:mb-14"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div>
            <span className="eyebrow block mb-2">{t("works.title")}</span>
            <h2 className="font-heading font-light text-3xl md:text-4xl" style={{ color: "#0D0D0D" }}>
              {t("works.title")}
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="hidden md:inline-flex items-center gap-2 font-body text-sm font-normal transition-colors duration-300 focus-ring rounded px-2 py-1"
            style={{ color: "#C9A84C" }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "#8B7355"; }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "#C9A84C"; }}
          >
            {t("works.cta")}
            <i className="ri-arrow-right-line" />
          </Link>
        </motion.div>

        {/* Masonry grid using columns */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: "#C9A84C" }}></div>
          </div>
        ) : (
          <div
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-5"
            style={{ columnFill: "balance" }}
          >
            {featured.map((item, index) => (
              <motion.div
              key={item.id}
              className="break-inside-avoid mb-4 md:mb-5 group cursor-pointer portfolio-item"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              onClick={() => openLightbox(item)}
            >
              <div className="relative overflow-hidden rounded-lg">
                <motion.img
                  src={item.thumbnailUrl}
                  alt={item.altTextEn}
                  className="w-full object-cover transition-transform duration-500"
                  style={{ aspectRatio: item.aspectRatio.replace(":", "/") }}
                  loading="lazy"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.4 }}
                />
                {/* Hover overlay */}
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
                  {item.titleEn}
                </h3>
                <p className="font-body text-xs font-light mt-0.5" style={{ color: "#7A7570" }}>
                  {item.location} · {item.year}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        )}

        <div className="mt-8 text-center md:hidden">
          <Link to="/portfolio" className="btn-gold text-xs">
            {t("works.cta")}
          </Link>
        </div>
      </div>

      <Lightbox
        item={lightboxItem}
        onClose={closeLightbox}
        onNext={goNext}
        onPrev={goPrev}
      />
    </section>
  );
}