import { useEffect, type RefObject } from "react";
import { useInView } from "framer-motion";
import { useState } from "react";

export function useScrollReveal(ref: RefObject<HTMLElement | null>, options?: { once?: boolean; margin?: string }) {
  const isInView = useInView(ref, {
    once: options?.once ?? true,
    margin: options?.margin ?? "-80px",
  });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated]);

  return { isInView: hasAnimated || isInView };
}