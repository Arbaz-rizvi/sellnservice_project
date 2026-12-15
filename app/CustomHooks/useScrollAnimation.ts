"use client"
import { useEffect, useRef, useState } from "react";

type UseScrollAnimationOptions = {
  threshold?: number;
  root?: Element | null;
  rootMargin?: string;
};

export const useScrollAnimation = <T extends HTMLElement>({
  threshold = 0.1,
  root = null,
  rootMargin = "0px",
}: UseScrollAnimationOptions = {}): {
  ref: React.RefObject<T | null>;
  isVisible: boolean;
} => {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold, root, rootMargin }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [threshold, root, rootMargin]);

  return { ref, isVisible };
};