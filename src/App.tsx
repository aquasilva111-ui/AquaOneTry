import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "./icons";
import { useAqua } from "./store";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Widgets } from "./components/Widgets";
import { Feed, CreateModal } from "./components/Feed";
import { Toasts } from "./components/ui";
import { AnalyticsPage, AdsPage } from "./views/Insights";
import { WikiPage, BooksPage, ArticlesPage } from "./views/Knowledge";
import { PhotosPage, VideosPage, MoviesPage, MusicPage, LivePage, MarketplacePage } from "./views/Media";
import { WalletPage, MonetizationPage, CommercePage } from "./views/Money";
import { ProfilesPage, ProfilePage, CommunitiesPage, EventsPage } from "./views/People";
import { AIPage, SearchPage, NotificationsPage, MessagesPage, ConnectionsPage, SettingsPage, HelpPage } from "./views/System";

/* ---------- ambient ocean behind the glass ---------- */
const BUBBLES = [
  { left: "6%", size: 18, dur: 19, delay: 0 },
  { left: "16%", size: 10, dur: 26, delay: 6 },
  { left: "31%", size: 24, dur: 22, delay: 3 },
  { left: "47%", size: 12, dur: 28, delay: 10 },
  { left: "62%", size: 16, dur: 21, delay: 1.5 },
  { left: "74%", size: 9, dur: 25, delay: 8 },
  { left: "86%", size: 20, dur: 23, delay: 4.5 },
  { left: "94%", size: 12, dur: 27, delay: 12 },
];

function Ambient() {
  return (
    <div className="aqua-ambient" aria-hidden="true">
      <div className="aqua-wash wash-a" />
      <div className="aqua-wash wash-b" />
      <div className="aqua-wash wash-c" />
      {BUBBLES.map((b, i) => (
        <span
          key={i}
          className="aqua-bubble"
          style={{ left: b.left, width: b.size, height: b.size, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }}
        />
      ))}
    </div>
  );
}

/* ---------- router ---------- */
function CurrentView() {
  const route = useAqua((s) => s.route);
  switch (route.name) {
    case "profiles": return <ProfilesPage />;
    case "profile": return <ProfilePage handle={route.param ?? "marina"} />;
    case "ai": return <AIPage />;
    case "search": return <SearchPage param={route.param} />;
    case "wiki": return <WikiPage param={route.param} />;
    case "books": return <BooksPage />;
    case "articles": return <ArticlesPage />;
    case "photos": return <PhotosPage />;
    case "videos": return <VideosPage />;
    case "movies": return <MoviesPage />;
    case "music": return <MusicPage />;
    case "live": return <LivePage />;
    case "marketplace": return <MarketplacePage />;
    case "commerce": return <CommercePage section="stores" />;
    case "stores": return <CommercePage section="stores" />;
    case "products": return <CommercePage section="products" />;
    case "orders": return <CommercePage section="orders" />;
    case "customers": return <CommercePage section="orders" />;
    case "wallet": return <WalletPage />;
    case "monetization": return <MonetizationPage />;
    case "ads": return <AdsPage />;
    case "campaigns": return <AdsPage />;
    case "audiences": return <AdsPage />;
    case "analytics": return <AnalyticsPage />;
    case "infrastructure": return <ConnectionsPage />;
    case "developers": return <ConnectionsPage />;
    case "messages": return <MessagesPage />;
    case "notifications": return <NotificationsPage />;
    case "communities": return <CommunitiesPage />;
    case "events": return <EventsPage />;
    case "connections": return <ConnectionsPage />;
    case "settings": return <SettingsPage />;
    case "help": return <HelpPage />;
    case "home":
    default: return <Feed />;
  }
}

