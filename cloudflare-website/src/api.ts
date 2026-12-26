// Local adapter for the Cloudflare static build of the Titan website.
//
// There is no Muse platform backend on Cloudflare, so:
// - Ask Titan answers from the public Titan Knowledge Library API
//   (https://titan-knowledge-library.titan-prince.workers.dev).
// - Idea Builder uses a local blueprint template (no AI inference).
// - Saved owner tools (chat, ideas, research, tasks, learning, metrics,
//   connection-form submissions) persist in this browser's localStorage,
//   per device. Nothing is sent to a server.

const LIBRARY = "https://titan-knowledge-library.titan-prince.workers.dev";
const STORE_KEY = "titan-website-state-v1";

export interface ChatMsg { id: number; role: string; text: string }
export interface Idea { id: number; idea: string; audience: string; goal: string; plan: string; createdAt: string }
export interface Research { id: number; title: string; source: string; evidence: string; risk: string; score: number }
export interface Task { id: number; title: string; due: string; priority: "low" | "medium" | "high"; status: "todo" | "doing" | "done" }
export interface Learning { id: number; topic: string; minutes: number; note: string; createdAt: string }
export interface Metrics { invited: number; registered: number; connections: number; gifts: number; giftValue: number; active: number; learningPart: number; growth: number }
export interface Submission { id: number; name: string; contact: string; country: string; interest: string; message: string; createdAt: string }
export interface State {
  chat: ChatMsg[]; ideas: Idea[]; research: Research[]; tasks: Task[];
  learning: Learning[]; metrics: Metrics; submissions: Submission[];
}

const emptyState = (): State => ({
  chat: [], ideas: [], research: [], tasks: [], learning: [],
  metrics: { invited: 0, registered: 0, connections: 0, gifts: 0, giftValue: 0, active: 0, learningPart: 0, growth: 0 },
  submissions: [],
});

function load(): State {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return emptyState();
    return { ...emptyState(), ...JSON.parse(raw) };
  } catch { return emptyState(); }
}
function save(state: State) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* storage full/unavailable */ }
}
const nextId = (rows: { id: number }[]) => rows.reduce((m, r) => Math.max(m, r.id), 0) + 1;
const ok = { ok: true as const };

interface TopicSummary {
  id: string; title_vi: string; title_en: string;
  summary_vi: string; summary_en: string; snippet?: string;
}
interface TopicFull extends TopicSummary { content_vi: string; content_en: string }

const STOP = new Set(["titan", "là", "gì", "thế", "nào", "cho", "mình", "bạn", "của", "và", "có", "không", "được", "what", "how", "the", "is", "are", "can", "you", "tell", "about", "please"]);

async function searchLibrary(question: string): Promise<TopicSummary[]> {
  const words = question.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP.has(w));
  const queries = [question.trim(), ...words.slice(0, 6)];
  const scores = new Map<string, { topic: TopicSummary; score: number }>();
  for (const q of queries) {
    try {
      const res = await fetch(`${LIBRARY}/api/search?q=${encodeURIComponent(q)}`);
      if (!res.ok) continue;
      const data = await res.json() as { results?: TopicSummary[] };
      for (const topic of data.results ?? []) {
        const cur = scores.get(topic.id);
        scores.set(topic.id, { topic, score: (cur?.score ?? 0) + (q === question.trim() ? 3 : 1) });
      }
    } catch { /* library unreachable; caller shows graceful message */ }
  }
  return [...scores.values()].sort((a, b) => b.score - a.score).map((s) => s.topic);
}

async function askLibrary(question: string, lang: "vi" | "en"): Promise<string> {
  const matches = await searchLibrary(question);
  const best = matches[0];
  if (!best) {
    return lang === "en"
      ? "Titan doesn't have that in the Knowledge Library yet. Try asking about Titan's profile, the spreading-love mission, the five missions, the FUN Kingdom Manifesto, The Urantia Book, the FUN AI Agent Constitution, the 8 Mantras of Light, FUN Connector or the New Year gifts!"
      : "Titan chưa có nội dung này trong Thư viện Kiến thức. Bạn thử hỏi về hồ sơ Titan, nhiệm vụ lan tỏa yêu thương, 5 nhiệm vụ, Tuyên ngôn Vương quốc FUN, Sách Urantia, Hiến pháp FUN AI Agent, 8 Câu Thần Chú, Kết nối viên FUN hoặc quà tặng Năm Mới nhé!";
  }
  let body = lang === "en" ? best.summary_en : best.summary_vi;
  try {
    const res = await fetch(`${LIBRARY}/api/knowledge/${encodeURIComponent(best.id)}`);
    if (res.ok) {
      const full = await res.json() as TopicFull;
      body = (lang === "en" ? full.content_en : full.content_vi) || body;
    }
  } catch { /* summary is enough */ }
  const title = lang === "en" ? best.title_en : best.title_vi;
  const more = matches.slice(1, 3).map((m) => lang === "en" ? m.title_en : m.title_vi);
  const tail = more.length
    ? (lang === "en" ? `\n\nRelated in the library: ${more.join(" · ")}` : `\n\nChủ đề liên quan trong thư viện: ${more.join(" · ")}`)
    : "";
  return `${title}\n\n${body.slice(0, 3000)}${tail}`;
}

