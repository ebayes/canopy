import { Button } from "@/components/ui/button";
import { ChevronDown, Search, Edit, Inbox, DockIcon } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="flex w-[215px] flex-col gap-3 p-2">
      <div id="top-bar" className="flex justify-between px-1.5">
        <div className="flex items-center">
          <div className="bg-[var(--core-blue)] text-white rounded-sm px-0.5 py-0.5 text-xs">
            GP
          </div>
          <Button variant="ghost" size="md" className="text-[var(--text-primary)] font-semibold">
            gpinc
            <ChevronDown className="size-3.5" />
          </Button>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon">
            <Search className="size-4" />
          </Button>
          <Button size="icon">
            <Edit className="size-4" />
          </Button>
        </div>
      </div>
      <div id="menu-items" className="flex flex-col gap-1">
        <Button variant="menu" size="md" className="justify-start">
          <Inbox className="size-4 mr-2" />
          Inbox
        </Button>
        <Button variant="ghost" size="md" className="justify-start hover:bg-[#E7E7E7]">
          <DockIcon className="size-3.5 mr-2" />
          My issues
        </Button>
      </div>
    </div>
  );
}
