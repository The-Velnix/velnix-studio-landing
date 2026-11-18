import { useState } from "react";
import { Check } from "lucide-react";

type WorkbenchTab = "codedog" | "veddb" | "biznest" | "fakepe";

const TABS: Array<{ id: WorkbenchTab; label: string; domain: string }> = [
  { id: "codedog", label: "CodeDog PR review", domain: "codedog.velnix.studio" },
  { id: "veddb", label: "VedDB telemetry", domain: "veddb.velnix.studio" },
  { id: "biznest", label: "BizNest billing", domain: "biznest.velnix.studio" },
  { id: "fakepe", label: "FakePE gateway", domain: "fakepe.velnix.studio" },
];

export function HeroVisual() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("codedog");
  const [simCode, setSimCode] = useState<"200" | "402" | "504">("402");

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

          <div className="flex items-center gap-2 font-mono text-[12px] tabular-nums text-[#74766E]">
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            <span>24ms &middot; {currentTab.domain}</span>
          </div>
        </div>

        {/* Workspace Canvas */}
        <div className="p-4 sm:p-6">
          {activeTab === "codedog" && <CodedogWorkbench />}
          {activeTab === "veddb" && <VeddbWorkbench />}
          {activeTab === "biznest" && <BiznestWorkbench />}
          {activeTab === "fakepe" && (
            <FakepeWorkbench simCode={simCode} onSelectCode={setSimCode} />
          )}
        </div>
      </div>
    </div>
  );
}

