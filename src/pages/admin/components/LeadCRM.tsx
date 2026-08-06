import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import type { Lead } from "@/lib/types";

const statusStyle: Record<string, { bg: string; color: string }> = {
  inquiry: { bg: "rgba(122,117,112,0.1)", color: "#7A7570" },
  quote: { bg: "rgba(201,168,76,0.15)", color: "#C9A84C" },
  deposit: { bg: "rgba(101,147,125,0.12)", color: "#65937D" },
  done: { bg: "rgba(101,147,125,0.2)", color: "#65937D" },
  delivered: { bg: "rgba(13,13,13,0.08)", color: "#0D0D0D" },
};

const statusLabel: Record<string, string> = {
  inquiry: "Inquiry",
  quote: "Quote Sent",
  deposit: "Deposit",
  done: "Session Done",
  delivered: "Delivered",
};

const priorityColor: Record<string, string> = {
  low: "#7A7570",
  medium: "#C9A84C",
  high: "#B85450",
};

export default function LeadCRM() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  
  // Create Modal State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createForm, setCreateForm] = useState<Partial<Lead>>({
    name: "",
    email: "",
    sessionType: "",
    date: "",
    amount: "",
    priority: "low",
    status: "inquiry",
    notes: "",
  });

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const data = await api.getLeads();
      // Sort by creation date (newest first)
      data.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
      setLeads(data);
    } catch (error) {
      console.error("Failed to load leads:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filtered = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase()) ||
      lead.sessionType.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newLead = await api.createLead(createForm);
      setLeads((prev) => [newLead, ...prev]);
      setIsCreateModalOpen(false);
      setCreateForm({
        name: "", email: "", sessionType: "", date: "", amount: "", priority: "low", status: "inquiry", notes: ""
      });
    } catch (error) {
      console.error("Failed to create lead:", error);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const updated = await api.updateLeadStatus(id, newStatus);
      setLeads((prev) => prev.map((l) => (l.id === id ? updated : l)));
      if (selectedLead && selectedLead.id === id) setSelectedLead(updated);
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const deleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to delete this lead?")) return;
    try {
      await api.deleteLead(id);
      setLeads((prev) => prev.filter((l) => l.id !== id));
      if (selectedLead?.id === id) setSelectedLead(null);
    } catch (error) {
      console.error("Failed to delete lead:", error);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-normal text-xl" style={{ color: "#0D0D0D" }}>
            Lead CRM
          </h2>
          <p className="font-body text-xs font-light mt-1" style={{ color: "#7A7570" }}>
            {leads.length} total leads
          </p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#7A7570" }} />
            <input
              type="text"
              placeholder="Search leads..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full font-body text-sm pl-9 pr-4 py-2 rounded-md border focus:outline-none focus-ring"
              style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
            />
          </div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="btn-gold whitespace-nowrap text-sm px-4 py-2"
          >
            <i className="ri-add-line mr-1" />
            New Lead
          </button>
        </div>
      </div>

      {/* Status filters */}
      <div className="flex flex-wrap gap-2">
        {["all", "inquiry", "quote", "deposit", "done", "delivered"].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className="font-body text-xs px-3 py-1.5 rounded-full transition-all duration-200 focus-ring"
            style={{
              backgroundColor: statusFilter === s ? "#C9A84C" : "#F5F0E8",
              color: statusFilter === s ? "#0D0D0D" : "#7A7570",
            }}
          >
            {s === "all" ? "All" : statusLabel[s]}
          </button>
        ))}
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: "#C9A84C" }}></div>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "#EDEAE4" }}>
          <table className="w-full text-left">
            <thead>
              <tr style={{ backgroundColor: "#F5F0E8" }}>
                <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Name</th>
                <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Type</th>
                <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Date</th>
                <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Amount</th>
                <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Status</th>
                <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-t cursor-pointer transition-colors hover:bg-gray-50"
                  style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                  onClick={() => setSelectedLead(lead)}
                >
                  <td className="px-4 py-3 border-l-4" style={{ borderLeftColor: priorityColor[lead.priority] || "#7A7570" }}>
                    <p className="font-body text-sm font-semibold" style={{ color: "#0D0D0D" }}>{lead.name}</p>
                    <p className="font-body text-xs font-light" style={{ color: "#7A7570" }}>{lead.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-body text-xs px-2 py-1 rounded-full capitalize" style={{ backgroundColor: "#F5F0E8", color: "#7A7570" }}>
                      {lead.sessionType || "N/A"}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-body text-sm" style={{ color: "#7A7570" }}>
                    {lead.date || "TBD"}
                  </td>
                  <td className="px-4 py-3 font-body text-sm" style={{ color: "#C9A84C" }}>
                    {lead.amount ? `${lead.amount} BYN` : "-"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="font-body text-xs px-2 py-1 rounded-full whitespace-nowrap"
                      style={{
                        backgroundColor: statusStyle[lead.status]?.bg || "#F5F0E8",
                        color: statusStyle[lead.status]?.color || "#7A7570",
                      }}
                    >
                      {statusLabel[lead.status] || lead.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedLead(lead); }}
                        className="w-8 h-8 flex items-center justify-center rounded focus-ring transition-colors hover:bg-gray-50"
                        title="View details"
                      >
                        <i className="ri-eye-line" style={{ color: "#7A7570", fontSize: "14px" }} />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteLead(lead.id); }}
                        className="w-8 h-8 flex items-center justify-center rounded focus-ring transition-colors hover:bg-red-50"
                        title="Delete"
                      >
                        <i className="ri-delete-bin-line" style={{ color: "#B85450", fontSize: "14px" }} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setSelectedLead(null)}>
          <div className="absolute inset-0 bg-black/50" />
          <div
            className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl p-6 bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-normal text-lg">{selectedLead.name}</h3>
              <button onClick={() => setSelectedLead(null)} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                <i className="ri-close-line text-gray-500" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Email</span>
                <p className="text-sm">{selectedLead.email || "-"}</p>
              </div>
              <div>
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Type</span>
                <p className="text-sm capitalize">{selectedLead.sessionType || "-"}</p>
              </div>
              <div>
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Date</span>
                <p className="text-sm">{selectedLead.date || "-"}</p>
              </div>
              <div>
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Amount</span>
                <p className="text-sm text-[#C9A84C]">{selectedLead.amount ? `${selectedLead.amount} BYN` : "-"}</p>
              </div>
              <div>
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Priority</span>
                <p className="text-sm capitalize" style={{ color: priorityColor[selectedLead.priority] }}>{selectedLead.priority}</p>
              </div>
            </div>

            <div className="mb-6">
              <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Notes</span>
              <p className="text-sm bg-gray-50 p-3 rounded-lg">{selectedLead.notes || "No notes."}</p>
            </div>

            <div className="mb-6">
              <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Update Status</span>
              <div className="flex flex-wrap gap-2">
                {Object.keys(statusLabel).map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(selectedLead.id, s)}
                    className="text-xs px-3 py-1.5 rounded-full transition-all border"
                    style={{
                      backgroundColor: selectedLead.status === s ? statusStyle[s].bg : "#F9FAFB",
                      color: selectedLead.status === s ? statusStyle[s].color : "#6B7280",
                      borderColor: selectedLead.status === s ? statusStyle[s].color : "transparent"
                    }}
                  >
                    {statusLabel[s]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Lead Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setIsCreateModalOpen(false)}>
          <div className="absolute inset-0 bg-black/50" />
          <div
            className="relative z-10 w-full max-w-md rounded-xl p-6 bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-normal text-lg">Create New Lead</h3>
              <button onClick={() => setIsCreateModalOpen(false)} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100">
                <i className="ri-close-line text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Name *</label>
                <input required type="text" value={createForm.name} onChange={e => setCreateForm({...createForm, name: e.target.value})} className="w-full border rounded p-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Email</label>
                <input type="email" value={createForm.email} onChange={e => setCreateForm({...createForm, email: e.target.value})} className="w-full border rounded p-2 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Session Type</label>
                  <input type="text" value={createForm.sessionType} onChange={e => setCreateForm({...createForm, sessionType: e.target.value})} className="w-full border rounded p-2 text-sm" placeholder="e.g. Portrait" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Date</label>
                  <input type="date" value={createForm.date} onChange={e => setCreateForm({...createForm, date: e.target.value})} className="w-full border rounded p-2 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Amount (BYN)</label>
                  <input type="number" value={createForm.amount} onChange={e => setCreateForm({...createForm, amount: e.target.value})} className="w-full border rounded p-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Priority</label>
                  <select value={createForm.priority} onChange={e => setCreateForm({...createForm, priority: e.target.value})} className="w-full border rounded p-2 text-sm">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Notes</label>
                <textarea value={createForm.notes} onChange={e => setCreateForm({...createForm, notes: e.target.value})} className="w-full border rounded p-2 text-sm" rows={3}></textarea>
              </div>
              
              <div className="mt-4 flex justify-end">
                <button type="submit" className="btn-gold px-6 py-2 rounded text-sm">Create Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}