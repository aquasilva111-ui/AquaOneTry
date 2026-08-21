import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "../icons";
import { useAqua, morePosts } from "../store";
import { userById, IMG, type Post } from "../data";
import { Avatar, Glass, Btn, Chip, Modal, fmt } from "./ui";

/* ================= composer ================= */
function ComposerBody({ compact = false }: { compact?: boolean }) {
  const { publish } = useAqua();
  const [text, setText] = useState("");
  const [img, setImg] = useState<string | null>(null);
  const [pollOn, setPollOn] = useState(false);
  const [opts, setOpts] = useState(["", ""]);
  const imgCycle = [IMG.reef, IMG.lake, IMG.city, IMG.drop];
  const imgIdx = img ? imgCycle.indexOf(img) : -1;

  const canPost = text.trim().length > 0 && (!pollOn || (opts[0].trim() && opts[1].trim()));
  const doPublish = () => {
    if (!canPost) return;
    publish(
      text.trim(),
      img ?? undefined,
      pollOn ? { question: text.trim(), options: opts.filter((o) => o.trim()), votes: opts.map(() => 0) } : undefined
    );
    setText(""); setImg(null); setPollOn(false); setOpts(["", ""]);
  };

  return (
    <div>
      <div className="flex gap-3">
        <Avatar id="u1" size={compact ? 38 : 44} ring />
        <textarea
          value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Share with your network — a thought, a source, a signal…"
          rows={compact ? 2 : 3}
          className="w-full resize-none rounded-[16px] bg-white/25 px-4 py-3 text-[14.5px] font-medium text-ink outline-none transition-shadow placeholder:text-ink-faint focus:shadow-[inset_0_0_0_2px_rgba(0,180,216,0.35)]"
          aria-label="Compose a post"
        />
      </div>

      {img && (
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="relative mt-3 overflow-hidden rounded-[18px]">
          <img src={img} alt="attachment" className="max-h-72 w-full object-cover" />
          <button onClick={() => setImg(null)} aria-label="Remove image" className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-ocean-950/50 text-white backdrop-blur-md transition-colors hover:bg-rose-500/80"><Icon name="x" size={15} /></button>
        </motion.div>
      )}

      {pollOn && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-3 space-y-2 overflow-hidden">
          {opts.map((o, i) => (
            <div key={i} className="flex items-center gap-2">
              <input value={o} onChange={(e) => setOpts(opts.map((x, j) => (j === i ? e.target.value : x)))}
                placeholder={`Option ${i + 1}`}
                className="h-10 flex-1 rounded-full border border-white/50 bg-white/30 px-4 text-[13.5px] font-medium outline-none placeholder:text-ink-faint focus:ring-2 focus:ring-tide-400/50" />
              {opts.length > 2 && <button onClick={() => setOpts(opts.filter((_, j) => j !== i))} aria-label="Remove option" className="text-ink-faint hover:text-rose-500"><Icon name="x" size={16} /></button>}
            </div>
          ))}
          {opts.length < 4 && <button onClick={() => setOpts([...opts, ""])} className="text-[12px] font-bold text-tide-600 hover:text-ocean-700">+ Add option</button>}
        </motion.div>
      )}

      <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
        <button onClick={() => { setImg(imgIdx >= 0 && imgIdx < imgCycle.length - 1 ? imgCycle[imgIdx + 1] : imgCycle[0]); setPollOn(false); }}
          className={"flex h-9 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-bold transition-colors " + (img ? "bg-tide-100 text-tide-700" : "text-ocean-700 hover:bg-ocean-100/60")}>
          <Icon name="camera" size={15} /> Photo
        </button>
        <button onClick={() => { setPollOn(!pollOn); setImg(null); }}
          className={"flex h-9 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-bold transition-colors " + (pollOn ? "bg-tide-100 text-tide-700" : "text-ocean-700 hover:bg-ocean-100/60")}>
          <Icon name="poll" size={15} /> Poll
        </button>
        <span className="flex h-9 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-bold text-ocean-700 opacity-70"><Icon name="pin" size={15} /> Harbor District</span>
        <span className={"ml-auto text-[11.5px] font-bold " + (text.length > 480 ? "text-rose-500" : "text-ink-faint")}>{text.length}/500</span>
        <Btn size="sm" onClick={doPublish} disabled={!canPost} icon="send" className="ml-2">Publish</Btn>
      </div>
    </div>
  );
}

