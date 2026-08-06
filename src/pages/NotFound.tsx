import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4" style={{ backgroundColor: "#F5F0E8" }}>
      <span
        className="font-heading font-light absolute select-none pointer-events-none"
        style={{
          fontSize: "clamp(120px, 20vw, 240px)",
          color: "rgba(201,168,76,0.08)",
          lineHeight: 1,
        }}
      >
        404
      </span>
      <div className="relative z-10">
        <h1 className="font-heading font-light text-3xl md:text-4xl mb-4" style={{ color: "#0D0D0D" }}>
          Page Not Found
        </h1>
        <p className="font-body text-sm font-light mb-8 max-w-md mx-auto" style={{ color: "#7A7570" }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-gold">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
