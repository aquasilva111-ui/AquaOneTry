import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "../icons";
import { useAqua } from "../store";
import { TXNS, STORES, PRODUCTS, ORDERS } from "../data";
import { Glass, Btn, Chip, PageHead, StatTile, Progress, Modal, money, Bars } from "../components/ui";

/* ---------- wallet ---------- */
export function WalletPage() {
  const { toast } = useAqua();
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("250");
  const balance = 2847.6;

  return (
    <div>
      <PageHead kicker="Economy" title="Wallet" sub="One balance for sales, tips, subscriptions and ad revenue — settled against the event graph in real time." />
      <div className="grid gap-4 xl:grid-cols-[380px_1fr]">
        <div className="space-y-4">
          <Glass className="relative overflow-hidden p-6">
            <svg className="absolute -bottom-6 left-0 w-full opacity-25" viewBox="0 0 400 120" fill="none" aria-hidden="true">
              <path d="M0 70c40-18 80-18 120 0s80 18 120 0 80-18 120 0 60 12 80 8V120H0V70Z" fill="#0077b6" />
              <path d="M0 90c50-16 90-16 140 0s90 16 140 0 80-14 120 0v30H0V90Z" fill="#00b4d8" />
            </svg>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-ocean-700">Available balance</p>
            <p className="mt-2 font-display text-[40px] font-bold leading-none text-ink">${balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
            <p className="mt-1.5 text-[12.5px] font-semibold text-ink-faint">≈ pending $412.20 · next auto-payout Friday</p>
            <div className="relative mt-5 flex gap-2">
              <Btn size="sm" icon="withdraw" onClick={() => setOpen(true)}>Withdraw</Btn>
              <Btn size="sm" variant="soft" icon="card" onClick={() => toast("Payment link copied", "link")}>Request</Btn>
              <Btn size="sm" variant="ghost" icon="gift" onClick={() => toast("Tip jar link copied", "gift")}>Tip jar</Btn>
            </div>
          </Glass>

          <Glass className="p-5">
            <h3 className="mb-3 font-display text-[14px] font-bold text-ink">Payment methods</h3>
            <div className="space-y-2.5">
              <div className="glass-inset flex items-center gap-3.5 rounded-[16px] p-3.5">
                <span className="flex h-10 w-14 items-center justify-center rounded-[10px] bg-gradient-to-br from-ocean-700 to-tide-600 text-white"><Icon name="card" size={18} /></span>
                <div className="flex-1"><p className="text-[13px] font-bold text-ink">Visa •• 4821</p><p className="text-[11px] font-semibold text-ink-faint">Default · expires 08/27</p></div>
                <Chip tone="green">Verified</Chip>
              </div>
              <div className="glass-inset flex items-center gap-3.5 rounded-[16px] p-3.5">
                <span className="flex h-10 w-14 items-center justify-center rounded-[10px] bg-gradient-to-br from-ocean-900 to-ocean-600 text-white"><Icon name="globe" size={18} /></span>
                <div className="flex-1"><p className="text-[13px] font-bold text-ink">IBAN •• 7714</p><p className="text-[11px] font-semibold text-ink-faint">SEPA · 1–2 day settlement</p></div>
                <Chip tone="slate">Backup</Chip>
              </div>
            </div>
          </Glass>

          <Glass className="p-5">
            <h3 className="mb-3 font-display text-[14px] font-bold text-ink">This month in / out</h3>
            <Bars h={130} data={[
              { label: "Sales", value: 1840, hue: "#0077b6" },
              { label: "Tips", value: 620, hue: "#0096c7" },
              { label: "Ads", value: 642, hue: "#00b4d8" },
              { label: "Affil.", value: 310, hue: "#48cae4" },
              { label: "Out", value: 2052, hue: "#94a3b8" },
            ]} />
          </Glass>
        </div>

        <Glass className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-[15px] font-bold text-ink">Transaction history</h3>
            <Chip tone="slate">last 30 days</Chip>
          </div>
          <ul className="divide-y divide-white/40">
            {TXNS.map((t, i) => (
              <motion.li key={t.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                className="flex items-center gap-3.5 py-3">
                <span className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-full " + (t.kind === "in" ? "bg-emerald-100/80 text-emerald-700" : "bg-ocean-100/80 text-ocean-700")}>
                  <Icon name={t.icon} size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-bold text-ink">{t.label}</p>
                  <p className="text-[11.5px] font-semibold text-ink-faint">{t.time}</p>
                </div>
                <span className={"font-display text-[15px] font-bold " + (t.kind === "in" ? "text-emerald-600" : "text-ink-soft")}>{t.kind === "in" ? "+" : ""}{money(t.amount)}</span>
              </motion.li>
            ))}
          </ul>
        </Glass>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} w={440}>
        <h2 className="font-display text-[19px] font-bold text-ink">Withdraw funds</h2>
        <p className="mt-1 text-[13px] font-medium text-ink-soft">Settles to Visa •• 4821 within minutes.</p>
        <div className="mt-5">
          <label className="text-[11.5px] font-bold uppercase tracking-wider text-ink-faint" htmlFor="amt">Amount</label>
          <div className="mt-1.5 flex items-center gap-2 rounded-full border border-white/60 bg-white/40 px-5 py-3 focus-within:ring-2 focus-within:ring-tide-400/60">
            <span className="font-display text-[17px] font-bold text-ink-faint">$</span>
            <input id="amt" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))} inputMode="decimal"
              className="w-full bg-transparent font-display text-[19px] font-bold text-ink outline-none" />
            <button onClick={() => setAmount(String(balance))} className="rounded-full bg-ocean-100/80 px-2.5 py-1 text-[11px] font-bold text-ocean-700 hover:bg-tide-100">Max</button>
          </div>
          <input type="range" min={10} max={balance} step={10} value={Math.min(Number(amount) || 0, balance)}
            onChange={(e) => setAmount(e.target.value)} className="mt-4 w-full accent-[#0077b6]" aria-label="Amount slider" />
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Btn variant="ghost" onClick={() => setOpen(false)}>Cancel</Btn>
          <Btn icon="withdraw" onClick={() => { setOpen(false); toast(`Withdrawing $${Number(amount || 0).toFixed(2)} to •• 4821`, "wallet"); }}>Confirm withdrawal</Btn>
        </div>
      </Modal>
    </div>
  );
}

