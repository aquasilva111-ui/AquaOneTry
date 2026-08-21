import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "../icons";
import { useAqua } from "../store";
import { SEARCH_INDEX, CONNECTIONS, userById } from "../data";
import { Avatar, Glass, Btn, Chip, PageHead, Progress, Toggle } from "../components/ui";

/* ---------- AI assistant ---------- */
const AI_BRAINS: [RegExp, string][] = [
  [/audience|follower/i, "Your audience grew 12.4% this month, strongest in the 21:00–23:00 window. Wiki readers convert to followers at 2.4× the platform average — I'd schedule your next long-form for Thursday evening."],
  [/trend|topic/i, "Three signals are rising in your graph: #tidalenergy (+54%), #oceandata (+38%) and #smallpress (+12%). Your communities already cover all three — a crossover post would land well."],
  [/store|shop|product|commerce/i, "Your unified store moved 214 orders across 6 platforms this week. Hydrophone Starter Kit is low on stock (23 units) and its campaign CTR is your best at 4.0% — restock before the weekend push."],
  [/wiki|article|write/i, "Your last certified article collected 187 citations. Draft angle: connect the lighthouse-ledger dataset to the social-graph whitepaper — it bridges your popular and scientific canons."],
  [/revenue|money|wallet|earn/i, "You're on pace for $4,650 this month (+11%). Tips from live streams doubled since you added the tip jar — Friday's payout will be $1,240.00."],
  [/post|content|publish/i, "Posts with one image and two hashtags are outperforming your text-only posts by 38% on engagement. The reef-cam still from Tuesday is unused — it's your strongest visual this quarter."],
];

