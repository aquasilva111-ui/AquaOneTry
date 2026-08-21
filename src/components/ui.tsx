import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "../icons";
import { userById } from "../data";
import { useAqua } from "../store";

export const fmt = (n: number): string =>
  n >= 1_000_000 ? (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M" : n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "K" : String(n);

export const money = (n: number): string =>
  (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ---------- avatar ---------- */
export function Avatar({ id, size = 40, ring = false }: { id: string; size?: number; ring?: boolean }) {
  const u = userById(id);
  const initials = u.name.split(" ").map((p) => p[0]).slice(0, 2).join("");
  return (
    <div
      className={"relative shrink-0 rounded-full select-none " + (ring ? "p-[2px] bg-gradient-to-br from-ocean-400 to-tide-400 " : "")}
      style={{ width: size, height: size }}
    >
      <div
        className="flex h-full w-full items-center justify-center rounded-full font-display font-semibold text-white"
        style={{ background: `linear-gradient(135deg, ${u.hue[0]}, ${u.hue[1]})`, fontSize: size * 0.34 }}
      >
        {initials}
      </div>
      {size >= 36 && u.verified && (
        <span className="absolute -bottom-0.5 -right-0.5 text-tide-500" title="Verified">
          <svg width={size * 0.38} height={size * 0.38} viewBox="0 0 24 24" fill="currentColor">
            <path d="m12 2.8 2.1 1.8 2.7-.3 1 2.5 2.5 1-.3 2.7 1.8 2.1-1.8 2.1.3 2.7-2.5 1-1 2.5-2.7-.3-2.1 1.8-2.1-1.8-2.7.3-1-2.5-2.5-1 .3-2.7L2.2 12 4 9.9l-.3-2.7 2.5-1 1-2.5 2.7.3L12 2.8Z" />
            <path d="m8.6 12.4 2.3 2.3 4.5-4.8" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
    </div>
  );
}

/* ---------- glass building blocks ---------- */
export function Glass({ children, className = "", hover = false, style }: { children: React.ReactNode; className?: string; hover?: boolean; style?: React.CSSProperties }) {
  const Comp: any = motion.div;
  return (
    <Comp
      className={"glass " + (hover ? "transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(2,32,71,0.14)] " : "") + className}
      style={style}
      {...(hover ? { whileHover: { y: -3 } } : {})}
    >
      {children}
    </Comp>
  );
}

export function Btn({
  children, onClick, variant = "primary", className = "", size = "md", icon, disabled,
}: {
  children?: React.ReactNode; onClick?: () => void; variant?: "primary" | "ghost" | "soft" | "cyan";
  className?: string; size?: "sm" | "md" | "lg"; icon?: string; disabled?: boolean;
}) {
  const base = "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[0.96] disabled:opacity-40 disabled:pointer-events-none";
  const sizes = { sm: "h-8 px-3.5 text-[13px]", md: "h-10 px-5 text-sm", lg: "h-12 px-7 text-[15px]" };
  const variants = {
    primary: "bg-gradient-to-r from-ocean-600 to-tide-500 text-white shadow-[0_8px_24px_rgba(0,119,182,0.35)] hover:shadow-[0_12px_32px_rgba(0,119,182,0.45)] hover:brightness-110",
    cyan: "bg-tide-500 text-white shadow-[0_8px_24px_rgba(0,180,216,0.35)] hover:brightness-110",
    soft: "glass-ghost text-ocean-800 hover:bg-white/60",
    ghost: "text-ocean-700 hover:bg-ocean-100/60",
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>
      {icon && <Icon name={icon} size={size === "sm" ? 15 : 17} />}
      {children}
    </button>
  );
}

export function Chip({ children, tone = "ocean", onClick, active = false }: { children: React.ReactNode; tone?: "ocean" | "cyan" | "green" | "amber" | "slate"; onClick?: () => void; active?: boolean }) {
  const tones: Record<string, string> = {
    ocean: active ? "bg-ocean-600 text-white" : "bg-ocean-100/70 text-ocean-800",
    cyan: active ? "bg-tide-500 text-white" : "bg-tide-100/80 text-tide-700",
    green: "bg-emerald-100/80 text-emerald-800",
    amber: "bg-amber-100/80 text-amber-800",
    slate: "bg-slate-100/80 text-slate-600",
  };
  return (
    <span onClick={onClick} className={"inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-semibold tracking-wide transition-colors " + tones[tone]}>
      {children}
    </span>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label?: string }) {
  return (
    <button role="switch" aria-checked={on} aria-label={label} onClick={onChange}
      className={"relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 " + (on ? "bg-gradient-to-r from-ocean-600 to-tide-500" : "bg-slate-300/70")}>
      <span className={"absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-200 " + (on ? "left-[22px]" : "left-0.5")} />
    </button>
  );
}

/* ---------- page scaffolding ---------- */
export function PageHead({ kicker, title, sub, children }: { kicker: string; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-1.5 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] text-tide-600">
          <span className="h-px w-6 bg-tide-500" /> {kicker}
        </p>
        <h1 className="font-display text-[28px] font-bold leading-tight text-ink sm:text-[34px]">{title}</h1>
        {sub && <p className="mt-1.5 max-w-xl text-[14.5px] text-ink-soft">{sub}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}

export function StatTile({ label, value, delta, up = true, spark, icon }: { label: string; value: string; delta?: string; up?: boolean; spark?: number[]; icon: string }) {
  return (
    <Glass hover className="p-4">
      <div className="flex items-start justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ocean-100/70 text-ocean-700"><Icon name={icon} size={17} /></span>
        {delta && (
          <span className={"flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-bold " + (up ? "bg-emerald-100/80 text-emerald-700" : "bg-rose-100/80 text-rose-700")}>
            <Icon name="trend" size={11} className={up ? "" : "rotate-180"} /> {delta}
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-[26px] font-bold leading-none text-ink">{value}</p>
      <div className="mt-1.5 flex items-end justify-between gap-2">
        <p className="text-[12px] font-medium text-ink-faint">{label}</p>
        {spark && <Sparkline data={spark} w={64} h={22} />}
      </div>
    </Glass>
  );
}

/* ---------- charts (hand-rolled SVG) ---------- */
export function Sparkline({ data, w = 80, h = 26, stroke = "#0096c7" }: { data: number[]; w?: number; h?: number; stroke?: string }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - 3 - ((v - min) / (max - min || 1)) * (h - 6)}`).join(" ");
  return (
    <svg width={w} height={h} className="shrink-0 overflow-visible">
      <polyline points={pts} fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
      <circle cx={w} cy={h - 3 - ((data[data.length - 1] - min) / (max - min || 1)) * (h - 6)} r="2.4" fill={stroke} />
    </svg>
  );
}

export function AreaChart({ data, h = 190, stroke = "#0077b6", fillFrom = "rgba(0,119,182,0.28)" }: { data: number[]; h?: number; stroke?: string; fillFrom?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(560);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - 12 - ((v - min) / (max - min || 1)) * (h - 30)]);
  const line = pts.map((p) => p.join(",")).join(" ");
  const area = `0,${h} ${line} ${w},${h}`;
  const gid = "ag" + stroke.replace("#", "");
  return (
    <div ref={ref} className="w-full">
      <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="overflow-visible">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fillFrom} />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((t) => (
          <line key={t} x1="0" x2={w} y1={h * t} y2={h * t} stroke="rgba(2,99,154,0.08)" strokeDasharray="3 5" />
        ))}
        <motion.polygon initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9 }} points={area} fill={`url(#${gid})`} />
        <motion.path
          d={"M" + pts.map((p) => p.join(",")).join(" L")} fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: "easeOut" }}
        />
        <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="4" fill="#fff" stroke={stroke} strokeWidth="2.4" />
      </svg>
    </div>
  );
}

export function Bars({ data, h = 120, labels }: { data: { label: string; value: number; hue?: string }[]; h?: number; labels?: boolean }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex items-end gap-2.5" style={{ height: h }}>
      {data.map((d, i) => (
        <div key={d.label} className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <span className="text-[10.5px] font-bold text-ocean-700 opacity-0 transition-opacity group-hover:opacity-100">{fmt(d.value)}</span>
          <motion.div
            initial={{ height: 0 }} animate={{ height: `${(d.value / max) * 78}%` }}
            transition={{ delay: i * 0.06, type: "spring", stiffness: 120, damping: 18 }}
            className="w-full max-w-[34px] rounded-t-[8px] rounded-b-[4px]"
            style={{ background: `linear-gradient(180deg, ${d.hue ?? "#48cae4"}, ${d.hue ? d.hue + "cc" : "#0077b6"})` }}
          />
          {labels !== false && <span className="truncate text-[10px] font-medium text-ink-faint">{d.label}</span>}
        </div>
      ))}
    </div>
  );
}

export function Donut({ parts, size = 140 }: { parts: { label: string; value: number; color: string }[]; size?: number }) {
  const total = parts.reduce((a, p) => a + p.value, 0);
  const r = size / 2 - 10, c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="flex items-center gap-5">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(2,99,154,0.08)" strokeWidth="14" />
        {parts.map((p) => {
          const frac = p.value / total;
          const dash = `${frac * c} ${c}`;
          const off = -acc * c;
          acc += frac;
          return (
            <motion.circle key={p.label} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={p.color} strokeWidth="14"
              strokeLinecap="round" strokeDasharray={dash} strokeDashoffset={off}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} />
          );
        })}
      </svg>
      <div className="space-y-1.5">
        {parts.map((p) => (
          <div key={p.label} className="flex items-center gap-2 text-[12.5px]">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
            <span className="font-medium text-ink-soft">{p.label}</span>
            <span className="font-display font-bold text-ink">{Math.round((p.value / total) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- modal ---------- */
export function Modal({ open, onClose, children, w = 560 }: { open: boolean; onClose: () => void; children: React.ReactNode; w?: number }) {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-ocean-950/25 p-4 pt-[8vh] backdrop-blur-[6px]" onClick={onClose}>
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="glass-deep w-full p-6" style={{ maxWidth: w }} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true"
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- toasts ---------- */
export function Toasts() {
  const toasts = useAqua((s) => s.toasts);
  const dismiss = useAqua((s) => s.dismissToast);
  return (
    <div className="pointer-events-none fixed bottom-24 left-1/2 z-[100] flex w-full max-w-sm -translate-x-1/2 flex-col items-center gap-2 px-4 md:bottom-6">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.button
            key={t.id} layout initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
            onClick={() => dismiss(t.id)}
            className="glass-deep pointer-events-auto flex items-center gap-2.5 rounded-full py-2.5 pl-4 pr-5 text-[13.5px] font-semibold text-ocean-900"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-ocean-600 to-tide-500 text-white">
              <Icon name={t.icon ?? "check"} size={13} sw={2.4} />
            </span>
            {t.text}
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}

/* ---------- progress ---------- */
export function Progress({ value, hue = "#0077b6", h = 6 }: { value: number; hue?: string; h?: number }) {
  return (
    <div className="w-full overflow-hidden rounded-full bg-ocean-100/50" style={{ height: h }}>
      <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(100, value)}%` }} transition={{ duration: 0.9, ease: "easeOut" }}
        className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${hue}, #00b4d8)` }} />
    </div>
  );
}
