"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";

/**
 * Watches each section via IntersectionObserver and returns
 * the ID of the currently visible section.
 */
export function useActiveSection(): string {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const ids = navLinks.map((l) => l.id);

    const observers: IntersectionObserver[] = [];

    const handleIntersect =
      (id: string) => (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(id);
          }
        });
      };

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(handleIntersect(id), {
        rootMargin: "-40% 0px -55% 0px",
        threshold: 0,
      });

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return activeId;
}