export function CreateModal() {
  const { createOpen, setCreateOpen } = useAqua();
  return (
    <Modal open={createOpen} onClose={() => setCreateOpen(false)} w={600}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-[19px] font-bold text-ink">Create a post</h2>
        <button onClick={() => setCreateOpen(false)} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full text-ink-faint transition-colors hover:bg-ocean-100/60 hover:text-ink"><Icon name="x" size={17} /></button>
      </div>
      <ComposerBody />
    </Modal>
  );
}

/* ================= post embeds ================= */
function PollEmbed({ post }: { post: Post }) {
  const { pollVotes, votePoll } = useAqua();
  const voted = pollVotes[post.id];
  const p = post.poll!;
  const votes = p.votes.map((v, i) => v + (voted === i ? 1 : 0));
  const total = votes.reduce((a, b) => a + b, 0) || 1;
  return (
    <div className="mt-3 space-y-2">
      {p.options.map((o, i) => {
        const pct = Math.round((votes[i] / total) * 100);
        const chosen = voted === i;
        return voted === undefined ? (
          <button key={i} onClick={() => votePoll(post.id, i)}
            className="glass-ghost group flex w-full items-center justify-between rounded-full px-4 py-2.5 text-left text-[13.5px] font-semibold text-ocean-800 transition-all hover:scale-[1.015] hover:bg-tide-100/70 active:scale-[0.99]">
            {o}
            <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-ocean-300 text-transparent transition-colors group-hover:border-tide-500"><Icon name="check" size={11} sw={3} /></span>
          </button>
        ) : (
          <div key={i} className={"relative overflow-hidden rounded-full border px-4 py-2.5 text-[13.5px] font-semibold " + (chosen ? "border-tide-400/60 text-ocean-900" : "border-white/50 text-ink-soft")}>
            <motion.div initial={{ width: 0 }} animate={{ width: pct + "%" }} transition={{ duration: 0.8, ease: "easeOut" }}
              className={"absolute inset-y-0 left-0 " + (chosen ? "bg-gradient-to-r from-tide-300/70 to-ocean-300/70" : "bg-ocean-100/60")} />
            <span className="relative flex items-center justify-between">
              <span className="flex items-center gap-1.5">{chosen && <Icon name="check" size={13} sw={3} className="text-tide-600" />}{o}</span>
              <span className="font-display">{pct}%</span>
            </span>
          </div>
        );
      })}
      <p className="pt-1 text-[11.5px] font-medium text-ink-faint">
        {fmt(total)} votes · {voted !== undefined ? "You voted · results live" : "Vote to see live results"}
      </p>
    </div>
  );
}

function CommentsBlock({ post }: { post: Post }) {
  const { myComments, addComment } = useAqua();
  const [text, setText] = useState("");
  const all = [...post.comments, ...(myComments[post.id] ?? [])];
  const submit = () => {
    if (!text.trim()) return;
    addComment(post.id, text.trim());
    setText("");
  };
  return (
    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
      <div className="mt-3 space-y-3 border-t border-white/50 pt-3.5">
        {all.length === 0 && <p className="text-[12.5px] font-medium text-ink-faint">No comments yet — start the current.</p>}
        {all.map((c) => (
          <div key={c.id} className="flex gap-2.5">
            <Avatar id={c.author} size={30} />
            <div className="glass-ghost min-w-0 flex-1 rounded-[14px] px-3.5 py-2.5">
              <p className="flex items-baseline gap-2">
                <span className="text-[12.5px] font-bold text-ink">{userById(c.author).name}</span>
                <span className="text-[10.5px] font-medium text-ink-faint">{c.time}</span>
              </p>
              <p className="text-[13px] font-medium leading-snug text-ink-soft">{c.text}</p>
            </div>
          </div>
        ))}
        <div className="flex items-center gap-2.5">
          <Avatar id="u1" size={30} />
          <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Reply…" className="h-9.5 flex-1 rounded-full border border-white/50 bg-white/30 px-4 text-[13px] font-medium outline-none placeholder:text-ink-faint focus:ring-2 focus:ring-tide-400/50" style={{ height: 38 }} />
          <button onClick={submit} aria-label="Send comment" className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-ocean-600 to-tide-500 text-white shadow-[0_5px_14px_rgba(0,119,182,0.35)] transition-transform active:scale-90 disabled:opacity-40" disabled={!text.trim()}>
            <Icon name="send" size={15} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function MusicEmbed({ track }: { track: NonNullable<Post["track"]> }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="glass-inset mt-3 flex items-center gap-3.5 rounded-[18px] p-3.5">
      <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-ocean-600 to-tide-500 text-white shadow-[0_6px_18px_rgba(0,119,182,0.4)] transition-transform active:scale-90">
        <Icon name={playing ? "pause" : "play"} size={19} />
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-bold text-ink">{track.title}</p>
        <p className="text-[11.5px] font-medium text-ink-faint">{track.artist} · {track.length} · {track.plays} plays</p>
      </div>
      <div className="flex h-6 items-end gap-[3px]" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={"w-[3.5px] rounded-full bg-tide-500 " + (playing ? "eq-bar" : "")} style={{ height: playing ? undefined : 6 + (i % 3) * 4, animationDelay: `${i * 0.13}s`, ...(playing ? { height: 22 } : {}) }} />
        ))}
      </div>
    </div>
  );
}

