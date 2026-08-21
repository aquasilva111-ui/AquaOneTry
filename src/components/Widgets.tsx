import { useEffect, useState } from "react";
import { Icon } from "../icons";
import { TOPICS, LIVES, ANALYTICS, BOOKS, ARTICLES, USERS } from "../data";
import { useAqua } from "../store";
import { Avatar, Sparkline, AreaChart, fmt, Glass } from "./ui";

function Widget({ title, icon, action, onAction, children }: { title: string; icon: string; action?: string; onAction?: () => void; children: React.ReactNode }) {
  return (
    <Glass hover className="p-4.5 p-5">
      <div className="mb-3.5 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-display text-[14px] font-bold text-ink">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ocean-100/80 text-ocean-700"><Icon name={icon} size={14} /></span>
          {title}
        </h3>
        {action && <button onClick={onAction} className="text-[11.5px] font-bold text-tide-600 transition-colors hover:text-ocean-700">{action}</button>}
      </div>
      {children}
    </Glass>
  );
}

export function Widgets() {
  const { navigate, following, toggleFollow, toast } = useAqua();
  const [live, setLive] = useState(LIVES.slice(0, 2).map((l) => ({ ...l })));

  /* living viewer counts */
  useEffect(() => {
    const t = setInterval(() => {
      setLive((ls) => ls.map((l) => ({ ...l, viewers: Math.max(50, l.viewers + Math.floor(Math.random() * 41) - 14) })));
    }, 2600);
    return () => clearInterval(t);
  }, []);

  const suggested = USERS.filter((u) => u.id !== "u1" && !following[u.id]).slice(0, 3);

  return (
    <aside className="sticky top-[86px] hidden h-[calc(100vh-102px)] w-[324px] shrink-0 flex-col gap-4 overflow-y-auto pb-6 pl-1 xl:flex" aria-label="Widgets">
      {/* trending */}
      <Widget title="Trending Topics" icon="trend" action="All" onAction={() => navigate("search")}>
        <ul className="space-y-1">
          {TOPICS.map((t, i) => (
            <li key={t.tag}>
              <button onClick={() => navigate("search", t.tag)}
                className="group flex w-full items-center gap-3 rounded-[14px] px-2 py-2 text-left transition-all hover:translate-x-0.5 hover:bg-ocean-100/50">
                <span className="w-4 font-display text-[13px] font-bold text-ink-faint">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-bold text-ocean-900 group-hover:text-ocean-600">#{t.tag}</span>
                  <span className="block text-[11px] font-medium text-ink-faint">{t.posts} posts</span>
                </span>
                <span className="rounded-full bg-emerald-100/80 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">{t.delta}</span>
                <Sparkline data={t.spark} w={52} h={20} stroke="#0096c7" />
              </button>
            </li>
          ))}
        </ul>
      </Widget>

      {/* live now */}
      <Widget title="Live Now" icon="live" action="Watch" onAction={() => navigate("live")}>
        <div className="space-y-2.5">
          {live.map((l) => (
            <button key={l.id} onClick={() => navigate("live")} className="group block w-full overflow-hidden rounded-[16px] text-left">
              <div className="relative h-[92px] overflow-hidden rounded-[16px]">
                <img src={l.image} alt={l.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/70 via-transparent to-transparent" />
                <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-rose-500/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-white" /> Live
                </span>
                <span className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[10.5px] font-bold text-white backdrop-blur-md">
                  <Icon name="eye" size={11} /> {fmt(l.viewers)}
                </span>
                <span className="absolute bottom-2 left-2.5 right-2.5 truncate text-[12px] font-bold text-white">{l.title}</span>
              </div>
            </button>
          ))}
        </div>
      </Widget>

      {/* recommended people */}
      <Widget title="Recommended People" icon="users" action="See all" onAction={() => navigate("profiles")}>
        <ul className="space-y-3">
          {suggested.map((u) => (
            <li key={u.id} className="flex items-center gap-2.5">
              <button onClick={() => navigate("profile", u.handle)}><Avatar id={u.id} size={38} /></button>
              <button onClick={() => navigate("profile", u.handle)} className="min-w-0 flex-1 text-left">
                <span className="block truncate text-[13px] font-bold text-ink hover:text-ocean-600">{u.name}</span>
                <span className="block truncate text-[11px] font-medium text-ink-faint">{u.role}</span>
              </button>
              <button
                onClick={() => { toggleFollow(u.id); toast(following[u.id] ? `Unfollowed @${u.handle}` : `Following @${u.handle}`, "users"); }}
                className={"h-8 rounded-full px-3.5 text-[11.5px] font-bold transition-all active:scale-95 " +
                  (following[u.id] ? "bg-ocean-100/70 text-ocean-700" : "bg-gradient-to-r from-ocean-600 to-tide-500 text-white shadow-[0_5px_14px_rgba(0,119,182,0.35)] hover:brightness-110")}
              >
                {following[u.id] ? "Following" : "Follow"}
              </button>
            </li>
          ))}
        </ul>
      </Widget>

      {/* recent activity */}
      <Widget title="Recent Activity" icon="clock" action="All" onAction={() => navigate("notifications")}>
        <ul className="space-y-2.5">
          {[
            ["heart", "Teo liked your infrastructure notes", "18m", "#f43f5e"],
            ["store", "Wix store synced 1,204 products", "1h", "#0096c7"],
            ["users", "Lena Okafor started following you", "4h", "#0077b6"],
            ["music", "“Low Tide Choir” passed 180K plays", "7h", "#48cae4"],
          ].map(([ic, t, time, hue]) => (
            <li key={t as string} className="flex items-start gap-2.5">
              <span className="relative mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full" style={{ background: `${hue}1f`, color: hue }}>
                <Icon name={ic as string} size={13} />
              </span>
              <span className="min-w-0">
                <span className="block text-[12.5px] font-semibold leading-snug text-ink-soft">{t}</span>
                <span className="text-[10.5px] font-bold text-ink-faint">{time} ago</span>
              </span>
            </li>
          ))}
        </ul>
      </Widget>

      {/* analytics preview */}
      <Widget title="Analytics Preview" icon="chart" action="Open" onAction={() => navigate("analytics")}>
        <div className="mb-1 flex items-baseline gap-2">
          <span className="font-display text-[24px] font-bold text-ink">{fmt(ANALYTICS.views.reduce((a, b) => a + b, 0))}</span>
          <span className="rounded-full bg-emerald-100/80 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">+18.2%</span>
          <span className="text-[11px] font-medium text-ink-faint">views · 30d</span>
        </div>
        <AreaChart data={ANALYTICS.views.slice(14)} h={92} />
      </Widget>

      {/* books & articles */}
      <Widget title="Books & Articles" icon="book" action="Library" onAction={() => navigate("books")}>
        <div className="space-y-2.5">
          <button onClick={() => navigate("books")} className="flex w-full items-center gap-3 rounded-[14px] p-1.5 text-left transition-colors hover:bg-ocean-100/50">
            <span className="flex h-11 w-8 shrink-0 items-end justify-center rounded-[5px] p-1 shadow-md" style={{ background: `linear-gradient(150deg, ${BOOKS[0].tint[0]}, ${BOOKS[0].tint[1]})` }}>
              <span className="text-center text-[6.5px] font-bold leading-tight text-white/90">{BOOKS[0].title}</span>
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-bold text-ink">{BOOKS[0].title}</span>
              <span className="block text-[11px] text-ink-faint">{BOOKS[0].author} · ★ {BOOKS[0].rating}</span>
            </span>
          </button>
          <button onClick={() => navigate("articles")} className="flex w-full items-center gap-3 rounded-[14px] p-1.5 text-left transition-colors hover:bg-ocean-100/50">
            <span className="flex h-11 w-8 shrink-0 items-center justify-center rounded-[5px] bg-ocean-100/80 text-ocean-700"><Icon name="article" size={16} /></span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-bold text-ink">{ARTICLES[4].title}</span>
              <span className="block text-[11px] text-ink-faint">{ARTICLES[4].author} · {ARTICLES[4].minutes} min read</span>
            </span>
          </button>
        </div>
      </Widget>

      {/* weather + footer */}
      <Glass className="flex items-center gap-3.5 p-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-tide-300 to-ocean-400 text-white shadow-[0_6px_16px_rgba(0,150,199,0.35)]"><Icon name="sun" size={20} /></span>
        <div className="flex-1">
          <p className="font-display text-[15px] font-bold text-ink">23° · Clear</p>
          <p className="text-[11px] font-medium text-ink-faint">Harbor district · reef-cam visibility excellent</p>
        </div>
        <Icon name="wave" size={22} className="text-tide-500" />
      </Glass>

      <p className="px-2 text-[10.5px] leading-relaxed text-ink-faint">
        AQUA stores relationships, not possessions. <span className="text-tide-600">About</span> · <span className="text-tide-600">Privacy</span> · <span className="text-tide-600">API</span> · © 2026
      </p>
    </aside>
  );
}
