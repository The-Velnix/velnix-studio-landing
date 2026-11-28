import { useState } from "react";
import type { CaseStudy } from "@/lib/velnix-data";

export function ProjectMockup({
  project,
  compact = false,
  tone = "light",
}: {
  project: CaseStudy;
  compact?: boolean;
  tone?: "light" | "dark";
}) {
  const isDarkFrame = tone === "dark";

  return (
    <div
      className={`relative overflow-hidden rounded-[14px] border p-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)] ${
        isDarkFrame
          ? "border-[#F3F0E8]/[0.12] bg-[#11211C]"
          : "border-[#242522]/[0.08] bg-[#EAE5D9]"
      }`}
    >
      <div
        className={`overflow-hidden rounded-[8px] border ${
          isDarkFrame
            ? "border-[#F3F0E8]/[0.08] bg-[#172B25]"
            : "border-[#242522]/[0.08] bg-[#FAF8F3]"
        }`}
      >
        {/* Top Bar */}
        <div
          className={`flex h-9 items-center justify-between gap-4 border-b px-4 font-mono text-[12px] ${
            isDarkFrame
              ? "border-[#F3F0E8]/[0.08] bg-[#11211C] text-[#B4B8A3]"
              : "border-[#242522]/[0.08] bg-[#F3F0E8] text-[#52544E]"
          }`}
        >
          <span className="truncate">{project.name}</span>
          <span
            className={`shrink-0 rounded-[4px] px-2 py-0.5 text-[11px] font-medium ${
              project.status === "Ongoing"
                ? "bg-[#C66B45]/[0.15] text-[#C66B45]"
                : "bg-[#172B25]/[0.1] text-[#172B25]"
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Inner Surface */}
        <div className={compact ? "p-4" : "p-5"}>
          {project.mockupType === "restaurant-ai" && <RestaurantPlatformMockup compact={compact} />}
          {project.mockupType === "temple-creatives" && <TempleCreativesMockup compact={compact} />}
          {project.mockupType === "business-discovery" && (
            <BusinessDiscoveryMockup compact={compact} />
          )}
        </div>
      </div>
    </div>
  );
}

function RestaurantPlatformMockup({ compact }: { compact: boolean }) {
  const [kitchenStage, setKitchenStage] = useState<"Preparing" | "Ready" | "Completed">(
    "Preparing",
  );

  return (
    <div className="flex flex-col gap-3 font-sans text-xs text-[#242522]">
      <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3.5">
        <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-2 font-mono text-[11px]">
          <span className="text-[#172B25]">AI Voice Intake &middot; ElevenLabs + MCP</span>
          <span className="rounded-[4px] bg-[#16A34A]/[0.12] px-2 py-0.5 text-[#172B25]">
            Cart synced
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5 text-[12px]">
          <div className="flex items-center justify-between text-[#242522]">
            <span className="font-medium">2x Masala Dosa &middot; Extra chutney</span>
            <span className="font-mono text-[11px] text-[#74766E]">Modified</span>
          </div>
          <div className="flex items-center justify-between text-[#52544E]">
            <span>Kitchen note: Pack sambar separately</span>
            <span className="font-mono text-[11px] text-[#C66B45]">Pickup</span>
          </div>
        </div>
      </div>

      <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#172B25] p-3.5 text-[#F3F0E8]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#C66B45]">Kitchen workflow stage</span>
          <div className="flex gap-1.5">
            {(["Preparing", "Ready", "Completed"] as const).map((stage) => {
              const active = kitchenStage === stage;
              return (
                <button
                  key={stage}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setKitchenStage(stage);
                  }}
                  className={`cursor-pointer rounded-[4px] border px-2 py-0.5 font-mono text-[11px] transition-colors duration-150 ${
                    active
                      ? "border-[#C66B45] bg-[#C66B45] text-[#FAF8F3]"
                      : "border-[#F3F0E8]/[0.14] bg-[#11211C] text-[#B4B8A3] hover:text-[#F3F0E8]"
                  }`}
                >
                  {stage}
                </button>
              );
            })}
          </div>
        </div>

        {!compact && (
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#F3F0E8]/[0.08] pt-3 font-mono text-[11px] text-[#B4B8A3]">
            <div>
              <span className="block text-[#B4B8A3]/70">Live view</span>
              <span className="mt-0.5 block text-[#F3F0E8]">Socket.IO</span>
            </div>
            <div>
              <span className="block text-[#B4B8A3]/70">Loyalty</span>
              <span className="mt-0.5 block text-[#F3F0E8]">Points ledger</span>
            </div>
            <div>
              <span className="block text-[#B4B8A3]/70">Reporting</span>
              <span className="mt-0.5 block text-[#F3F0E8]">Daily CSV</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TempleCreativesMockup({ compact }: { compact: boolean }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="flex flex-col justify-between rounded-[6px] border border-[#242522]/[0.08] bg-[#172B25] p-4 text-[#F3F0E8]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#C66B45]">
            Instagram Post &middot; 4:5
          </span>
          <p className="mt-2 font-display text-lg font-medium leading-snug text-[#F3F0E8]">
            Temple Celebration Announcement
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[#B4B8A3]">
            Festive visual framing designed around the temple&apos;s spiritual identity.
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[#F3F0E8]/[0.1] pt-2.5 font-mono text-[10px] text-[#B4B8A3]">
          <span>Aarti &amp; Darshan</span>
          <span className="text-[#C66B45]">Feed Ready</span>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-4 text-[#242522]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#172B25]">
            Digital Invitation
          </span>
          <p className="mt-2 font-display text-lg font-medium leading-snug text-[#242522]">
            Special Occasion Invite
          </p>
          {!compact && (
            <div className="mt-2.5 space-y-1 font-mono text-[11px] text-[#52544E]">
              <p>Date: Occasion schedule</p>
              <p>Timings: Morning &amp; evening</p>
              <p>Venue: Temple premises</p>
            </div>
          )}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[#242522]/[0.08] pt-2.5 font-mono text-[10px] text-[#74766E]">
          <span>Shareable card</span>
          <span className="text-[#172B25]">Family &amp; community</span>
        </div>
      </div>
    </div>
  );
}

function BusinessDiscoveryMockup({ compact }: { compact: boolean }) {
  return (
    <div className="flex flex-col gap-3 font-sans text-xs text-[#242522]">
      <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3.5">
        <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-2">
          <span className="font-display text-sm font-medium text-[#242522]">
            Supplier Profile &amp; Catalogue
          </span>
          <span className="rounded-[4px] bg-[#172B25] px-2 py-0.5 font-mono text-[10px] text-[#F3F0E8]">
            Web + Expo
          </span>
        </div>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          <div className="rounded-[4px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-2.5">
            <span className="font-mono text-[10px] text-[#74766E]">Product &amp; Service</span>
            <p className="mt-0.5 font-medium text-[#242522]">Verified catalog listings</p>
          </div>
          <div className="rounded-[4px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-2.5">
            <span className="font-mono text-[10px] text-[#74766E]">Updates</span>
            <p className="mt-0.5 font-medium text-[#242522]">Follow pages &amp; posts</p>
          </div>
        </div>
      </div>

      {!compact && (
        <div className="flex items-center justify-between rounded-[6px] border border-[#242522]/[0.08] bg-[#172B25] px-4 py-3 text-[#F3F0E8]">
          <div>
            <p className="font-mono text-[11px] text-[#C66B45]">Buyer–seller messaging</p>
            <p className="mt-0.5 text-[12px] text-[#B4B8A3]">
              Direct enquiries &amp; real-time conversations backed by Fastify + PostgreSQL
            </p>
          </div>
          <span className="ml-3 shrink-0 rounded-[4px] border border-[#F3F0E8]/[0.14] bg-[#11211C] px-2.5 py-1 font-mono text-[10px] text-[#F3F0E8]">
            Shared API
          </span>
        </div>
      )}
    </div>
  );
}
