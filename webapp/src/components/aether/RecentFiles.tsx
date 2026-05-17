import { FolderOpen, FileText } from "lucide-react";

const files = [
  { name: "Relatório Financeiro.pdf", size: "2.4 MB", ext: "PDF", hue: "#3B82F6" },
  { name: "Plano de Negócios.docx", size: "1.8 MB", ext: "DOCX", hue: "#0066FF" },
  { name: "Análise de Mercado.xlsx", size: "1.2 MB", ext: "XLSX", hue: "#00FFCC" },
  { name: "Apresentação do Projeto.pptx", size: "3.6 MB", ext: "PPTX", hue: "#00AAFF" },
];

export function RecentFiles({ dense = false }: { dense?: boolean }) {
  return (
    <section className="glass-panel rounded-2xl p-4 lg:p-5 animate-rise">
      {!dense && (
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <FolderOpen className="h-4 w-4 text-[#66FFFF]" strokeWidth={1.5} />
            <h3 className="text-[12px] font-medium text-white tracking-[0.25em] uppercase">Arquivos Recentes</h3>
          </div>
          <button className="text-[11px] text-[#BBFFFF]/70 hover:text-[#00FFFF] transition-colors border border-[#00AAFF]/30 rounded-md px-2.5 py-1">
            Ver todos
          </button>
        </div>
      )}

      <div className={dense ? "grid grid-cols-2 gap-3" : "grid grid-cols-4 gap-3"}>
        {files.map((f, i) => (
          <div
            key={f.name}
            className="group relative flex flex-col rounded-xl p-3 glass-panel-soft hover:border-[#00AAFF]/45 transition-all cursor-pointer"
            style={{ animation: `aether-rise 0.5s ${i * 80}ms both` }}
          >
            <div
              className="h-16 rounded-lg flex items-center justify-center mb-3"
              style={{
                background: `linear-gradient(160deg, ${f.hue}22, #00004D80)`,
                boxShadow: `inset 0 0 0 1px ${f.hue}55, 0 0 22px ${f.hue}25`,
              }}
            >
              <FileText className="h-7 w-7" style={{ color: f.hue, filter: `drop-shadow(0 0 6px ${f.hue})` }} strokeWidth={1.4} />
            </div>
            <div className="text-[11px] text-white leading-tight line-clamp-2 min-h-[28px]">{f.name}</div>
            <div className="text-[10px] text-[#BBFFFF]/50 mt-2 tracking-wide">{f.size} · {f.ext}</div>
          </div>
        ))}
      </div>

      {!dense && (
        <div className="mt-4 h-[2px] rounded-full bg-[#00AAFF]/10 overflow-hidden">
          <div className="h-full w-1/3 bg-gradient-to-r from-[#0044FF] to-[#00FFFF]" />
        </div>
      )}
    </section>
  );
}
