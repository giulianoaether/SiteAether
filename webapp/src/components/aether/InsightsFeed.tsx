import { Sparkles, Activity, Box, CircleDashed, LineChart, Hexagon, ChevronRight, type LucideIcon } from "lucide-react";

type Insight = { icon: LucideIcon; title: string; desc: string; time: string; hue: string };

const insights: Insight[] = [
  { icon: Sparkles, title: "Resumo Inteligente", desc: "A IA analisou seus dados e gerou um resumo executivo.", time: "5 min atrás", hue: "#66FFFF" },
  { icon: Activity, title: "Tendência de Mercado", desc: "Identificamos uma tendência relevante para seu setor.", time: "32 min atrás", hue: "#00AAFF" },
  { icon: Box, title: "Correlações Detectadas", desc: "Novas correlações encontradas entre seus dados.", time: "1 h atrás", hue: "#0044FF" },
  { icon: CircleDashed, title: "Anomalia Identificada", desc: "Detectamos uma anomalia nos seus dados.", time: "3 h atrás", hue: "#00FFFF" },
  { icon: LineChart, title: "Previsão Atualizada", desc: "Suas previsões foram atualizadas com novos dados.", time: "5 h atrás", hue: "#66FFFF" },
  { icon: Hexagon, title: "Novo Padrão Encontrado", desc: "Um novo padrão foi identificado nos seus dados.", time: "1 dia atrás", hue: "#0066FF" },
];

export function InsightsFeed({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section className="relative glass-panel rounded-2xl p-4 lg:p-5 h-full min-h-0 flex flex-col overflow-hidden animate-rise" style={{ animationDelay: "60ms" }}>
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(0,170,255,0.14), transparent 70%)",
        }}
      />
      {!hideHeader && (
        <div className="relative flex items-center gap-2.5 mb-5 shrink-0">
          <Sparkles className="h-4 w-4 text-[#00FFFF] drop-shadow-[0_0_6px_#00FFFF]" strokeWidth={1.5} />
          <h2 className="text-[12px] font-medium text-white tracking-[0.25em] uppercase">Insights</h2>
        </div>
      )}

      <div className="relative flex-1 min-h-0 overflow-y-auto scrollbar-none flex flex-col gap-3 pr-1">
        {insights.map((it, i) => (
          <article
            key={it.title}
            className="group relative flex items-center gap-4 rounded-xl p-4 glass-panel-soft hover:border-[#00AAFF]/45 transition-all cursor-pointer"
            style={{ animation: `aether-rise 0.55s ${i * 70}ms both` }}
          >
            <div
              className="h-12 w-12 shrink-0 rounded-xl flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${it.hue}25, #00004D90)`,
                boxShadow: `inset 0 0 0 1px ${it.hue}55, 0 0 22px ${it.hue}30`,
              }}
            >
              <it.icon className="h-5 w-5" style={{ color: it.hue, filter: `drop-shadow(0 0 6px ${it.hue})` }} strokeWidth={1.5} />
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="text-[14px] text-white leading-snug">{it.title}</h4>
              <p className="text-[12px] text-[#BBFFFF]/65 mt-0.5 leading-relaxed">{it.desc}</p>
              <p className="text-[10px] text-[#BBFFFF]/40 mt-1">{it.time}</p>
            </div>

            <ChevronRight className="h-4 w-4 text-[#66FFFF]/50 group-hover:text-[#00FFFF] group-hover:translate-x-0.5 transition-all" />
          </article>
        ))}
      </div>
    </section>
  );
}