/* ---------- monetization ---------- */
export function MonetizationPage() {
  const { toast } = useAqua();
  return (
    <div>
      <PageHead kicker="Economy" title="Monetization" sub="Five revenue streams, one ledger. Payouts are events; taxes get their own references.">
        <Btn icon="withdraw" size="sm" onClick={() => toast("Payout of $1,240.00 scheduled for Friday", "coins")}>Payout now</Btn>
      </PageHead>
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatTile label="Revenue · 30d" value="$4,218" delta="+22%" icon="coins" spark={[3, 4, 4, 6, 5, 8, 9, 12]} />
        <StatTile label="Subscribers" value="318" delta="+8%" icon="users" spark={[2, 3, 5, 4, 6, 6, 8, 9]} />
        <StatTile label="Tips · 30d" value="$618" delta="+31%" icon="gift" spark={[1, 2, 2, 4, 3, 5, 7, 8]} />
        <StatTile label="Affiliate · 30d" value="$310" delta="+4%" icon="link" spark={[3, 3, 4, 3, 5, 4, 6, 6]} />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[380px_1fr]">
        <Glass className="p-5">
          <h3 className="mb-4 font-display text-[15px] font-bold text-ink">Revenue mix</h3>
          <div className="flex justify-center">
            <DonutMini />
          </div>
        </Glass>
        <div className="space-y-4">
          <Glass className="p-5">
            <h3 className="mb-4 font-display text-[15px] font-bold text-ink">Streams</h3>
            <div className="space-y-4">
              {[
                { label: "Product sales", value: 1840, max: 2000, hue: "#0077b6", note: "6 storefronts synced" },
                { label: "Subscriptions", value: 954, max: 2000, hue: "#02639a", note: "318 supporters · $3/mo avg" },
                { label: "Ad revenue share", value: 642, max: 2000, hue: "#00b4d8", note: "CTR 2.4% across 4 campaigns" },
                { label: "Tips", value: 618, max: 2000, hue: "#48cae4", note: "Mostly from live streams" },
                { label: "Affiliate", value: 310, max: 2000, hue: "#90e0ef", note: "Book + gear referrals" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <p className="text-[13px] font-bold text-ink">{s.label}</p>
                    <p className="font-display text-[14px] font-bold text-ocean-800">${s.value.toLocaleString()}</p>
                  </div>
                  <Progress value={(s.value / s.max) * 100} hue={s.hue} />
                  <p className="mt-1 text-[11px] font-semibold text-ink-faint">{s.note}</p>
                </div>
              ))}
            </div>
          </Glass>
          <Glass className="flex flex-wrap items-center justify-between gap-3 p-5">
            <div>
              <p className="font-display text-[15px] font-bold text-ink">Next payout</p>
              <p className="text-[12.5px] font-semibold text-ink-faint">Friday · $1,240.00 → Visa •• 4821 · tax reference auto-generated</p>
            </div>
            <Btn size="sm" variant="soft" icon="article" onClick={() => toast("Tax summary exported as CSV", "withdraw")}>Tax summary</Btn>
          </Glass>
        </div>
      </div>
    </div>
  );
}

