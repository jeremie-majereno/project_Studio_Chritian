import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const pricingPlans = [
  {
    key: "pack1",
    price: 350,
    features: {
      duration: "services.1h",
      photos: "services.15_photos",
      delivery: "services.7days",
      hairMakeup: "services.not_included",
      travel: "services.not_included",
      commercial: "services.not_included",
    },
    popular: false,
  },
  {
    key: "pack2",
    price: 650,
    features: {
      duration: "services.2h",
      photos: "services.30_photos",
      delivery: "services.5days",
      hairMakeup: "services.style_consult",
      travel: "services.not_included",
      commercial: "services.not_included",
    },
    popular: true,
  },
  {
    key: "pack3",
    price: 1200,
    features: {
      duration: "services.half_day",
      photos: "services.60_photos",
      delivery: "services.3days",
      hairMakeup: "services.pro_makeup",
      travel: "services.travel_50km",
      commercial: "services.included",
    },
    popular: false,
  },
];

const faqItems = [
  { q: "faq.q1", a: "faq.a1" },
  { q: "faq.q2", a: "faq.a2" },
  { q: "faq.q3", a: "faq.a3" },
  { q: "faq.q4", a: "faq.a4" },
  { q: "faq.q5", a: "faq.a5" },
  { q: "faq.q6", a: "faq.a6" },
  { q: "faq.q7", a: "faq.a7" },
  { q: "faq.q8", a: "faq.a8" },
];

function FAQAccordion() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-3">
      {faqItems.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="rounded-lg overflow-hidden"
            style={{
              border: "1px solid #EDEAE4",
              backgroundColor: isOpen ? "#F5F0E8" : "#FFFFFF",
            }}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between px-5 py-4 md:px-6 md:py-5 text-left focus-ring"
            >
              <span
                className="font-body text-sm md:text-base font-normal pr-4"
                style={{ color: "#0D0D0D" }}
              >
                {t(item.q)}
              </span>
              <motion.i
                className="ri-arrow-down-s-line text-lg flex-shrink-0"
                style={{ color: "#C9A84C" }}
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <div className="px-5 pb-4 md:px-6 md:pb-5">
                    <p
                      className="font-body text-sm font-light leading-relaxed"
                      style={{ color: "#7A7570" }}
                    >
                      {t(item.a)}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default function Services() {
  const { t } = useTranslation();
  const headerRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const pricingInView = useInView(pricingRef, { once: true, margin: "-80px" });
  const faqInView = useInView(faqRef, { once: true, margin: "-80px" });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("ru-BY").format(price);
  };

  return (
    <div className="min-h-screen pt-20 md:pt-24" style={{ backgroundColor: "#FFFFFF" }}>
      {/* Header */}
      <div ref={headerRef} className="w-full px-4 md:px-8 lg:px-12 pt-8 md:pt-12 pb-6 md:pb-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <span className="eyebrow block mb-2">{t("services.page_title")}</span>
            <h1 className="font-heading font-light text-3xl md:text-5xl" style={{ color: "#0D0D0D" }}>
              {t("services.page_title")}
            </h1>
            <p className="font-body text-sm font-light mt-4 max-w-2xl mx-auto leading-relaxed" style={{ color: "#7A7570" }}>
              {t("services.page_subtitle")}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div ref={pricingRef} className="w-full px-4 md:px-8 lg:px-12 pb-16 md:pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.key}
                className="relative rounded-lg p-6 md:p-8 flex flex-col"
                initial={{ opacity: 0, y: 40 }}
                animate={pricingInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: plan.popular ? "2px solid #C9A84C" : "1px solid #EDEAE4",
                }}
              >
                {plan.popular && (
                  <span
                    className="absolute -top-3 left-1/2 -translate-x-1/2 font-body text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
                    style={{ backgroundColor: "#C9A84C", color: "#0D0D0D" }}
                  >
                    {t("services.popular_badge")}
                  </span>
                )}

                <h3 className="font-heading font-normal text-2xl mb-2" style={{ color: "#0D0D0D" }}>
                  {t(`services.${plan.key}_name`)}
                </h3>

                <div className="mb-6">
                  <span className="font-body text-sm font-light" style={{ color: "#7A7570" }}>
                    {t("services.from")}{" "}
                  </span>
                  <span className="font-heading font-light text-4xl" style={{ color: "#C9A84C" }}>
                    {formatPrice(plan.price)}
                  </span>
                  <span className="font-body text-sm font-light ml-1" style={{ color: "#7A7570" }}>
                    {t("services.currency")}
                  </span>
                </div>

                <div className="flex flex-col gap-3 flex-grow">
                  {Object.entries(plan.features).map(([key, valueKey]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="font-body text-sm font-light" style={{ color: "#7A7570" }}>
                        {t(`services.${key}`)}
                      </span>
                      <span
                        className="font-body text-sm font-normal"
                        style={{
                          color: valueKey === "services.not_included" ? "#7A7570" : "#0D0D0D",
                        }}
                      >
                        {t(valueKey)}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/contact?plan=${plan.key}`}
                  className={`mt-6 text-center text-xs py-3 px-4 rounded font-body font-semibold uppercase tracking-wide transition-all duration-300 focus-ring ${
                    plan.popular
                      ? "btn-gold"
                      : ""
                  }`}
                  style={
                    plan.popular
                      ? {}
                      : {
                          border: "1px solid #C9A84C",
                          color: "#C9A84C",
                        }
                  }
                  onMouseEnter={(e) => {
                    if (!plan.popular) {
                      (e.target as HTMLElement).style.backgroundColor = "#C9A84C";
                      (e.target as HTMLElement).style.color = "#0D0D0D";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!plan.popular) {
                      (e.target as HTMLElement).style.backgroundColor = "transparent";
                      (e.target as HTMLElement).style.color = "#C9A84C";
                    }
                  }}
                >
                  {t("services.cta")}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div ref={faqRef} className="w-full px-4 md:px-8 lg:px-12 pb-16 md:pb-24" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="max-w-3xl mx-auto pt-16 md:pt-20">
          <motion.div
            className="text-center mb-10 md:mb-14"
            initial={{ opacity: 0, y: 40 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <span className="eyebrow block mb-2">{t("faq.title")}</span>
            <h2 className="font-heading font-light text-3xl md:text-4xl" style={{ color: "#0D0D0D" }}>
              {t("faq.title")}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <FAQAccordion />
          </motion.div>
        </div>
      </div>
    </div>
  );
}