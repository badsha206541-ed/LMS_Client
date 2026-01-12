import { useState } from "react";

export function useCollapsibleSections(defaultOpen = []) {
  const [openSections, setOpenSections] = useState(new Set(defaultOpen));

  const toggle = (key) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const isOpen = (key) => openSections.has(key);

  return { isOpen, toggle };
}