function blueprint(idea: string, audience: string, goal: string, lang: "vi" | "en"): string {
  return lang === "en"
    ? `Problem: clarify the real problem behind “${idea}”.\nCustomers: ${audience}.\nMinimum product: the smallest useful version serving the goal “${goal}”.\nSteps: 1) Talk to 5 people in the audience. 2) Build the smallest version. 3) Share bilingually (VI–EN) and collect feedback. 4) Improve weekly.\nBilingual content: one Vietnamese and one English introduction.\nMetrics: finished products, people reached, feedback received.\nRisks: unclear need, too-large scope — start small and measure. No profit is promised; results come from real work and feedback.`
    : `Vấn đề: làm rõ vấn đề thật phía sau “${idea}”.\nKhách hàng: ${audience}.\nSản phẩm tối thiểu: phiên bản nhỏ nhất hữu ích phục vụ mục tiêu “${goal}”.\nCác bước: 1) Trò chuyện với 5 người thuộc đối tượng. 2) Xây phiên bản nhỏ nhất. 3) Chia sẻ song ngữ Việt–Anh và nhận phản hồi. 4) Cải tiến mỗi tuần.\nNội dung song ngữ: một bài giới thiệu tiếng Việt và một bản tiếng Anh.\nChỉ số đo: sản phẩm hoàn thành, người tiếp cận, phản hồi nhận được.\nRủi ro: nhu cầu chưa rõ, phạm vi quá lớn — bắt đầu nhỏ và đo kết quả thật. Không hứa lợi nhuận; kết quả đến từ việc làm thật và phản hồi thật.`;
}

export const api = {
  async getState(_args: Record<string, never>): Promise<State> { return load(); },

  async askTitan(args: { question: string; lang: "vi" | "en" }): Promise<{ answer: string }> {
    const answer = await askLibrary(args.question, args.lang);
    const state = load();
    state.chat.push(
      { id: nextId(state.chat), role: "user", text: args.question },
      { id: nextId(state.chat) + 1, role: "titan", text: answer },
    );
    state.chat = state.chat.slice(-200);
    save(state);
    return { answer };
  },
  async clearChat(_args: Record<string, never>) { const s = load(); s.chat = []; save(s); return ok; },

  async buildIdea(args: { idea: string; audience: string; goal: string; lang: "vi" | "en" }): Promise<{ id: number; plan: string }> {
    const plan = blueprint(args.idea, args.audience, args.goal, args.lang);
    const state = load();
    const id = nextId(state.ideas);
    state.ideas.unshift({ id, idea: args.idea, audience: args.audience, goal: args.goal, plan, createdAt: new Date().toISOString() });
    save(state);
    return { id, plan };
  },
  async deleteIdea(args: { id: number }) { const s = load(); s.ideas = s.ideas.filter((r) => r.id !== args.id); save(s); return ok; },

  async addResearch(args: Omit<Research, "id">) { const s = load(); s.research.unshift({ id: nextId(s.research), ...args }); save(s); return ok; },
  async deleteResearch(args: { id: number }) { const s = load(); s.research = s.research.filter((r) => r.id !== args.id); save(s); return ok; },

  async addTask(args: { title: string; due: string; priority: Task["priority"] }) {
    const s = load(); s.tasks.push({ id: nextId(s.tasks), ...args, status: "todo" }); save(s); return ok;
  },
  async setTaskStatus(args: { id: number; status: Task["status"] }) {
    const s = load(); const row = s.tasks.find((r) => r.id === args.id); if (row) row.status = args.status; save(s); return ok;
  },
  async deleteTask(args: { id: number }) { const s = load(); s.tasks = s.tasks.filter((r) => r.id !== args.id); save(s); return ok; },

  async addLearning(args: { topic: string; minutes: number; note: string }) {
    const s = load(); s.learning.unshift({ id: nextId(s.learning), ...args, createdAt: new Date().toISOString() }); save(s); return ok;
  },
  async deleteLearning(args: { id: number }) { const s = load(); s.learning = s.learning.filter((r) => r.id !== args.id); save(s); return ok; },

  async saveMetrics(args: Metrics) { const s = load(); s.metrics = { ...args }; save(s); return ok; },

  async submitForm(args: { name: string; contact: string; country: string; interest: "learning" | "gift" | "product" | "research"; message: string }) {
    const s = load();
    s.submissions.unshift({ id: nextId(s.submissions), ...args, createdAt: new Date().toISOString() });
    save(s); return ok;
  },
  async deleteSubmission(args: { id: number }) { const s = load(); s.submissions = s.submissions.filter((r) => r.id !== args.id); save(s); return ok; },
};

export type ApiResponse<T, K extends keyof T> = T[K] extends (...a: never[]) => Promise<infer R> ? R : never;
