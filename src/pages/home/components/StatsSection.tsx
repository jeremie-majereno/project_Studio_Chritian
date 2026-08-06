import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, useInView } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";

const stats = [
  { key: "clients", value: 200, suffix: "+" },
  { key: "years", value: 8, suffix: "" },
  { key: "sessions", value: 500, suffix: "+" },
];

function StatCard({ statKey, value, suffix, delay }: { statKey: string; value: number; suffix: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const count = useCountUp(ref, value, 2000);

  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <span
        className="font-heading font-light block"
        style={{
          color: "#C9A84C",
          fontSize: "clamp(48px, 6vw, 72px)",
          lineHeight: 1,
        }}
      >
        {count}{suffix}
      </span>
      <span
        className="font-body text-sm font-light mt-2 block"
        style={{ color: "#F5F0E8" }}
      >
        {statKey}
      </span>
    </motion.div>
  );
}

export default function StatsSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="w-full py-16 md:py-24 px-4 md:px-8 lg:px-12"
      style={{ backgroundColor: "#0D0D0D" }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          {stats.map((stat, index) => (
            <StatCard
              key={stat.key}
              statKey={t(`stats.${stat.key}`)}
              value={stat.value}
              suffix={stat.suffix}
              delay={index * 0.15}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}