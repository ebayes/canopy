import { Button, buttonVariants } from "@/components/ui/button";
import { Columns2, Copy, Layers, Bell } from "lucide-react";
import SidebarToggle from "@/components/SidebarToggle";

export default function TopBar({
  sidebarToggleClassName,
}: {
  sidebarToggleClassName: string;
}) {
  return (
    <div className="flex flex-wrap justify-between gap-2 border-b border-[var(--border-secondary)] border-[0.5px] px-[16px] py-[7px]">
      <div className="flex gap-[8px]">
        <SidebarToggle
          className={buttonVariants({
            variant: "ghost",
            size: "icon",
            className: sidebarToggleClassName,
          })}
        >
          <Columns2 className="size-3.5" />
        </SidebarToggle>
        <Button variant="outline">
          <Copy className="size-3.5" />
          All issues
        </Button>
        <Button variant="secondary">
          <Copy className="size-3.5" />
          Active
        </Button>
        <Button variant="ghost" size="icon">
          <Layers className="size-3.5" />
        </Button>
      </div>
      <div className="flex gap-[8px]">
        <Button variant="ghost" size="icon">
          <Bell className="size-3.5" />
        </Button>
        <div className="border-l border-[var(--border-primary)] border-[0.5px] py-2" />
        <Button variant="ghost" size="icon">
          <Columns2 className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}
