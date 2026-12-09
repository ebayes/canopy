import Sidebar from "@/components/SideBar";
import TopBar from "@/components/TopBar";
import SecondaryBar from "@/components/FilterBar";
import styles from "./workspace.module.css";

export default function Home() {
  return (
    <div className={`${styles.workspace} flex h-dvh w-full md:bg-[var(--background-quaternary)] md:p-2`}>
      <aside id="sidebar" aria-label="Workspace sidebar" className={styles.sidebar}>
        <Sidebar />
      </aside>

      <main className={`${styles.main} flex min-w-0 flex-1 flex-col bg-[var(--background-secondary)] border-0 md:border-[var(--border-secondary)] md:border-[0.5px] md:rounded-sm`}>
        <TopBar sidebarToggleClassName={styles.toggle} />
        <div className={`${styles.content} flex min-h-0 flex-1 flex-col`}>
          <SecondaryBar />
          <div className="flex min-h-0 flex-1 flex-col p-2">
            <div className="flex h-full w-full max-w-[340px] flex-col bg-[var(--background-tertiary)] rounded-sm px-[8px] gap-[12px] py-[16px]">
              <div className="flex justify-between">
                <div className="flex flex-col gap-[4px]">
                  <p className="text-[12px] text-[var(--text-secondary)]">
                    Issues
                  </p>
                </div>
              </div>
              <div className="flex w-full flex-1 bg-white" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
