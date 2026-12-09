"use client";

import { useEffect, useState, type ReactNode } from "react";

export default function SidebarToggle({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState<boolean>();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1000px)");
    const update = ({ matches }: MediaQueryList | MediaQueryListEvent) =>
      setExpanded(!matches);

    mediaQuery.addEventListener("change", update);
    update(mediaQuery);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return (
    <button
      type="button"
      className={className}
      aria-label="Toggle workspace sidebar"
      aria-controls="sidebar"
      aria-expanded={expanded}
      onClick={() => setExpanded((open) => !open)}
    >
      {children}
    </button>
  );
}
