import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon, Logo } from "../icons";
import { useAqua } from "../store";
import { SEARCH_INDEX } from "../data";
import { Avatar } from "./ui";

export function Header() {
  const { route, navigate, feedTab, setFeedTab, setCreateOpen, notifs, convos, cart } = useAqua();
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);

  const unreadNotifs = notifs.filter((n) => n.unread).length;
  const unreadMsgs = convos.reduce((a, c) => a + c.unread, 0);
  const results = q.trim() ? SEARCH_INDEX.filter((r) => (r.label + r.sub).toLowerCase().includes(q.toLowerCase())).slice(0, 7) : [];

  const go = (name: string, param?: string) => {
    navigate(name, param);
    setQ("");
    setFocused(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[70] px-3 pt-3 sm:px-5">
      <div className="glass-deep mx-auto flex h-[58px] max-w-[1600px] items-center gap-2 rounded-full py-2 pl-4 pr-2.5 sm:gap-3 sm:pl-5">
        {/* brand */}
        <button onClick={() => go("home")} className="flex items-center gap-2.5" aria-label="AQUA home">
          <span className="float-y inline-flex"><Logo size={30} /></span>
          <span className="hidden font-display text-[19px] font-bold tracking-[0.22em] text-ocean-900 md:inline">AQUA</span>
        </button>

        {/* feed segmented control */}
        <nav className="ml-1 hidden items-center rounded-full bg-ocean-100/50 p-1 sm:flex" aria-label="Feed">
          {(["feed", "foryou"] as const).map((t) => (
            <button
              key={t} onClick={() => { setFeedTab(t); go("home"); }}
              className={"relative rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors " + (feedTab === t ? "text-white" : "text-ocean-800 hover:text-ocean-600")}
            >
              {feedTab === t && (
                <motion.span layoutId="feed-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-ocean-600 to-tide-500 shadow-[0_4px_14px_rgba(0,119,182,0.4)]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <span className="relative">{t === "feed" ? "Feed" : "For You"}</span>
            </button>
          ))}
        </nav>

        {/* search */}
        <div className="relative ml-auto flex-1 max-w-[420px]">
          <div className={"flex h-10 items-center gap-2.5 rounded-full border border-white/50 bg-white/30 px-4 backdrop-blur-xl transition-all duration-300 " + (focused ? "shadow-[0_8px_28px_rgba(2,32,71,0.12)] ring-2 ring-tide-400/40" : "")}>
            <Icon name="search" size={17} className="shrink-0 text-ocean-600" />
            <input
              value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 140)}
              onKeyDown={(e) => e.key === "Enter" && q.trim() && go("search", q.trim())}
              placeholder="Search people, topics, wiki…"
              className="w-full bg-transparent text-[13.5px] font-medium text-ink outline-none placeholder:text-ink-faint"
              aria-label="Search"
            />
            {q && <button onClick={() => setQ("")} aria-label="Clear"><Icon name="x" size={14} className="text-ink-faint hover:text-ink" /></button>}
          </div>
          <AnimatePresence>
            {focused && results.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6 }}
                className="glass-deep absolute left-0 right-0 top-[52px] overflow-hidden rounded-[20px] p-1.5">
                {results.map((r, i) => (
                  <button key={i} onMouseDown={() => go(r.route, r.param)}
                    className="flex w-full items-center gap-3 rounded-[14px] px-3 py-2.5 text-left transition-colors hover:bg-ocean-100/60">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-tide-100/80 text-tide-700">
                      <Icon name={r.type === "People" ? "users" : r.type === "Topics" ? "trend" : r.type === "Wiki" ? "wiki" : r.type === "Books" ? "book" : "community"} size={15} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13.5px] font-semibold text-ink">{r.label}</span>
                      <span className="block truncate text-[11.5px] text-ink-faint">{r.sub}</span>
                    </span>
                    <span className="ml-auto rounded-full bg-ocean-100/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ocean-700">{r.type}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button onClick={() => setCreateOpen(true)}
            className="flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-r from-ocean-600 to-tide-500 px-3.5 text-[13.5px] font-bold text-white shadow-[0_8px_24px_rgba(0,119,182,0.4)] transition-all hover:brightness-110 active:scale-95 sm:px-5">
            <Icon name="plus" size={16} sw={2.6} />
            <span className="hidden sm:inline">Create</span>
          </button>
          <button onClick={() => go("commerce")} aria-label={`Cart, ${cart} items`} className="relative hidden h-10 w-10 items-center justify-center rounded-full text-ocean-800 transition-colors hover:bg-ocean-100/60 lg:flex">
            <Icon name="cart" size={19} />
            {cart > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-tide-500 px-1 text-[10px] font-bold text-white" style={{ height: 18, minWidth: 18 }}>{cart}</span>}
          </button>
          <button onClick={() => go("notifications")} aria-label={`Notifications, ${unreadNotifs} unread`} className="relative flex h-10 w-10 items-center justify-center rounded-full text-ocean-800 transition-colors hover:bg-ocean-100/60">
            <Icon name="bell" size={19} />
            {unreadNotifs > 0 && <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9.5px] font-bold text-white">{unreadNotifs}</span>}
          </button>
          <button onClick={() => go("messages")} aria-label={`Messages, ${unreadMsgs} unread`} className="relative hidden h-10 w-10 items-center justify-center rounded-full text-ocean-800 transition-colors hover:bg-ocean-100/60 sm:flex">
            <Icon name="chat" size={19} />
            {unreadMsgs > 0 && <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-tide-500 px-1 text-[9.5px] font-bold text-white">{unreadMsgs}</span>}
          </button>
          <button onClick={() => go("profile", "marina")} aria-label="Your profile" className="ml-0.5 transition-transform hover:scale-105 active:scale-95">
            <Avatar id="u1" size={38} ring />
          </button>
        </div>
      </div>
    </header>
  );
}
