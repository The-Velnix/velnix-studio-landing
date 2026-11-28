import { useState } from "react";
import { Check } from "lucide-react";

type WorkbenchTab = "restaurant-ai" | "temple-creatives" | "business-discovery";

const TABS: Array<{ id: WorkbenchTab; label: string; badge: string }> = [
  { id: "restaurant-ai", label: "AI Restaurant Platform", badge: "AI Voice · Operations" },
  { id: "temple-creatives", label: "Temple Creatives", badge: "Social Media · Invitations" },
  { id: "business-discovery", label: "Business Discovery", badge: "Ongoing · Web & Mobile" },
];

export function HeroVisual() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("restaurant-ai");
  const [orderStatus, setOrderStatus] = useState<"Preparing" | "Ready" | "Completed">("Preparing");

  const currentTab = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <div className="w-full rounded-[18px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
      <div className="overflow-hidden rounded-[10px] border border-[#242522]/[0.08] bg-[#F3F0E8]">
        {/* Top Workbench Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242522]/[0.08] bg-[#FAF8F3] px-4 py-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer rounded-[6px] px-3 py-1.5 text-[13px] transition-colors duration-150 ${
                    active
                      ? "bg-[#242522] font-medium text-[#FAF8F3]"
                      : "text-[#52544E] hover:bg-[#EAE5D9] hover:text-[#242522]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 font-mono text-[12px] text-[#74766E]">
            <span className="h-2 w-2 rounded-full bg-[#C66B45]" />
            <span>{currentTab.badge}</span>
          </div>
        </div>

        {/* Workspace Canvas */}
        <div className="p-4 sm:p-6">
          {activeTab === "restaurant-ai" && (
            <RestaurantWorkbench orderStatus={orderStatus} onSelectStatus={setOrderStatus} />
          )}
          {activeTab === "temple-creatives" && <TempleCreativesWorkbench />}
          {activeTab === "business-discovery" && <BusinessDiscoveryWorkbench />}
        </div>
      </div>
    </div>
  );
}

