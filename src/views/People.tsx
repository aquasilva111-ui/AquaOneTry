import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "../icons";
import { useAqua } from "../store";
import { USERS, userById, COMMUNITIES, EVENTS } from "../data";
import { Avatar, Glass, Btn, Chip, PageHead, fmt } from "../components/ui";
import { PostCard } from "../components/Feed";

/* ---------- profiles directory ---------- */
export function ProfilesPage() {
  const { following, toggleFollow, navigate, toast } = useAqua();
  const [q, setQ] = useState("");
  const list = USERS.filter((u) => (u.name + u.role + u.focus).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHead kicker="Social graph" title="Profiles" sub="Identities across the network — creators, scientists, sellers and streamers, one relationship layer.">
        <div className="flex h-10 items-center gap-2 rounded-full border border-white/50 bg-white/30 px-4 backdrop-blur-xl">
          <Icon name="search" size={15} className="text-ocean-600" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter people…" className="w-36 bg-transparent text-[13px] font-medium outline-none placeholder:text-ink-faint" />
        </div>
      </PageHead>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
        {list.map((u, i) => {
          const me = u.id === "u1";
          const f = !!following[u.id];
          return (
            <motion.div key={u.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.4 }}>
              <Glass hover className="h-full p-5">
                <div className="flex items-start gap-3.5">
                  <button onClick={() => navigate("profile", u.handle)}><Avatar id={u.id} size={52} ring /></button>
                  <div className="min-w-0 flex-1">
                    <button onClick={() => navigate("profile", u.handle)} className="block truncate text-[15px] font-bold text-ink hover:text-ocean-600">{u.name}</button>
                    <p className="truncate text-[12px] font-medium text-ink-faint">@{u.handle} · {u.role}</p>
                    <div className="mt-1.5"><Chip tone={u.focus === "Science" ? "cyan" : "ocean"}>{u.focus}</Chip></div>
                  </div>
                </div>
                <p className="mt-3 line-clamp-2 min-h-[38px] text-[13px] font-medium leading-snug text-ink-soft">{u.bio}</p>
                <div className="mt-3.5 flex items-center justify-between border-t border-white/50 pt-3.5">
                  <p className="text-[12px] font-semibold text-ink-faint"><span className="font-display font-bold text-ink">{fmt(u.followers + (f ? 1 : 0))}</span> followers</p>
                  {me ? (
                    <Btn size="sm" variant="soft" onClick={() => navigate("profile", u.handle)}>View profile</Btn>
                  ) : (
                    <Btn size="sm" variant={f ? "soft" : "primary"} onClick={() => { toggleFollow(u.id); toast(f ? `Unfollowed @${u.handle}` : `Following @${u.handle}`, "users"); }}>
                      {f ? "Following" : "Follow"}
                    </Btn>
                  )}
                </div>
              </Glass>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- profile detail ---------- */
export function ProfilePage({ handle }: { handle: string }) {
  const u = USERS.find((x) => x.handle === handle) ?? userById("u1");
  const { posts, following, toggleFollow, navigate, toast, back } = useAqua();
  const [tab, setTab] = useState<"posts" | "media" | "about">("posts");
  const mine = posts.filter((p) => p.author === u.id);
  const media = mine.filter((p) => p.image || p.live || p.track);
  const f = !!following[u.id];
  const isMe = u.id === "u1";

  return (
    <div>
      <button onClick={back} className="mb-4 flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-bold text-ocean-700 transition-colors hover:bg-ocean-100/60"><Icon name="back" size={16} /> Back</button>
      <Glass className="overflow-hidden">
        <div className="relative h-40 sm:h-52">
          <img src={u.cover ?? "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200"} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/35 to-transparent" />
        </div>
        <div className="px-5 pb-5 sm:px-7">
          <div className="-mt-9 flex flex-wrap items-end justify-between gap-3">
            <Avatar id={u.id} size={84} ring />
            <div className="flex gap-2">
              {isMe ? (
                <Btn variant="soft" size="sm" icon="settings" onClick={() => navigate("settings")}>Edit profile</Btn>
              ) : (
                <>
                  <Btn variant="soft" size="sm" icon="chat" onClick={() => { navigate("messages"); toast(`Opening conversation with @${u.handle}`, "chat"); }}>Message</Btn>
                  <Btn size="sm" variant={f ? "soft" : "primary"} onClick={() => toggleFollow(u.id)}>{f ? "Following" : "Follow"}</Btn>
                </>
              )}
            </div>
          </div>
          <div className="mt-3.5">
            <h1 className="flex items-center gap-2 font-display text-[24px] font-bold text-ink">{u.name}
              {u.verified && <span className="text-tide-500"><Icon name="badge" size={20} /></span>}
            </h1>
            <p className="text-[13px] font-semibold text-ink-faint">@{u.handle} · {u.role}</p>
            <p className="mt-2 max-w-xl text-[14px] font-medium leading-relaxed text-ink-soft">{u.bio}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-[13px] font-semibold text-ink-faint">
              <span><span className="font-display font-bold text-ink">{fmt(u.followers + (f ? 1 : 0))}</span> followers</span>
              <span><span className="font-display font-bold text-ink">{fmt(u.following)}</span> following</span>
              <span><span className="font-display font-bold text-ink">{mine.length || 12}</span> posts</span>
              <span className="flex items-center gap-1"><Icon name="pin" size={13} /> Harbor District</span>
            </div>
          </div>
          <div className="mt-5 flex gap-1 rounded-full bg-ocean-100/50 p-1 sm:w-fit">
            {(["posts", "media", "about"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={"relative rounded-full px-4 py-1.5 text-[13px] font-bold capitalize transition-colors " + (tab === t ? "text-white" : "text-ocean-800 hover:text-ocean-600")}>
                {tab === t && <motion.span layoutId="ptab" className="absolute inset-0 rounded-full bg-gradient-to-r from-ocean-600 to-tide-500" />}
                <span className="relative">{t}</span>
              </button>
            ))}
          </div>
        </div>
      </Glass>

      <div className="mt-4 space-y-4">
        {tab === "posts" && (mine.length ? mine.map((p, i) => <PostCard key={p.id} post={p} index={i} />) : (
          <Glass className="p-10 text-center">
            <p className="font-display text-[17px] font-bold text-ink">Quiet waters</p>
            <p className="mt-1 text-[13.5px] font-medium text-ink-soft">@{u.handle} hasn't posted here yet — their content lives on connected platforms, AQUA keeps the references.</p>
            <Btn className="mt-4" variant="soft" onClick={() => navigate("connections")} icon="globe">View connections</Btn>
          </Glass>
        ))}
        {tab === "media" && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {(media.length ? media : []).map((p) => (
              <div key={p.id} className="glass group relative h-40 overflow-hidden">
                <img src={p.image ?? p.live?.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                {p.live && <span className="absolute left-2 top-2 rounded-full bg-rose-500/90 px-2 py-0.5 text-[9.5px] font-bold uppercase text-white">Live</span>}
              </div>
            ))}
            {media.length === 0 && <Glass className="col-span-full p-8 text-center text-[13.5px] font-medium text-ink-soft">Media from connected platforms renders here once linked.</Glass>}
          </div>
        )}
        {tab === "about" && (
          <div className="grid gap-4 md:grid-cols-2">
            <Glass className="p-5">
              <h3 className="mb-3 flex items-center gap-2 font-display text-[14.5px] font-bold text-ink"><Icon name="globe" size={16} className="text-tide-600" /> Connected presence</h3>
              <ul className="space-y-2.5 text-[13.5px] font-medium text-ink-soft">
                {["Personal site — marina.press", "Storefront — North Current (Shopify)", "Research profile — ORCID 0000-0002", "Newsletter — The Edge Ledger"].map((s) => (
                  <li key={s} className="flex items-center gap-2.5"><span className="h-1.5 w-1.5 rounded-full bg-tide-500" /> {s}</li>
                ))}
              </ul>
            </Glass>
            <Glass className="p-5">
              <h3 className="mb-3 flex items-center gap-2 font-display text-[14.5px] font-bold text-ink"><Icon name="chart" size={16} className="text-tide-600" /> Public metrics</h3>
              <div className="grid grid-cols-2 gap-3">
                {[["12.8K", "followers"], ["94%", "reply rate"], ["4.9★", "shop rating"], ["214", "wiki citations"]].map(([v, l]) => (
                  <div key={l} className="glass-inset rounded-[14px] p-3"><p className="font-display text-[19px] font-bold text-ocean-800">{v}</p><p className="text-[11px] font-semibold text-ink-faint">{l}</p></div>
                ))}
              </div>
            </Glass>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- communities ---------- */
export function CommunitiesPage() {
  const [joined, setJoined] = useState<Record<string, boolean>>({ cm2: true });
  const { toast } = useAqua();
  return (
    <div>
      <PageHead kicker="Social graph" title="Communities" sub="Persistent rooms for the people your graph already knows you belong with.">
        <Btn icon="plus" size="sm">New community</Btn>
      </PageHead>
      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
        {COMMUNITIES.map((c, i) => {
          const j = !!joined[c.id];
          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Glass hover className="h-full p-5">
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-[16px] text-white shadow-lg" style={{ background: `linear-gradient(140deg, ${c.hue}, #00b4d8)` }}>
                    <Icon name={c.icon} size={22} />
                  </span>
                  <Chip tone={j ? "green" : "slate"}>{j ? "Member" : "Public"}</Chip>
                </div>
                <h3 className="mt-3 font-display text-[16px] font-bold text-ink">{c.name}</h3>
                <p className="mt-1 text-[13px] font-medium leading-snug text-ink-soft">{c.desc}</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/50 pt-3.5">
                  <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink-faint"><Icon name="users" size={14} /> {c.members}</span>
                  <Btn size="sm" variant={j ? "soft" : "primary"} onClick={() => { setJoined({ ...joined, [c.id]: !j }); toast(j ? `Left ${c.name}` : `Joined ${c.name}`, "community"); }}>
                    {j ? "Joined" : "Join"}
                  </Btn>
                </div>
              </Glass>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- events ---------- */
export function EventsPage() {
  const [rsvp, setRsvp] = useState<Record<string, string>>({ e2: "going" });
  const { toast } = useAqua();
  return (
    <div>
      <PageHead kicker="Event graph" title="Events" sub="RSVPs are edges in the graph — AQUA stores the relationship, the organizer keeps the guest list.">
        <Btn icon="plus" size="sm">Create event</Btn>
      </PageHead>
      <div className="space-y-3.5">
        {EVENTS.map((e, i) => {
          const state = rsvp[e.id];
          return (
            <motion.div key={e.id} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
              <Glass hover className="flex flex-wrap items-center gap-4 p-4.5 p-5">
                <span className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-[18px] text-white shadow-lg" style={{ background: `linear-gradient(140deg, ${e.hue}, #00b4d8)` }}>
                  <span className="text-[9px] font-bold uppercase tracking-widest opacity-80">{e.date.split("·")[0].trim()}</span>
                  <span className="font-display text-[19px] font-bold leading-none">{e.date.split("·")[1]?.trim().split(" ")[1] ?? "—"}</span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-[15.5px] font-bold text-ink">{e.title}</h3>
                    <Chip tone={e.kind === "Live" ? "cyan" : "ocean"}>{e.kind}</Chip>
                  </div>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12.5px] font-medium text-ink-faint">
                    <span className="flex items-center gap-1"><Icon name="clock" size={12} /> {e.date}</span>
                    <span className="flex items-center gap-1"><Icon name="pin" size={12} /> {e.place}</span>
                    <span className="flex items-center gap-1"><Icon name="users" size={12} /> {fmt(e.going + (state === "going" ? 1 : 0))} going</span>
                  </p>
                </div>
                <div className="flex gap-2">
                  <Btn size="sm" variant={state === "going" ? "primary" : "soft"} onClick={() => { setRsvp({ ...rsvp, [e.id]: "going" }); toast("You're going — added to your calendar edge", "calendar"); }}>Going</Btn>
                  <Btn size="sm" variant={state === "maybe" ? "cyan" : "ghost"} onClick={() => setRsvp({ ...rsvp, [e.id]: "maybe" })}>Interested</Btn>
                </div>
              </Glass>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