function DonutMini() {
  const parts = [
    { label: "Sales", value: 1840, color: "#0077b6" },
    { label: "Subs", value: 954, color: "#02639a" },
    { label: "Ads", value: 642, color: "#00b4d8" },
    { label: "Tips", value: 618, color: "#48cae4" },
    { label: "Affiliate", value: 310, color: "#90e0ef" },
  ];
  const total = parts.reduce((a, p) => a + p.value, 0);
  const r = 52, c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="flex items-center gap-5">
      <svg width="130" height="130" className="-rotate-90">
        <circle cx="65" cy="65" r={r} fill="none" stroke="rgba(2,99,154,0.08)" strokeWidth="16" />
        {parts.map((p) => {
          const frac = p.value / total, dash = `${frac * c - 2} ${c}`, off = -acc * c;
          acc += frac;
          return <circle key={p.label} cx="65" cy="65" r={r} fill="none" stroke={p.color} strokeWidth="16" strokeDasharray={dash} strokeDashoffset={off} strokeLinecap="round" />;
        })}
      </svg>
      <div className="space-y-1.5">
        {parts.map((p) => (
          <p key={p.label} className="flex items-center gap-2 text-[12px] font-semibold text-ink-soft">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} /> {p.label}
            <span className="font-display font-bold text-ink">{Math.round((p.value / total) * 100)}%</span>
          </p>
        ))}
      </div>
    </div>
  );
}

