import { useRef, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { api } from "@/lib/api";
import type { ClientGallery, GalleryPhoto } from "@/lib/types";

// Hardcoded credentials for demo
const GALLERY_USERS: Record<string, { password: string; clientName: string; token: string }> = {
  "olga_family": { password: "autumn2024", clientName: "Olga & Family", token: "demo-gallery-2024" },
  "daria_solo": { password: "portrait2024", clientName: "Daria Solovieva", token: "gallery-daria-2024" },
  "elena_m": { password: "spring2024", clientName: "Elena Petrova", token: "gallery-elena-2024" },
};

export default function ClientGallery() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [gallery, setGallery] = useState<ClientGallery | null>(null);

  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const [validated, setValidated] = useState(false);
  const [error, setError] = useState("");

  // Comments state
  // Comments state (simplified for demo, no backend API for comments currently)
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState("");
  const [showComments, setShowComments] = useState(false);

  // Download state
  const [downloadState, setDownloadState] = useState<"idle" | "preparing" | "done">("idle");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const user = GALLERY_USERS[username.trim().toLowerCase()];
    if (!user) {
      setLoginError("Username not found. Please check your credentials.");
      return;
    }
    if (user.password !== password) {
      setLoginError("Incorrect password. Please try again.");
      return;
    }
    try {
      const data = await api.getGalleryByToken(user.token);
      setGallery(data);
      setLoggedInUser(username.trim().toLowerCase());
    } catch (err) {
      setLoginError("Gallery not found or expired on server.");
    }
  };

  const toggleFavorite = useCallback(
    (id: string) => {
      if (!gallery) return;
      setFavorites((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else if (next.size < gallery.photoQuota) {
          next.add(id);
          setError("");
        } else {
          setError(t("client_space.error_quota"));
          return prev;
        }
        return next;
      });
    },
    [gallery, t]
  );

  const handleConfirm = () => {
    if (!gallery) return;
    if (favorites.size !== gallery.photoQuota) {
      setError(t("client_space.error_quota"));
      return;
    }
    setValidated(true);
  };

  const handleDownloadAll = () => {
    if (!gallery || gallery.photos.length === 0) return;
    setDownloadState("preparing");
    // Simulate zip preparation
    setTimeout(() => {
      setDownloadState("done");
      // Actually trigger individual downloads as simulation
      gallery.photos.forEach((photo, index) => {
        setTimeout(() => {
          const a = document.createElement("a");
          a.href = photo.url;
          a.download = `${gallery.clientName.replace(/\s+/g, "_")}_photo_${index + 1}.jpg`;
          a.target = "_blank";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        }, index * 300);
      });
      setTimeout(() => setDownloadState("idle"), 4000);
    }, 1500);
  };

  const handleAddComment = () => {
    if (!newComment.trim() || !gallery || !loggedInUser) return;
    const user = GALLERY_USERS[loggedInUser];
    const comment = {
      id: `cmt-${Date.now()}`,
      galleryToken: gallery.token,
      clientName: user.clientName,
      text: newComment.trim(),
      createdAt: new Date().toISOString(),
    };
    setComments((prev) => [...prev, comment]);
    setNewComment("");
  };

  // Gate screen
  if (!loggedInUser || !gallery) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: "#F5F0E8" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: "rgba(201,168,76,0.15)" }}
            >
              <i className="ri-gallery-line text-2xl" style={{ color: "#C9A84C" }} />
            </div>
            <h1 className="font-heading font-light text-2xl mb-2" style={{ color: "#0D0D0D" }}>
              Client Gallery
            </h1>
            <p className="font-body text-sm font-light" style={{ color: "#7A7570" }}>
              Enter your credentials to access your private photo gallery
            </p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setLoginError("");
                }}
                placeholder="e.g. olga_family"
                className="w-full font-body text-sm px-4 py-3 rounded-md border focus:outline-none focus-ring"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                autoComplete="username"
              />
            </div>
            <div>
              <label className="font-body text-xs font-semibold uppercase tracking-eyebrow block mb-2" style={{ color: "#7A7570" }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setLoginError("");
                }}
                placeholder="Your gallery password"
                className="w-full font-body text-sm px-4 py-3 rounded-md border focus:outline-none focus-ring"
                style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                autoComplete="current-password"
              />
            </div>

            {loginError && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-md" style={{ backgroundColor: "rgba(184,84,80,0.1)" }}>
                <i className="ri-error-warning-line" style={{ color: "#B85450", fontSize: "14px" }} />
                <span className="font-body text-xs" style={{ color: "#B85450" }}>{loginError}</span>
              </div>
            )}

            <button type="submit" disabled={!!loggedInUser && !gallery} className="btn-gold text-sm py-3 w-full">
              {!!loggedInUser && !gallery ? "Loading..." : "Access Gallery"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="font-body text-xs font-light" style={{ color: "#7A7570" }}>
              Don&apos;t have access?{" "}
              <Link to="/contact" className="underline" style={{ color: "#C9A84C" }}>
                Contact Nastia
              </Link>
            </p>
          </div>

          {/* Demo credentials hint */}
          <div className="mt-8 rounded-lg p-4" style={{ backgroundColor: "#EDEAE4" }}>
            <p className="font-body text-xs font-semibold uppercase tracking-eyebrow mb-2" style={{ color: "#7A7570" }}>
              Demo Credentials
            </p>
            <div className="flex flex-col gap-1">
              <p className="font-body text-xs" style={{ color: "#7A7570" }}>
                <span className="font-semibold">olga_family</span> / autumn2024
              </p>
              <p className="font-body text-xs" style={{ color: "#7A7570" }}>
                <span className="font-semibold">daria_solo</span> / portrait2024
              </p>
              <p className="font-body text-xs" style={{ color: "#7A7570" }}>
                <span className="font-semibold">elena_m</span> / spring2024
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (validated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: "#F5F0E8" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md"
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: "rgba(201,168,76,0.15)" }}
          >
            <i className="ri-check-line text-3xl" style={{ color: "#C9A84C" }} />
          </div>
          <h2 className="font-heading font-normal text-2xl mb-3" style={{ color: "#0D0D0D" }}>
            Selection Confirmed
          </h2>
          <p className="font-body text-sm font-light mb-6" style={{ color: "#7A7570" }}>
            You have selected {favorites.size} photos. Nastia will begin editing your final gallery.
          </p>
          <Link to="/" className="btn-gold text-xs">
            Back to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  const isExpired = new Date(gallery.expiryDate) < new Date();
  if (isExpired) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: "#F5F0E8" }}>
        <div className="text-center max-w-md">
          <i className="ri-time-line text-4xl mb-4 block" style={{ color: "#C9A84C" }} />
          <h2 className="font-heading font-normal text-2xl mb-3" style={{ color: "#0D0D0D" }}>
            Gallery Expired
          </h2>
          <p className="font-body text-sm font-light mb-6" style={{ color: "#7A7570" }}>
            This gallery has expired. Please contact Nastia to request a new link.
          </p>
          <Link to="/contact" className="btn-gold text-xs">
            Contact Nastia
          </Link>
        </div>
      </div>
    );
  }

  const galleryCommentsList = comments.filter((c) => c.galleryToken === gallery.token);

  return (
    <div className="min-h-screen pt-20 md:pt-24" style={{ backgroundColor: "#F5F0E8" }}>
      {/* Header */}
      <div
        className="w-full px-4 md:px-8 lg:px-12 py-6 md:py-8 border-b"
        style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-heading font-light text-2xl md:text-3xl" style={{ color: "#0D0D0D" }}>
              {t("client_space.title")}
            </h1>
            <p className="font-body text-sm font-light mt-1" style={{ color: "#7A7570" }}>
              Gallery for {gallery.clientName}
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <span
              className="font-body text-sm font-normal px-3 py-1.5 rounded-full"
              style={{
                backgroundColor: favorites.size === gallery.photoQuota ? "rgba(201,168,76,0.15)" : "#EDEAE4",
                color: favorites.size === gallery.photoQuota ? "#C9A84C" : "#7A7570",
              }}
            >
              {t("client_space.quota", { count: gallery.photoQuota })} · {favorites.size}/{gallery.photoQuota}
            </span>
            <span className="font-body text-xs font-light" style={{ color: "#7A7570" }}>
              {t("client_space.expires")}: {gallery.expiryDate}
            </span>
            <button
              onClick={() => setShowComments(!showComments)}
              className="w-9 h-9 flex items-center justify-center rounded-full focus-ring transition-colors"
              style={{ backgroundColor: showComments ? "#C9A84C" : "#F5F0E8" }}
              title="Comments"
            >
              <i className="ri-chat-1-line" style={{ color: showComments ? "#0D0D0D" : "#7A7570", fontSize: "16px" }} />
            </button>
          </div>
        </div>
      </div>

      {/* Error toast */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full px-4 md:px-8 lg:px-12 py-3"
            style={{ backgroundColor: "rgba(201,168,76,0.1)" }}
          >
            <div className="max-w-6xl mx-auto flex items-center gap-2">
              <i className="ri-error-warning-line" style={{ color: "#C9A84C" }} />
              <span className="font-body text-sm" style={{ color: "#8B7355" }}>
                {error}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comments panel */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="w-full px-4 md:px-8 lg:px-12 border-b overflow-hidden"
            style={{ borderColor: "#EDEAE4", backgroundColor: "#FAF8F3" }}
          >
            <div className="max-w-6xl mx-auto py-6 flex flex-col lg:flex-row gap-6">
              {/* Comments list */}
              <div className="flex-1">
                <h3 className="font-body text-xs font-semibold uppercase tracking-eyebrow mb-4" style={{ color: "#7A7570" }}>
                  Comments ({galleryCommentsList.length})
                </h3>
                {galleryCommentsList.length === 0 ? (
                  <p className="font-body text-sm font-light italic" style={{ color: "#7A7570" }}>
                    No comments yet. Be the first to leave feedback!
                  </p>
                ) : (
                  <div className="flex flex-col gap-4 max-h-[320px] overflow-y-auto pr-2">
                    {galleryCommentsList.map((c) => (
                      <div key={c.id} className="rounded-lg p-4" style={{ backgroundColor: "#FFFFFF" }}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-body text-sm font-semibold" style={{ color: "#0D0D0D" }}>
                            {c.clientName}
                          </span>
                          <span className="font-body text-xs font-light" style={{ color: "#7A7570" }}>
                            {new Date(c.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <p className="font-body text-sm leading-relaxed" style={{ color: "#0D0D0D" }}>
                          {c.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add comment */}
              <div className="w-full lg:w-80 flex-shrink-0">
                <h3 className="font-body text-xs font-semibold uppercase tracking-eyebrow mb-4" style={{ color: "#7A7570" }}>
                  Leave a Comment
                </h3>
                <div className="flex flex-col gap-3">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Share your thoughts about the photos..."
                    rows={4}
                    className="w-full font-body text-sm px-3 py-2 rounded-md border focus:outline-none focus-ring resize-none"
                    style={{ borderColor: "#EDEAE4", backgroundColor: "#FFFFFF" }}
                    maxLength={500}
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-body text-xs font-light" style={{ color: "#7A7570" }}>
                      {newComment.length}/500
                    </span>
                    <button
                      onClick={handleAddComment}
                      disabled={!newComment.trim()}
                      className="btn-gold text-xs py-2 px-4 disabled:opacity-40"
                    >
                      Post Comment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Download bar */}
      <div className="w-full px-4 md:px-8 lg:px-12 py-3 border-b" style={{ borderColor: "#EDEAE4", backgroundColor: "#FAF8F3" }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="font-body text-sm font-light" style={{ color: "#7A7570" }}>
            {gallery.photos.length} photos available
          </span>
          <button
            onClick={handleDownloadAll}
            disabled={downloadState !== "idle"}
            className="flex items-center gap-2 font-body text-xs px-4 py-2 rounded-md focus-ring transition-colors disabled:opacity-50"
            style={{
              backgroundColor: downloadState === "done" ? "rgba(101,147,125,0.15)" : "#F5F0E8",
              color: downloadState === "done" ? "#65937D" : "#7A7570",
            }}
          >
            {downloadState === "idle" && <i className="ri-download-2-line" />}
            {downloadState === "preparing" && <i className="ri-loader-4-line animate-spin" />}
            {downloadState === "done" && <i className="ri-check-line" />}
            {downloadState === "idle" && "Download All"}
            {downloadState === "preparing" && "Preparing ZIP..."}
            {downloadState === "done" && "Downloaded!"}
          </button>
        </div>
      </div>

      {/* Photo grid */}
      <div ref={ref} className="w-full px-4 md:px-8 lg:px-12 py-8 md:py-12">
        <div className="max-w-6xl mx-auto">
          {gallery.photos.length === 0 ? (
            <div className="text-center py-16">
              <p className="font-body text-sm font-light" style={{ color: "#7A7570" }}>
                {t("client_space.no_photos")}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
              {gallery.photos.map((photo, index) => {
                const isFav = favorites.has(photo.id);
                return (
                  <motion.div
                    key={photo.id}
                    className="relative group cursor-pointer overflow-hidden rounded-lg"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.05,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                    onClick={() => setLightboxPhoto(photo)}
                  >
                    <img
                      src={photo.thumbUrl}
                      alt={photo.alt}
                      className="w-full h-auto object-cover"
                      style={{ aspectRatio: "4/3", objectPosition: "center top" }}
                      loading="lazy"
                    />
                    {/* Watermark overlay */}
                    <div
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                      style={{ backgroundColor: "rgba(255,255,255,0.03)" }}
                    >
                      <span
                        className="font-body text-xs font-light tracking-widest uppercase select-none"
                        style={{ color: "rgba(255,255,255,0.25)" }}
                      >
                        NASTIA Studio
                      </span>
                    </div>
                    {/* Favorite toggle */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(photo.id);
                      }}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 focus-ring z-10"
                      style={{
                        backgroundColor: isFav ? "#C9A84C" : "rgba(255,255,255,0.85)",
                      }}
                      aria-label={isFav ? t("client_space.unfavorite") : t("client_space.favorite")}
                    >
                      <i
                        className={isFav ? "ri-heart-fill" : "ri-heart-line"}
                        style={{ color: isFav ? "#0D0D0D" : "#0D0D0D", fontSize: "16px" }}
                      />
                    </button>
                    {/* Selected indicator */}
                    {isFav && (
                      <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-full" style={{ backgroundColor: "#C9A84C" }}>
                        <span className="font-body text-[10px] font-semibold" style={{ color: "#0D0D0D" }}>
                          Selected
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Confirm bar */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 px-4 md:px-8 lg:px-12 py-4 border-t"
        style={{ backgroundColor: "#FFFFFF", borderColor: "#EDEAE4" }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="font-body text-sm font-light" style={{ color: "#7A7570" }}>
            {favorites.size} of {gallery.photoQuota} selected
          </span>
          <button
            onClick={handleConfirm}
            disabled={favorites.size !== gallery.photoQuota}
            className="btn-gold text-xs py-2 px-6 disabled:opacity-40"
          >
            {t("client_space.confirm_btn")}
          </button>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
          >
            <div className="absolute inset-0" style={{ backgroundColor: "rgba(13,13,13,0.92)" }} />
            <motion.div
              className="relative z-10 max-w-4xl w-full"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightboxPhoto(null)}
                className="absolute -top-10 right-0 w-8 h-8 flex items-center justify-center rounded-full focus-ring"
                style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                aria-label={t("common.close")}
              >
                <i className="ri-close-line" style={{ color: "#F5F0E8" }} />
              </button>
              <img
                src={lightboxPhoto.url}
                alt={lightboxPhoto.alt}
                className="w-full h-auto max-h-[75vh] object-contain rounded-lg"
              />
              <div className="flex items-center justify-between mt-4">
                <span className="font-body text-sm font-light" style={{ color: "#7A7570" }}>
                  {lightboxPhoto.alt}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(lightboxPhoto.id);
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 focus-ring"
                  style={{
                    backgroundColor: favorites.has(lightboxPhoto.id) ? "#C9A84C" : "rgba(255,255,255,0.1)",
                  }}
                >
                  <i
                    className={favorites.has(lightboxPhoto.id) ? "ri-heart-fill" : "ri-heart-line"}
                    style={{
                      color: favorites.has(lightboxPhoto.id) ? "#0D0D0D" : "#F5F0E8",
                      fontSize: "14px",
                    }}
                  />
                  <span
                    className="font-body text-xs"
                    style={{
                      color: favorites.has(lightboxPhoto.id) ? "#0D0D0D" : "#F5F0E8",
                    }}
                  >
                    {favorites.has(lightboxPhoto.id) ? "Selected" : "Select"}
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}