import { useState } from "react";
import { Settings, Bell, Home, Share2, Plus, FolderOpen, Bot } from "lucide-react";
import { InsightsFeed } from "./InsightsFeed";
import { RecentFiles } from "./RecentFiles";
import { AnalyticsCard } from "./AnalyticsCard";

type Tab = "feed" | "files" | "analytics";

const tabs: { id: Tab; label: string }[] = [
  { id: "feed", label: "Feed" },
  { id: "files", label: "Arq. Rec." },
  { id: "analytics", label: "Análises" },
];

export function MobileShell() {
  const [active, setActive] = useState<Tab>("feed");

  return (
    <div className="lg:hidden h-screen overflow-hidden flex flex-col text-white">
      {/* Header */}
      <header className="shrink-0 px-4 pt-4 pb-3">
        <div className="flex items-center justify-between">
          <button
            aria-label="Configurações"
            className="h-11 w-11 rounded-xl glass-panel-soft flex items-center justify-center"
          >
            <Settings className="h-[18px] w-[18px] text-[#66FFFF]" strokeWidth={1.5} />
          </button>

          <h1
            className="text-white text-[22px] font-light tracking-[0.55em] pl-[0.55em] drop-shadow-[0_0_18px_rgba(0,170,255,0.45)]"
            style={{ fontFamily: "'Space Grotesk', Inter, sans-serif" }}
          >
            AETHER
          </h1>

          <button
            aria-label="Notificações"
            className="relative h-11 w-11 rounded-xl glass-panel-soft flex items-center justify-center"
          >
            <Bell className="h-[18px] w-[18px] text-[#66FFFF]" strokeWidth={1.5} />
            <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-[#00FFFF] shadow-[0_0_10px_#00FFFF] animate-pulse-glow" />
          </button>
        </div>

        <div className="mt-3 h-px w-full bg-gradient-to-r from-transparent via-[#00AAFF]/60 to-transparent" />
      </header>

      {/* Tabs */}
      <nav className="shrink-0 px-2 border-b border-[#00AAFF]/15">
        <div className="flex">
          {tabs.map((t) => {
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`flex-1 py-3 text-[11px] tracking-[0.25em] uppercase transition-colors ${
                  isActive ? "text-white" : "text-[#BBFFFF]/55"
                }`}
              >
                {t.label}
                <div className="mt-2 mx-auto h-[2px] w-10 rounded-full transition-all"
                  style={{
                    background: isActive
                      ? "linear-gradient(90deg, #0044FF, #00FFFF)"
                      : "transparent",
                    boxShadow: isActive ? "0 0 10px #00FFFF" : "none",
                  }}
                />
              </button>
            );
          })}
        </div>
      </nav>

      {/* Content */}
      <main className="flex-1 min-h-0 overflow-y-auto scrollbar-none px-3 pt-3 pb-28">
        {active === "feed" && <InsightsFeed hideHeader />}
        {active === "files" && <RecentFiles dense />}
        {active === "analytics" && <AnalyticsCard />}
      </main>

      {/* Bottom nav */}
      <nav
        className="fixed bottom-0 inset-x-0 z-30 glass-panel rounded-t-2xl"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="grid grid-cols-5 items-center h-[68px] px-2">
          <BottomItem icon={Home} active />
          <BottomItem icon={Share2} />
          <div className="flex items-center justify-center">
            <button
              aria-label="Adicionar"
              className="h-12 w-12 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, rgba(0,68,255,0.25), rgba(0,0,77,0.6))",
                boxShadow: "inset 0 0 0 1px rgba(0,255,255,0.55), 0 0 22px rgba(0,170,255,0.5)",
              }}
            >
              <Plus className="h-5 w-5 text-[#00FFFF]" strokeWidth={1.5} />
            </button>
          </div>
          <BottomItem icon={FolderOpen} />
          <BottomItem icon={Bot} />
        </div>
      </nav>
    </div>
  );
}

function BottomItem({ icon: Icon, active = false }: { icon: typeof Home; active?: boolean }) {
  return (
    <button className="flex flex-col items-center justify-center gap-1.5 h-full">
      <Icon
        className={`h-[22px] w-[22px] ${active ? "text-[#00FFFF]" : "text-[#66FFFF]/75"}`}
        strokeWidth={1.5}
        style={active ? { filter: "drop-shadow(0 0 8px #00FFFF)" } : undefined}
      />
      {active && (
        <span className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0044FF] to-[#00FFFF] shadow-[0_0_8px_#00FFFF]" />
      )}
    </button>
  );
}
