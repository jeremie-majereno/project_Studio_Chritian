import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { api } from "@/lib/api";

interface LoginFormState {
  email: string;
  password: string;
  remember: boolean;
}

export default function AdminLogin() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [form, setForm] = useState<LoginFormState>({
    email: "",
    password: "",
    remember: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.email.trim() || !form.password.trim()) {
      setError(t("admin.login.error_required") || "Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await api.login({ email: form.email, password: form.password });
      
      // Store token
      localStorage.setItem("admin_token", response.token);
      
      // Store mock session details for UI purposes if needed, though JWT is enough for API
      const session = {
        email: form.email,
        role: "admin",
        expiresAt: form.remember
          ? Date.now() + 30 * 24 * 60 * 60 * 1000
          : Date.now() + 24 * 60 * 60 * 1000,
      };
      localStorage.setItem("nastia_admin_session", JSON.stringify(session));

      navigate("/admin");
    } catch (err) {
      setError(t("admin.login.error_credentials") || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: "#F5F0E8" }}
    >
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block focus-ring rounded">
            <span
              className="font-heading font-semibold text-2xl tracking-logo block"
              style={{ color: "#C9A84C", letterSpacing: "0.3em" }}
            >
              NASTIA
            </span>
            <p
              className="font-body text-xs font-light mt-1"
              style={{ color: "#7A7570" }}
            >
              Admin Dashboard
            </p>
          </Link>
        </div>

        {/* Login Card */}
        <div
          className="rounded-xl p-6 md:p-8 shadow-sm"
          style={{ backgroundColor: "#FFFFFF", border: "1px solid #EDEAE4" }}
        >
          <h1
            className="font-heading text-2xl font-semibold mb-1"
            style={{ color: "#0D0D0D" }}
          >
            {t("admin.login.title") || "Welcome Back"}
          </h1>
          <p className="font-body text-sm mb-6" style={{ color: "#7A7570" }}>
            {t("admin.login.subtitle") || "Sign in to access the admin dashboard"}
          </p>

          {error && (
            <div
              className="rounded-lg px-4 py-3 mb-5 font-body text-sm"
              style={{ backgroundColor: "#FEF2F2", color: "#B91C1C" }}
            >
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-error-warning-line" style={{ fontSize: "16px" }} />
                </span>
                {error}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block font-body text-sm font-medium mb-1.5"
                style={{ color: "#0D0D0D" }}
              >
                {t("admin.login.email") || "Email"}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="majereno@gmail.com"
                className="w-full rounded-md px-4 py-2.5 font-body text-sm outline-none transition-colors focus:ring-2 focus:ring-[#C9A84C]/30"
                style={{
                  backgroundColor: "#FAFAF8",
                  border: "1px solid #EDEAE4",
                  color: "#0D0D0D",
                }}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block font-body text-sm font-medium mb-1.5"
                style={{ color: "#0D0D0D" }}
              >
                {t("admin.login.password") || "Password"}
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full rounded-md px-4 py-2.5 font-body text-sm outline-none transition-colors focus:ring-2 focus:ring-[#C9A84C]/30"
                style={{
                  backgroundColor: "#FAFAF8",
                  border: "1px solid #EDEAE4",
                  color: "#0D0D0D",
                }}
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="remember"
                  checked={form.remember}
                  onChange={handleChange}
                  className="w-4 h-4 rounded accent-[#C9A84C] cursor-pointer"
                />
                <span className="font-body text-sm" style={{ color: "#7A7570" }}>
                  {t("admin.login.remember") || "Remember me"}
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md px-6 py-3 font-body text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                backgroundColor: "#C9A84C",
                color: "#FFFFFF",
                border: "1px solid #C9A84C",
              }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <i className="ri-loader-4-line animate-spin" style={{ fontSize: "16px" }} />
                  {t("admin.login.signing_in") || "Signing in..."}
                </span>
              ) : (
                t("admin.login.sign_in") || "Sign In"
              )}
            </button>
          </form>

          {/* Demo hint */}
          <div className="mt-6 pt-5" style={{ borderTop: "1px solid #EDEAE4" }}>
            <p className="font-body text-xs mb-3" style={{ color: "#7A7570" }}>
              {t("admin.login.demo_accounts") || "Demo accounts for testing:"}
            </p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                    setForm({
                    email: "jeremie@gmail.studio",
                    password: "1234567890",
                    remember: false,
                  });
                  setError(null);
                }}
                className="w-full text-left rounded-md px-3 py-2 font-body text-xs transition-colors cursor-pointer focus-ring"
                style={{
                  backgroundColor: "#FAFAF8",
                  border: "1px solid #EDEAE4",
                  color: "#7A7570",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#F5F0E8";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#FAFAF8";
                }}
              >
                <span style={{ color: "#0D0D0D" }}>jeremie@gmail.studio</span>
                <span style={{ color: "#7A7570" }}>
                  {" "}—{" "}
                  {t("admin.super_admin") || "Admin"}
                </span>
              </button>
            </div>
          </div>
        </div>

        <p className="text-center mt-6 font-body text-xs" style={{ color: "#7A7570" }}>
          <Link to="/" className="hover:underline focus-ring rounded" style={{ color: "#C9A84C" }}>
            {t("admin.login.back_to_site") || "Back to website"}
          </Link>
        </p>
      </div>
    </div>
  );
}