export function AIPage() {
  const { toast } = useAqua();
  const [msgs, setMsgs] = useState<{ me: boolean; text: string }[]>([
    { me: false, text: "I'm AQUA's assistant. I read your graph — audience, content, stores, wallet — and answer with receipts. Ask me anything about your network." },
  ]);
  const [q, setQ] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, thinking]);

  const ask = (text: string) => {
    if (!text.trim() || thinking) return;
    setMsgs((m) => [...m, { me: true, text: text.trim() }]);
    setQ("");
    setThinking(true);
    setTimeout(() => {
      const hit = AI_BRAINS.find(([re]) => re.test(text));
      setMsgs((m) => [...m, { me: false, text: hit ? hit[1] : "Here's what the graph shows: engagement is up 18% week over week, driven by live content and wiki reads. Ask me about your audience, trends, stores, revenue or what to publish next — I'll pull the exact numbers." }]);
      setThinking(false);
    }, 1100);
  };

  return (
    <div>
      <PageHead kicker="Intelligence" title="AI Assistant" sub="Grounded in your event graph, not vibes. Every answer traces back to events you own." />
      <div className="grid gap-4 xl:grid-cols-[1fr_300px]">
        <Glass className="flex h-[540px] flex-col overflow-hidden">
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {msgs.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className={"flex gap-3 " + (m.me ? "flex-row-reverse" : "")}>
                {m.me ? <Avatar id="u1" size={34} /> : (
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-ocean-600 to-tide-500 text-white shadow-lg"><Icon name="sparkles" size={16} /></span>
                )}
                <div className={"max-w-[78%] rounded-[18px] px-4 py-3 text-[13.5px] font-medium leading-relaxed " +
                  (m.me ? "bg-gradient-to-r from-ocean-600 to-tide-500 text-white shadow-[0_8px_20px_rgba(0,119,182,0.3)]" : "glass-ghost text-ink")}>
                  {m.text}
                </div>
              </motion.div>
            ))}
            {thinking && (
              <div className="flex gap-3">
                <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-gradient-to-br from-ocean-600 to-tide-500 text-white"><Icon name="sparkles" size={16} /></span>
                <div className="glass-ghost flex items-center gap-1.5 rounded-[18px] px-4 py-3.5">
                  {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-tide-500" style={{ animationDelay: `${i * 0.15}s` }} />)}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>
          <div className="border-t border-white/50 p-4">
            <div className="no-scrollbar mb-3 flex gap-2 overflow-x-auto">
              {["What's trending in my graph?", "Analyze my audience", "How are my stores doing?", "What should I publish next?", "Revenue check"].map((s) => (
                <button key={s} onClick={() => ask(s)} className="shrink-0 rounded-full bg-ocean-100/60 px-3.5 py-1.5 text-[12px] font-bold text-ocean-800 transition-colors hover:bg-tide-100">{s}</button>
              ))}
            </div>
            <div className="flex items-center gap-2.5">
              <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ask(q)}
                placeholder="Ask about your graph…"
                className="h-11 flex-1 rounded-full border border-white/60 bg-white/40 px-5 text-[14px] font-medium outline-none placeholder:text-ink-faint focus:ring-2 focus:ring-tide-400/60" />
              <button onClick={() => ask(q)} disabled={!q.trim()} aria-label="Send"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-ocean-600 to-tide-500 text-white shadow-[0_8px_20px_rgba(0,119,182,0.4)] transition-transform active:scale-90 disabled:opacity-40">
                <Icon name="send" size={17} />
              </button>
            </div>
          </div>
        </Glass>

        <div className="space-y-4">
          <Glass className="p-5">
            <h3 className="mb-3 flex items-center gap-2 font-display text-[14px] font-bold text-ink"><Icon name="sparkles" size={15} className="text-tide-600" /> Weekly insights</h3>
            <ul className="space-y-3">
              {[
                ["trend", "Best posting window shifted to Thu 21:00 — live audiences overlap wiki readers."],
                ["users", "3 communities you haven't joined match your taste graph at >80%."],
                ["store", "Tide Bottle v2 converts 2.1× better from livestream links than feed posts."],
              ].map(([ic, t]) => (
                <li key={t} className="flex gap-2.5 text-[12.5px] font-medium leading-snug text-ink-soft">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tide-100 text-tide-700"><Icon name={ic} size={13} /></span>{t}
                </li>
              ))}
            </ul>
          </Glass>
          <Glass className="p-5">
            <h3 className="mb-2 font-display text-[14px] font-bold text-ink">How it works</h3>
            <p className="text-[12.5px] font-medium leading-relaxed text-ink-soft">The assistant reads events from your graph — views, clicks, sales, reads — and reasons locally. Your raw data never leaves your infrastructure.</p>
            <Btn size="sm" variant="soft" className="mt-3" icon="shield" onClick={() => toast("AI data access: events only, revocable anytime", "shield")}>Data access</Btn>
          </Glass>
        </div>
      </div>
    </div>
  );
}