/* ---------- commerce (stores / products / orders) ---------- */
export function CommercePage({ section = "stores" }: { section?: string }) {
  const { toast } = useAqua();
  const [tab, setTab] = useState(section === "orders" ? "orders" : section === "products" ? "products" : "stores");
  const [syncing, setSyncing] = useState<Record<string, boolean>>({});
  const [connectOpen, setConnectOpen] = useState(false);

  const sync = (id: string) => {
    setSyncing((s) => ({ ...s, [id]: true }));
    setTimeout(() => {
      setSyncing((s) => ({ ...s, [id]: false }));
      toast("Store synced — product graph up to date", "sync");
    }, 1600);
  };

  return (
    <div>
      <PageHead kicker="Product graph" title="Commerce" sub="Every storefront you own, connected into one unified store — products, orders and analytics in a single graph.">
        <Btn icon="plus" size="sm" onClick={() => setConnectOpen(true)}>Connect store</Btn>
      </PageHead>

      <div className="mb-5 flex gap-1 rounded-full bg-ocean-100/50 p-1 sm:w-fit">
        {["stores", "products", "orders"].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={"relative rounded-full px-5 py-1.5 text-[13px] font-bold capitalize transition-colors " + (tab === t ? "text-white" : "text-ocean-800")}>
            {tab === t && <motion.span layoutId="com-tab" className="absolute inset-0 rounded-full bg-gradient-to-r from-ocean-600 to-tide-500" />}
            <span className="relative">{t}</span>
          </button>
        ))}
      </div>

      {tab === "stores" && (
        <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
          {STORES.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Glass hover className="h-full p-5">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[14px] font-display text-[15px] font-bold text-white shadow-lg" style={{ background: `linear-gradient(140deg, ${s.hue}, #00b4d8)` }}>
                    {s.platform[0]}
                  </span>
                  <span className={"flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold " +
                    (s.status === "Connected" ? "bg-emerald-100/80 text-emerald-700" : s.status === "Syncing" ? "bg-tide-100 text-tide-700" : "bg-amber-100/80 text-amber-700")}>
                    <span className={"relative h-1.5 w-1.5 rounded-full " + (s.status === "Connected" ? "bg-emerald-500" : s.status === "Syncing" ? "bg-tide-500" : "bg-amber-500")} />
                    {s.status}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-[15.5px] font-bold text-ink">{s.name}</h3>
                <p className="text-[12px] font-semibold text-ink-faint">{s.platform} · synced {s.lastSync}</p>
                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  <div className="glass-inset rounded-[12px] p-2.5"><p className="font-display text-[16px] font-bold text-ocean-800">{s.products}</p><p className="text-[10px] font-bold uppercase tracking-wider text-ink-faint">products</p></div>
                  <div className="glass-inset rounded-[12px] p-2.5"><p className="font-display text-[16px] font-bold text-ocean-800">{s.revenue}</p><p className="text-[10px] font-bold uppercase tracking-wider text-ink-faint">revenue 30d</p></div>
                </div>
                <div className="mt-4 flex gap-2 border-t border-white/50 pt-3.5">
                  <Btn size="sm" variant="soft" icon="sync" className={syncing[s.id] ? "pointer-events-none" : ""} onClick={() => sync(s.id)}>
                    {syncing[s.id] ? <span className="flex items-center gap-1.5"><Icon name="sync" size={13} className="spin-slow" /> Syncing…</span> : "Sync now"}
                  </Btn>
                  <Btn size="sm" variant="ghost" icon="chart" onClick={() => toast(`Opening ${s.name} analytics`, "chart")}>Analytics</Btn>
                </div>
              </Glass>
            </motion.div>
          ))}
        </div>
      )}

      {tab === "products" && (
        <Glass className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left">
              <thead>
                <tr className="border-b border-white/50 text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-faint">
                  <th className="px-5 py-3.5">Product</th><th className="px-4 py-3.5">Store</th><th className="px-4 py-3.5">Price</th><th className="px-4 py-3.5">Stock</th><th className="px-4 py-3.5">Sold</th><th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCTS.map((p) => (
                  <tr key={p.id} className="border-b border-white/35 text-[13px] font-semibold transition-colors last:border-0 hover:bg-ocean-100/40">
                    <td className="px-5 py-3 font-bold text-ink">{p.name}</td>
                    <td className="px-4 py-3 text-ink-soft">{p.store}</td>
                    <td className="px-4 py-3 font-display font-bold text-ocean-800">${p.price}</td>
                    <td className="px-4 py-3 text-ink-soft">{p.stock > 900 ? "∞" : p.stock}</td>
                    <td className="px-4 py-3 text-ink-soft">{p.sold}</td>
                    <td className="px-5 py-3">
                      <Chip tone={p.status === "Live" ? "green" : p.status === "Low stock" ? "amber" : "slate"}>{p.status}</Chip>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Glass>
      )}

      {tab === "orders" && (
        <div className="space-y-3">
          {ORDERS.map((o, i) => (
            <motion.div key={o.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
              <Glass hover className="flex flex-wrap items-center gap-4 p-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-ocean-100/80 font-display text-[12px] font-bold text-ocean-700">{o.id.replace("#", "")}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-bold text-ink">{o.item}</p>
                  <p className="text-[11.5px] font-semibold text-ink-faint">{o.customer} · via {o.store}</p>
                </div>
                <span className="font-display text-[15.5px] font-bold text-ocean-800">${o.total}</span>
                <Chip tone={o.state === "Shipped" ? "cyan" : o.state === "Paid" ? "green" : "amber"}>{o.state}</Chip>
              </Glass>
            </motion.div>
          ))}
        </div>
      )}

      <Modal open={connectOpen} onClose={() => setConnectOpen(false)} w={480}>
        <h2 className="font-display text-[19px] font-bold text-ink">Connect a store</h2>
        <p className="mt-1 text-[13px] font-medium text-ink-soft">AQUA syncs products, orders and analytics — the store stays where it is.</p>
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          {["Shopify", "WooCommerce", "Wix", "Mercado Libre", "Etsy", "Own website"].map((p) => (
            <button key={p} onClick={() => { setConnectOpen(false); toast(`OAuth started with ${p} — redirecting…`, "store"); }}
              className="glass-ghost flex items-center gap-2.5 rounded-[16px] p-3.5 text-[13.5px] font-bold text-ocean-900 transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(2,32,71,0.12)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-gradient-to-br from-ocean-600 to-tide-500 font-display text-[13px] text-white">{p[0]}</span>
              {p}
            </button>
          ))}
        </div>
        <p className="mt-4 flex items-center gap-1.5 text-[11.5px] font-semibold text-ink-faint"><Icon name="shield" size={13} className="text-tide-600" /> Scoped read tokens only — AQUA never takes write access without approval.</p>
      </Modal>
    </div>
  );
}
