import { useState, useRef, type ChangeEvent, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { api } from "@/lib/api";

function getAdminSession() {
  try {
    const raw = localStorage.getItem("nastia_admin_session");
    if (!raw) return null;
    const session = JSON.parse(raw) as {
      email: string;
      role: string;
      expiresAt: number;
    };
    if (Date.now() > session.expiresAt) {
      localStorage.removeItem("nastia_admin_session");
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

function AvatarUploader({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const res = await api.uploadImage(file);
      onChange("http://localhost:8080" + res.url);
    } catch (err) {
      console.error("Avatar upload failed", err);
    } finally {
      setIsUploading(false);
      // Reset input so same file can be re-selected
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex items-center gap-5">
      <div className="relative flex-shrink-0">
        {value ? (
          <img
            src={value}
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover"
            style={{ border: "2px solid #EDEAE4" }}
          />
        ) : (
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "#F5F0E8", border: "2px dashed #EDEAE4" }}
          >
            <i className="ri-user-line" style={{ color: "#7A7570", fontSize: "28px" }} />
          </div>
        )}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center cursor-pointer focus-ring disabled:opacity-60"
          style={{ backgroundColor: "#C9A84C" }}
          title="Upload photo"
        >
          {isUploading ? (
            <i className="ri-loader-4-line" style={{ color: "#FFFFFF", fontSize: "13px", animation: "spin 1s linear infinite" }} />
          ) : (
            <i className="ri-camera-line" style={{ color: "#FFFFFF", fontSize: "13px" }} />
          )}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
      <div className="flex-1">
        <p className="font-body text-sm font-medium mb-1" style={{ color: "#0D0D0D" }}>
          {isUploading ? "Uploading..." : value ? "Photo uploaded" : "No photo yet"}
        </p>
        <p className="font-body text-xs" style={{ color: "#7A7570" }}>
          Click the camera icon to upload. JPG, PNG or WebP.
        </p>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="font-body text-xs mt-1.5 focus-ring rounded"
            style={{ color: "#B85450" }}
          >
            Remove photo
          </button>
        )}
      </div>
    </div>
  );
}

