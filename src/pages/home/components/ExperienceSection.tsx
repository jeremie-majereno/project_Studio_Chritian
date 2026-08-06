import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, useInView } from "framer-motion";

const steps = [
  { key: "step1", num: "01" },
  { key: "step2", num: "02" },
  { key: "step3", num: "03" },
  { key: "step4", num: "04" },
];

export default function ExperienceSection() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="w-full py-16 md:py-24 px-4 md:px-8 lg:px-12" style={{ backgroundColor: "#FFFFFF" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <span className="eyebrow block mb-2">{t("process.label")}</span>
          <h2 className="font-heading font-light text-3xl md:text-4xl" style={{ color: "#0D0D0D" }}>
            {t("process.label")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.key}
              className="relative text-center md:text-left"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              {/* Decorative large number */}
              <span
                className="font-heading font-light absolute -top-2 md:-top-4 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 select-none pointer-events-none"
                style={{
                  fontSize: "clamp(80px, 10vw, 140px)",
                  color: "#C9A84C",
                  opacity: 0.12,
                  lineHeight: 1,
                }}
              >
                {step.num}
              </span>
              <div className="relative pt-16 md:pt-20">
                <h3
                  className="font-heading font-normal text-xl md:text-2xl mb-3"
                  style={{ color: "#0D0D0D" }}
                >
                  {t(`process.${step.key}_title`)}
                </h3>
                <p
                  className="font-body text-sm font-light leading-relaxed"
                  style={{ color: "#7A7570" }}
                >
                  {t(`process.${step.key}_desc`)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}