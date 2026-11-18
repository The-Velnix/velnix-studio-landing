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
          className={`flex h-9 items-center justify-between border-b px-4 font-mono text-[12px] ${
            isDarkFrame
              ? "border-[#F3F0E8]/[0.08] bg-[#11211C] text-[#B4B8A3]"
              : "border-[#242522]/[0.08] bg-[#F3F0E8] text-[#52544E]"
          }`}
        >
          <span>Specimen &middot; {project.name}</span>
          <span>{project.id}.velnix.studio</span>
        </div>

        {/* Inner Surface */}
        <div className={compact ? "p-4" : "p-5"}>
          {project.mockupType === "codedog" && <CodedogMockup compact={compact} />}
          {project.mockupType === "veddb" && <VeddbMockup compact={compact} />}
          {project.mockupType === "biznest" && <BiznestMockup compact={compact} />}
          {project.mockupType === "inboxfm" && <InboxfmMockup compact={compact} />}
          {project.mockupType === "doxify" && <DoxifyMockup compact={compact} />}
          {project.mockupType === "fakepe" && <FakepeMockup compact={compact} />}
        </div>
      </div>
    </div>
  );
}

function CodedogMockup({ compact }: { compact: boolean }) {
  return (
    <div className="flex flex-col gap-3 font-mono text-[12px] text-[#242522]">
      <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-4">
        <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-2 text-[#52544E]">
          <span>pull_request_review.diff</span>
          <span className="font-medium text-[#16A34A]">Security pass</span>
        </div>
        <div className="mt-3 space-y-1.5 text-[11px] tabular-nums">
          <div className="text-[#74766E]">{"@@ -42,8 +42,8 @@ function handleInput(req)"}</div>
          <div className="rounded-[4px] border-l-2 border-[#DC2626] bg-[#DC2626]/[0.08] px-2.5 py-1.5 text-[#242522]">
            {"- const q = `SELECT * FROM users WHERE id = ${req.body.id}`;"}
          </div>
          <div className="rounded-[4px] border-l-2 border-[#16A34A] bg-[#16A34A]/[0.08] px-2.5 py-1.5 text-[#172B25]">
            {"+ const q = `SELECT * FROM users WHERE id = $1`;"}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#172B25] p-4 text-[#F3F0E8]">
          <p className="font-mono text-[12px] text-[#C66B45]">CodeDog PR review comment</p>
          <p className="mt-1.5 font-sans text-xs leading-6 text-[#B4B8A3]">
            Identified unparameterized SQL interpolation in request handler. Refactored query to
            bound parameter syntax to prevent injection without breaking caller contracts.
          </p>
        </div>
      )}
    </div>
  );
}

function VeddbMockup({ compact }: { compact: boolean }) {
  return (
    <div className="flex flex-col gap-3 font-mono text-[12px]">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-3">
          <span className="block text-[11px] text-[#74766E]">Cache visibility</span>
          <span className="mt-1 block font-display text-lg font-medium text-[#172B25]">
            Live stream
          </span>
        </div>
        <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-3">
          <span className="block text-[11px] text-[#74766E]">Transport</span>
          <span className="mt-1 block font-display text-lg font-medium text-[#C66B45]">
            gRPC + WS
          </span>
        </div>
      </div>

      <div className="space-y-1.5 rounded-[6px] border border-[#242522]/[0.12] bg-[#242522] p-4 text-[11px] tabular-nums text-[#F3F0E8]">
        <div className="text-[#B4B8A3]/75">$ veddb-cli --monitor</div>
        <div className="text-[#B4B8A3]">[info] Connected to ws://localhost:4040/stats</div>
        <div className="text-[#F3F0E8]">[cmd] SET session:usr_98 &rarr; OK</div>
        <div className="text-[#4CC38A]">[cache] GET session:usr_98 &rarr; HIT</div>
        {!compact && (
          <div className="text-[#B4B8A3]">[ebpf] Heap snapshot &rarr; balanced distribution</div>
        )}
      </div>
    </div>
  );
}

