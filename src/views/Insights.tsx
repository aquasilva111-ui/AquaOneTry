import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "../icons";
import { useAqua } from "../store";
import { ANALYTICS, TOP_CONTENT, CAMPAIGNS, genSeries } from "../data";
import { Glass, Btn, Chip, PageHead, StatTile, AreaChart, Bars, Progress, Modal, fmt, Toggle } from "../components/ui";

/* ---------- analytics ---------- */
export function AnalyticsPage() {
  const [range, setRange] = useState<7 | 30 | 90>(30);
  const [metric, setMetric] = useState<"views" | "engagement" | "revenue">("views");
  const data = range === 7 ? ANALYTICS[metric].slice(-7) : range === 30 ? ANALYTICS[metric] : genSeries(range + metric.length, 90, 3000, 600);
  const total = data.reduce((a, b) => a + b, 0);

  return (
    <div>
      <PageHead kicker="Event graph" title="Analytics" sub="Every view, click and conversion is an event — aggregated here, never sold, never raw.">
        <div className="flex gap-1 rounded-full bg-ocean-100/50 p-1">
          {([7, 30, 90] as const).map((r) => (
            <button key={r} onClick={() => setRange(r)} className={"relative rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition-colors " + (range === r ? "text-white" : "text-ocean-800")}>
              {range === r && <motion.span layoutId="range-tab" className="absolute inset-0 rounded-full bg-gradient-to-r from-ocean-600 to-tide-500" />}
              <span className="relative">{r}d</span>
            </button>
          ))}
        </div>
      </PageHead>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatTile label="Views" value={fmt(total)} delta="+18.2%" icon="eye" spark={ANALYTICS.views.slice(-8)} />
        <StatTile label="Unique views" value={fmt(Math.round(total * 0.62))} delta="+12.4%" icon="users" spark={ANALYTICS.views.slice(-8).map((v) => v * 0.6)} />
        <StatTile label="Click-through" value="3.8%" delta="+0.6pt" icon="trend" spark={[2, 3, 2, 4, 3, 5, 4, 6]} />
        <StatTile label="Avg. watch time" value="6m 42s" delta="+8%" icon="clock" spark={[3, 2, 4, 3, 5, 4, 6, 7]} />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1fr_320px]">
        <Glass className="p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-[15px] font-bold text-ink">{metric === "views" ? "Views" : metric === "engagement" ? "Engagement events" : "Revenue"} · last {range} days</h3>
            <div className="flex gap-1 rounded-full bg-ocean-100/50 p-1">
              {(["views", "engagement", "revenue"] as const).map((m) => (
                <button key={m} onClick={() => setMetric(m)} className={"rounded-full px-3 py-1 text-[11.5px] font-bold capitalize transition-colors " + (metric === m ? "bg-ocean-600 text-white shadow" : "text-ocean-800")}>{m}</button>
              ))}
            </div>
          </div>
          <AreaChart data={data} h={230} stroke={metric === "revenue" ? "#0096c7" : "#0077b6"} fillFrom={metric === "revenue" ? "rgba(0,180,216,0.3)" : "rgba(0,119,182,0.28)"} />
          <div className="mt-2 flex justify-between text-[10.5px] font-bold text-ink-faint">
            <span>{range}d ago</span><span>{Math.round(range / 2)}d ago</span><span>today</span>
          </div>
        </Glass>

        <div className="space-y-4">
          <Glass className="p-5">
            <h3 className="mb-3 font-display text-[14px] font-bold text-ink">Engagement by day</h3>
            <Bars h={140} labels data={[
              { label: "Mo", value: 720 }, { label: "Tu", value: 840 }, { label: "We", value: 910 },
              { label: "Th", value: 1180, hue: "#0077b6" }, { label: "Fr", value: 990 }, { label: "Sa", value: 610 }, { label: "Su", value: 540 },
            ]} />
          </Glass>
          <Glass className="p-5">
            <h3 className="mb-3 font-display text-[14px] font-bold text-ink">Audience</h3>
            <div className="space-y-3">
              {[["Europe", 44, "#0077b6"], ["Americas", 31, "#02639a"], ["Asia-Pacific", 17, "#00b4d8"], ["Other", 8, "#90e0ef"]].map(([l, v, h]) => (
                <div key={l as string}>
                  <div className="mb-1 flex justify-between text-[12px] font-semibold"><span className="text-ink-soft">{l}</span><span className="font-display font-bold text-ink">{v}%</span></div>
                  <Progress value={v as number} hue={h as string} />
                </div>
              ))}
            </div>
          </Glass>
        </div>
      </div>

      <Glass className="mt-4 overflow-hidden">
        <div className="flex items-center justify-between px-5 pt-4">
          <h3 className="font-display text-[15px] font-bold text-ink">Top content</h3>
          <Chip tone="cyan">ranked by CTR</Chip>
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-white/50 text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-faint">
                <th className="px-5 py-2.5">Content</th><th className="px-4 py-2.5">Type</th><th className="px-4 py-2.5">Views</th><th className="px-4 py-2.5">CTR</th><th className="px-5 py-2.5">Depth</th>
              </tr>
            </thead>
            <tbody>
              {TOP_CONTENT.map((t) => (
                <tr key={t.title} className="border-b border-white/35 text-[13px] font-semibold transition-colors last:border-0 hover:bg-ocean-100/40">
                  <td className="max-w-[260px] truncate px-5 py-3 font-bold text-ink">{t.title}</td>
                  <td className="px-4 py-3"><Chip tone={t.kind === "Live" ? "cyan" : "ocean"}>{t.kind}</Chip></td>
                  <td className="px-4 py-3 font-display font-bold text-ocean-800">{t.views}</td>
                  <td className="px-4 py-3 text-ink-soft">{t.ctr}</td>
                  <td className="px-5 py-3 text-ink-faint">{t.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Glass>
    </div>
  );
}

/* ---------- ads center ---------- */
export function AdsPage() {
  const { toast } = useAqua();
  const [campaigns, setCampaigns] = useState(CAMPAIGNS);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [objective, setObjective] = useState("Conversions");
  const [budget, setBudget] = useState("500");

  return (
    <div>
      <PageHead kicker="Economy" title="Ads Center" sub="Campaigns run on the relationship graph — audiences built from events you already own.">
        <Btn icon="plus" size="sm" onClick={() => setOpen(true)}>New campaign</Btn>
      </PageHead>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatTile label="Spend · 30d" value="$2,615" delta="+14%" icon="ads" spark={[2, 3, 3, 5, 4, 6, 7, 8]} />
        <StatTile label="Impressions" value="486K" delta="+21%" icon="eye" spark={[3, 4, 5, 4, 6, 7, 8, 10]} />
        <StatTile label="Avg. CTR" value="2.7%" delta="+0.3pt" icon="trend" spark={[2, 2, 3, 3, 4, 3, 5, 5]} />
        <StatTile label="Conversions" value="1,204" delta="+9%" icon="check" spark={[2, 3, 2, 4, 5, 4, 6, 7]} />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1fr_320px]">
        <Glass className="overflow-hidden">
          <div className="flex items-center justify-between px-5 pt-4">
            <h3 className="font-display text-[15px] font-bold text-ink">Campaigns</h3>
            <Chip tone="slate">{campaigns.filter((c) => c.state === "Active").length} active</Chip>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[620px] text-left">
              <thead>
                <tr className="border-b border-white/50 text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-faint">
                  <th className="px-5 py-2.5">Campaign</th><th className="px-4 py-2.5">Budget</th><th className="px-4 py-2.5">CTR</th><th className="px-5 py-2.5">State</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((c) => (
                  <tr key={c.id} className="border-b border-white/35 last:border-0 hover:bg-ocean-100/40">
                    <td className="px-5 py-3.5">
                      <p className="text-[13.5px] font-bold text-ink">{c.name}</p>
                      <p className="text-[11px] font-semibold text-ink-faint">{c.objective}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="mb-1 text-[12px] font-bold text-ink-soft">${c.spend.toLocaleString()} <span className="font-semibold text-ink-faint">/ ${c.budget.toLocaleString()}</span></p>
                      <div className="w-28"><Progress value={(c.spend / c.budget) * 100} hue={c.spend >= c.budget ? "#f59e0b" : "#0077b6"} h={5} /></div>
                    </td>
                    <td className="px-4 py-3.5 font-display text-[14px] font-bold text-ocean-800">{c.ctr}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <Toggle on={c.state === "Active"} label={c.name} onChange={() => {
                          setCampaigns((cs) => cs.map((x) => (x.id === c.id ? { ...x, state: x.state === "Active" ? "Paused" : "Active" } : x)));
                          toast(c.state === "Active" ? `Paused “${c.name}”` : `Resumed “${c.name}”`, "ads");
                        }} />
                        <Chip tone={c.state === "Active" ? "green" : "slate"}>{c.state}</Chip>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Glass>

        <div className="space-y-4">
          <Glass className="p-5">
            <h3 className="mb-3 flex items-center gap-2 font-display text-[14px] font-bold text-ink"><Icon name="users" size={15} className="text-tide-600" /> Saved audiences</h3>
            <div className="space-y-2.5">
              {[["Wiki readers · EU", "88K"], ["Live stream regulars", "41K"], ["Store repeat buyers", "12K"], ["Music tippers", "6.4K"]].map(([n, s]) => (
                <button key={n} onClick={() => toast(`Audience “${n}” attached to draft`, "users")} className="glass-ghost flex w-full items-center justify-between rounded-[14px] px-3.5 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <span className="text-[13px] font-bold text-ink">{n}</span><span className="font-display text-[12px] font-bold text-tide-600">{s}</span>
                </button>
              ))}
            </div>
          </Glass>
          <Glass className="p-5">
            <h3 className="mb-2 flex items-center gap-2 font-display text-[14px] font-bold text-ink"><Icon name="shield" size={15} className="text-tide-600" /> Pixel & leads</h3>
            <p className="text-[12.5px] font-medium leading-relaxed text-ink-soft">AQUA Pixel installed on 3 connected sites. Lead events stream into the product graph with full attribution.</p>
            <Btn size="sm" variant="soft" icon="out" className="mt-3" onClick={() => toast("Pixel snippet copied", "link")}>Copy pixel snippet</Btn>
          </Glass>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} w={460}>
        <h2 className="font-display text-[19px] font-bold text-ink">New campaign</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="cn" className="text-[11.5px] font-bold uppercase tracking-wider text-ink-faint">Name</label>
            <input id="cn" value={name} onChange={(e) => setName(e.target.value)} placeholder="Summer catalog push"
              className="mt-1.5 h-11 w-full rounded-full border border-white/60 bg-white/40 px-5 text-[14px] font-semibold outline-none placeholder:text-ink-faint focus:ring-2 focus:ring-tide-400/60" />
          </div>
          <div>
            <label className="text-[11.5px] font-bold uppercase tracking-wider text-ink-faint">Objective</label>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {["Conversions", "Traffic", "Reach"].map((o) => <Chip key={o} active={objective === o} tone={objective === o ? "ocean" : "slate"} onClick={() => setObjective(o)}>{o}</Chip>)}
            </div>
          </div>
          <div>
            <label htmlFor="cb" className="text-[11.5px] font-bold uppercase tracking-wider text-ink-faint">Daily budget</label>
            <input id="cb" value={budget} onChange={(e) => setBudget(e.target.value.replace(/[^\d]/g, ""))} inputMode="numeric"
              className="mt-1.5 h-11 w-full rounded-full border border-white/60 bg-white/40 px-5 font-display text-[15px] font-bold outline-none focus:ring-2 focus:ring-tide-400/60" />
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Btn variant="ghost" onClick={() => setOpen(false)}>Cancel</Btn>
          <Btn icon="ads" disabled={!name.trim()} onClick={() => {
            setCampaigns((cs) => [{ id: "cp" + Date.now(), name: name.trim(), objective, spend: 0, budget: Number(budget) || 500, ctr: "—", state: "Active" }, ...cs]);
            setOpen(false); setName("");
            toast("Campaign launched — learning phase started", "ads");
          }}>Launch campaign</Btn>
        </div>
      </Modal>
    </div>
  );
}
