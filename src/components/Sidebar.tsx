import { Icon } from "../icons";
import { useAqua } from "../store";
import { Avatar } from "./ui";

const GROUPS: { label: string; items: { id: string; label: string; icon: string }[] }[] = [
  { label: "", items: [
    { id: "home", label: "Home", icon: "home" },
    { id: "profiles", label: "Profiles", icon: "users" },
    { id: "ai", label: "AI Assistant", icon: "sparkles" },
    { id: "search", label: "Search", icon: "search" },
  ]},
  { label: "Library", items: [
    { id: "wiki", label: "Wiki", icon: "wiki" },
    { id: "books", label: "Books", icon: "book" },
    { id: "articles", label: "Articles", icon: "article" },
    { id: "photos", label: "Photos", icon: "photo" },
    { id: "videos", label: "Videos", icon: "video" },
    { id: "movies", label: "Movies", icon: "film" },
    { id: "music", label: "Music", icon: "music" },
    { id: "live", label: "Live", icon: "live" },
  ]},
  { label: "Economy", items: [
    { id: "marketplace", label: "Marketplace", icon: "cart" },
    { id: "commerce", label: "Commerce", icon: "store" },
    { id: "wallet", label: "Wallet", icon: "wallet" },
    { id: "monetization", label: "Monetization", icon: "coins" },
    { id: "ads", label: "Ads Center", icon: "ads" },
  ]},
  { label: "Social", items: [
    { id: "messages", label: "Messages", icon: "chat" },
    { id: "notifications", label: "Notifications", icon: "bell" },
    { id: "communities", label: "Communities", icon: "community" },
    { id: "events", label: "Events", icon: "calendar" },
  ]},
  { label: "System", items: [
    { id: "connections", label: "Connections", icon: "globe" },
    { id: "settings", label: "Settings", icon: "settings" },
    { id: "help", label: "Help", icon: "help" },
  ]},
];

export function Sidebar() {
  const { route, navigate, notifs, convos } = useAqua();
  const unreadN = notifs.filter((n) => n.unread).length;
  const unreadM = convos.reduce((a, c) => a + c.unread, 0);

  return (
    <aside className="sticky top-[86px] hidden h-[calc(100vh-102px)] w-[236px] shrink-0 flex-col md:flex xl:w-[252px]" aria-label="Primary">
      <div className="glass flex min-h-0 flex-1 flex-col overflow-hidden">
        <nav className="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-4">
          {GROUPS.map((g) => (
            <div key={g.label || "main"}>
              {g.label && <p className="mb-1.5 px-3 text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink-faint">{g.label}</p>}
              <ul className="space-y-0.5">
                {g.items.map((it) => {
                  const active = route.name === it.id || (it.id === "commerce" && ["stores", "products", "orders"].includes(route.name)) || (it.id === "home" && route.name === "home");
                  const badge = it.id === "notifications" ? unreadN : it.id === "messages" ? unreadM : 0;
                  return (
                    <li key={it.id}>
                      <button
                        onClick={() => navigate(it.id)}
                        aria-current={active ? "page" : undefined}
                        className={"group relative flex w-full items-center gap-3 rounded-full px-3 py-[9px] text-left text-[13.5px] font-semibold transition-all duration-200 " +
                          (active ? "bg-gradient-to-r from-ocean-600/12 to-tide-500/12 text-ocean-800" : "text-ink-soft hover:translate-x-0.5 hover:bg-ocean-100/50 hover:text-ocean-800")}
                      >
                        {active && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-ocean-600 to-tide-500" />}
                        <Icon name={it.icon} size={18} className={active ? "text-ocean-600" : "text-ink-faint transition-colors group-hover:text-ocean-600"} />
                        <span className="flex-1">{it.label}</span>
                        {badge > 0 && <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-tide-500 px-1 text-[10px] font-bold text-white">{badge}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* current user card */}
        <div className="border-t border-white/40 p-3">
          <button onClick={() => navigate("profile", "marina")}
            className="glass-ghost flex w-full items-center gap-3 rounded-[18px] p-2.5 text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(2,32,71,0.12)]">
            <Avatar id="u1" size={38} ring />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-bold text-ink">Marina Costa</span>
              <span className="block truncate text-[11px] font-medium text-ink-faint">@marina · Product Lead</span>
            </span>
            <Icon name="out" size={15} className="text-ink-faint" />
          </button>
        </div>
      </div>
    </aside>
  );
}
