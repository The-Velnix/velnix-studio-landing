import { useState } from "react";
import type { CaseStudy } from "@/lib/velnix-data";

export function ProjectMockup({
  project,
  compact = false,
}: {
  project: CaseStudy;
  compact?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080B12] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
      {/* Subtle Ambient Accent Backlight */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: project.accent }}
      />

      {/* Browser / Console Chrome Header */}
      <div className="flex h-9 items-center justify-between border-b border-white/[0.07] bg-[#101722]/90 px-3.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[9px] tracking-wider text-[#A6B0BD]/65">
          {project.id}.velnix.studio
        </span>
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: project.accent }} />
      </div>

      {/* Mockup Surface */}
      <div className={compact ? "p-4 sm:p-5" : "p-5 sm:p-7"}>
        {project.mockupType === "codedog" && (
          <CodedogMockup accent={project.accent} compact={compact} />
        )}
        {project.mockupType === "veddb" && (
          <VeddbMockup accent={project.accent} compact={compact} />
        )}
        {project.mockupType === "biznest" && (
          <BiznestMockup accent={project.accent} compact={compact} />
        )}
        {project.mockupType === "inboxfm" && (
          <InboxfmMockup accent={project.accent} compact={compact} />
        )}
        {project.mockupType === "doxify" && (
          <DoxifyMockup accent={project.accent} compact={compact} />
        )}
        {project.mockupType === "fakepe" && (
          <FakepeMockup accent={project.accent} compact={compact} />
        )}
      </div>
    </div>
  );
}

function CodedogMockup({ accent, compact }: { accent: string; compact: boolean }) {
  return (
    <div className="flex flex-col gap-3 font-mono text-[11px] text-[#F5F7FA]">
      <div className="rounded-xl border border-white/[0.08] bg-[#101722]/85 p-3.5">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2 text-[10px] text-[#A6B0BD]">
          <span>pull_request_review.diff</span>
          <span className="flex items-center gap-1.5" style={{ color: accent }}>
            <span
              className="h-1.5 w-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: accent }}
            />
            Security Pass
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5 text-[10px] sm:text-[11px]">
          <div className="text-[#A6B0BD]/55">{"@@ -42,8 +42,8 @@ function handleInput(req)"}</div>
          <div className="border-l-2 border-rose-500 bg-rose-950/35 px-2.5 py-1 text-rose-300">
            {"- const q = `SELECT * FROM users WHERE id = ${req.body.id}`;"}
          </div>
          <div className="border-l-2 border-[#00FFC6] bg-[#00FFC6]/10 px-2.5 py-1 text-[#00FFC6]">
            {"+ const q = `SELECT * FROM users WHERE id = $1`;"}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#46D1BF]">
            CodeDog PR Review Comment
          </p>
          <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#A6B0BD]">
            Identified unparameterized SQL interpolation in request handler. Refactored query to
            bound parameter syntax to prevent injection without breaking caller contracts.
          </p>
        </div>
      )}
    </div>
  );
}