/* ---------- search ---------- */
export function SearchPage({ param }: { param?: string }) {
  const { navigate } = useAqua();
  const [q, setQ] = useState(param ?? "");
  useEffect(() => setQ(param ?? ""), [param]);
  const results = q.trim() ? SEARCH_INDEX.filter((r) => (r.label + r.sub).toLowerCase().includes(q.toLowerCase())) : [];
  const groups = Array.from(new Set(results.map((r) => r.type)));

  return (
    <div>
      <PageHead kicker="Discovery" title="Search" sub="One index across people, topics, wiki, books and communities — powered by the relationship graph." />
      <div className="glass flex h-14 items-center gap-3 rounded-full px-6">
        <Icon name="search" size={20} className="text-ocean-600" />
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search everything…"
          className="h-full flex-1 bg-transparent font-display text-[17px] font-semibold text-ink outline-none placeholder:text-ink-faint" />
        {q && <button onClick={() => setQ("")} aria-label="Clear"><Icon name="x" size={17} className="text-ink-faint hover:text-ink" /></button>}
      </div>

      {q.trim() === "" ? (
        <div className="mt-6">
          <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.16em] text-ink-faint">Trending right now</p>
          <div className="flex flex-wrap gap-2.5">
            {["oceandata", "tidalenergy", "socialgraph", "smallpress", "reefcams", "wiki", "live"].map((t) => (
              <button key={t} onClick={() => setQ(t)} className="glass-ghost rounded-full px-4 py-2.5 text-[13.5px] font-bold text-ocean-800 transition-all hover:-translate-y-0.5 hover:shadow-lg">#{t}</button>
            ))}
          </div>
        </div>
      ) : results.length === 0 ? (
        <Glass className="mt-6 p-10 text-center">
          <p className="font-display text-[17px] font-bold text-ink">Nothing in the graph yet</p>
          <p className="mt-1 text-[13.5px] font-medium text-ink-soft">Try a broader term — or be the first to publish about “{q}”.</p>
        </Glass>
      ) : (
        <div className="mt-6 space-y-6">
          {groups.map((g) => (
            <div key={g}>
              <p className="mb-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-ink-faint">{g}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {results.filter((r) => r.type === g).map((r, i) => (
                  <motion.button key={r.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                    onClick={() => navigate(r.route, r.param)}
                    className="glass group flex items-center gap-3.5 p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_44px_rgba(2,32,71,0.13)]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tide-100 text-tide-700">
                      <Icon name={g === "People" ? "users" : g === "Topics" ? "trend" : g === "Wiki" ? "wiki" : g === "Books" ? "book" : "community"} size={17} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-bold text-ink group-hover:text-ocean-600">{r.label}</span>
                      <span className="block truncate text-[11.5px] font-semibold text-ink-faint">{r.sub}</span>
                    </span>
                    <Icon name="out" size={15} className="text-ink-faint opacity-0 transition-opacity group-hover:opacity-100" />
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- notifications ---------- */
export function NotificationsPage() {
  const { notifs, markNotifsRead, toast } = useAqua();
  const iconFor: Record<string, string> = { follow: "users", like: "heart", comment: "comment", repost: "repeat", system: "wallet", mention: "quote", event: "calendar", store: "store" };
  return (
    <div>
      <PageHead kicker="Social graph" title="Notifications" sub="Every notification is an edge someone drew toward you.">
        <Btn size="sm" variant="soft" icon="check" onClick={() => { markNotifsRead(); toast("All caught up", "check"); }}>Mark all read</Btn>
      </PageHead>
      <div className="space-y-2.5">
        {notifs.map((n, i) => (
          <motion.div key={n.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
            <div className={"glass flex items-center gap-4 p-4 transition-all hover:-translate-y-0.5 " + (n.unread ? "shadow-[0_12px_40px_rgba(0,119,182,0.14)] ring-1 ring-tide-400/30" : "")}>
              <span className={"relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full " + (n.unread ? "bg-gradient-to-br from-ocean-600 to-tide-500 text-white" : "bg-ocean-100/80 text-ocean-700")}>
                <Icon name={iconFor[n.kind] ?? "bell"} size={18} />
                {n.unread && <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-rose-500" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] font-medium leading-snug text-ink-soft"><span className="font-bold text-ink">{n.actor}</span> {n.text}</p>
                <p className="mt-0.5 text-[11.5px] font-semibold text-ink-faint">{n.time} ago</p>
              </div>
              {n.unread && <Chip tone="cyan">new</Chip>}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ---------- messages ---------- */
export function MessagesPage() {
  const { convos, activeConvo, setActiveConvo, sendMessage, typing } = useAqua();
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const convo = convos.find((c) => c.id === activeConvo)!;

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [convo.messages.length, typing[convo.id]]);

  const send = () => {
    if (!text.trim()) return;
    sendMessage(convo.id, text.trim());
    setText("");
  };

  return (
    <div>
      <PageHead kicker="Social graph" title="Messages" sub="Conversations are relationships with a memory attached." />
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Glass className="max-h-[560px] overflow-y-auto p-3">
          <div className="space-y-1">
            {convos.map((c) => {
              const u = userById(c.user);
              return (
                <button key={c.id} onClick={() => setActiveConvo(c.id)}
                  className={"flex w-full items-center gap-3 rounded-[16px] p-2.5 text-left transition-all " + (c.id === activeConvo ? "glass-inset shadow-sm" : "hover:bg-ocean-100/50")}>
                  <Avatar id={c.user} size={40} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between"><span className="truncate text-[13.5px] font-bold text-ink">{u.name}</span><span className="text-[10.5px] font-semibold text-ink-faint">{c.time}</span></span>
                    <span className="block truncate text-[12px] font-medium text-ink-faint">{c.last}</span>
                  </span>
                  {c.unread > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-tide-500 px-1.5 text-[10.5px] font-bold text-white">{c.unread}</span>}
                </button>
              );
            })}
          </div>
        </Glass>

        <Glass className="flex h-[560px] flex-col overflow-hidden">
          <div className="flex items-center gap-3 border-b border-white/50 p-4">
            <Avatar id={convo.user} size={40} ring />
            <div className="flex-1">
              <p className="text-[14.5px] font-bold text-ink">{userById(convo.user).name}</p>
              <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-emerald-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {typing[convo.id] ? "typing…" : "online · @" + userById(convo.user).handle}</p>
            </div>
            <Btn size="sm" variant="ghost" icon="mic">Voice</Btn>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            <AnimatePresence initial={false}>
              {convo.messages.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={"flex " + (m.me ? "justify-end" : "justify-start")}>
                  <div className={"max-w-[75%] rounded-[18px] px-4 py-2.5 text-[13.5px] font-medium leading-relaxed " +
                    (m.me ? "rounded-br-[6px] bg-gradient-to-r from-ocean-600 to-tide-500 text-white shadow-[0_6px_16px_rgba(0,119,182,0.3)]" : "glass-ghost rounded-bl-[6px] text-ink")}>
                    {m.text}
                    <span className={"mt-0.5 block text-right text-[9.5px] font-bold " + (m.me ? "text-white/60" : "text-ink-faint")}>{m.time}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {typing[convo.id] && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex">
                <div className="glass-ghost flex items-center gap-1.5 rounded-[18px] px-4 py-3.5">
                  {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-tide-500" style={{ animationDelay: `${i * 0.14}s` }} />)}
                </div>
              </motion.div>
            )}
            <div ref={endRef} />
          </div>
          <div className="flex items-center gap-2.5 border-t border-white/50 p-4">
            <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder={`Message @${userById(convo.user).handle}…`}
              className="h-11 flex-1 rounded-full border border-white/60 bg-white/40 px-5 text-[14px] font-medium outline-none placeholder:text-ink-faint focus:ring-2 focus:ring-tide-400/60" />
            <button onClick={send} disabled={!text.trim()} aria-label="Send message"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-ocean-600 to-tide-500 text-white shadow-[0_8px_20px_rgba(0,119,182,0.4)] transition-transform active:scale-90 disabled:opacity-40">
              <Icon name="send" size={17} />
            </button>
          </div>
        </Glass>
      </div>
    </div>
  );
}

/* ---------- connections / infrastructure ---------- */
export function ConnectionsPage() {
  const { toast } = useAqua();
  const [nets, setNets] = useState<Record<string, boolean>>(Object.fromEntries(CONNECTIONS.networks.map((n) => [n.name, n.connected])));
  const st = CONNECTIONS.storage;
  return (
    <div>
      <PageHead kicker="Infrastructure" title="Connections" sub="Your websites, social networks, APIs and storage — AQUA is the layer that remembers how they relate.">
        <Btn icon="plus" size="sm" onClick={() => toast("Verification started — add the DNS TXT record", "globe")}>Connect website</Btn>
      </PageHead>
      <div className="grid gap-4 xl:grid-cols-2">
        <Glass className="p-5">
          <h3 className="mb-3.5 flex items-center gap-2 font-display text-[15px] font-bold text-ink"><Icon name="globe" size={16} className="text-tide-600" /> Connected websites</h3>
          <div className="space-y-2.5">
            {CONNECTIONS.websites.map((w) => (
              <div key={w.domain} className="glass-inset flex items-center gap-3 rounded-[16px] p-3.5">
                <span className={"flex h-9 w-9 items-center justify-center rounded-full " + (w.ssl ? "bg-emerald-100/80 text-emerald-700" : "bg-amber-100/80 text-amber-700")}><Icon name={w.ssl ? "shield" : "clock"} size={16} /></span>
                <div className="flex-1"><p className="font-display text-[13.5px] font-bold text-ink">{w.domain}</p><p className="text-[11px] font-semibold text-ink-faint">{w.traffic}</p></div>
                <Chip tone={w.ssl ? "green" : "amber"}>{w.status}</Chip>
              </div>
            ))}
          </div>
        </Glass>
        <Glass className="p-5">
          <h3 className="mb-3.5 flex items-center gap-2 font-display text-[15px] font-bold text-ink"><Icon name="users" size={16} className="text-tide-600" /> Connected social networks</h3>
          <div className="space-y-2.5">
            {CONNECTIONS.networks.map((n) => (
              <div key={n.name} className="glass-inset flex items-center gap-3 rounded-[16px] p-3.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ocean-100/80 font-display text-[13px] font-bold text-ocean-700">{n.name[0]}</span>
                <div className="flex-1"><p className="text-[13.5px] font-bold text-ink">{n.name}</p><p className="text-[11px] font-semibold text-ink-faint">{n.handle}</p></div>
                <div className="flex items-center gap-2">
                  <span className={"text-[11px] font-bold " + (nets[n.name] ? "text-emerald-600" : "text-ink-faint")}>{nets[n.name] ? "Linked" : "Off"}</span>
                  <Toggle on={!!nets[n.name]} label={n.name} onChange={() => { setNets({ ...nets, [n.name]: !nets[n.name] }); toast(nets[n.name] ? `${n.name} unlinked` : `${n.name} linked — identities merged`, "link"); }} />
                </div>
              </div>
            ))}
          </div>
        </Glass>
        <Glass className="p-5">
          <h3 className="mb-3.5 flex items-center gap-2 font-display text-[15px] font-bold text-ink"><Icon name="link" size={16} className="text-tide-600" /> API keys</h3>
          <div className="space-y-2.5">
            {CONNECTIONS.apis.map((a) => (
              <div key={a.name} className="glass-inset flex items-center gap-3 rounded-[16px] p-3.5">
                <div className="min-w-0 flex-1"><p className="text-[13.5px] font-bold text-ink">{a.name}</p><p className="font-mono text-[11px] font-semibold text-ink-faint">{a.key} · {a.calls}</p></div>
                <Btn size="sm" variant="soft" icon="sync" onClick={() => toast("Key rotated — old key valid for 24h", "shield")}>Rotate</Btn>
              </div>
            ))}
          </div>
        </Glass>
        <Glass className="p-5">
          <h3 className="mb-3.5 flex items-center gap-2 font-display text-[15px] font-bold text-ink"><Icon name="chart" size={16} className="text-tide-600" /> Storage & CDN</h3>
          <p className="mb-1.5 flex items-baseline justify-between text-[13px] font-semibold"><span className="text-ink-soft">AQUA Storage</span><span className="font-display font-bold text-ink">{st.used} GB / {st.total} GB</span></p>
          <Progress value={(st.used / st.total) * 100} />
          <p className="mt-4 mb-2 text-[12px] font-bold uppercase tracking-wider text-ink-faint">{st.cdn} edge nodes · active regions</p>
          <div className="flex flex-wrap gap-2">
            {st.regions.map((r) => (
              <span key={r} className="flex items-center gap-1.5 rounded-full bg-ocean-100/70 px-3 py-1.5 font-mono text-[11.5px] font-bold text-ocean-800">
                <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-500"><span className="pulse-dot absolute inset-0 rounded-full bg-emerald-500" /></span>{r}
              </span>
            ))}
          </div>
          <p className="mt-4 text-[11.5px] font-medium leading-relaxed text-ink-faint">Content you host stays on your servers — AQUA Storage only holds graph indexes, thumbnails and event aggregates.</p>
        </Glass>
      </div>
    </div>
  );
}

/* ---------- settings ---------- */
export function SettingsPage() {
  const { reduceGlass, reduceMotion, toggleSetting, toast } = useAqua();
  const [local, setLocal] = useState<Record<string, boolean>>({
    "Public profile": true, "Show read receipts": true, "Discoverable by email": false,
    "Post notifications": true, "Follower alerts": true, "Weekly digest": true, "Live alerts": false,
    "AI recommendations": true, "AI content analysis": true, "Personalized trends": false,
  });
  const Section = ({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) => (
    <Glass className="p-5">
      <h3 className="mb-4 flex items-center gap-2 font-display text-[15px] font-bold text-ink"><Icon name={icon} size={16} className="text-tide-600" /> {title}</h3>
      <div className="space-y-4">{children}</div>
    </Glass>
  );
  const Row = ({ label, note, on, onChange }: { label: string; note: string; on: boolean; onChange: () => void }) => (
    <div className="flex items-center justify-between gap-4">
      <div><p className="text-[13.5px] font-bold text-ink">{label}</p><p className="text-[11.5px] font-semibold text-ink-faint">{note}</p></div>
      <Toggle on={on} onChange={onChange} label={label} />
    </div>
  );
  return (
    <div>
      <PageHead kicker="System" title="Settings" sub="Your account, your rules — including how much glass this interface gets to use." />
      <div className="grid gap-4 xl:grid-cols-2">
        <Section title="Appearance & accessibility" icon="sun">
          <Row label="Reduce transparency" note="Solid surfaces instead of frosted glass" on={reduceGlass} onChange={() => { toggleSetting("reduceGlass"); toast("Transparency " + (reduceGlass ? "restored" : "reduced"), "eye"); }} />
          <Row label="Reduce motion" note="Minimize animation across the interface" on={reduceMotion} onChange={() => { toggleSetting("reduceMotion"); toast("Motion " + (reduceMotion ? "restored" : "reduced"), "clock"); }} />
          <div className="flex items-center justify-between gap-4">
            <div><p className="text-[13.5px] font-bold text-ink">Accent</p><p className="text-[11.5px] font-semibold text-ink-faint">Ocean is the house color</p></div>
            <div className="flex gap-2">
              {["#0077b6", "#0096c7", "#02639a", "#05507d"].map((c, i) => (
                <button key={c} aria-label={"Accent " + i} onClick={() => toast("Ocean stays — it's in the name", "drop")}
                  className={"h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 " + (i === 0 ? "border-white shadow-[0_0_0_2px_#0077b6]" : "border-transparent")} style={{ background: c }} />
              ))}
            </div>
          </div>
        </Section>
        <Section title="Privacy" icon="shield">
          {Object.entries(local).slice(0, 3).map(([k, v]) => (
            <Row key={k} label={k} note={k === "Public profile" ? "Anyone can view your graph" : k === "Show read receipts" ? "Mutual visibility with contacts" : "Email lookups find your profile"} on={v} onChange={() => setLocal({ ...local, [k]: !v })} />
          ))}
        </Section>
        <Section title="Notifications" icon="bell">
          {Object.entries(local).slice(3, 7).map(([k, v]) => (
            <Row key={k} label={k} note="Delivered to your notification edge" on={v} onChange={() => setLocal({ ...local, [k]: !v })} />
          ))}
        </Section>
        <Section title="AI & data" icon="sparkles">
          {Object.entries(local).slice(7).map(([k, v]) => (
            <Row key={k} label={k} note={k === "AI recommendations" ? "For You feed and suggestions" : k === "AI content analysis" ? "Summaries and insight digests" : "Trends weighted to your graph"} on={v} onChange={() => setLocal({ ...local, [k]: !v })} />
          ))}
          <div className="flex gap-2 border-t border-white/50 pt-4">
            <Btn size="sm" variant="soft" icon="withdraw" onClick={() => toast("Graph export queued — JSON + CSV", "withdraw")}>Export my graph</Btn>
            <Btn size="sm" variant="ghost" icon="x" onClick={() => toast("Deletion requires email confirmation (demo)", "shield")}>Delete account</Btn>
          </div>
        </Section>
      </div>
    </div>
  );
}

/* ---------- help ---------- */
export function HelpPage() {
  const [open, setOpen] = useState(0);
  const faqs = [
    ["What does “store relationships, not possessions” mean?", "AQUA keeps the graph — who follows whom, what cites what, which store sold which product — while your content lives wherever you host it. Leave any time: your edges export with you."],
    ["How does the unified store work?", "Connect Shopify, WooCommerce, Wix, Etsy, Mercado Libre or your own site. Products, orders and analytics sync into one product graph; each platform stays the system of record for fulfilment."],
    ["What is wiki certification?", "Scientific articles pass versioned peer review by the Certifiers community. Every version is an immutable event — you can cite v3.2 today and it will still resolve in ten years."],
    ["Where do analytics events live?", "In your event graph: views, clicks, reads, watch time, purchases. Aggregates power the AI assistant and Ads Center; raw events never leave your infrastructure."],
    ["How fast are payouts?", "Wallet withdrawals to a verified card settle in under a minute; SEPA takes 1–2 days. Payouts, tips and refunds are all just transactions on the same ledger."],
  ];
  return (
    <div>
      <PageHead kicker="System" title="Help" sub="Short answers to the questions the graph gets asked most." />
      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          {faqs.map(([q, a], i) => (
            <Glass key={i} className="overflow-hidden">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center gap-3 p-4.5 p-5 text-left">
                <span className="flex-1 font-display text-[14.5px] font-bold text-ink">{q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-tide-600"><Icon name="plus" size={18} sw={2.4} /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                    <p className="px-5 pb-5 text-[13.5px] font-medium leading-relaxed text-ink-soft">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Glass>
          ))}
        </div>
        <div className="space-y-4">
          <Glass className="p-5">
            <h3 className="mb-3 font-display text-[14px] font-bold text-ink">Keyboard</h3>
            <div className="space-y-2 text-[12.5px] font-semibold text-ink-soft">
              {[["/", "Focus search"], ["Esc", "Close dialogs"], ["Tab", "Cycle controls"], ["Enter", "Send / publish"]].map(([k, d]) => (
                <p key={k} className="flex items-center justify-between"><span>{d}</span><kbd className="rounded-[8px] border border-ocean-200 bg-white/60 px-2 py-0.5 font-mono text-[11px] font-bold text-ocean-800">{k}</kbd></p>
              ))}
            </div>
          </Glass>
          <Glass className="p-5">
            <h3 className="mb-2 flex items-center gap-2 font-display text-[14px] font-bold text-ink"><Icon name="chat" size={15} className="text-tide-600" /> Talk to a human</h3>
            <p className="text-[12.5px] font-medium leading-relaxed text-ink-soft">The harbor crew answers within a tide cycle (~6h). Include your graph ID for faster lookup.</p>
            <Btn size="sm" className="mt-3" icon="send" onClick={() => { useAqua.getState().toast("Support thread opened — we'll email you", "chat"); }}>Contact support</Btn>
          </Glass>
        </div>
      </div>
    </div>
  );
}