function RestaurantWorkbench({
  orderStatus,
  onSelectStatus,
}: {
  orderStatus: "Preparing" | "Ready" | "Completed";
  onSelectStatus: (status: "Preparing" | "Ready" | "Completed") => void;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-[8px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#242522]/[0.08] pb-3">
          <div>
            <p className="font-mono text-[12px] text-[#74766E]">
              ElevenLabs voice agent &middot; MCP cart
            </p>
            <p className="mt-0.5 font-display text-lg font-medium text-[#242522]">
              Phone order captured &amp; synced to kitchen
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#16A34A]/[0.1] px-2.5 py-1 font-mono text-[12px] text-[#172B25]">
            <Check strokeWidth={1.5} className="h-3.5 w-3.5 text-[#16A34A]" />
            {orderStatus}
          </span>
        </div>

        <div className="mt-3.5 grid gap-3 sm:grid-cols-2 text-xs">
          <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3">
            <span className="font-mono text-[11px] text-[#74766E]">Order customisations</span>
            <p className="mt-1 font-medium text-[#242522]">
              Modifiers, quantities &amp; kitchen notes
            </p>
          </div>
          <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3">
            <span className="font-mono text-[11px] text-[#74766E]">Live kitchen control</span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {(["Preparing", "Ready", "Completed"] as const).map((status) => {
                const active = orderStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => onSelectStatus(status)}
                    className={`cursor-pointer rounded-[4px] border px-2 py-0.5 font-mono text-[11px] transition-colors duration-150 ${
                      active
                        ? "border-[#172B25] bg-[#172B25] text-[#F3F0E8]"
                        : "border-[#242522]/[0.12] bg-[#FAF8F3] text-[#52544E] hover:border-[#C66B45]"
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-[8px] border border-[#242522]/[0.08] bg-[#172B25] p-4 text-[#F3F0E8]">
        <div>
          <p className="font-mono text-[12px] text-[#C66B45]">Connected operations</p>
          <p className="mt-2 text-sm leading-6 text-[#F3F0E8]/90">
            Voice ordering, live Socket.IO order boards, menu availability, loyalty points, and
            daily sales reporting run on one NestJS + PostgreSQL backend.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F3F0E8]/[0.08] pt-3">
          {["Next.js", "NestJS", "ElevenLabs", "MCP", "Socket.IO", "Redis"].map((t) => (
            <span
              key={t}
              className="rounded-[4px] border border-[#F3F0E8]/[0.12] bg-[#11211C] px-2 py-0.5 font-mono text-[11px] text-[#B4B8A3]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function TempleCreativesWorkbench() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-[8px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-4">
        <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-3">
          <div>
            <p className="font-mono text-[12px] text-[#74766E]">Social &amp; event creatives</p>
            <p className="mt-0.5 font-display text-lg font-medium text-[#242522]">
              Instagram posts &amp; digital invitations
            </p>
          </div>
          <span className="rounded-[6px] bg-[#172B25] px-2.5 py-1 font-mono text-[11px] text-[#F3F0E8]">
            Completed
          </span>
        </div>

        <div className="mt-3.5 grid gap-3 sm:grid-cols-2 text-xs">
          <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3">
            <span className="font-mono text-[11px] text-[#C66B45]">Instagram feed</span>
            <p className="mt-1 font-medium text-[#242522]">
              Celebration &amp; festival announcements
            </p>
          </div>
          <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3">
            <span className="font-mono text-[11px] text-[#172B25]">Devotee invites</span>
            <p className="mt-1 font-medium text-[#242522]">
              Clear visit dates, timings &amp; venue details
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-[8px] border border-[#242522]/[0.08] bg-[#172B25] p-4 text-[#F3F0E8]">
        <div>
          <p className="font-mono text-[12px] text-[#C66B45]">Visual direction</p>
          <p className="mt-2 text-sm leading-6 text-[#F3F0E8]/90">
            Designed to present special religious occasions clearly while respecting the
            temple&apos;s spiritual identity and making invitations easy to share.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F3F0E8]/[0.08] pt-3">
          {["Instagram Posts", "Digital Invitations", "Event Creatives"].map((t) => (
            <span
              key={t}
              className="rounded-[4px] border border-[#F3F0E8]/[0.12] bg-[#11211C] px-2 py-0.5 font-mono text-[11px] text-[#B4B8A3]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function BusinessDiscoveryWorkbench() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-[8px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-4">
        <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-3">
          <div>
            <p className="font-mono text-[12px] text-[#74766E]">B2B &amp; local business</p>
            <p className="mt-0.5 font-display text-lg font-medium text-[#242522]">
              Profiles, listings &amp; direct enquiries
            </p>
          </div>
          <span className="rounded-[6px] bg-[#C66B45]/[0.15] px-2.5 py-1 font-mono text-[11px] font-medium text-[#C66B45]">
            Ongoing
          </span>
        </div>

        <div className="mt-3.5 grid gap-3 sm:grid-cols-2 text-xs">
          <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3">
            <span className="font-mono text-[11px] text-[#74766E]">Discovery &amp; follow</span>
            <p className="mt-1 font-medium text-[#242522]">
              Browse offerings, search &amp; business updates
            </p>
          </div>
          <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3">
            <span className="font-mono text-[11px] text-[#74766E]">Buyer communication</span>
            <p className="mt-1 font-medium text-[#242522]">
              Enquiries &amp; direct seller messaging
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-[8px] border border-[#242522]/[0.08] bg-[#172B25] p-4 text-[#F3F0E8]">
        <div>
          <p className="font-mono text-[12px] text-[#C66B45]">Shared web &amp; mobile core</p>
          <p className="mt-2 text-sm leading-6 text-[#F3F0E8]/90">
            In active staged development across Next.js web and React Native (Expo) mobile apps,
            powered by a Fastify, TypeScript, PostgreSQL, and Prisma backend.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F3F0E8]/[0.08] pt-3">
          {["Next.js", "React Native (Expo)", "Fastify", "PostgreSQL", "Prisma"].map((t) => (
            <span
              key={t}
              className="rounded-[4px] border border-[#F3F0E8]/[0.12] bg-[#11211C] px-2 py-0.5 font-mono text-[11px] text-[#B4B8A3]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