export default function AdminSettings() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [session, setSession] = useState<ReturnType<typeof getAdminSession>>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    avatar: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<"profile" | "password">("profile");

  useEffect(() => {
    const s = getAdminSession();
    if (!s) {
      navigate("/admin/login", { replace: true });
      return;
    }
    setSession(s);
    // Load full profile from API to get name + avatarUrl
    api.getAdminProfile()
      .then((profile) => {
        setForm((prev) => ({
          ...prev,
          email: profile.email,
          name: profile.name || profile.email.split("@")[0],
          avatar: profile.avatarUrl || "",
        }));
      })
      .catch(() => {
        // Fallback to session data if API fails
        setForm((prev) => ({
          ...prev,
          email: s.email,
          name: s.email.split("@")[0],
        }));
      });
  }, [navigate]);

  const handleProfileSave = async () => {
    setError(null);
    setSuccess(null);

    if (!form.name.trim() || !form.email.trim()) {
      setError(t("validation.required") || "Please fill in all required fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setError(t("validation.email_invalid") || "Please enter a valid email");
      return;
    }

    try {
      await api.updateAdminProfile({
        name: form.name.trim(),
        email: form.email.trim(),
        avatarUrl: form.avatar || undefined,
      });

      // Update session in localStorage and notify AdminLayout
      const updatedSession = {
        ...session!,
        name: form.name.trim(),
        email: form.email.trim(),
        avatar: form.avatar || "",
      };
      localStorage.setItem("nastia_admin_session", JSON.stringify(updatedSession));
      setSession(updatedSession);
      window.dispatchEvent(new CustomEvent("admin-session-updated"));

      setSuccess(t("admin.settings.profile_saved") || "Profile updated successfully");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to update profile");
    }
  };

  const handlePasswordSave = async () => {
    setError(null);
    setSuccess(null);

    if (form.newPassword.length < 6) {
      setError(t("admin.settings.password_too_short") || "Password must be at least 6 characters");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setError(t("admin.settings.passwords_match") || "New passwords do not match");
      return;
    }

    try {
      await api.updateAdminPassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword
      });
      setForm((p) => ({ ...p, currentPassword: "", newPassword: "", confirmPassword: "" }));
      setSuccess(t("admin.settings.password_saved") || "Password changed successfully");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to update password");
    }
  };

  if (!session) {
    return (
      <div className="flex items-center justify-center h-64">
        <i className="ri-loader-4-line animate-spin" style={{ fontSize: "24px", color: "#C9A84C" }} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="font-heading font-normal text-2xl" style={{ color: "#0D0D0D" }}>
          {t("admin.settings.title") || "Account Settings"}
        </h1>
        <p className="font-body text-sm mt-1" style={{ color: "#7A7570" }}>
          {t("admin.settings.subtitle") || "Manage your profile and security preferences"}
        </p>
      </div>

      {/* Alert messages */}
      {error && (
        <div
          className="rounded-lg px-4 py-3 font-body text-sm"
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
      {success && (
        <div
          className="rounded-lg px-4 py-3 font-body text-sm"
          style={{ backgroundColor: "rgba(101,147,125,0.12)", color: "#65937D" }}
        >
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-check-line" style={{ fontSize: "16px" }} />
            </span>
            {success}
          </div>
        </div>
      )}

      {/* Section tabs */}
      <div className="flex gap-1 p-1 rounded-lg w-fit" style={{ backgroundColor: "#F5F0E8" }}>
        <button
          onClick={() => {
            setActiveSection("profile");
            setError(null);
          }}
          className="px-4 py-2 rounded-md font-body text-sm font-medium transition-all whitespace-nowrap cursor-pointer focus-ring"
          style={{
            backgroundColor: activeSection === "profile" ? "#FFFFFF" : "transparent",
            color: activeSection === "profile" ? "#0D0D0D" : "#7A7570",
          }}
        >
          {t("admin.settings.profile_tab") || "Profile"}
        </button>
        <button
          onClick={() => {
            setActiveSection("password");
            setError(null);
          }}
          className="px-4 py-2 rounded-md font-body text-sm font-medium transition-all whitespace-nowrap cursor-pointer focus-ring"
          style={{
            backgroundColor: activeSection === "password" ? "#FFFFFF" : "transparent",
            color: activeSection === "password" ? "#0D0D0D" : "#7A7570",
          }}
        >
          {t("admin.settings.password_tab") || "Password"}
        </button>
      </div>

      {/* Profile Section */}
      {activeSection === "profile" && (
        <div
          className="rounded-xl p-6 md:p-8"
          style={{ backgroundColor: "#FFFFFF", border: "1px solid #EDEAE4" }}
        >
          <div className="flex flex-col gap-6 max-w-lg">
            <div>
              <label
                className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2"
                style={{ color: "#7A7570" }}
              >
                {t("admin.settings.avatar") || "Profile Photo"}
              </label>
              <AvatarUploader
                value={form.avatar}
                onChange={(url) => setForm((p) => ({ ...p, avatar: url }))}
              />
            </div>

            <div>
              <label
                className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2"
                style={{ color: "#7A7570" }}
              >
                {t("admin.full_name") || "Full Name"}
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full font-body text-sm px-4 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FAFAF8", color: "#0D0D0D" }}
              />
            </div>

            <div>
              <label
                className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2"
                style={{ color: "#7A7570" }}
              >
                {t("admin.email") || "Email"}
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className="w-full font-body text-sm px-4 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FAFAF8", color: "#0D0D0D" }}
              />
            </div>

            <div>
              <label
                className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2"
                style={{ color: "#7A7570" }}
              >
                {t("admin.role") || "Role"}
              </label>
              <div
                className="w-full font-body text-sm px-4 py-2.5 rounded-md border"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FAFAF8", color: "#7A7570" }}
              >
                {session.role === "super_admin"
                  ? t("admin.super_admin") || "Super Admin"
                  : session.role === "editor"
                    ? t("admin.editor") || "Editor"
                    : t("admin.viewer") || "Viewer"}
              </div>
              <p className="font-body text-xs mt-1" style={{ color: "#7A7570" }}>
                {t("admin.settings.role_hint") || "Contact a super admin to change your role"}
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={handleProfileSave}
                className="rounded-md px-6 py-2.5 font-body text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer focus-ring"
                style={{ backgroundColor: "#C9A84C", color: "#FFFFFF", border: "1px solid #C9A84C" }}
              >
                {t("admin.settings.save_profile") || "Save Profile"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Password Section */}
      {activeSection === "password" && (
        <div
          className="rounded-xl p-6 md:p-8"
          style={{ backgroundColor: "#FFFFFF", border: "1px solid #EDEAE4" }}
        >
          <div className="flex flex-col gap-6 max-w-lg">
            <div>
              <label
                className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2"
                style={{ color: "#7A7570" }}
              >
                {t("admin.settings.current_password") || "Current Password"}
              </label>
              <input
                type="password"
                value={form.currentPassword}
                onChange={(e) => setForm((p) => ({ ...p, currentPassword: e.target.value }))}
                className="w-full font-body text-sm px-4 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FAFAF8", color: "#0D0D0D" }}
                placeholder="••••••••"
              />
            </div>

            <div>
              <label
                className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2"
                style={{ color: "#7A7570" }}
              >
                {t("admin.settings.new_password") || "New Password"}
              </label>
              <input
                type="password"
                value={form.newPassword}
                onChange={(e) => setForm((p) => ({ ...p, newPassword: e.target.value }))}
                className="w-full font-body text-sm px-4 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FAFAF8", color: "#0D0D0D" }}
                placeholder="••••••••"
              />
            </div>

            <div>
              <label
                className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2"
                style={{ color: "#7A7570" }}
              >
                {t("admin.settings.confirm_password") || "Confirm New Password"}
              </label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                className="w-full font-body text-sm px-4 py-2.5 rounded-md border focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FAFAF8", color: "#0D0D0D" }}
                placeholder="••••••••"
              />
            </div>

            <div className="pt-2">
              <button
                onClick={handlePasswordSave}
                className="rounded-md px-6 py-2.5 font-body text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer focus-ring"
                style={{ backgroundColor: "#C9A84C", color: "#FFFFFF", border: "1px solid #C9A84C" }}
              >
                {t("admin.settings.change_password") || "Change Password"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}