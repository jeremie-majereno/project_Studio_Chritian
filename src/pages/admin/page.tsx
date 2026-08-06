import { useSearchParams } from "react-router-dom";
import PortfolioManager from "./components/PortfolioManager";
import LeadCRM from "./components/LeadCRM";
import InquiryManager from "./components/InquiryManager";
import UserManager from "./components/UserManager";
import AdminLayout from "./components/AdminLayout";

export default function AdminDashboard() {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "portfolio";

  return (
    <AdminLayout>
      <div className="flex flex-col gap-6">
        {activeTab === "portfolio" && <PortfolioManager />}
        {activeTab === "inquiries" && <InquiryManager />}
        {activeTab === "leads" && <LeadCRM />}
        {activeTab === "users" && <UserManager />}
      </div>
    </AdminLayout>
  );
}
