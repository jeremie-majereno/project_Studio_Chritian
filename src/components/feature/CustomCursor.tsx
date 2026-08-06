import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [label, setLabel] = useState("");

  const springConfig = { stiffness: 300, damping: 28 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    const handleImageHover = (e: Event) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "IMG" ||
        target.closest("[data-cursor='view']") ||
        target.closest(".portfolio-item")
      ) {
        setIsHovering(true);
        setLabel("VIEW");
      }
    };

    const handleImageLeave = () => {
      setIsHovering(false);
      setLabel("");
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleImageHover);
    document.addEventListener("mouseout", handleImageLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleImageHover);
      document.removeEventListener("mouseout", handleImageLeave);
    };
  }, [x, y, isVisible]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  const size = isHovering ? 80 : 40;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: size,
        height: size,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div
        className="w-full h-full rounded-full flex items-center justify-center transition-all duration-300"
        style={{
          border: "1px solid #C9A84C",
          backgroundColor: isHovering ? "rgba(201,168,76,0.2)" : "transparent",
        }}
      >
        {isHovering && label && (
          <span
            className="text-[10px] font-body font-semibold tracking-widest uppercase"
            style={{ color: "#C9A84C" }}
          >
            {label}
          </span>
        )}
      </div>
    </motion.div>
  );
}