/* ---------- mobile tab bar ---------- */
function MobileNav() {
  const { route, navigate, setCreateOpen, convos } = useAqua();
  const unreadM = convos.reduce((a, c) => a + c.unread, 0);
  const Item = ({ id, icon, label }: { id: string; icon: string; label: string }) => {
    const active = route.name === id || (id === "profile" && route.name === "profile");
    return (
      <button
        onClick={() => (id === "profile" ? navigate("profile", "marina") : navigate(id))}
        aria-label={label}
        className={"relative flex h-11 w-11 items-center justify-center rounded-full transition-all active:scale-90 " + (active ? "bg-gradient-to-br from-ocean-600 to-tide-500 text-white shadow-[0_6px_18px_rgba(0,119,182,0.4)]" : "text-ocean-800 hover:bg-ocean-100/60")}
      >
        <Icon name={icon} size={20} />
        {id === "messages" && unreadM > 0 && (
          <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-tide-400 px-1 text-[9px] font-bold text-white">{unreadM}</span>
        )}
      </button>
    );
  };
  return (
    <nav className="fixed inset-x-0 bottom-3 z-[70] px-4 md:hidden" aria-label="Primary mobile">
      <div className="glass-deep mx-auto flex max-w-md items-center justify-between rounded-full px-3 py-2">
        <Item id="home" icon="home" label="Home" />
        <Item id="search" icon="search" label="Search" />
        <button
          onClick={() => setCreateOpen(true)}
          aria-label="Create a post"
          className="flex h-13 w-13 -translate-y-4 items-center justify-center rounded-full bg-gradient-to-br from-ocean-600 to-tide-500 text-white shadow-[0_10px_28px_rgba(0,119,182,0.5)] transition-transform active:scale-90"
          style={{ height: 52, width: 52 }}
        >
          <Icon name="plus" size={22} sw={2.4} />
        </button>
        <Item id="messages" icon="chat" label="Messages" />
        <Item id="profile" icon="users" label="Profile" />
      </div>
    </nav>
  );
}

/* ---------- error boundary — a crash shows a glass card, never a blank page ---------- */
class Boundary extends React.Component<{ children: React.ReactNode }, { err: Error | null }> {
  state = { err: null as Error | null };
  static getDerivedStateFromError(err: Error) {
    return { err };
  }
  render() {
    if (this.state.err) {
      return (
        <div className="flex min-h-screen items-center justify-center p-6">
          <div className="glass-deep w-full max-w-md p-8 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-ocean-600 to-tide-500 text-white shadow-[0_10px_30px_rgba(0,119,182,0.4)]">
              <Icon name="drop" size={26} />
            </span>
            <h1 className="mt-4 font-display text-[20px] font-bold text-ink">A wave hit the hull</h1>
            <p className="mt-1.5 text-[13.5px] font-medium text-ink-soft">
              Something broke while rendering AQUA. Reload to get back on board.
            </p>
            <p className="mt-3 break-words rounded-[12px] bg-ocean-100/50 px-3 py-2 text-left text-[11px] font-semibold text-ocean-800">
              {String(this.state.err)}
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <button
                onClick={() => window.location.reload()}
                className="h-10 rounded-full bg-gradient-to-r from-ocean-600 to-tide-500 px-6 text-[13.5px] font-bold text-white shadow-[0_8px_24px_rgba(0,119,182,0.4)] transition-all hover:brightness-110 active:scale-95"
              >
                Reload AQUA
              </button>
              <button
                onClick={() => this.setState({ err: null })}
                className="h-10 rounded-full bg-ocean-100/70 px-5 text-[13.5px] font-bold text-ocean-800 transition-all hover:bg-ocean-100 active:scale-95"
              >
                Try again
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ---------- shell ---------- */
export default function App() {
  const route = useAqua((s) => s.route);
  const reduceMotion = useAqua((s) => s.reduceMotion);
  const reduceGlass = useAqua((s) => s.reduceGlass);

  useEffect(() => {
    document.body.dataset.reduceMotion = String(reduceMotion);
  }, [reduceMotion]);
  useEffect(() => {
    document.body.dataset.reduceGlass = String(reduceGlass);
  }, [reduceGlass]);

  /* "/" focuses global search */
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName) && !t.isContentEditable) {
        e.preventDefault();
        (document.querySelector('[aria-label="Search"]') as HTMLInputElement | null)?.focus();
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  return (
    <Boundary>
    <div className="min-h-full">
      <Ambient />
      <Header />

      <div className="mx-auto flex max-w-[1600px] items-start gap-5 px-3 pt-[86px] sm:px-5">
        <Sidebar />
        <AnimatePresence mode="wait">
          <motion.main
            key={route.name + (route.param ?? "")}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-w-0 flex-1 pt-4 md:pt-0"
          >
            <CurrentView />
          </motion.main>
        </AnimatePresence>
        <Widgets />
      </div>

      <MobileNav />
      <CreateModal />
      <Toasts />
    </div>
    </Boundary>
  );
}
