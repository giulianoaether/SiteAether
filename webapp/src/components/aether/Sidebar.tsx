import { Bell, FilePlus2, FolderOpen, Bot, Share2, BarChart3, Settings, type LucideIcon } from "lucide-react";

type Item = { icon: LucideIcon; label: string; badge?: boolean };

const items: Item[] = [
  { icon: Bell, label: "Notificações", badge: true },
  { icon: FilePlus2, label: "Adicionar Arquivo" },
  { icon: FolderOpen, label: "Ver Pastas" },
  { icon: Bot, label: "Falar com IA" },
  { icon: Share2, label: "Ver Conexões" },
  { icon: BarChart3, label: "Análises" },
  { icon: Settings, label: "Configurações" },
];

export function AetherSidebar() {
  return (
    <aside className="flex flex-col w-[96px] shrink-0 h-full glass-panel rounded-2xl py-4 px-1.5 items-center justify-between">
      {items.map(({ icon: Icon, label, badge }, i) => (
        <button
          key={label}
          className="group w-full flex flex-col items-center gap-1.5 rounded-xl px-1 py-2.5 hover:bg-[#00AAFF]/10 transition-all"
          style={{ animation: `aether-rise 0.5s ${i * 60}ms both` }}
        >
          <span
            className="relative h-10 w-10 rounded-xl flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, rgba(0,68,255,0.15), rgba(0,0,77,0.6))",
              boxShadow: "inset 0 0 0 1px rgba(0,170,255,0.35), 0 0 18px rgba(0,170,255,0.18)",
            }}
          >
            <Icon className="h-[18px] w-[18px] text-[#66FFFF] group-hover:text-[#00FFFF] transition-colors" strokeWidth={1.5} />
            {badge && (
              <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#00FFFF] shadow-[0_0_10px_#00FFFF] animate-pulse-glow" />
            )}
          </span>
          <span className="text-[8px] tracking-[0.16em] text-center leading-tight uppercase text-[#BBFFFF]/75 group-hover:text-white">
            {label}
          </span>
        </button>
      ))}
    </aside>
  );
}
