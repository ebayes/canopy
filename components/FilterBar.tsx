// components/SecondaryBar.jsx
"use client";

import { Button } from "@/components/ui/button";
import { ListFilter, SlidersHorizontal } from "lucide-react";

export default function SecondaryBar() {
  return (
    <div className="flex border-b border-[var(--border-secondary)] border-[0.5px] px-[16px] py-[7px] justify-between">
      <Button variant="ghost">
        <ListFilter className="size-3.5" />
        Filter
      </Button>
      <Button variant="secondary" className="bg-[var(--background-primary)] shadow-xs hover:bg-[var(--background-tertiary)]">
        <SlidersHorizontal className="size-3.5" />
        Display
      </Button>
    </div>
  );
}
