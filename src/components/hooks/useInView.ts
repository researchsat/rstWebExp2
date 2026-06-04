import { useState, useEffect, RefObject } from "react";

export function useInView(
  ref: RefObject<Element>,
  options: IntersectionObserverInit = { threshold: 0.15 }
): boolean {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.disconnect();
      }
    }, options);

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, options.threshold]);

  return isInView;
}