function LiveEmbed({ live }: { live: NonNullable<Post["live"]> }) {
  const { navigate } = useAqua();
  const [v, setV] = useState(live.viewers);
  useEffect(() => {
    const t = setInterval(() => setV((x) => Math.max(50, x + Math.floor(Math.random() * 61) - 22)), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <button onClick={() => navigate("live")} className="group relative mt-3 block w-full overflow-hidden rounded-[18px] text-left">
      <img src={live.image} alt={live.title} className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/75 via-transparent to-transparent" />
      <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-rose-500/90 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
        <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-white" /> Live
      </span>
      <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[11.5px] font-bold text-white backdrop-blur-md"><Icon name="eye" size={12} /> {fmt(v)} watching</span>
      <span className="absolute bottom-3 left-3 right-3 flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-transform group-hover:scale-110"><Icon name="play" size={16} /></span>
        <span className="text-[14px] font-bold text-white">{live.title}</span>
        <span className="ml-auto rounded-full bg-tide-500/90 px-2.5 py-1 text-[10.5px] font-bold text-white">{live.tag}</span>
      </span>
    </button>
  );
}

/* ================= post card ================= */
export function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  const { liked, bookmarked, reposted, toggleLike, toggleBookmark, toggleRepost, addToCart, toast, navigate } = useAqua();
  const myCommentCount = useAqua((s) => s.myComments[post.id]?.length ?? 0);
  const [showComments, setShowComments] = useState(false);
  const author = userById(post.author);
  const isLiked = !!liked[post.id];
  const isBm = !!bookmarked[post.id];
  const isRp = !!reposted[post.id];
  const commentCount = post.comments.length + myCommentCount;

  const share = () => {
    try { navigator.clipboard?.writeText(`https://aqua.social/${author.handle}/status/${post.id}`); } catch { /* clipboard unavailable */ }
    toast("Link copied to clipboard", "link");
  };

  const ActionBtn = ({ icon, label, count, active, activeClass = "text-ocean-600", onClick }: { icon: string; label: string; count?: string | number; active?: boolean; activeClass?: string; onClick: () => void }) => (
    <button onClick={onClick} aria-label={label} aria-pressed={active}
      className={"group/a flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12.5px] font-bold transition-all active:scale-90 " + (active ? activeClass : "text-ink-faint hover:bg-ocean-100/60 hover:text-ocean-700")}>
      <motion.span animate={active ? { scale: [1, 1.35, 1] } : {}} transition={{ duration: 0.35 }}>
        <Icon name={icon} size={17} className={active ? "" : "transition-transform group-hover/a:-translate-y-0.5"} />
      </motion.span>
      {count !== undefined && <span>{typeof count === "number" ? fmt(count) : count}</span>}
    </button>
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index % 5, 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <Glass hover className="p-5">
        {/* header */}
        <div className="flex items-start gap-3">
          <button onClick={() => navigate("profile", author.handle)} className="transition-transform hover:scale-105"><Avatar id={post.author} size={44} /></button>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <button onClick={() => navigate("profile", author.handle)} className="text-[14.5px] font-bold text-ink hover:text-ocean-600">{author.name}</button>
              <span className="text-[12.5px] font-medium text-ink-faint">@{author.handle} · {post.time}</span>
              {post.module && <Chip tone="cyan">{post.module}</Chip>}
            </div>
            <p className="text-[12px] font-medium text-ink-faint">{author.role}</p>
          </div>
          <button aria-label="More options" className="flex h-8 w-8 items-center justify-center rounded-full text-ink-faint transition-colors hover:bg-ocean-100/60 hover:text-ink"><Icon name="dots" size={18} sw={2.6} /></button>
        </div>

        {/* body */}
        <p className="mt-3 whitespace-pre-line text-[14.5px] font-medium leading-relaxed text-ink">
          {post.text.split(/(#[\w]+)/g).map((part, i) =>
            part.startsWith("#") ? <button key={i} onClick={() => navigate("search", part.slice(1))} className="font-bold text-tide-600 hover:underline">{part}</button> : part
          )}
        </p>

        {post.repostOf && (
          <div className="glass-inset mt-3 rounded-[16px] p-3.5">
            <p className="flex items-center gap-2 text-[12.5px] font-bold text-ink"><Avatar id={post.repostOf.author} size={22} /> {userById(post.repostOf.author).name}</p>
            <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-ink-soft">{post.repostOf.text}</p>
          </div>
        )}

        {post.image && (
          <div className={"group relative mt-3.5 overflow-hidden rounded-[18px] " + (post.tall ? "max-h-[420px]" : "")}>
            <img src={post.image} alt="" className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" style={post.tall ? { maxHeight: 420 } : undefined} />
          </div>
        )}

        {post.poll && <PollEmbed post={post} />}

        {post.product && (
          <div className="glass-inset mt-3.5 flex items-center gap-4 rounded-[18px] p-3.5">
            <img src={post.product.image} alt={post.product.name} className="h-20 w-20 rounded-[14px] object-cover shadow-md" loading="lazy" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-bold text-ink">{post.product.name}</p>
              <p className="text-[11.5px] font-medium text-ink-faint">via {post.product.store} · synced listing</p>
              <p className="mt-1 font-display text-[17px] font-bold text-ocean-700">${post.product.price}<span className="text-[11px] font-semibold text-ink-faint">.00</span></p>
            </div>
            <Btn size="sm" icon="cart" onClick={() => { addToCart(); toast("Added to cart", "cart"); }}>Add</Btn>
          </div>
        )}

        {post.book && (
          <div className="glass-inset mt-3.5 flex items-center gap-4 rounded-[18px] p-3.5">
            <span className="flex h-20 w-14 shrink-0 items-end justify-center rounded-[6px] p-1.5 shadow-[0_8px_20px_rgba(2,32,71,0.25)] transition-transform hover:-rotate-2" style={{ background: `linear-gradient(150deg, ${post.book.tint[0]}, ${post.book.tint[1]})` }}>
              <span className="text-center text-[7.5px] font-bold leading-tight text-white/90">{post.book.title}</span>
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-bold text-ink">{post.book.title}</p>
              <p className="text-[11.5px] font-medium text-ink-faint">{post.book.author} · {post.book.pages} pages</p>
              <p className="mt-1 flex items-center gap-1 text-[12px] font-bold text-amber-600"><Icon name="star" size={12} /> {post.book.rating} · staff pick</p>
            </div>
            <Btn size="sm" variant="soft" icon="bookmark" onClick={() => toast("Added to your library", "book")}>Library</Btn>
          </div>
        )}

        {post.article && (
          <button onClick={() => navigate("wiki")} className="glass-inset mt-3.5 flex w-full items-center gap-3.5 rounded-[18px] p-3.5 text-left transition-all hover:shadow-[0_10px_26px_rgba(2,32,71,0.12)]">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-ocean-600 to-tide-500 text-white"><Icon name="wiki" size={20} /></span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] font-bold text-ink">{post.article.title}</span>
              <span className="block text-[11.5px] font-medium text-ink-faint">{post.article.source} · {post.article.read} read · {post.article.category}</span>
            </span>
            <Icon name="out" size={16} className="shrink-0 text-ink-faint" />
          </button>
        )}

        {post.track && <MusicEmbed track={post.track} />}
        {post.live && <LiveEmbed live={post.live} />}

        {post.external && (
          <div className="glass-inset mt-3.5 rounded-[18px] p-3.5">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-tide-600"><Icon name="link" size={12} /> External content · via {post.external.via}</p>
            <p className="mt-1.5 text-[14px] font-bold text-ink">{post.external.title}</p>
            <p className="text-[11.5px] font-medium text-ink-faint">{post.external.domain} — content stays on the owner's site, AQUA stores the reference</p>
          </div>
        )}

        {/* actions */}
        <div className="mt-4 flex items-center gap-1 border-t border-white/50 pt-2.5">
          <ActionBtn icon="heart" label="Like" count={post.likes + (isLiked ? 1 : 0)} active={isLiked} activeClass="text-rose-500" onClick={() => toggleLike(post.id)} />
          <ActionBtn icon="comment" label="Comments" count={commentCount} active={showComments} activeClass="text-ocean-600" onClick={() => setShowComments(!showComments)} />
          <ActionBtn icon="repeat" label="Repost" count={post.reposts + (isRp ? 1 : 0)} active={isRp} activeClass="text-emerald-600" onClick={() => { toggleRepost(post.id); if (!isRp) toast("Reposted to your network", "repeat"); }} />
          <ActionBtn icon="bookmark" label="Bookmark" active={isBm} activeClass="text-tide-600" onClick={() => { toggleBookmark(post.id); if (!isBm) toast("Saved to bookmarks", "bookmark"); }} />
          <ActionBtn icon="share" label="Share" onClick={share} />
          <span className="ml-auto flex items-center gap-1 text-[11.5px] font-semibold text-ink-faint"><Icon name="eye" size={14} /> {post.views}</span>
        </div>

        <AnimatePresence>{showComments && <CommentsBlock post={post} />}</AnimatePresence>
      </Glass>
    </motion.article>
  );
}

/* ================= feed page ================= */
export function Feed() {
  const { posts, feedTab, setFeedTab } = useAqua();
  const [extra, setExtra] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const page = useRef(0);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !loading) {
        setLoading(true);
        setTimeout(() => {
          page.current += 1;
          setExtra((x) => [...x, ...morePosts(page.current)]);
          setLoading(false);
        }, 750);
      }
    }, { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, [loading]);

  const visible = feedTab === "foryou"
    ? [...posts].sort((a, b) => b.likes - a.likes).concat(extra.slice(0, 2))
    : [...posts, ...extra];

  return (
    <div className="min-w-0 flex-1 space-y-4 pb-16">
      {/* mobile tab switch */}
      <div className="flex items-center rounded-full bg-ocean-100/50 p-1 sm:hidden">
        {(["feed", "foryou"] as const).map((t) => (
          <button key={t} onClick={() => setFeedTab(t)}
            className={"flex-1 rounded-full px-3 py-1.5 text-[13px] font-bold transition-colors " + (feedTab === t ? "bg-gradient-to-r from-ocean-600 to-tide-500 text-white shadow" : "text-ocean-800")}>
            {t === "feed" ? "Feed" : "For You"}
          </button>
        ))}
      </div>

      {feedTab === "foryou" && (
        <div className="glass flex items-center gap-3 px-4 py-3 text-[12.5px] font-semibold text-ocean-800">
          <Icon name="sparkles" size={16} className="text-tide-600" />
          Curated from your social graph — people, communities and topics you follow.
        </div>
      )}

      <Glass className="p-5">
        <ComposerBody compact />
      </Glass>

      {visible.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}

      {/* loading skeletons */}
      {loading && (
        <div className="space-y-4">
          {[0, 1].map((i) => (
            <div key={i} className="glass space-y-3 p-5">
              <div className="flex items-center gap-3">
                <div className="shimmer h-11 w-11 rounded-full" />
                <div className="space-y-2"><div className="shimmer h-3 w-36 rounded-full" /><div className="shimmer h-2.5 w-24 rounded-full" /></div>
              </div>
              <div className="shimmer h-3 w-full rounded-full" />
              <div className="shimmer h-3 w-4/5 rounded-full" />
              <div className="shimmer h-40 w-full rounded-[16px]" />
            </div>
          ))}
        </div>
      )}
      <div ref={sentinel} className="h-2" />
      <p className="pt-2 text-center text-[11.5px] font-semibold text-ink-faint">The current keeps flowing — scroll for more</p>
    </div>
  );
}
