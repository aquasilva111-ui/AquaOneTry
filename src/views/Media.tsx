import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "../icons";
import { useAqua } from "../store";
import { PHOTOS, VIDEOS, MOVIES, TRACKS, LIVES, PRODUCTS } from "../data";
import { Glass, Btn, Chip, PageHead, Modal, fmt, Avatar } from "../components/ui";

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- photos ---------- */
export function PhotosPage() {
  const [open, setOpen] = useState<string | null>(null);
  const photo = PHOTOS.find((p) => p.id === open);
  return (
    <div>
      <PageHead kicker="Content graph" title="Photos" sub="Media stays on the owner's storage — AQUA keeps the reference, the license and the interactions.">
        <Btn icon="camera" size="sm">Upload</Btn>
      </PageHead>
      <div className="columns-2 gap-3.5 lg:columns-3">
        {PHOTOS.map((p, i) => (
          <motion.button key={p.id} onClick={() => setOpen(p.id)}
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, duration: 0.45, ease }}
            className="glass group relative mb-3.5 block w-full overflow-hidden text-left">
            <img src={p.src} alt={p.title} style={{ height: p.h }} className="w-full rounded-[23px] object-cover transition-transform duration-700 group-hover:scale-[1.045]" loading="lazy" />
            <div className="pointer-events-none absolute inset-0 rounded-[23px] bg-gradient-to-t from-ocean-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between opacity-0 transition-all duration-300 group-hover:opacity-100">
              <span>
                <span className="block text-[13px] font-bold text-white">{p.title}</span>
                <span className="block text-[11px] font-semibold text-white/75">{p.by}</span>
              </span>
              <span className="flex gap-1.5 text-white"><Icon name="heart" size={15} /><Icon name="comment" size={15} /></span>
            </div>
          </motion.button>
        ))}
      </div>
      <Modal open={!!photo} onClose={() => setOpen(null)} w={760}>
        {photo && (
          <div>
            <img src={photo.src} alt={photo.title} className="w-full rounded-[18px] object-cover" />
            <div className="mt-4 flex items-center justify-between">
              <div><p className="font-display text-[16px] font-bold text-ink">{photo.title}</p><p className="text-[12.5px] font-medium text-ink-faint">by {photo.by}</p></div>
              <div className="flex gap-2">
                <Btn size="sm" variant="soft" icon="heart">128</Btn>
                <Btn size="sm" variant="soft" icon="bookmark" onClick={() => {}}>Save</Btn>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

/* ---------- videos ---------- */
export function VideosPage() {
  const { toast } = useAqua();
  return (
    <div>
      <PageHead kicker="Content graph" title="Videos" sub="Watch time flows into the event graph as aggregates — never as raw viewing history.">
        <Btn icon="video" size="sm" onClick={() => toast("Upload started — processing at the edge", "video")}>Upload</Btn>
      </PageHead>
      <div className="grid gap-4 sm:grid-cols-2">
        {VIDEOS.map((v, i) => (
          <motion.button key={v.id} onClick={() => toast("Now playing: " + v.title, "play")}
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, duration: 0.45, ease }}
            className="glass group overflow-hidden text-left transition-all hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(2,32,71,0.16)]">
            <div className="relative flex h-44 items-center justify-center" style={{ background: `linear-gradient(135deg, ${v.tint[0]}, ${v.tint[1]})` }}>
              <span className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110"><Icon name="play" size={22} /></span>
              <span className="absolute bottom-2.5 right-2.5 rounded-full bg-ocean-950/60 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">{v.length}</span>
            </div>
            <div className="p-4">
              <h3 className="truncate font-display text-[15px] font-bold text-ink group-hover:text-ocean-600">{v.title}</h3>
              <p className="mt-0.5 text-[12px] font-semibold text-ink-faint">{v.by} · {v.views} views</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

/* ---------- movies ---------- */
export function MoviesPage() {
  const { toast } = useAqua();
  return (
    <div>
      <PageHead kicker="Content graph" title="Movies" sub="Feature-length work from the network's filmmakers — rentals settle straight into creator wallets.">
        <Btn icon="film" size="sm" onClick={() => toast("Submission portal opens May 1", "film")}>Submit film</Btn>
      </PageHead>
      <div className="space-y-4">
        {MOVIES.map((m, i) => (
          <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <Glass hover className="flex flex-wrap items-center gap-5 p-5">
              <div className="flex h-36 w-60 shrink-0 items-center justify-center rounded-[18px] text-white" style={{ background: `linear-gradient(135deg, ${m.tint[0]}, ${m.tint[1]})` }}>
                <div className="text-center">
                  <Icon name="film" size={30} className="mx-auto opacity-70" />
                  <p className="mt-2 font-display text-[13px] font-bold">{m.title}</p>
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-[19px] font-bold text-ink">{m.title}</h3>
                <p className="mt-0.5 text-[13px] font-semibold text-ink-faint">Directed by {m.director} · {m.year} · {m.runtime}</p>
                <div className="mt-2.5 flex gap-1.5">{["Documentary", "Blue economy", "4K"].map((t) => <Chip key={t} tone="ocean">{t}</Chip>)}</div>
                <p className="mt-2.5 max-w-lg text-[13px] font-medium leading-relaxed text-ink-soft">A quiet year on the water, told through ledgers, tides and the people who keep both honest.</p>
              </div>
              <div className="flex flex-col gap-2">
                <Btn icon="play" onClick={() => toast("Renting " + m.title + " — $6 to creator wallet", "film")}>Rent · $6</Btn>
                <Btn variant="soft" icon="bookmark" onClick={() => toast("Added to watchlist", "bookmark")}>Watchlist</Btn>
              </div>
            </Glass>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ---------- music ---------- */
export function MusicPage() {
  const { toast } = useAqua();
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [sec, setSec] = useState(0);
  const track = TRACKS[idx];

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setSec((s) => (s + 1 >= track.length ? (setIdx((i) => (i + 1) % TRACKS.length), 0) : s + 1)), 1000);
    return () => clearInterval(t);
  }, [playing, track.length]);

  const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div>
      <PageHead kicker="Content graph" title="Music" sub="Tips and lossless sales route through the wallet — artists see the ledger, fans see the impact.">
        <Btn icon="music" size="sm" onClick={() => toast("Track uploaded to AQUA Music", "music")}>Upload track</Btn>
      </PageHead>

      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <Glass className="p-5">
          <div className="space-y-1.5">
            {TRACKS.map((t, i) => (
              <button key={t.id} onClick={() => { setIdx(i); setSec(0); setPlaying(true); }}
                className={"flex w-full items-center gap-3.5 rounded-[16px] px-3.5 py-2.5 text-left transition-all " + (i === idx ? "glass-inset shadow-[0_6px_18px_rgba(2,32,71,0.08)]" : "hover:bg-ocean-100/50")}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-ocean-600 to-tide-500 text-white shadow-md">
                  {i === idx && playing ? (
                    <span className="flex h-4 items-end gap-[2.5px]">{[0, 1, 2].map((b) => <span key={b} className="eq-bar w-[3px] rounded-full bg-white" style={{ height: 15, animationDelay: `${b * 0.15}s` }} />)}</span>
                  ) : <Icon name="music" size={15} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={"block truncate text-[14px] font-bold " + (i === idx ? "text-ocean-700" : "text-ink")}>{t.title}</span>
                  <span className="block text-[11.5px] font-medium text-ink-faint">{t.artist} · {t.plays} plays</span>
                </span>
                <span className="font-display text-[12px] font-bold text-ink-faint">{mmss(t.length)}</span>
              </button>
            ))}
          </div>
        </Glass>

        {/* player */}
        <div className="space-y-4">
          <Glass className="overflow-hidden">
            <div className="relative flex h-40 items-center justify-center" style={{ background: "linear-gradient(150deg, #05507d, #00b4d8)" }}>
              <span className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.55) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
              <motion.div animate={playing ? { rotate: 360 } : {}} transition={{ repeat: playing ? Infinity : 0, duration: 6, ease: "linear" }}
                className="flex h-24 w-24 items-center justify-center rounded-full border-8 border-ocean-950/30 bg-ocean-950/50 backdrop-blur-sm">
                <span className="h-3.5 w-3.5 rounded-full bg-white" />
              </motion.div>
            </div>
            <div className="p-5">
              <p className="truncate font-display text-[16.5px] font-bold text-ink">{track.title}</p>
              <p className="text-[12.5px] font-semibold text-ink-faint">{track.artist}</p>
              <div className="mt-4">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-ocean-100/70">
                  <div className="h-full rounded-full bg-gradient-to-r from-ocean-600 to-tide-500 transition-all duration-1000 ease-linear" style={{ width: `${(sec / track.length) * 100}%` }} />
                </div>
                <div className="mt-1.5 flex justify-between text-[10.5px] font-bold text-ink-faint"><span>{mmss(sec)}</span><span>{mmss(track.length)}</span></div>
              </div>
              <div className="mt-3 flex items-center justify-center gap-3">
                <button onClick={() => { setIdx((idx - 1 + TRACKS.length) % TRACKS.length); setSec(0); }} aria-label="Previous" className="flex h-10 w-10 items-center justify-center rounded-full text-ocean-700 transition-all hover:bg-ocean-100/60 active:scale-90"><Icon name="skipb" size={18} /></button>
                <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"} className="flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-r from-ocean-600 to-tide-500 text-white shadow-[0_10px_26px_rgba(0,119,182,0.45)] transition-transform active:scale-90" style={{ height: 52, width: 52 }}>
                  <Icon name={playing ? "pause" : "play"} size={22} />
                </button>
                <button onClick={() => { setIdx((idx + 1) % TRACKS.length); setSec(0); }} aria-label="Next" className="flex h-10 w-10 items-center justify-center rounded-full text-ocean-700 transition-all hover:bg-ocean-100/60 active:scale-90"><Icon name="skipf" size={18} /></button>
              </div>
              <div className="mt-4 flex justify-center gap-2">
                <Btn size="sm" variant="soft" icon="heart" onClick={() => toast("Liked — added to your taste graph", "heart")}>Like</Btn>
                <Btn size="sm" variant="soft" icon="gift" onClick={() => toast("Sent a $3 tip to " + track.artist, "gift")}>Tip $3</Btn>
              </div>
            </div>
          </Glass>
          <Glass className="p-4 text-[12px] font-medium leading-relaxed text-ink-soft">
            <p className="mb-1 flex items-center gap-1.5 font-display text-[13px] font-bold text-ink"><Icon name="coins" size={14} className="text-tide-600" /> Artist ledger</p>
            This month: <span className="font-bold text-ocean-700">4,120 plays</span> → <span className="font-bold text-ocean-700">$186.40</span> settled, tips included. No middlemen between the graph and the wallet.
          </Glass>
        </div>
      </div>
    </div>
  );
}

/* ---------- live ---------- */
export function LivePage() {
  const { toast } = useAqua();
  const [lives, setLives] = useState(LIVES.map((l) => ({ ...l })));
  useEffect(() => {
    const t = setInterval(() => setLives((ls) => ls.map((l) => ({ ...l, viewers: Math.max(40, l.viewers + Math.floor(Math.random() * 81) - 30) }))), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div>
      <PageHead kicker="Content graph" title="Live" sub="Streams from the network right now. Viewer counts are live edges in the event graph.">
        <Btn icon="live" size="sm" onClick={() => toast("You're set to go live — encoder keys in Settings → Connections", "live")}>Go live</Btn>
      </PageHead>
      <div className="grid gap-4 sm:grid-cols-2">
        {lives.map((l, i) => (
          <motion.button key={l.id} onClick={() => toast(`Joining “${l.title}”`, "live")}
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, duration: 0.45, ease }}
            className="glass group relative h-60 overflow-hidden text-left">
            <img src={l.image} alt={l.title} className="h-full w-full rounded-[23px] object-cover transition-transform duration-700 group-hover:scale-[1.05]" loading="lazy" />
            <div className="absolute inset-0 rounded-[23px] bg-gradient-to-t from-ocean-950/80 via-ocean-950/10 to-transparent" />
            <span className="absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-full bg-rose-500/90 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-white" /> Live
            </span>
            <span className="absolute right-3.5 top-3.5 flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-[12px] font-bold text-white backdrop-blur-md"><Icon name="eye" size={13} /> {fmt(l.viewers)}</span>
            <div className="absolute bottom-3.5 left-3.5 right-3.5">
              <p className="font-display text-[16px] font-bold leading-snug text-white">{l.title}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 backdrop-blur-md"><Icon name="mic" size={13} className="text-white" /></span>
                <span className="text-[12.5px] font-bold text-white/90">{l.host}</span>
                <span className="ml-auto rounded-full bg-tide-500/90 px-2.5 py-1 text-[10.5px] font-bold text-white">{l.tag}</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

/* ---------- marketplace ---------- */
export function MarketplacePage() {
  const { addToCart, toast } = useAqua();
  const [filter, setFilter] = useState("All");
  const platforms = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.store)))];
  const list = PRODUCTS.filter((p) => filter === "All" || p.store === filter);
  return (
    <div>
      <PageHead kicker="Product graph" title="Marketplace" sub="Every listing is a node — products, stores, campaigns and creators connected into one discoverable graph.">
        <Btn icon="plus" size="sm" onClick={() => toast("Listing draft created", "store")}>Sell something</Btn>
      </PageHead>
      <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1">
        {platforms.map((p) => (
          <Chip key={p} active={filter === p} tone={filter === p ? "ocean" : "slate"} onClick={() => setFilter(p)}>{p}</Chip>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 2xl:grid-cols-4">
        {list.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.045, duration: 0.4, ease }}>
            <Glass hover className="flex h-full flex-col overflow-hidden">
              <div className="relative h-36 overflow-hidden bg-ocean-100/40">
                {p.id === "pr1" || p.id === "pr3" ? (
                  <img src={p.id === "pr1" ? PRODUCTS[0] && "https://image.qwenlm.ai/generated-images/4859c8c0-c766-4fff-878c-f90a7403d131/_result.png" : "https://image.qwenlm.ai/generated-images/140eb479-5a9a-49be-98bb-2db98afc3160/_result.png"} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center" style={{ background: `linear-gradient(135deg, hsl(${(i * 47) % 360} 45% 88%), hsl(${200 + (i * 31) % 40} 70% 82%))` }}>
                    <Icon name={p.id.startsWith("pr7") ? "music" : p.id.startsWith("pr6") ? "film" : p.id.startsWith("pr4") ? "book" : "cart"} size={34} className="text-ocean-600/70" />
                  </div>
                )}
                <span className="absolute left-2.5 top-2.5 rounded-full bg-white/75 px-2 py-0.5 text-[10px] font-bold text-ocean-800 backdrop-blur-md">{p.store}</span>
              </div>
              <div className="flex flex-1 flex-col p-3.5">
                <h3 className="line-clamp-1 text-[13.5px] font-bold text-ink">{p.name}</h3>
                <p className="mt-0.5 text-[11px] font-semibold text-ink-faint">{p.sold} sold · stock {p.stock > 900 ? "∞" : p.stock}</p>
                <div className="mt-auto flex items-center justify-between pt-2.5">
                  <span className="font-display text-[16.5px] font-bold text-ocean-700">${p.price}</span>
                  <button onClick={() => { addToCart(); toast(`${p.name} added to cart`, "cart"); }} aria-label="Add to cart"
                    className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-gradient-to-r from-ocean-600 to-tide-500 text-white shadow-[0_5px_14px_rgba(0,119,182,0.4)] transition-transform hover:scale-110 active:scale-90" style={{ height: 34, width: 34 }}>
                    <Icon name="cart" size={15} />
                  </button>
                </div>
              </div>
            </Glass>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* keep Avatar import used for future embeds */
export const _mediaUtils = { Avatar };
export const _anim = { AnimatePresence };
