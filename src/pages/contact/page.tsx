import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSearchParams } from "react-router-dom";
import { api } from "@/lib/api";

const contactSchema = z.object({
  name: z.string().min(2, "validation.name_min"),
  email: z.string().email("validation.email_invalid"),
  phone: z.string().optional(),
  sessionType: z.enum(["portrait", "corporate", "family", "event", "maternity", "other"]),
  preferredDate: z.string().optional(),
  message: z.string().min(10, "validation.message_min"),

});

type ContactFormData = z.infer<typeof contactSchema>;

const sessionTypes = [
  { value: "portrait", label: "contact.session_portrait" },
  { value: "corporate", label: "contact.session_corporate" },
  { value: "family", label: "contact.session_family" },
  { value: "event", label: "contact.session_event" },
  { value: "maternity", label: "contact.session_maternity" },
  { value: "other", label: "contact.session_other" },
];

const planLabels: Record<string, string> = {
  pack1: "services.pack1_name",
  pack2: "services.pack2_name",
  pack3: "services.pack3_name",
};

const planPrices: Record<string, number> = {
  pack1: 350,
  pack2: 650,
  pack3: 1200,
};

export default function Contact() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const selectedPlan = searchParams.get("plan") ?? undefined;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      await api.submitInquiry({ ...data, selectedPlan });
      setSubmitted(true);
    } catch {
      // Silent fail - in production, show error
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "w-full font-body text-sm font-light px-4 py-3 rounded-md border focus:outline-none focus:ring-1 transition-all duration-300 focus-ring";
  const inputStyle = {
    borderColor: "#EDEAE4",
    backgroundColor: "#FFFFFF",
    color: "#0D0D0D",
  };
  const inputFocus = {
    borderColor: "#C9A84C",
    boxShadow: "0 0 0 1px #C9A84C",
  };

  const labelStyle = "font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2";

  return (
    <div className="w-full min-h-screen" style={{ backgroundColor: "#0D0D0D" }}>
      <div ref={ref} className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100dvh-5rem)] md:min-h-[calc(100dvh-6rem)]">
          {/* Left panel - Info */}
          <motion.div
            className="relative flex items-center justify-center px-6 md:px-12 py-12 md:py-16"
            style={{ backgroundColor: "#0D0D0D" }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            {/* Ambient photo overlay */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src="https://readdy.ai/api/search-image?query=Soft%20abstract%20warm-toned%20bokeh%20lights%20and%20blurred%20photography%20studio%20background%2C%20dark%20moody%20atmosphere%20with%20warm%20golden%20amber%20light%20spots%2C%20elegant%20and%20subtle%20texture%20for%20overlay%20background&width=1200&height=900&seq=16&orientation=landscape"
                alt=""
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0" style={{ backgroundColor: "rgba(13,13,13,0.7)" }} />
            </div>

            <div className="relative z-10 max-w-md">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <span className="eyebrow block mb-2">{t("contact.info_title")}</span>
                <h1 className="font-heading font-light italic text-3xl md:text-4xl mb-4" style={{ color: "#F5F0E8" }}>
                  {t("contact.page_title")}
                </h1>
                <p className="font-body text-sm font-light leading-relaxed mb-8" style={{ color: "rgba(245,240,232,0.7)" }}>
                  {t("contact.info_text")}
                </p>

                <div className="flex flex-col gap-4">
                  <div>
                    <span className={labelStyle} style={{ color: "#C9A84C" }}>
                      {t("contact.email_label")}
                    </span>
                    <a
                      href="mailto:hello@nastia.studio"
                      className="font-body text-sm font-light block transition-colors duration-300"
                      style={{ color: "#F5F0E8" }}
                      onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "#C9A84C"; }}
                      onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "#F5F0E8"; }}
                    >
                      {t("footer.email")}
                    </a>
                  </div>
                  <div>
                    <span className={labelStyle} style={{ color: "#C9A84C" }}>
                      {t("contact.phone_label")}
                    </span>
                    <span className="font-body text-sm font-light block" style={{ color: "#F5F0E8" }}>
                      {t("footer.phone")}
                    </span>
                  </div>
                  <div>
                    <span className={labelStyle} style={{ color: "#C9A84C" }}>
                      {t("contact.location_label")}
                    </span>
                    <span className="font-body text-sm font-light block" style={{ color: "#F5F0E8" }}>
                      {t("contact.location_value")}
                    </span>
                  </div>
                </div>

                <div className="mt-8">
                  <span className={labelStyle} style={{ color: "#C9A84C" }}>
                    {t("contact.socials_label")}
                  </span>
                  <div className="flex items-center gap-3 mt-2">
                    {["ri-instagram-line", "ri-vk-line", "ri-telegram-line"].map((icon) => (
                      <a
                        key={icon}
                        href="#"
                        className="w-9 h-9 flex items-center justify-center rounded-full transition-colors duration-300 focus-ring"
                        style={{ border: "1px solid #7A7570" }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor = "#C9A84C";
                          (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(201,168,76,0.1)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor = "#7A7570";
                          (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                        }}
                      >
                        <i className={icon} style={{ color: "#F5F0E8" }} />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right panel - Form */}
          <motion.div
            className="flex items-center justify-center px-6 md:px-12 py-12 md:py-16"
            style={{ backgroundColor: "#F5F0E8" }}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="w-full max-w-md">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    id="contact-form"
                    data-readdy-form
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-5"
                  >
                    {/* Selected Plan Badge */}
                    {selectedPlan && planLabels[selectedPlan] && (
                      <div
                        className="flex items-center gap-3 px-4 py-3 rounded-lg"
                        style={{ backgroundColor: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.4)" }}
                      >
                        <i className="ri-price-tag-3-line" style={{ color: "#C9A84C", fontSize: "18px" }} />
                        <div>
                          <p className="font-body text-xs font-semibold uppercase tracking-widest" style={{ color: "#C9A84C" }}>
                            {t("contact.selected_plan")}
                          </p>
                          <p className="font-body text-sm font-normal" style={{ color: "#0D0D0D" }}>
                            {t(planLabels[selectedPlan])} — {t("services.from")} {new Intl.NumberFormat("ru-BY").format(planPrices[selectedPlan])} {t("services.currency")}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Name */}
                    <div>
                      <label className={labelStyle} style={{ color: "#7A7570" }}>
                        {t("contact.name")}
                      </label>
                      <input
                        {...register("name")}
                        type="text"
                        className={inputBase}
                        style={inputStyle}
                        placeholder={t("contact.name")}
                      />
                      {errors.name && (
                        <span className="font-body text-xs mt-1 block" style={{ color: "#C9A84C" }}>
                          {t(errors.name.message || "validation.required")}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className={labelStyle} style={{ color: "#7A7570" }}>
                        {t("contact.email")}
                      </label>
                      <input
                        {...register("email")}
                        type="email"
                        name="email"
                        className={inputBase}
                        style={inputStyle}
                        placeholder={t("contact.email")}
                      />
                      {errors.email && (
                        <span className="font-body text-xs mt-1 block" style={{ color: "#C9A84C" }}>
                          {t(errors.email.message || "validation.required")}
                        </span>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className={labelStyle} style={{ color: "#7A7570" }}>
                        {t("contact.phone")}
                      </label>
                      <input
                        {...register("phone")}
                        type="tel"
                        className={inputBase}
                        style={inputStyle}
                        placeholder={t("contact.phone_placeholder")}
                      />
                    </div>

                    {/* Session Type */}
                    <div>
                      <label className={labelStyle} style={{ color: "#7A7570" }}>
                        {t("contact.session_type")}
                      </label>
                      <select
                        {...register("sessionType")}
                        className={inputBase}
                        style={{ ...inputStyle, appearance: "auto" }}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          {t("contact.session_type")}
                        </option>
                        {sessionTypes.map((s) => (
                          <option key={s.value} value={s.value}>
                            {t(s.label)}
                          </option>
                        ))}
                      </select>
                      {errors.sessionType && (
                        <span className="font-body text-xs mt-1 block" style={{ color: "#C9A84C" }}>
                          {t("validation.required")}
                        </span>
                      )}
                    </div>

                    {/* Preferred Date */}
                    <div>
                      <label className={labelStyle} style={{ color: "#7A7570" }}>
                        {t("contact.preferred_date")}
                      </label>
                      <input
                        {...register("preferredDate")}
                        type="date"
                        className={inputBase}
                        style={inputStyle}
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className={labelStyle} style={{ color: "#7A7570" }}>
                        {t("contact.message")}
                      </label>
                      <textarea
                        {...register("message")}
                        rows={5}
                        maxLength={500}
                        className={`${inputBase} resize-none`}
                        style={inputStyle}
                        placeholder={t("contact.message_placeholder")}
                      />
                      {errors.message && (
                        <span className="font-body text-xs mt-1 block" style={{ color: "#C9A84C" }}>
                          {t(errors.message.message || "validation.required")}
                        </span>
                      )}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-gold w-full mt-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <i className="ri-loader-4-line" />
                          </motion.span>
                          {t("contact.submitting")}
                        </span>
                      ) : (
                        t("contact.submit")
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center"
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                      style={{ backgroundColor: "rgba(201,168,76,0.15)" }}
                    >
                      <i className="ri-check-line text-3xl" style={{ color: "#C9A84C" }} />
                    </div>
                    <h3 className="font-heading font-normal text-2xl mb-3" style={{ color: "#0D0D0D" }}>
                      {t("contact.success_title")}
                    </h3>
                    <p className="font-body text-sm font-light" style={{ color: "#7A7570" }}>
                      {t("contact.success_body")}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}