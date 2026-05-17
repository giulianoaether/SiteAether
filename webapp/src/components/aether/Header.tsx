import { Search, Sparkles } from "lucide-react";

export function AetherHeader() {
  return (
    <header className="flex flex-col items-center pt-2 pb-6 animate-rise">
      <div className="flex items-center gap-6 w-full max-w-3xl">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#00AAFF]/50 to-[#00FFFF]/80" />
        <h1
          className="text-white text-[34px] md:text-[46px] font-light tracking-[0.55em] md:tracking-[0.7em] pl-[0.7em] drop-shadow-[0_0_24px_rgba(0,170,255,0.45)]"
          style={{ fontFamily: "'Space Grotesk', Inter, sans-serif" }}
        >
          AETHER
        </h1>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#00AAFF]/50 to-[#00FFFF]/80" />
      </div>

      <div className="mt-7 w-full max-w-5xl px-4">
        <div className="relative group">
          <div className="absolute -inset-[1px] rounded-full bg-gradient-to-r from-[#00004D] via-[#0044FF] to-[#00FFFF] opacity-70 blur-[2px] group-focus-within:opacity-100 transition-opacity" />
          <div className="relative flex items-center gap-3 h-14 rounded-full bg-[#00010F]/85 backdrop-blur-xl border border-[#00AAFF]/30 px-6 ring-glow">
            <Search className="h-4 w-4 text-[#66FFFF]" strokeWidth={1.5} />
            <input
              className="flex-1 bg-transparent outline-none text-[14px] tracking-wide text-white placeholder:text-[#BBFFFF]/45"
              placeholder="Buscar qualquer coisa..."
            />
            <Sparkles className="h-4 w-4 text-[#00FFFF] drop-shadow-[0_0_8px_#00FFFF]" strokeWidth={1.5} />
          </div>
        </div>
      </div>
    </header>
  );
}
