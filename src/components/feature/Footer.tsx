import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function Footer() {
  const { t } = useTranslation();

  const navLinks = [
    { to: "/portfolio", label: t("nav.portfolio") },
    { to: "/services", label: t("nav.services") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ];

  return (
    <footer className="w-full" style={{ backgroundColor: "#0D0D0D" }}>
      <div className="w-full px-4 md:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Column 1: Logo + tagline + socials */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="inline-block focus-ring rounded">
              <span
                className="font-heading font-semibold text-xl tracking-logo"
                style={{ color: "#C9A84C", letterSpacing: "0.3em" }}
              >
                NASTIA
              </span>
            </Link>
            <p
              className="font-body text-sm font-light leading-relaxed max-w-xs"
              style={{ color: "#F5F0E8" }}
            >
              {t("footer.tagline")}
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="w-9 h-9 flex items-center justify-center rounded-full transition-colors duration-300 focus-ring"
                style={{ border: "1px solid #7A7570" }}
                aria-label={t("footer.instagram")}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#C9A84C";
                  (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(201,168,76,0.1)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#7A7570";
                  (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                }}
              >
                <i className="ri-instagram-line" style={{ color: "#F5F0E8" }} />
              </a>
              <a
                href="https://vk.com"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="w-9 h-9 flex items-center justify-center rounded-full transition-colors duration-300 focus-ring"
                style={{ border: "1px solid #7A7570" }}
                aria-label={t("footer.vk")}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#C9A84C";
                  (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(201,168,76,0.1)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#7A7570";
                  (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                }}
              >
                <i className="ri-vk-line" style={{ color: "#F5F0E8" }} />
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="w-9 h-9 flex items-center justify-center rounded-full transition-colors duration-300 focus-ring"
                style={{ border: "1px solid #7A7570" }}
                aria-label={t("footer.telegram")}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#C9A84C";
                  (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(201,168,76,0.1)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#7A7570";
                  (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                }}
              >
                <i className="ri-telegram-line" style={{ color: "#F5F0E8" }} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col gap-4">
            <h4
              className="font-body text-xs font-semibold uppercase tracking-eyebrow"
              style={{ color: "#C9A84C" }}
            >
              {t("footer.navigation")}
            </h4>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-body text-sm font-light transition-colors duration-300 focus-ring rounded inline-block"
                    style={{ color: "#F5F0E8" }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.color = "#C9A84C";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.color = "#F5F0E8";
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact info */}
          <div className="flex flex-col gap-4">
            <h4
              className="font-body text-xs font-semibold uppercase tracking-eyebrow"
              style={{ color: "#C9A84C" }}
            >
              {t("footer.contact")}
            </h4>
            <div className="flex flex-col gap-2.5">
              <a
                href="mailto:hello@nastia.studio"
                className="font-body text-sm font-light transition-colors duration-300 focus-ring rounded inline-block"
                style={{ color: "#F5F0E8" }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "#C9A84C";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "#F5F0E8";
                }}
              >
                {t("footer.email")}
              </a>
              <span
                className="font-body text-sm font-light"
                style={{ color: "#F5F0E8" }}
              >
                {t("footer.phone")}
              </span>
              <span
                className="font-body text-sm font-light"
                style={{ color: "#7A7570" }}
              >
                {t("footer.address")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="w-full px-4 md:px-8 lg:px-12 py-4 border-t" style={{ borderColor: "rgba(122,117,112,0.2)" }}>
        <p className="font-body text-xs font-light text-center" style={{ color: "#7A7570" }}>
          &copy; {new Date().getFullYear()} {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}