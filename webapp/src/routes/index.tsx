import { createFileRoute } from "@tanstack/react-router";
import { AetherSidebar } from "@/components/aether/Sidebar";
import { AetherHeader } from "@/components/aether/Header";
import { RecentFiles } from "@/components/aether/RecentFiles";
import { AnalyticsCard } from "@/components/aether/AnalyticsCard";
import { InsightsFeed } from "@/components/aether/InsightsFeed";
import { MobileShell } from "@/components/aether/MobileShell";

export const Route = createFileRoute("/")({
  component: AetherDashboard,
});

function AetherDashboard() {
  return (
    <div className="relative h-screen text-white overflow-hidden">
      {/* ambient grid */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,170,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,170,255,0.6) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      {/* Mobile layout */}
      <MobileShell />

      {/* Desktop layout */}
      <div className="relative mx-auto max-w-[1480px] h-full px-3 md:px-4 pt-3 pb-3 hidden lg:block">
        <div className="flex gap-4 h-full">
          <main className="flex-1 min-w-0 flex flex-col h-full">
            <div className="shrink-0">
              <AetherHeader />
            </div>

            <div className="flex-1 min-h-0 grid grid-cols-12 gap-4">
              {/* LEFT */}
              <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 h-full min-h-0">
                <div className="shrink-0">
                  <RecentFiles />
                </div>
                <div className="flex-1 min-h-0">
                  <AnalyticsCard />
                </div>
              </div>

              {/* CENTER */}
              <div className="col-span-12 lg:col-span-7 h-full min-h-0">
                <InsightsFeed />
              </div>
            </div>
          </main>

          {/* Right sidebar */}
          <AetherSidebar />
        </div>
      </div>
    </div>
  );
}
