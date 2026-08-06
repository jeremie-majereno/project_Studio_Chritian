import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import type { PortfolioItem } from "@/lib/types";

const CATEGORIES: PortfolioItem["category"][] = ["portrait", "corporate", "family", "event", "maternity"];

const ASPECT_RATIOS: PortfolioItem["aspectRatio"][] = ["1:1", "3:4", "4:3", "9:16"];

export default function PortfolioManager() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [newWork, setNewWork] = useState({
    titleEn: "",
    titleRu: "",
    category: "portrait" as PortfolioItem["category"],
    location: "",
    year: new Date().getFullYear(),
    tags: "",
    aspectRatio: "4:3" as PortfolioItem["aspectRatio"],
    featured: false,
  });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [editForm, setEditForm] = useState({
    titleEn: "",
    titleRu: "",
    category: "portrait" as string,
    location: "",
    year: new Date().getFullYear(),
    tags: "",
    aspectRatio: "4:3" as string,
    featured: false,
  });
  const [editPreviewUrl, setEditPreviewUrl] = useState<string | null>(null);
  const [editFile, setEditFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setIsLoading(true);
    try {
      const data = await api.getPortfolioItems();
      setItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const filtered = items.filter(
    (item) =>
      item.titleEn?.toLowerCase().includes(search.toLowerCase()) ||
      item.titleRu?.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFeatured = async (item: PortfolioItem) => {
    try {
      const updated = await api.updatePortfolioItem(item.id, { featured: !item.featured });
      setItems((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
    } catch (err) {
      console.error(err);
    }
  };

  const openEdit = (item: PortfolioItem) => {
    setEditingItem(item);
    setEditForm({
      titleEn: item.titleEn || "",
      titleRu: item.titleRu || "",
      category: (item.category || "portrait").toLowerCase(),
      location: item.location || "",
      year: item.year || new Date().getFullYear(),
      tags: (item.tags || []).join(", "),
      aspectRatio: item.aspectRatio || "4:3",
      featured: item.featured || false,
    });
    setEditPreviewUrl(item.thumbnailUrl || null);
    setEditFile(null);
  };

  const handleEditFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setEditPreviewUrl(URL.createObjectURL(file));
    setEditFile(file);
  };

  const handleSave = async () => {
    if (!editingItem || !editForm.titleEn.trim()) return;
    setIsSaving(true);
    try {
      const tagsList = editForm.tags.split(",").map((t) => t.trim()).filter(Boolean);
      let thumbnailUrl = editingItem.thumbnailUrl;
      let fullsizeUrl = editingItem.fullsizeUrl;
      if (editFile) {
        const uploadRes = await api.uploadImage(editFile);
        const imageUrl = "http://localhost:8080" + uploadRes.url;
        thumbnailUrl = imageUrl;
        fullsizeUrl = imageUrl;
      }
      const updated = await api.updatePortfolioItem(editingItem.id, {
        category: editForm.category.toUpperCase() as PortfolioItem["category"],
        titleEn: editForm.titleEn.trim(),
        titleRu: editForm.titleRu.trim() || editForm.titleEn.trim(),
        location: editForm.location.trim() || "Minsk",
        year: editForm.year,
        thumbnailUrl,
        fullsizeUrl,
        altTextEn: editForm.titleEn.trim(),
        altTextRu: editForm.titleRu.trim() || editForm.titleEn.trim(),
        tags: tagsList,
        featured: editForm.featured,
        aspectRatio: editForm.aspectRatio,
      });
      setItems((prev) => prev.map((i) => (i.id === editingItem.id ? updated : i)));
      setEditingItem(null);
      setEditPreviewUrl(null);
      setEditFile(null);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteItem = async (id: string) => {
    try {
      await api.deletePortfolioItem(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setSelectedFile(file);
  };

  const handleCreate = async () => {
    if (!newWork.titleEn.trim() || !selectedFile) return;
    
    // Convert tags to list
    const tagsList = newWork.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
      
    try {
      // 1. Upload the image first
      const uploadRes = await api.uploadImage(selectedFile);
      // The backend should return the full URL if we configure it to, or just the relative path
      // Construct full URL using backend base path
      const imageUrl = "http://localhost:8080" + uploadRes.url;
      
      const newItemData = {
        category: newWork.category.toUpperCase(),
        titleEn: newWork.titleEn.trim(),
        titleRu: newWork.titleRu.trim() || newWork.titleEn.trim(),
        location: newWork.location.trim() || "Minsk",
        year: newWork.year,
        thumbnailUrl: imageUrl,
        fullsizeUrl: imageUrl,
        altTextEn: newWork.titleEn.trim(),
        altTextRu: newWork.titleRu.trim() || newWork.titleEn.trim(),
        tags: tagsList,
        featured: newWork.featured,
        aspectRatio: newWork.aspectRatio,
      };

      const createdItem = await api.createPortfolioItem(newItemData);
      setItems((prev) => [createdItem, ...prev]);
      
      setNewWork({
        titleEn: "",
        titleRu: "",
        category: "portrait",
        location: "",
        year: new Date().getFullYear(),
        tags: "",
        aspectRatio: "4:3",
        featured: false,
      });
      setPreviewUrl(null);
      setSelectedFile(null);
      setShowCreate(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="font-heading font-normal text-xl" style={{ color: "#0D0D0D" }}>
          Portfolio Manager
        </h2>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#7A7570" }} />
            <input
              type="text"
              placeholder="Search works..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full font-body text-sm pl-9 pr-4 py-2 rounded-md border focus:outline-none focus-ring"
              style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
            />
          </div>
          <button onClick={() => setShowCreate(!showCreate)} className="btn-gold text-xs py-2 px-4 flex-shrink-0">
            <i className="ri-add-line mr-1" />
            New Work
          </button>
        </div>
      </div>

      {/* Create new work form */}
      {showCreate && (
        <div className="rounded-lg p-5" style={{ backgroundColor: "#F5F0E8" }}>
          <h3 className="font-body text-sm font-semibold mb-4" style={{ color: "#0D0D0D" }}>
            Add New Portfolio Work
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Title (EN)
              </label>
              <input
                type="text"
                value={newWork.titleEn}
                onChange={(e) => setNewWork((p) => ({ ...p, titleEn: e.target.value }))}
                className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                placeholder="e.g. Ethereal Grace"
              />
            </div>
            <div>
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Title (RU)
              </label>
              <input
                type="text"
                value={newWork.titleRu}
                onChange={(e) => setNewWork((p) => ({ ...p, titleRu: e.target.value }))}
                className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                placeholder="e.g. Эфирная грация"
              />
            </div>
            <div>
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Category
              </label>
              <select
                value={newWork.category}
                onChange={(e) => setNewWork((p) => ({ ...p, category: e.target.value as PortfolioItem["category"] }))}
                className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c} className="capitalize">
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Location
              </label>
              <input
                type="text"
                value={newWork.location}
                onChange={(e) => setNewWork((p) => ({ ...p, location: e.target.value }))}
                className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                placeholder="e.g. Minsk Studio"
              />
            </div>
            <div>
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Year
              </label>
              <input
                type="number"
                value={newWork.year}
                onChange={(e) => setNewWork((p) => ({ ...p, year: parseInt(e.target.value) || new Date().getFullYear() }))}
                className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
              />
            </div>
            <div>
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Aspect Ratio
              </label>
              <select
                value={newWork.aspectRatio}
                onChange={(e) => setNewWork((p) => ({ ...p, aspectRatio: e.target.value as PortfolioItem["aspectRatio"] }))}
                className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
              >
                {ASPECT_RATIOS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={newWork.tags}
                onChange={(e) => setNewWork((p) => ({ ...p, tags: e.target.value }))}
                className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                placeholder="portrait, studio, natural light"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Upload Photo
              </label>
              <div className="flex items-center gap-4">
                <label className="cursor-pointer inline-flex items-center gap-2 font-body text-xs px-4 py-2.5 rounded-md border-2 border-dashed focus-ring transition-colors hover:bg-white"
                  style={{ borderColor: "#C9A84C", color: "#C9A84C", backgroundColor: "#FFFFFF" }}
                >
                  <i className="ri-upload-2-line" />
                  {previewUrl ? "Change Photo" : "Choose Photo"}
                  <input type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
                </label>
                {previewUrl && (
                  <img src={previewUrl} alt="Preview" className="w-16 h-16 rounded object-cover" />
                )}
              </div>
            </div>
            <div className="sm:col-span-2 lg:col-span-3 flex items-center gap-2">
              <button
                onClick={() => setNewWork((p) => ({ ...p, featured: !p.featured }))}
                className="w-6 h-6 rounded border flex items-center justify-center focus-ring"
                style={{
                  borderColor: newWork.featured ? "#C9A84C" : "#EDEAE4",
                  backgroundColor: newWork.featured ? "#C9A84C" : "transparent",
                }}
              >
                {newWork.featured && <i className="ri-check-line" style={{ color: "#0D0D0D", fontSize: "12px" }} />}
              </button>
              <span className="font-body text-sm" style={{ color: "#7A7570" }}>Mark as featured</span>
            </div>
          </div>
          <div className="flex justify-end mt-4 gap-2">
            <button
              onClick={() => {
                setShowCreate(false);
                setPreviewUrl(null);
                setSelectedFile(null);
                setNewWork({
                  titleEn: "",
                  titleRu: "",
                  category: "portrait",
                  location: "",
                  year: new Date().getFullYear(),
                  tags: "",
                  aspectRatio: "4:3",
                  featured: false,
                });
              }}
              className="font-body text-xs px-4 py-2 rounded-md focus-ring transition-colors hover:bg-gray-100"
              style={{ color: "#7A7570" }}
            >
              Cancel
            </button>
            <button onClick={handleCreate} className="btn-gold text-xs py-2 px-4" disabled={!newWork.titleEn.trim() || !selectedFile}>
              Create Work
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "#EDEAE4" }}>
        <table className="w-full text-left">
          <thead>
            <tr style={{ backgroundColor: "#F5F0E8" }}>
              <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Thumbnail</th>
              <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Title</th>
              <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Category</th>
              <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Year</th>
              <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Featured</th>
              <th className="font-body text-xs font-semibold uppercase tracking-eyebrow px-4 py-3" style={{ color: "#7A7570" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-t" style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}>
                <td className="px-4 py-3">
                  <img src={item.thumbnailUrl} alt={item.altTextEn} className="w-12 h-12 rounded object-cover" />
                </td>
                <td className="px-4 py-3 font-body text-sm" style={{ color: "#0D0D0D" }}>{item.titleEn}</td>
                <td className="px-4 py-3">
                  <span className="font-body text-xs px-2 py-1 rounded-full capitalize" style={{ backgroundColor: "#F5F0E8", color: "#7A7570" }}>
                    {item.category}
                  </span>
                </td>
                <td className="px-4 py-3 font-body text-sm" style={{ color: "#7A7570" }}>{item.year}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => toggleFeatured(item)}
                    className="w-8 h-8 flex items-center justify-center rounded-full focus-ring transition-colors"
                    style={{
                      backgroundColor: item.featured ? "rgba(201,168,76,0.15)" : "#EDEAE4",
                    }}
                  >
                    <i
                      className={item.featured ? "ri-star-fill" : "ri-star-line"}
                      style={{ color: item.featured ? "#C9A84C" : "#7A7570", fontSize: "14px" }}
                    />
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEdit(item)}
                      className="w-8 h-8 flex items-center justify-center rounded focus-ring transition-colors hover:bg-gray-50"
                      title="Edit"
                    >
                      <i className="ri-edit-line" style={{ color: "#7A7570", fontSize: "14px" }} />
                    </button>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="w-8 h-8 flex items-center justify-center rounded focus-ring transition-colors hover:bg-red-50"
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

      {/* Edit modal */}
      {editingItem && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setEditingItem(null)}
        >
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(13,13,13,0.5)" }} />
          <div
            className="relative z-10 w-full sm:w-[640px] max-h-[90vh] overflow-y-auto rounded-t-xl sm:rounded-xl p-6"
            style={{ backgroundColor: "#FFFFFF" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-heading font-normal text-lg" style={{ color: "#0D0D0D" }}>
                Edit Portfolio Work
              </h3>
              <button
                onClick={() => setEditingItem(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full focus-ring"
              >
                <i className="ri-close-line" style={{ color: "#7A7570" }} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                  Title (EN)
                </label>
                <input
                  type="text"
                  value={editForm.titleEn}
                  onChange={(e) => setEditForm((p) => ({ ...p, titleEn: e.target.value }))}
                  className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                  style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                />
              </div>
              <div>
                <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                  Title (RU)
                </label>
                <input
                  type="text"
                  value={editForm.titleRu}
                  onChange={(e) => setEditForm((p) => ({ ...p, titleRu: e.target.value }))}
                  className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                  style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                />
              </div>
              <div>
                <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                  Category
                </label>
                <select
                  value={editForm.category}
                  onChange={(e) => setEditForm((p) => ({ ...p, category: e.target.value }))}
                  className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                  style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c} className="capitalize">
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                  Location
                </label>
                <input
                  type="text"
                  value={editForm.location}
                  onChange={(e) => setEditForm((p) => ({ ...p, location: e.target.value }))}
                  className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                  style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                />
              </div>
              <div>
                <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                  Year
                </label>
                <input
                  type="number"
                  value={editForm.year}
                  onChange={(e) => setEditForm((p) => ({ ...p, year: parseInt(e.target.value) || new Date().getFullYear() }))}
                  className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                  style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                />
              </div>
              <div>
                <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                  Aspect Ratio
                </label>
                <select
                  value={editForm.aspectRatio}
                  onChange={(e) => setEditForm((p) => ({ ...p, aspectRatio: e.target.value }))}
                  className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                  style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                >
                  {ASPECT_RATIOS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={editForm.tags}
                  onChange={(e) => setEditForm((p) => ({ ...p, tags: e.target.value }))}
                  className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring"
                  style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                  placeholder="portrait, studio, natural light"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                  Change Photo (optional)
                </label>
                <div className="flex items-center gap-4">
                  <label
                    className="cursor-pointer inline-flex items-center gap-2 font-body text-xs px-4 py-2.5 rounded-md border-2 border-dashed focus-ring transition-colors hover:bg-gray-50"
                    style={{ borderColor: "#C9A84C", color: "#C9A84C" }}
                  >
                    <i className="ri-upload-2-line" />
                    {editFile ? "Change Photo" : "Upload New Photo"}
                    <input type="file" accept="image/*" className="hidden" onChange={handleEditFileSelect} />
                  </label>
                  {editPreviewUrl && (
                    <img src={editPreviewUrl} alt="Preview" className="w-16 h-16 rounded object-cover" />
                  )}
                </div>
              </div>
              <div className="sm:col-span-2 flex items-center gap-2">
                <button
                  onClick={() => setEditForm((p) => ({ ...p, featured: !p.featured }))}
                  className="w-6 h-6 rounded border flex items-center justify-center focus-ring"
                  style={{
                    borderColor: editForm.featured ? "#C9A84C" : "#EDEAE4",
                    backgroundColor: editForm.featured ? "#C9A84C" : "transparent",
                  }}
                >
                  {editForm.featured && <i className="ri-check-line" style={{ color: "#0D0D0D", fontSize: "12px" }} />}
                </button>
                <span className="font-body text-sm" style={{ color: "#7A7570" }}>Mark as featured</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-5">
              <button
                onClick={() => setEditingItem(null)}
                className="font-body text-xs px-4 py-2 rounded-md focus-ring transition-colors hover:bg-gray-100"
                style={{ color: "#7A7570" }}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving || !editForm.titleEn.trim()}
                className="btn-gold text-xs py-2 px-4 disabled:opacity-50"
              >
                {isSaving ? (
                  <span className="flex items-center gap-2">
                    <i className="ri-loader-4-line" style={{ animation: "spin 1s linear infinite" }} />
                    Saving...
                  </span>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
