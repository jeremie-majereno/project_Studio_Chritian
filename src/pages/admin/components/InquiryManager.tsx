import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import type { ContactInquiry } from "@/lib/types";

const planLabel: Record<string, string> = {
  pack1: "Essential (350 BYN)",
  pack2: "Signature (650 BYN)",
  pack3: "Prestige (1 200 BYN)",
};

const statusStyle: Record<string, { bg: string; color: string }> = {
  new: { bg: "rgba(201,168,76,0.15)", color: "#C9A84C" },
  contacted: { bg: "rgba(13,13,13,0.08)", color: "#7A7570" },
  quoted: { bg: "rgba(101,147,125,0.12)", color: "#65937D" },
  booked: { bg: "rgba(101,147,125,0.2)", color: "#65937D" },
  closed: { bg: "rgba(184,84,80,0.1)", color: "#B85450" },
};

const statusLabel: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  quoted: "Quoted",
  booked: "Booked",
  closed: "Closed",
};

export default function InquiryManager() {
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedInquiry, setSelectedInquiry] = useState<ContactInquiry | null>(null);
  const [noteText, setNoteText] = useState("");

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const data = await api.getInquiries();
        setInquiries(data);
      } catch (error) {
        console.error("Failed to load inquiries:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchInquiries();
  }, []);

  const filtered = inquiries.filter((inq) => {
    const matchesSearch =
      inq.name.toLowerCase().includes(search.toLowerCase()) ||
      inq.email.toLowerCase().includes(search.toLowerCase()) ||
      inq.sessionType.toLowerCase().includes(search.toLowerCase()) ||
      inq.message.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || inq.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateStatus = async (id: string, newStatus: ContactInquiry["status"]) => {
    try {
      const updated = await api.updateInquiryStatus(id, newStatus);
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? updated : inq))
      );
      if (selectedInquiry && selectedInquiry.id === id) {
        setSelectedInquiry(updated);
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const deleteInquiry = async (id: string) => {
    // In a real app we'd have a delete endpoint, but for now we'll just hide it from state
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
    if (selectedInquiry?.id === id) setSelectedInquiry(null);
  };

  const statusCounts = {
    all: inquiries.length,
    new: inquiries.filter((i) => i.status.toLowerCase() === "new").length,
    contacted: inquiries.filter((i) => i.status.toLowerCase() === "contacted").length,
    quoted: inquiries.filter((i) => i.status.toLowerCase() === "quoted").length,
    booked: inquiries.filter((i) => i.status.toLowerCase() === "booked").length,
    closed: inquiries.filter((i) => i.status.toLowerCase() === "closed").length,
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-normal text-xl" style={{ color: "#0D0D0D" }}>
            Inquiry Manager
          </h2>
          <p className="font-body text-xs font-light mt-1" style={{ color: "#7A7570" }}>
            {inquiries.length} total submissions
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <i
            className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: "#7A7570" }}
          />
          <input
            type="text"
            placeholder="Search inquiries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full font-body text-sm pl-9 pr-4 py-2 rounded-md border focus:outline-none focus-ring"
            style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
          />
        </div>
      </div>

      {/* Status filter tabs */}
      <div className="flex flex-wrap gap-2">
        {["all", "new", "contacted", "quoted", "booked", "closed"].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className="font-body text-xs px-3 py-1.5 rounded-full transition-all duration-200 focus-ring"
            style={{
              backgroundColor: statusFilter === s ? "#C9A84C" : "#F5F0E8",
              color: statusFilter === s ? "#0D0D0D" : "#7A7570",
            }}
          >
            {statusLabel[s] || "All"} ({statusCounts[s as keyof typeof statusCounts]})
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "#EDEAE4" }}>
        <table className="w-full text-left">
          <thead>
            <tr style={{ backgroundColor: "#F5F0E8" }}>
              <th
                className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3"
                style={{ color: "#7A7570" }}
              >
                Name
              </th>
              <th
                className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3"
                style={{ color: "#7A7570" }}
              >
                Type
              </th>
              <th
                className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3"
                style={{ color: "#7A7570" }}
              >
                Package
              </th>
              <th
                className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3"
                style={{ color: "#7A7570" }}
              >
                Date
              </th>
              <th
                className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3"
                style={{ color: "#7A7570" }}
              >
                Status
              </th>
              <th
                className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3"
                style={{ color: "#7A7570" }}
              >
                Submitted
              </th>
              <th
                className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3"
                style={{ color: "#7A7570" }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inq) => (
              <tr
                key={inq.id}
                className="border-t cursor-pointer transition-colors hover:bg-gray-50"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                onClick={() => {
                  setSelectedInquiry(inq);
                  setNoteText("");
                }}
              >
                <td className="px-4 py-3">
                  <p className="font-body text-sm font-semibold" style={{ color: "#0D0D0D" }}>
                    {inq.name}
                  </p>
                  <p className="font-body text-xs font-light" style={{ color: "#7A7570" }}>
                    {inq.email}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <span
                    className="font-body text-xs px-2 py-1 rounded-full capitalize"
                    style={{ backgroundColor: "#F5F0E8", color: "#7A7570" }}
                  >
                    {inq.sessionType}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {inq.selectedPlan ? (
                    <span
                      className="font-body text-xs px-2 py-1 rounded-full font-semibold capitalize"
                      style={{ backgroundColor: "rgba(201,168,76,0.12)", color: "#C9A84C" }}
                    >
                      {planLabel[inq.selectedPlan] ?? inq.selectedPlan}
                    </span>
                  ) : (
                    <span className="font-body text-xs" style={{ color: "#EDEAE4" }}>—</span>
                  )}
                </td>
                <td className="px-4 py-3 font-body text-sm" style={{ color: "#7A7570" }}>
                  {inq.preferredDate}
                </td>
                <td className="px-4 py-3">
                  <span
                    className="font-body text-xs px-2 py-1 rounded-full"
                    style={{
                      backgroundColor: statusStyle[inq.status.toLowerCase()]?.bg || "#F5F0E8",
                      color: statusStyle[inq.status.toLowerCase()]?.color || "#7A7570",
                    }}
                  >
                    {statusLabel[inq.status.toLowerCase()] || inq.status}
                  </span>
                </td>
                <td className="px-4 py-3 font-body text-xs" style={{ color: "#7A7570" }}>
                  {new Date(inq.submittedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedInquiry(inq);
                        setNoteText("");
                      }}
                      className="w-8 h-8 flex items-center justify-center rounded focus-ring transition-colors hover:bg-gray-50"
                      title="View details"
                    >
                      <i className="ri-eye-line" style={{ color: "#7A7570", fontSize: "14px" }} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteInquiry(inq.id);
                      }}
                      className="w-8 h-8 flex items-center justify-center rounded focus-ring transition-colors hover:bg-red-50"
                      title="Delete"
                    >
                      <i
                        className="ri-delete-bin-line"
                        style={{ color: "#B85450", fontSize: "14px" }}
                      />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail modal */}
      {selectedInquiry && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:justify-center p-0 sm:p-4"
          onClick={() => setSelectedInquiry(null)}
        >
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(13,13,13,0.5)" }} />
          <div
            className="relative z-10 w-full sm:w-[600px] max-h-[90vh] overflow-y-auto rounded-t-xl sm:rounded-xl p-6"
            style={{ backgroundColor: "#FFFFFF" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-normal text-lg">{selectedInquiry.name}</h3>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full focus-ring"
              >
                <i className="ri-close-line" style={{ color: "#7A7570" }} />
              </button>
            </div>

            <div className="flex flex-col gap-4 mb-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-1"
                    style={{ color: "#C9A84C" }}
                  >
                    Email
                  </label>
                  <p className="font-body text-sm" style={{ color: "#0D0D0D" }}>
                    {selectedInquiry.email}
                  </p>
                </div>
                <div>
                  <label
                    className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-1"
                    style={{ color: "#C9A84C" }}
                  >
                    Phone
                  </label>
                  <p className="font-body text-sm" style={{ color: "#0D0D0D" }}>
                    {selectedInquiry.phone}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-1"
                    style={{ color: "#C9A84C" }}
                  >
                    Session Type
                  </label>
                  <p className="font-body text-sm capitalize" style={{ color: "#0D0D0D" }}>
                    {selectedInquiry.sessionType}
                  </p>
                </div>
                <div>
                  <label
                    className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-1"
                    style={{ color: "#C9A84C" }}
                  >
                    Preferred Date
                  </label>
                  <p className="font-body text-sm" style={{ color: "#0D0D0D" }}>
                    {selectedInquiry.preferredDate}
                  </p>
                </div>
              </div>
              <div>
                <label
                  className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-1"
                  style={{ color: "#C9A84C" }}
                >
                  Source
                </label>
                <p className="font-body text-sm" style={{ color: "#0D0D0D" }}>
                  {selectedInquiry.source}
                </p>
              </div>
              {selectedInquiry.selectedPlan && (
                <div>
                  <label
                    className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-1"
                    style={{ color: "#C9A84C" }}
                  >
                    Selected Package
                  </label>
                  <span
                    className="inline-block font-body text-sm font-semibold px-3 py-1 rounded-full capitalize"
                    style={{ backgroundColor: "rgba(201,168,76,0.12)", color: "#C9A84C" }}
                  >
                    {planLabel[selectedInquiry.selectedPlan] ?? selectedInquiry.selectedPlan}
                  </span>
                </div>
              )}
              <div>
                <label
                  className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-1"
                  style={{ color: "#C9A84C" }}
                >
                  Message
                </label>
                <p
                  className="font-body text-sm leading-relaxed rounded-lg p-3"
                  style={{ color: "#0D0D0D", backgroundColor: "#F5F0E8" }}
                >
                  {selectedInquiry.message}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <label
                  className="font-body text-xs font-semibold uppercase tracking-eyebrow"
                  style={{ color: "#C9A84C" }}
                >
                  Submitted
                </label>
                <p className="font-body text-sm" style={{ color: "#7A7570" }}>
                  {new Date(selectedInquiry.submittedAt).toLocaleString("en-US", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </div>
            </div>

            {/* Status actions */}
            <div className="mb-5">
              <label
                className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2"
                style={{ color: "#7A7570" }}
              >
                Update Status
              </label>
              <div className="flex flex-wrap gap-2">
                {(
                  ["new", "contacted", "quoted", "booked", "closed"] as ContactInquiry["status"][]
                ).map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(selectedInquiry.id, s.toUpperCase() as any)}
                      className="font-body text-xs px-3 py-1.5 rounded-full focus-ring transition-colors"
                      style={{
                        backgroundColor:
                          selectedInquiry.status.toLowerCase() === s ? statusStyle[s].bg : "#F5F0E8",
                        color: selectedInquiry.status.toLowerCase() === s ? statusStyle[s].color : "#7A7570",
                        border:
                          selectedInquiry.status.toLowerCase() === s
                            ? `1px solid ${statusStyle[s].color}`
                            : "1px solid transparent",
                      }}
                    >
                    {statusLabel[s]}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick note */}
            <div className="mb-4">
              <label
                className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2"
                style={{ color: "#7A7570" }}
              >
                Quick Note
              </label>
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add a note about this inquiry..."
                rows={3}
                className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring resize-none"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                maxLength={500}
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => deleteInquiry(selectedInquiry.id)}
                className="font-body text-xs px-3 py-2 rounded-md focus-ring transition-colors hover:bg-red-50"
                style={{ color: "#B85450" }}
              >
                <i className="ri-delete-bin-line mr-1" />
                Delete
              </button>
              <a
                href={`mailto:${selectedInquiry.email}`}
                className="btn-gold text-xs py-2 px-4"
              >
                <i className="ri-mail-send-line mr-1" />
                Reply via Email
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}