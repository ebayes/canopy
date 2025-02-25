"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/SideBar"; 
import TopBar from "@/components/TopBar";
import SecondaryBar from "@/components/FilterBar";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1000px)");

    // Set initial state based on viewport width
    setSidebarOpen(!mediaQuery.matches);

    // Listen for changes in the viewport
    const handler = (e) => {
      setSidebarOpen(!e.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return (
    <div className="flex md:bg-[var(--background-quaternary)] p-0 md:p-2 h-screen w-screen relative">
      <Sidebar sidebarOpen={sidebarOpen} />

      {/* Main content */}
      <div className="flex flex-col w-full h-full bg-[var(--background-secondary)] border-0 md:border md:border-[var(--border-secondary)] md:border-[0.5px] md:rounded-sm">
        <TopBar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <SecondaryBar />
        <div className="flex flex-col w-full h-full p-2">
          <div className="flex flex-col w-[340px] h-full bg-[var(--background-tertiary)] rounded-sm px-[8px] gap-[12px] py-[16px]">
            <div className="flex justify-between">
              <div className="flex flex-col gap-[4px]">
                <p className="text-[12px] text-[var(--text-secondary)]">
                  Issues
                </p>
              </div>
            </div>
            <div className="flex w-full h-full bg-white">

            </div>
            </div>
        </div>
      </div>
    </div>
  );
}
