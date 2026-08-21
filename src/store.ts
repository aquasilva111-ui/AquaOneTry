import { create } from "zustand";
import { persist } from "zustand/middleware";
import { POSTS, CONVOS, NOTIFS, FEED_LOOP_AUTHORS, FEED_LOOP_TEXTS, type Post, type Comment } from "./data";

export interface Route { name: string; param?: string }
export interface Toast { id: number; text: string; icon?: string }

interface AquaState {
  route: Route;
  history: Route[];
  navigate: (name: string, param?: string) => void;
  back: () => void;

  feedTab: "feed" | "foryou";
  setFeedTab: (t: "feed" | "foryou") => void;

  posts: Post[];
  liked: Record<string, boolean>;
  bookmarked: Record<string, boolean>;
  reposted: Record<string, boolean>;
  pollVotes: Record<string, number>;
  myComments: Record<string, Comment[]>;
  toggleLike: (id: string) => void;
  toggleBookmark: (id: string) => void;
  toggleRepost: (id: string) => void;
  votePoll: (id: string, opt: number) => void;
  addComment: (postId: string, text: string) => void;
  publish: (text: string, image?: string, poll?: Post["poll"]) => void;

  following: Record<string, boolean>;
  toggleFollow: (id: string) => void;

  cart: number;
  addToCart: () => void;

  notifs: typeof NOTIFS;
  markNotifsRead: () => void;

  convos: typeof CONVOS;
  activeConvo: string;
  setActiveConvo: (id: string) => void;
  sendMessage: (convoId: string, text: string) => void;
  typing: Record<string, boolean>;

  toasts: Toast[];
  toast: (text: string, icon?: string) => void;
  dismissToast: (id: number) => void;

  reduceGlass: boolean;
  reduceMotion: boolean;
  toggleSetting: (k: "reduceGlass" | "reduceMotion") => void;

  createOpen: boolean;
  setCreateOpen: (v: boolean) => void;
}

let toastId = 0;
let postSeq = 100;

export const useAqua = create<AquaState>()(persist((set, get) => ({
  route: { name: "home" },
  history: [],
  navigate: (name, param) => {
    set((s) => ({ history: [...s.history.slice(-24), s.route], route: { name, param } }));
    window.scrollTo({ top: 0 });
  },
  back: () =>
    set((s) => {
      const prev = s.history[s.history.length - 1];
      return prev ? { route: prev, history: s.history.slice(0, -1) } : {};
    }),

  feedTab: "feed",
  setFeedTab: (t) => set({ feedTab: t }),

  posts: POSTS,
  liked: {},
  bookmarked: {},
  reposted: {},
  pollVotes: {},
  myComments: {},
  toggleLike: (id) => set((s) => ({ liked: { ...s.liked, [id]: !s.liked[id] } })),
  toggleBookmark: (id) => set((s) => ({ bookmarked: { ...s.bookmarked, [id]: !s.bookmarked[id] } })),
  toggleRepost: (id) => set((s) => ({ reposted: { ...s.reposted, [id]: !s.reposted[id] } })),
  votePoll: (id, opt) => set((s) => ({ pollVotes: { ...s.pollVotes, [id]: opt } })),
  addComment: (postId, text) =>
    set((s) => ({
      myComments: {
        ...s.myComments,
        [postId]: [...(s.myComments[postId] ?? []), { id: "mc" + Date.now(), author: "u1", text, time: "now" }],
      },
    })),
  publish: (text, image, poll) => {
    const p: Post = {
      id: "mine" + postSeq++,
      author: "u1",
      time: "now",
      kind: poll ? "poll" : image ? "photo" : "text",
      text,
      image,
      poll,
      module: "Your network",
      likes: 0,
      comments: [],
      reposts: 0,
      views: "—",
      tags: [],
    };
    set((s) => ({ posts: [p, ...s.posts], createOpen: false }));
    get().toast("Published to your network", "send");
  },

  following: { u2: true, u7: true, u3: true },
  toggleFollow: (id) => set((s) => ({ following: { ...s.following, [id]: !s.following[id] } })),

  cart: 2,
  addToCart: () => set((s) => ({ cart: s.cart + 1 })),

  notifs: NOTIFS,
  markNotifsRead: () => set((s) => ({ notifs: s.notifs.map((n) => ({ ...n, unread: false })) })),

  convos: CONVOS,
  activeConvo: "cv1",
  typing: {},
  setActiveConvo: (id) => set({ activeConvo: id }),
  sendMessage: (convoId, text) => {
    set((s) => ({
      convos: s.convos.map((c) =>
        c.id === convoId
          ? { ...c, messages: [...c.messages, { me: true, text, time: "now" }], last: text, time: "now" }
          : c
      ),
      typing: { ...s.typing, [convoId]: true },
    }));
    const partner = get().convos.find((c) => c.id === convoId);
    if (!partner) return;
    const replies = [
      "Got it — on it.",
      "Nice. Syncing that to the graph now.",
      "Perfect, I'll loop in the crew.",
      "Noted. Anything else before the next build?",
    ];
    setTimeout(() => {
      set((s) => ({
        typing: { ...s.typing, [convoId]: false },
        convos: s.convos.map((c) =>
          c.id === convoId
            ? {
                ...c,
                messages: [...c.messages, { me: false, text: replies[Math.floor(Math.random() * replies.length)], time: "now" }],
              }
            : c
        ),
      }));
    }, 1600);
  },

  toasts: [],
  toast: (text, icon) => {
    const id = ++toastId;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, text, icon }] }));
    setTimeout(() => get().dismissToast(id), 3000);
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  reduceGlass: false,
  reduceMotion: false,
  toggleSetting: (k) => set((s) => ({ [k]: !s[k] } as Partial<AquaState>)),

  createOpen: false,
  setCreateOpen: (v) => set({ createOpen: v }),
}), {
  name: "aqua-state",
  version: 1,
  partialize: (s) => ({
    liked: s.liked,
    bookmarked: s.bookmarked,
    reposted: s.reposted,
    pollVotes: s.pollVotes,
    following: s.following,
    cart: s.cart,
    reduceGlass: s.reduceGlass,
    reduceMotion: s.reduceMotion,
  }),
}));

/* infinite scroll generator — rotates authors/texts so the feed never ends */
export function morePosts(page: number): Post[] {
  const out: Post[] = [];
  for (let i = 0; i < 4; i++) {
    const idx = (page * 4 + i) % FEED_LOOP_AUTHORS.length;
    const author = FEED_LOOP_AUTHORS[idx];
    const text = FEED_LOOP_TEXTS[(page * 4 + i) % FEED_LOOP_TEXTS.length];
    out.push({
      id: `gen-${page}-${i}`,
      author,
      time: `${(page + 1) * 14 + i * 2}h`,
      kind: "text",
      text,
      module: "Network",
      likes: 40 + ((page * 7 + i * 31) % 380),
      comments: [],
      reposts: (page * 3 + i * 5) % 48,
      views: `${(2 + ((page * 5 + i * 3) % 18))}.${(page + i) % 10}K`,
      tags: ["network"],
    });
  }
  return out;
}
