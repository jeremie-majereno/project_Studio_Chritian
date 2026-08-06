import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";

const tabs = [
  { key: "portfolio", label: "Portfolio", icon: "ri-image-line" },
  { key: "inquiries", label: "Inquiries", icon: "ri-mail-line" },
  { key: "leads", label: "Lead CRM", icon: "ri-customer-service-line" },
  { key: "users", label: "Users", icon: "ri-user-settings-line" },
];

function getAdminSession() {
  try {
    const raw = localStorage.getItem("nastia_admin_session");
    if (!raw) return null;
    const session = JSON.parse(raw) as {
      id: string;
      name: string;
      email: string;
      role: string;
      avatar: string;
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

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [session, setSession] = useState<ReturnType<typeof getAdminSession>>(null);

  const activeTab = searchParams.get("tab") || "portfolio";

  useEffect(() => {
    const s = getAdminSession();
    if (!s) {
      navigate("/admin/login", { replace: true });
      return;
    }
    setSession(s);

    const handleSessionUpdate = () => {
      const updated = getAdminSession();
      if (updated) setSession(updated);
    };
    window.addEventListener("admin-session-updated", handleSessionUpdate);
    return () => window.removeEventListener("admin-session-updated", handleSessionUpdate);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("nastia_admin_session");
    navigate("/admin/login", { replace: true });
  };

  const isSettingsPage = location.pathname === "/admin/settings";

  if (!session) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "#F5F0E8" }}
      >
        <div className="flex items-center gap-3 font-body text-sm" style={{ color: "#7A7570" }}>
          <i className="ri-loader-4-line animate-spin" style={{ fontSize: "20px", color: "#C9A84C" }} />
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 md:pt-24" style={{ backgroundColor: "#F5F0E8" }}>
      <div className="flex flex-col lg:flex-row min-h-[calc(100dvh-80px)]">
        {/* Sidebar */}
        <aside
          className="w-full lg:w-64 flex-shrink-0 border-b lg:border-b-0 lg:border-r"
          style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
        >
          <div className="p-4 pt-5 lg:p-6 lg:pt-7">
            <Link to="/" className="inline-block mb-6 lg:mb-8 focus-ring rounded">
              <span
                className="font-heading font-semibold text-lg tracking-logo"
                style={{ color: "#C9A84C", letterSpacing: "0.3em" }}
              >
                NASTIA
              </span>
              <p className="font-body text-[10px] font-light mt-0.5" style={{ color: "#7A7570" }}>
                Admin Dashboard
              </p>
            </Link>

            <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {tabs.map((tab) => {
                const isActive = !isSettingsPage && activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => navigate(`/admin?tab=${tab.key}`)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-md font-body text-sm font-normal transition-all duration-200 focus-ring whitespace-nowrap flex-shrink-0 cursor-pointer"
                    style={{
                      backgroundColor: isActive ? "rgba(201,168,76,0.1)" : "transparent",
                      color: isActive ? "#C9A84C" : "#7A7570",
                    }}
                  >
                    <i className={tab.icon} style={{ fontSize: "16px" }} />
                    {tab.label}
                  </button>
                );
              })}

              {/* Settings link */}
              <Link
                to="/admin/settings"
                className="flex items-center gap-3 px-3 py-2.5 rounded-md font-body text-sm font-normal transition-all duration-200 focus-ring whitespace-nowrap flex-shrink-0"
                style={{
                  backgroundColor: isSettingsPage ? "rgba(201,168,76,0.1)" : "transparent",
                  color: isSettingsPage ? "#C9A84C" : "#7A7570",
                }}
              >
                <i className="ri-settings-3-line" style={{ fontSize: "16px" }} />
                Settings
              </Link>
            </nav>

            {/* User + Logout */}
            <div className="mt-6 pt-5 hidden lg:block" style={{ borderTop: "1px solid #EDEAE4" }}>
              <div className="flex items-center gap-3 mb-3">
                {session.avatar ? (
                  <img
                    src={session.avatar}
                    alt={session.name}
                    className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                  />
                ) : (
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "#F5F0E8", border: "1px solid #EDEAE4" }}
                  >
                    <i className="ri-user-line" style={{ color: "#7A7570", fontSize: "14px" }} />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-body text-sm font-medium truncate" style={{ color: "#0D0D0D" }}>
                    {session.name}
                  </p>
                  <p className="font-body text-[10px] truncate" style={{ color: "#7A7570" }}>
                    {session.role}
                  </p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 rounded-md font-body text-sm transition-colors w-full focus-ring cursor-pointer"
                style={{ color: "#7A7570" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#F5F0E8";
                  e.currentTarget.style.color = "#B91C1C";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "#7A7570";
                }}
              >
                <i className="ri-logout-box-r-line" style={{ fontSize: "16px" }} />
                Logout
              </button>
            </div>
          </div>

          {/* Mobile logout */}
          <div className="lg:hidden px-4 pb-4">
            <div className="flex items-center gap-3 mb-2">
              {session.avatar ? (
                <img
                  src={session.avatar}
                  alt={session.name}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                />
              ) : (
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#F5F0E8", border: "1px solid #EDEAE4" }}
                >
                  <i className="ri-user-line" style={{ color: "#7A7570", fontSize: "14px" }} />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-body text-sm font-medium truncate" style={{ color: "#0D0D0D" }}>
                  {session.name}
                </p>
                <p className="font-body text-[10px] truncate" style={{ color: "#7A7570" }}>
                  {session.role}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-md font-body text-sm transition-colors w-full focus-ring cursor-pointer"
              style={{ color: "#7A7570" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#F5F0E8";
                e.currentTarget.style.color = "#B91C1C";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#7A7570";
              }}
            >
              <i className="ri-logout-box-r-line" style={{ fontSize: "16px" }} />
              Logout
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-grow p-4 md:p-8 lg:p-10 overflow-y-auto">
          <div className="max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
