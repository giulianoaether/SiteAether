import { BarChart3, TrendingUp, Sparkles, Target } from "lucide-react";

const data = [8, 14, 12, 18, 22, 16, 28, 36, 32, 44, 52, 48, 58, 64, 72, 68, 78, 82];
const dateLabels = ["01 MAI", "07 MAI", "14 MAI", "21 MAI", "28 MAI"];

export function AnalyticsCard() {
  const max = 100;
  const w = 360;
  const h = 160;
  const step = w / (data.length - 1);
  const points = data.map((v, i) => [i * step, h - (v / max) * h] as [number, number]);
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L ${w} ${h} L 0 ${h} Z`;
  const last = points[points.length - 1];

  const stats = [
    { icon: TrendingUp, label: "Crescimento", value: "+28.4%", sub: "vs. período anterior", hue: "#00AAFF" },
    { icon: Sparkles, label: "Insights", value: "142", sub: "novos insights", hue: "#00FFFF" },
    { icon: Target, label: "Acurácia IA", value: "96.7%", sub: "precisão média", hue: "#66FFFF" },
  ];

  return (
    <section className="glass-panel rounded-2xl p-5 h-full flex flex-col animate-rise" style={{ animationDelay: "120ms" }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <BarChart3 className="h-4 w-4 text-[#66FFFF]" strokeWidth={1.5} />
          <h3 className="text-[12px] font-medium text-white tracking-[0.25em] uppercase">Análises Recentes</h3>
        </div>
        <div className="text-[11px] font-medium px-2.5 py-1 rounded-md text-[#00FFFF] border border-[#00FFFF]/40 bg-[#00FFFF]/10">
          +28.4%
        </div>
      </div>

      <div className="relative flex-1 min-h-0">
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-[9px] text-[#BBFFFF]/40 py-1 pr-1">
          <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full pl-7" preserveAspectRatio="none">
          <defs>
            <linearGradient id="aetherArea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#00FFFF" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#0044FF" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#000099" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="aetherLine" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#66FFFF" />
              <stop offset="100%" stopColor="#0044FF" />
            </linearGradient>
            <filter id="glowChart">
              <feGaussianBlur stdDeviation="2.4" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {[0.25, 0.5, 0.75].map((p) => (
            <line key={p} x1="0" x2={w} y1={h * p} y2={h * p} stroke="#00AAFF" strokeOpacity="0.08" strokeDasharray="2 4" />
          ))}
          <path d={areaPath} fill="url(#aetherArea)" />
          <path d={linePath} fill="none" stroke="url(#aetherLine)" strokeWidth="2" filter="url(#glowChart)" strokeLinecap="round" strokeLinejoin="round" />
          {points.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.5" fill="#BBFFFF" opacity={i === points.length - 1 ? 1 : 0.6} />
          ))}
          <circle cx={last[0]} cy={last[1]} r="6" fill="#00FFFF" opacity="0.25" />
        </svg>
      </div>

      <div className="mt-2 flex items-center justify-between text-[10px] text-[#BBFFFF]/45 tracking-widest pl-7">
        {dateLabels.map((d) => <span key={d}>{d}</span>)}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="glass-panel-soft rounded-xl p-3 flex flex-col items-start gap-1">
            <div className="flex items-center gap-2">
              <div
                className="h-7 w-7 rounded-lg flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${s.hue}25, #00004D80)`,
                  boxShadow: `inset 0 0 0 1px ${s.hue}55`,
                }}
              >
                <s.icon className="h-3.5 w-3.5" style={{ color: s.hue }} strokeWidth={1.5} />
              </div>
              <span className="text-[9px] tracking-[0.2em] uppercase text-[#BBFFFF]/60">{s.label}</span>
            </div>
            <div className="text-[18px] text-white font-light leading-none mt-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {s.value}
            </div>
            <div className="text-[9px] text-[#BBFFFF]/45">{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