function VeddbMockup({ accent, compact }: { accent: string; compact: boolean }) {
  return (
    <div className="flex flex-col gap-3 font-mono text-[11px]">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/[0.08] bg-[#101722]/90 p-3">
          <span className="block text-[9px] uppercase tracking-[0.16em] text-[#A6B0BD]">
            Cache Visibility
          </span>
          <span className="mt-1 block font-display text-lg font-semibold" style={{ color: accent }}>
            Live Stream
          </span>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#101722]/90 p-3">
          <span className="block text-[9px] uppercase tracking-[0.16em] text-[#A6B0BD]">
            Transport
          </span>
          <span className="mt-1 block font-display text-lg font-semibold text-[#F5F7FA]">
            gRPC + WS
          </span>
        </div>
      </div>

      <div className="space-y-1.5 rounded-xl border border-white/[0.07] bg-[#0C111B] p-3.5 text-[10px]">
        <div className="text-[#A6B0BD]/50">$ veddb-cli --monitor</div>
        <div className="text-[#A6B0BD]">[INFO] Connected to ws://localhost:4040/stats</div>
        <div className="text-[#F5F7FA]/85">[CMD] SET session:usr_98 &rarr; OK</div>
        <div style={{ color: accent }}>[CACHE] GET session:usr_98 &rarr; HIT</div>
        {!compact && (
          <div className="text-[#A6B0BD]/80">[EBPF] Heap snapshot &rarr; balanced distribution</div>
        )}
      </div>
    </div>
  );
}

function BiznestMockup({ accent, compact }: { accent: string; compact: boolean }) {
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-[300px] rounded-2xl border border-white/15 bg-[#101722] p-4 font-sans text-xs shadow-xl">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
          <span className="font-display font-semibold text-[#F5F7FA]">BizNest Workspace</span>
          <span className="flex items-center gap-1.5 font-mono text-[9px] text-[#46D1BF]">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
            Synced
          </span>
        </div>

        <div className="mt-3 space-y-2.5">
          <div className="rounded-xl border border-white/[0.07] bg-[#080B12]/90 p-3">
            <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#46D1BF]">
              Invoice Reconciled
            </span>
            <div className="mt-1 flex items-center justify-between">
              <span className="font-medium text-[#F5F7FA]">#INV-8890</span>
              <span className="font-mono font-semibold text-[#00FFC6]">&#8377;18,500</span>
            </div>
          </div>

          {!compact && (
            <div className="rounded-xl border border-white/[0.07] bg-[#080B12]/90 p-3">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#359CBB]">
                Client Schedule
              </span>
              <p className="mt-1 font-medium text-[#F5F7FA]">Team &amp; Client Booking</p>
              <p className="mt-0.5 text-[10px] text-[#A6B0BD]">
                Automated reminder scheduled via Firebase
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InboxfmMockup({ accent, compact }: { accent: string; compact: boolean }) {
  return (
    <div className="flex flex-col gap-2.5 font-sans text-xs">
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-2 text-[10px] text-[#A6B0BD]">
        <span className="font-semibold text-[#F5F7FA]">InboxFM Priority Layer</span>
        <span className="rounded-md border border-white/10 bg-[#101722] px-2 py-0.5 font-mono text-[9px] text-[#46D1BF]">
          Local Embeddings
        </span>
      </div>

      <div
        className="rounded-xl border border-white/[0.08] bg-[#101722]/90 p-3.5"
        style={{ borderLeft: `2px solid ${accent}` }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-[#F5F7FA]">Product Design Sync</span>
          <span className="font-mono text-[9px] font-semibold text-[#00FFC6]">ACTION NEEDED</span>
        </div>
        <p className="mt-1 text-[11px] text-[#A6B0BD]">
          Approve final navigation tokens and case study layout specs.
        </p>
      </div>

      {!compact && (
        <div className="rounded-xl border border-white/[0.06] bg-[#0C111B] p-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#A6B0BD]/70">
            AI Thread Summary
          </span>
          <p className="mt-1 text-[11px] leading-relaxed text-[#A6B0BD]">
            Local Transformers.js classifier prioritized this thread based on direct action items
            and unresolved review questions.
          </p>
        </div>
      )}
    </div>
  );
}

function DoxifyMockup({ accent, compact }: { accent: string; compact: boolean }) {
  return (
    <div className="flex flex-col gap-3 font-mono text-[11px]">
      <div className="space-y-2 rounded-xl border border-white/[0.08] bg-[#101722]/85 p-3.5">
        <div className="flex items-center justify-between text-[9px] text-[#A6B0BD]">
          <span>Wiki Freshness Monitor</span>
          <span className="text-amber-300">Stale Doc Flagged</span>
        </div>
        <div className="space-y-1 text-[10px]">
          <div className="text-[#A6B0BD]">Diffing repo commits against /docs...</div>
          <div className="text-rose-300">Outdated: database_setup.md vs compose.yml</div>
        </div>
      </div>

      {!compact && (
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5 font-sans">
          <div className="flex items-center gap-2">
            <span
              className="flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold text-[#080B12]"
              style={{ backgroundColor: accent }}
            >
              DX
            </span>
            <span className="text-xs font-semibold text-[#F5F7FA]">Slack QA Bot Response</span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-[#A6B0BD]">
            Cited from <code className="rounded bg-white/10 px-1 text-[#00FFC6]">compose.yml</code>:
            Postgres maps to port 5439 on main branch;{" "}
            <code className="text-[#F5F7FA]">database_setup.md</code> needs update.
          </p>
        </div>
      )}
    </div>
  );
}

function FakepeMockup({ accent, compact }: { accent: string; compact: boolean }) {
  const [statusMode, setStatusMode] = useState<"200" | "402" | "504">("402");

  const statusMeta = {
    "200": {
      label: "200 OK",
      code: "approved",
      msg: "Payment authorized cleanly via test gateway",
      colorClass: "text-[#00FFC6]",
    },
    "402": {
      label: "402 Declined",
      code: "card_declined",
      msg: "Simulated insufficient funds decline (Retry 1/3)",
      colorClass: "text-rose-400",
    },
    "504": {
      label: "504 Timeout",
      code: "gateway_timeout",
      msg: "Simulated upstream bank latency timeout",
      colorClass: "text-amber-300",
    },
  }[statusMode];

  return (
    <div className="flex flex-col gap-3 font-mono text-[11px]">
      <div className="rounded-xl border border-white/[0.08] bg-[#101722]/90 p-3.5">
        <p className="text-[9px] uppercase tracking-[0.18em] text-[#A6B0BD]">
          Simulate HTTP Header State
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {(["200", "402", "504"] as const).map((code) => {
            const active = statusMode === code;
            return (
              <button
                key={code}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setStatusMode(code);
                }}
                className={`rounded-lg border px-2.5 py-1 text-[10px] font-semibold transition-all cursor-pointer ${
                  active
                    ? "border-[#00FFC6]/60 bg-[#00FFC6]/15 text-[#00FFC6]"
                    : "border-white/10 bg-[#080B12] text-[#A6B0BD] hover:border-white/25 hover:text-[#F5F7FA]"
                }`}
              >
                {code === "200"
                  ? "200 OK"
                  : code === "402"
                    ? "402 Payment Declined"
                    : "504 Timeout"}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5 rounded-xl border border-white/[0.07] bg-[#0C111B] p-3.5 text-[10px]">
        <div className="flex items-center justify-between text-[#A6B0BD]/60">
          <span>INCOMING WEBHOOK TRACE</span>
          <span style={{ color: accent }}>Header Mode</span>
        </div>
        <div className={statusMeta.colorClass}>
          [POST] /v1/charge_webhook &rarr; {statusMeta.label}
        </div>
        {!compact && (
          <div className="text-[#A6B0BD]">
            &#123; &quot;status&quot;: &quot;{statusMeta.code}&quot;, &quot;note&quot;: &quot;
            {statusMeta.msg}&quot; &#125;
          </div>
        )}
      </div>
    </div>
  );
}