function CodedogWorkbench() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
      <div className="rounded-[8px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-4 font-mono text-[12px]">
        <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-2.5 text-[#52544E]">
          <span>src/routes/users.ts &middot; PR #142</span>
          <span className="text-[#16A34A]">SQL injection resolved</span>
        </div>
        <div className="mt-3 space-y-1.5 leading-5 tabular-nums">
          <div className="text-[#74766E]">
            {"@@ -42,6 +42,6 @@ export async function getUser(req)"}
          </div>
          <div className="rounded-[4px] border-l-2 border-[#DC2626] bg-[#DC2626]/[0.08] px-2.5 py-1.5 text-[#242522]">
            {"- const q = `SELECT * FROM users WHERE id = ${req.body.id}`;"}
          </div>
          <div className="rounded-[4px] border-l-2 border-[#16A34A] bg-[#16A34A]/[0.08] px-2.5 py-1.5 text-[#172B25]">
            {"+ const q = `SELECT * FROM users WHERE id = $1`;"}
          </div>
          <div className="rounded-[4px] px-2.5 py-1 text-[#52544E]">
            {"  return db.query(q, [req.body.id]);"}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-[8px] border border-[#242522]/[0.08] bg-[#172B25] p-4 text-[#F3F0E8]">
        <div>
          <p className="font-mono text-[12px] text-[#C66B45]">Automated PR note</p>
          <p className="mt-2 text-sm leading-6 text-[#F3F0E8]/90">
            Replaced direct string interpolation with bound query parameters to close user-input
            injection without altering caller types.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[#F3F0E8]/[0.08]">
          {["FastAPI", "Python", "OpenAI API"].map((t) => (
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

function VeddbWorkbench() {
  const throughputSeries = [
    { window: "10m", ops: 42 },
    { window: "08m", ops: 56 },
    { window: "06m", ops: 48 },
    { window: "04m", ops: 64 },
    { window: "02m", ops: 71 },
    { window: "Now", ops: 88 },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-[8px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-4">
        <div className="flex items-baseline justify-between border-b border-[#242522]/[0.08] pb-3">
          <div>
            <p className="font-mono text-[12px] text-[#74766E]">Command throughput</p>
            <p className="mt-0.5 font-display text-2xl font-medium tabular-nums text-[#242522]">
              88,400 ops/sec
            </p>
          </div>
          <span className="font-mono text-[12px] tabular-nums text-[#16A34A]">
            +14% vs prior window
          </span>
        </div>

        <div className="mt-5 grid h-28 grid-cols-6 items-end gap-2.5 pt-2">
          {throughputSeries.map((bar, idx) => {
            const isCurrent = idx === throughputSeries.length - 1;
            return (
              <div
                key={bar.window}
                className="flex h-full flex-col items-center justify-end gap-1.5"
              >
                <div
                  className={`w-full rounded-t-[4px] ${
                    isCurrent ? "bg-[#C66B45]" : "bg-[#D7D3C5]"
                  }`}
                  style={{ height: `${bar.ops}%` }}
                />
                <span className="font-mono text-[11px] tabular-nums text-[#74766E]">
                  {bar.window}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-[8px] border border-[#242522]/[0.08] bg-[#242522] p-4 font-mono text-[12px] text-[#F3F0E8]">
        <div className="space-y-1.5 tabular-nums">
          <div className="text-[#B4B8A3]">$ veddb-cli --monitor</div>
          <div className="text-[#B4B8A3]">[info] ws://localhost:4040/stats</div>
          <div>[cmd] SET session:usr_98 &rarr; OK</div>
          <div className="text-[#4CC38A]">[cache] GET session:usr_98 &rarr; HIT</div>
          <div className="text-[#B4B8A3]">[ebpf] Heap snapshot balanced</div>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F3F0E8]/[0.1] pt-3">
          {["Go", "gRPC", "eBPF Profiling"].map((t) => (
            <span
              key={t}
              className="rounded-[4px] border border-[#F3F0E8]/[0.12] px-2 py-0.5 text-[11px] text-[#B4B8A3]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function BiznestWorkbench() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-[8px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-4">
        <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-3">
          <div>
            <p className="font-mono text-[12px] text-[#74766E]">Invoice #INV-8890</p>
            <p className="mt-0.5 font-display text-2xl font-medium tabular-nums text-[#242522]">
              &#8377;18,500
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#16A34A]/[0.1] px-2.5 py-1 font-mono text-[12px] text-[#172B25]">
            <Check strokeWidth={1.5} className="h-3.5 w-3.5 text-[#16A34A]" />
            Reconciled
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3">
            <span className="text-[#74766E]">Workspace</span>
            <p className="mt-1 font-medium text-[#242522]">Mobile + Web Sync</p>
          </div>
          <div className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3">
            <span className="text-[#74766E]">Billing worker</span>
            <p className="mt-1 font-medium text-[#242522]">Stripe Webhooks</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-[8px] border border-[#242522]/[0.08] bg-[#172B25] p-4 text-[#F3F0E8]">
        <div>
          <p className="font-mono text-[12px] text-[#C66B45]">Offline cache synced</p>
          <p className="mt-2 text-sm leading-6 text-[#F3F0E8]/90">
            Client chat, staff booking reminders, and invoice settlement update one Flutter
            workspace backed by PostgreSQL.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F3F0E8]/[0.08] pt-3">
          {["Flutter", "Node.js", "PostgreSQL"].map((t) => (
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

function FakepeWorkbench({
  simCode,
  onSelectCode,
}: {
  simCode: "200" | "402" | "504";
  onSelectCode: (code: "200" | "402" | "504") => void;
}) {
  const meta = {
    "200": {
      label: "200 OK",
      code: "approved",
      note: "Payment authorized cleanly via test gateway",
    },
    "402": {
      label: "402 Declined",
      code: "card_declined",
      note: "Simulated insufficient funds decline (Retry 1/3)",
    },
    "504": {
      label: "504 Timeout",
      code: "gateway_timeout",
      note: "Simulated upstream bank latency timeout",
    },
  }[simCode];

  return (
    <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="rounded-[8px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-4">
        <p className="font-mono text-[12px] text-[#74766E]">Trigger header simulation</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(["200", "402", "504"] as const).map((code) => {
            const active = simCode === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => onSelectCode(code)}
                className={`cursor-pointer rounded-[6px] border px-3 py-1.5 font-mono text-[12px] tabular-nums transition-colors duration-150 ${
                  active
                    ? "border-[#172B25] bg-[#172B25] text-[#F3F0E8]"
                    : "border-[#242522]/[0.12] bg-[#F3F0E8] text-[#52544E] hover:border-[#C66B45] hover:text-[#242522]"
                }`}
              >
                {code === "200" ? "200 OK" : code === "402" ? "402 Declined" : "504 Timeout"}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-[8px] border border-[#242522]/[0.08] bg-[#242522] p-4 font-mono text-[12px] tabular-nums text-[#F3F0E8]">
        <div className="flex items-center justify-between text-[#B4B8A3]">
          <span>Webhook trace</span>
          <span className="text-[#C66B45]">{meta.label}</span>
        </div>
        <div className="mt-2.5 text-[#F3F0E8]">[POST] /v1/charge_webhook</div>
        <div className="mt-1 text-[#B4B8A3]">
          &#123; &quot;status&quot;: &quot;{meta.code}&quot;, &quot;note&quot;: &quot;{meta.note}
          &quot; &#125;
        </div>
      </div>
    </div>
  );
}