function BiznestMockup({ compact }: { compact: boolean }) {
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-[310px] rounded-[8px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-4 font-sans text-xs">
        <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-2.5">
          <span className="font-display font-medium text-[#242522]">BizNest workspace</span>
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-[#172B25]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
            Synced
          </span>
        </div>

        <div className="mt-3 space-y-2.5">
          <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3">
            <span className="font-mono text-[11px] text-[#74766E]">Invoice reconciled</span>
            <div className="mt-1 flex items-center justify-between tabular-nums">
              <span className="font-medium text-[#242522]">#INV-8890</span>
              <span className="font-mono font-medium text-[#172B25]">&#8377;18,500</span>
            </div>
          </div>

          {!compact && (
            <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#172B25] p-3 text-[#F3F0E8]">
              <span className="font-mono text-[11px] text-[#C66B45]">Client schedule</span>
              <p className="mt-1 font-medium text-[#F3F0E8]">Team &amp; client booking</p>
              <p className="mt-0.5 text-[11px] text-[#B4B8A3]">
                Automated reminder scheduled via Firebase
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InboxfmMockup({ compact }: { compact: boolean }) {
  return (
    <div className="flex flex-col gap-2.5 font-sans text-xs">
      <div className="flex items-center justify-between border-b border-[#242522]/[0.08] bg-[#FAF8F3] px-3.5 py-2.5 text-[11px] text-[#52544E]">
        <span className="font-medium text-[#242522]">InboxFM priority layer</span>
        <span className="rounded-[4px] border border-[#242522]/[0.08] bg-[#EAE5D9] px-2 py-0.5 font-mono text-[11px] text-[#172B25]">
          Local embeddings
        </span>
      </div>

      <div className="rounded-[6px] border border-[#242522]/[0.08] border-l-4 border-l-[#C66B45] bg-[#FAF8F3] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium text-[#242522]">Product design sync</span>
          <span className="font-mono text-[11px] font-medium text-[#C66B45]">Action needed</span>
        </div>
        <p className="mt-1 text-[12px] text-[#52544E]">
          Approve final navigation tokens and case study layout specs.
        </p>
      </div>

      {!compact && (
        <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3.5">
          <span className="font-mono text-[11px] text-[#172B25]">AI thread summary</span>
          <p className="mt-1 text-[12px] leading-relaxed text-[#52544E]">
            Local Transformers.js classifier prioritized this thread based on direct action items
            and unresolved review questions.
          </p>
        </div>
      )}
    </div>
  );
}

function DoxifyMockup({ compact }: { compact: boolean }) {
  return (
    <div className="flex flex-col gap-3 font-mono text-[12px]">
      <div className="space-y-2 rounded-[6px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-3.5">
        <div className="flex items-center justify-between text-[11px] text-[#52544E]">
          <span>Wiki freshness monitor</span>
          <span className="font-medium text-[#C66B45]">Stale doc flagged</span>
        </div>
        <div className="space-y-1 text-[11px]">
          <div className="text-[#52544E]">Diffing repo commits against /docs...</div>
          <div className="text-[#242522]">Outdated: database_setup.md vs compose.yml</div>
        </div>
      </div>

      {!compact && (
        <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#172B25] p-4 font-sans text-[#F3F0E8]">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-[4px] bg-[#C66B45] font-mono text-[10px] font-medium text-[#FAF8F3]">
              DX
            </span>
            <span className="text-xs font-medium text-[#F3F0E8]">Slack QA bot response</span>
          </div>
          <p className="mt-2 font-sans text-[12px] leading-relaxed text-[#B4B8A3]">
            Cited from{" "}
            <code className="rounded-[4px] bg-[#11211C] px-1 text-[#C66B45]">compose.yml</code>:
            Postgres maps to port <span className="tabular-nums">5439</span> on main branch;{" "}
            <code className="text-[#F3F0E8]">database_setup.md</code> needs update.
          </p>
        </div>
      )}
    </div>
  );
}

function FakepeMockup({ compact }: { compact: boolean }) {
  const [statusMode, setStatusMode] = useState<"200" | "402" | "504">("402");

  const statusMeta = {
    "200": {
      label: "200 OK",
      code: "approved",
      msg: "Payment authorized cleanly via test gateway",
      colorClass: "text-[#4CC38A]",
    },
    "402": {
      label: "402 Declined",
      code: "card_declined",
      msg: "Simulated insufficient funds decline (Retry 1/3)",
      colorClass: "text-[#C66B45]",
    },
    "504": {
      label: "504 Timeout",
      code: "gateway_timeout",
      msg: "Simulated upstream bank latency timeout",
      colorClass: "text-[#F3F0E8]",
    },
  }[statusMode];

  return (
    <div className="flex flex-col gap-3 font-mono text-[12px]">
      <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-3.5">
        <p className="text-[11px] text-[#74766E]">Simulate HTTP header state</p>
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
                className={`cursor-pointer rounded-[6px] border px-2.5 py-1 text-[11px] font-medium tabular-nums transition-colors duration-150 ${
                  active
                    ? "border-[#172B25] bg-[#172B25] text-[#F3F0E8]"
                    : "border-[#242522]/[0.12] bg-[#F3F0E8] text-[#52544E] hover:border-[#C66B45] hover:text-[#242522]"
                }`}
              >
                {code === "200"
                  ? "200 OK"
                  : code === "402"
                    ? "402 Payment declined"
                    : "504 Timeout"}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5 rounded-[6px] border border-[#242522]/[0.12] bg-[#242522] p-3.5 text-[11px] tabular-nums">
        <div className="flex items-center justify-between text-[#B4B8A3]/75">
          <span>Incoming webhook trace</span>
          <span className="text-[#C66B45]">Header mode</span>
        </div>
        <div className={statusMeta.colorClass}>
          [POST] /v1/charge_webhook &rarr; {statusMeta.label}
        </div>
        {!compact && (
          <div className="text-[#B4B8A3]">
            &#123; &quot;status&quot;: &quot;{statusMeta.code}&quot;, &quot;note&quot;: &quot;
            {statusMeta.msg}&quot; &#125;
          </div>
        )}
      </div>
    </div>
  );
}
