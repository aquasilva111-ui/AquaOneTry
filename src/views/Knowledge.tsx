import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "../icons";
import { useAqua } from "../store";
import { WIKI, BOOKS, ARTICLES, type WikiArticle } from "../data";
import { Avatar, Glass, Btn, Chip, PageHead } from "../components/ui";

/* ---------- wiki ---------- */
function ReviewChip({ r }: { r: WikiArticle["review"] }) {
  return r === "Certified" ? <Chip tone="green"><Icon name="shield" size={11} /> Certified</Chip>
    : r === "In review" ? <Chip tone="amber"><Icon name="clock" size={11} /> In review</Chip>
    : <Chip tone="cyan"><Icon name="users" size={11} /> Community edited</Chip>;
}

function WikiReader({ article }: { article: WikiArticle }) {
  const { back, toast } = useAqua();
  return (
    <div>
      <button onClick={back} className="mb-4 flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-bold text-ocean-700 transition-colors hover:bg-ocean-100/60"><Icon name="back" size={16} /> Wiki</button>
      <div className="grid gap-4 xl:grid-cols-[1fr_300px]">
        <Glass className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone={article.kind === "scientific" ? "ocean" : "cyan"}>{article.kind}</Chip>
            <ReviewChip r={article.review} />
            <Chip tone="slate">{article.version}</Chip>
            <Chip tone="slate">{article.category}</Chip>
          </div>
          <h1 className="mt-4 font-display text-[26px] font-bold leading-tight text-ink sm:text-[32px]">{article.title}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-semibold text-ink-faint">
            {article.authors.map((a) => <span key={a} className="rounded-full bg-ocean-100/70 px-2.5 py-0.5 text-ocean-800">{a}</span>)}
            {article.institution && <span className="flex items-center gap-1"><Icon name="wiki" size={13} /> {article.institution}</span>}
            <span>· updated {article.updated}</span>
          </p>
          <div className="mt-6 space-y-6">
            {article.sections.map((s) => (
              <section key={s.h}>
                <h2 className="mb-2 flex items-center gap-2.5 font-display text-[18px] font-bold text-ocean-900">
                  <span className="h-5 w-1 rounded-full bg-gradient-to-b from-ocean-600 to-tide-500" /> {s.h}
                </h2>
                <p className="text-[14.5px] font-medium leading-[1.75] text-ink-soft">{s.body}</p>
              </section>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-2 border-t border-white/50 pt-5">
            <Btn size="sm" icon="quote" variant="soft" onClick={() => toast("Citation copied — v" + article.version.replace("v", "") + ", AQUA Wiki", "quote")}>Cite {article.version}</Btn>
            <Btn size="sm" icon="bookmark" variant="soft" onClick={() => toast("Saved to your library", "bookmark")}>Save</Btn>
            <Btn size="sm" icon="share" variant="ghost" onClick={() => toast("Reference link copied", "link")}>Share reference</Btn>
            {article.citations > 0 && <span className="flex items-center gap-1.5 rounded-full bg-ocean-100/70 px-3 text-[12px] font-bold text-ocean-800"><Icon name="link" size={13} /> {article.citations} citations</span>}
          </div>
        </Glass>

        <div className="space-y-4">
          <Glass className="p-5">
            <h3 className="mb-3 flex items-center gap-2 font-display text-[14px] font-bold text-ink"><Icon name="clock" size={15} className="text-tide-600" /> Version history</h3>
            <ol className="relative ml-1.5 space-y-4 border-l-2 border-ocean-200/70 pl-4">
              {article.history.map((hv, i) => (
                <li key={hv.v} className="relative">
                  <span className={"absolute -left-[23px] top-1 h-3 w-3 rounded-full border-2 border-white shadow " + (i === 0 ? "bg-tide-500" : "bg-ocean-300")} />
                  <p className="text-[12.5px] font-bold text-ink">{hv.v} <span className="font-medium text-ink-faint">· {hv.when}</span></p>
                  <p className="text-[12px] font-medium text-ink-soft">{hv.note}</p>
                  <p className="text-[11px] font-semibold text-ink-faint">by {hv.by}</p>
                </li>
              ))}
            </ol>
          </Glass>
          <Glass className="p-5">
            <h3 className="mb-3 flex items-center gap-2 font-display text-[14px] font-bold text-ink"><Icon name="wiki" size={15} className="text-tide-600" /> References & sources</h3>
            <ul className="space-y-2.5">
              {article.references.map((r, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[12.5px] font-medium text-ink-soft">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ocean-100/80 font-display text-[10px] font-bold text-ocean-700">{i + 1}</span> {r}
                </li>
              ))}
            </ul>
          </Glass>
          <Glass className="p-5">
            <h3 className="mb-3 font-display text-[14px] font-bold text-ink">Contributors</h3>
            <div className="flex items-center gap-2">
              {["u7", "u2", "u1"].map((id) => <Avatar key={id} id={id} size={32} />)}
              <span className="text-[12px] font-semibold text-ink-faint">+{article.history.length} editors</span>
            </div>
            <p className="mt-3 text-[11.5px] font-medium leading-relaxed text-ink-faint">Every edit is an event in the graph — nothing is silently rewritten.</p>
          </Glass>
        </div>
      </div>
    </div>
  );
}

export function WikiPage({ param }: { param?: string }) {
  const { navigate } = useAqua();
  const [tab, setTab] = useState<"scientific" | "popular">("scientific");
  const article = param ? WIKI.find((w) => w.id === param) : undefined;
  if (article) return <WikiReader article={article} />;

  const list = WIKI.filter((w) => w.kind === tab);
  return (
    <div>
      <PageHead kicker="Knowledge graph" title="Wiki" sub="Two canons under one roof — peer-reviewed science and community-edited popular knowledge, each citing the other.">
        <div className="flex gap-1 rounded-full bg-ocean-100/50 p-1">
          {(["scientific", "popular"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={"relative rounded-full px-4 py-1.5 text-[13px] font-bold capitalize transition-colors " + (tab === t ? "text-white" : "text-ocean-800")}>
              {tab === t && <motion.span layoutId="wiki-tab" className="absolute inset-0 rounded-full bg-gradient-to-r from-ocean-600 to-tide-500" />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
      </PageHead>
      <div className="space-y-3.5">
        {list.map((w, i) => (
          <motion.button
            key={w.id} onClick={() => navigate("wiki", w.id)}
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="glass group block w-full p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_60px_rgba(2,32,71,0.14)]"
          >
            <div className="flex flex-wrap items-center gap-2">
              <ReviewChip r={w.review} />
              <Chip tone="slate">{w.version}</Chip>
              <Chip tone="slate">{w.category}</Chip>
              {w.tags.map((t) => <span key={t} className="text-[11.5px] font-bold text-tide-600">#{t}</span>)}
            </div>
            <h3 className="mt-2.5 font-display text-[17.5px] font-bold leading-snug text-ink transition-colors group-hover:text-ocean-600">{w.title}</h3>
            <p className="mt-1.5 line-clamp-2 text-[13.5px] font-medium leading-relaxed text-ink-soft">{w.summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-semibold text-ink-faint">
              <span className="flex items-center gap-1.5"><Icon name="users" size={13} /> {w.authors.slice(0, 2).join(", ")}</span>
              {w.institution && <span className="flex items-center gap-1.5"><Icon name="wiki" size={13} /> {w.institution}</span>}
              {w.citations > 0 && <span className="flex items-center gap-1.5"><Icon name="link" size={13} /> {w.citations} citations</span>}
              <span className="flex items-center gap-1.5"><Icon name="clock" size={13} /> updated {w.updated}</span>
              <span className="ml-auto flex items-center gap-1 font-bold text-tide-600 opacity-0 transition-opacity group-hover:opacity-100">Read <Icon name="out" size={13} /></span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

/* ---------- books ---------- */
export function BooksPage() {
  const { toast } = useAqua();
  const [shelf, setShelf] = useState<Record<string, boolean>>({ b1: true });
  return (
    <div>
      <PageHead kicker="Knowledge graph" title="Books" sub="Your shelves, readable from your profile — reviews and margins stay attached to the relationship, not the file.">
        <Btn icon="plus" size="sm" onClick={() => toast("Book added to your reading queue", "book")}>Add book</Btn>
      </PageHead>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 2xl:grid-cols-4">
        {BOOKS.map((b, i) => (
          <motion.div key={b.id} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Glass hover className="flex h-full flex-col p-4.5 p-5 text-center">
              <div className="mx-auto flex h-40 w-28 items-end justify-center rounded-[8px] p-2 shadow-[0_14px_30px_rgba(2,32,71,0.28)] transition-transform duration-300 hover:-rotate-2 hover:scale-[1.04]"
                style={{ background: `linear-gradient(155deg, ${b.tint[0]}, ${b.tint[1]})` }}>
                <div>
                  <p className="font-display text-[10.5px] font-bold leading-tight text-white/95">{b.title}</p>
                  <p className="mt-1 text-[7.5px] font-semibold uppercase tracking-widest text-white/60">{b.author}</p>
                </div>
              </div>
              <h3 className="mt-4 font-display text-[14.5px] font-bold leading-snug text-ink">{b.title}</h3>
              <p className="text-[12px] font-medium text-ink-faint">{b.author} · {b.pages}p</p>
              <p className="mt-1.5 flex items-center justify-center gap-1 text-[12px] font-bold text-amber-600"><Icon name="star" size={12} /> {b.rating}</p>
              <div className="mt-auto flex items-center justify-between border-t border-white/50 pt-3">
                <span className="text-[11px] font-semibold text-ink-faint">{b.readers} readers</span>
                <Btn size="sm" variant={shelf[b.id] ? "soft" : "primary"} onClick={() => { setShelf({ ...shelf, [b.id]: !shelf[b.id] }); toast(shelf[b.id] ? "Removed from shelf" : "Added to your shelf", "book"); }}>
                  {shelf[b.id] ? "On shelf" : "Shelve"}
                </Btn>
              </div>
            </Glass>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ---------- articles ---------- */
export function ArticlesPage() {
  const { toast } = useAqua();
  return (
    <div>
      <PageHead kicker="Knowledge graph" title="Articles" sub="Long-form from across the network. Reading time is measured on-device and stored only as an aggregate event.">
        <Btn icon="plus" size="sm" onClick={() => toast("Draft opened in the editor", "article")}>Write article</Btn>
      </PageHead>
      <div className="space-y-3">
        {ARTICLES.map((a, i) => (
          <motion.button key={a.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
            onClick={() => toast("Opening “" + a.title + "”", "article")}
            className="glass group flex w-full items-center gap-4 p-4.5 p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_50px_rgba(2,32,71,0.13)]">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-gradient-to-br from-ocean-600 to-tide-500 font-display text-[16px] font-bold text-white shadow-lg">{a.minutes}′</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-display text-[15.5px] font-bold text-ink transition-colors group-hover:text-ocean-600">{a.title}</span>
              <span className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12px] font-semibold text-ink-faint">
                <span>{a.author}</span><Chip tone="ocean">{a.category}</Chip><span className="flex items-center gap-1"><Icon name="eye" size={12} /> {a.reads}</span>
              </span>
            </span>
            <Icon name="out" size={17} className="shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:text-tide-600" />
          </motion.button>
        ))}
      </div>
    </div>
  );
}
