import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  {
    quote: "Nastia has an incredible ability to make you feel at ease. The photos from our family session are absolutely stunning — she captured emotions I didn't even know were there.",
    name: "Olga & Mikhail",
    type: "Family Session",
  },
  {
    quote: "Working with Nastia for our corporate headshots was seamless. Professional, efficient, and the results exceeded our expectations. Our team looks fantastic.",
    name: "Elena Petrova",
    type: "Corporate Photography",
  },
  {
    quote: "I've had portrait sessions before, but Nastia's approach is different. She sees the real you. The photos feel authentic, not posed. Absolutely magical.",
    name: "Daria Solovieva",
    type: "Portrait Session",
  },
  {
    quote: "Our maternity shoot was the most beautiful experience. Nastia created such a warm, intimate atmosphere. The photos are treasures we'll keep forever.",
    name: "Anna & Sergey",
    type: "Maternity Session",
  },
];

export default function Testimonials() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      ref={ref}
      className="w-full py-16 md:py-24 px-4 md:px-8 lg:px-12"
      style={{ backgroundColor: "#F5F0E8" }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <span className="eyebrow block mb-2">{t("testimonials.title")}</span>
          <h2 className="font-heading font-light text-3xl md:text-4xl" style={{ color: "#0D0D0D" }}>
            {t("testimonials.title")}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((item, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] min-w-0 px-4 md:px-12"
                >
                  <div className="text-center">
                    <i
                      className="ri-double-quotes-l text-4xl md:text-5xl mb-6 inline-block"
                      style={{ color: "#C9A84C", opacity: 0.4 }}
                    />
                    <blockquote
                      className="font-heading italic text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto"
                      style={{ color: "#0D0D0D" }}
                    >
                      {item.quote}
                    </blockquote>
                    <div className="mt-6 md:mt-8">
                      <p className="font-body text-sm font-semibold" style={{ color: "#0D0D0D" }}>
                        {item.name}
                      </p>
                      <p className="font-body text-xs font-light mt-1" style={{ color: "#7A7570" }}>
                        {item.type}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className="w-2 h-2 rounded-full transition-all duration-300 focus-ring"
                style={{
                  backgroundColor: selectedIndex === index ? "#C9A84C" : "#D1CFC9",
                  transform: selectedIndex === index ? "scale(1.3)" : "scale(1)",
                }}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}