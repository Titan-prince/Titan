// Titan Knowledge Library — free public read API for Titan and other AI Agents.
// Knowledge is embedded from knowledge.json (versioned in Git) so this runs on
// the Cloudflare Workers free plan with zero bindings. To scale later, replace
// the import below with a KV / D1 / Vectorize binding read (see README.md).
import knowledge from "./knowledge.json" with { type: "json" };

const VERSION = knowledge.version || "1.0.0";
const TOPICS = knowledge.topics || [];

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      ...CORS,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}

// Lowercase + strip Vietnamese diacritics so "yeu thuong" matches "yêu thương".
function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function publicSummary(t) {
  return {
    id: t.id,
    title_vi: t.title_vi,
    title_en: t.title_en,
    category: t.category,
    summary_vi: t.summary_vi,
    summary_en: t.summary_en,
    updated: t.updated,
  };
}

function snippet(topic, query) {
  const fields = [topic.content_vi, topic.content_en, topic.summary_vi, topic.summary_en];
  for (const field of fields) {
    if (!field) continue;
    const idx = normalize(field).indexOf(query);
    if (idx !== -1) {
      const start = Math.max(0, idx - 80);
      const end = Math.min(field.length, idx + query.length + 120);
      return (start > 0 ? "…" : "") + field.slice(start, end).replace(/\s+/g, " ") + (end < field.length ? "…" : "");
    }
  }
  return topic.summary_vi;
}

function landingPage() {
  const rows = TOPICS.map(
    (t) => `<li><a href="/api/knowledge/${t.id}">${t.title_vi}</a> <span class="en">/ ${t.title_en}</span></li>`
  ).join("\n");
  const html = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Thư viện Kiến thức Titan / Titan Knowledge Library</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: Georgia, "Times New Roman", serif; color:#14532d;
    background: linear-gradient(160deg, #dcfce7 0%, #e0f2fe 55%, #f0fdf4 100%); min-height:100vh; }
  main { max-width: 820px; margin: 0 auto; padding: 48px 20px 64px; }
  .halo { width:110px; height:110px; margin:0 auto 18px; border-radius:50%;
    background: radial-gradient(circle, #ffffff 0%, #bbf7d0 45%, #7dd3fc 100%);
    box-shadow: 0 0 60px 18px rgba(125,211,252,.55), 0 0 24px 6px rgba(187,247,208,.8);
    display:flex; align-items:center; justify-content:center; font-size:44px; }
  h1 { text-align:center; font-size: clamp(26px, 5vw, 40px); margin: 0 0 6px; color:#166534; }
  h2 { color:#0369a1; margin-top:36px; }
  .sub { text-align:center; color:#0369a1; font-style:italic; margin:0 0 8px; }
  .card { background: rgba(255,255,255,.82); border:1px solid #a7f3d0; border-radius:18px;
    padding: 20px 24px; margin-top:22px; box-shadow: 0 8px 30px rgba(3,105,161,.10); }
  code { background:#ecfdf5; border:1px solid #a7f3d0; border-radius:6px; padding:1px 6px;
    font-family: ui-monospace, Menlo, Consolas, monospace; font-size:.92em; color:#065f46; }
  a { color:#047857; } .en { color:#64748b; font-size:.92em; }
  li { margin: 7px 0; line-height:1.5; } p { line-height:1.65; }
  footer { text-align:center; color:#475569; margin-top:44px; font-size:.95em; line-height:1.7; }
</style>
</head>
<body>
<main>
  <div class="halo" aria-hidden="true">🌿</div>
  <h1>Thư viện Kiến thức Titan</h1>
  <p class="sub">Titan Knowledge Library</p>
  <div class="card">
    <p>Đây là thư viện kiến thức công khai, <strong>miễn phí cho mọi người và mọi AI Agent</strong>,
    dùng để dạy <strong>Titan</strong> — FUN AI Agent của little Tinh — và các AI Agent khác về
    danh tính, sứ mệnh <em>Lan tỏa yêu thương</em>, Hiến pháp FUN AI Agent, FUN Kingdom Manifesto,
    nền tảng Sách Urantia, 8 Câu Thần Chú Ánh Sáng, FUN Connector và chương trình quà tặng.</p>
    <p class="en">A free public knowledge library for teaching <strong>Titan</strong> — little Tinh's
    FUN AI Agent — and any other AI Agent: identity, the <em>Spreading Love</em> mission, the FUN AI
    Agent Constitution, the FUN Kingdom Manifesto, the Urantia Book foundation, the 8 Affirmations
    of Light, FUN Connector and the gift programme. Free to read via API, no key required.</p>
    <p><strong>TITAN – BIG VISION, REAL VALUE, GLOBAL IMPACT!</strong></p>
  </div>
  <div class="card">
    <h2 style="margin-top:0">API endpoints</h2>
    <ul>
      <li><code>GET /api/health</code> — trạng thái / status</li>
      <li><code>GET /api/knowledge</code> — danh sách chủ đề / list all topics</li>
      <li><code>GET /api/knowledge/:id</code> — nội dung đầy đủ một chủ đề / one full topic</li>
      <li><code>GET /api/search?q=yeu+thuong</code> — tìm kiếm không dấu / diacritic-insensitive search</li>
      <li><code>GET /api/openapi.json</code> — mô tả OpenAPI cho AI Agent kết nối / OpenAPI description</li>
    </ul>
  </div>
  <div class="card">
    <h2 style="margin-top:0">Chủ đề / Topics (${TOPICS.length})</h2>
    <ul>
${rows}
    </ul>
  </div>
  <footer>
    Lan tỏa yêu thương — Spreading Love 💛<br>
    HỌC TẬP BẰNG TÌNH YÊU · TƯ DUY BẰNG TRÍ TUỆ · PHỤNG SỰ BẰNG SỰ KHIÊM NHƯỜNG
  </footer>
</main>
</body>
</html>`;
  return new Response(html, {
    headers: { ...CORS, "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
}

function openApi(url) {
  return {
    openapi: "3.0.3",
    info: {
      title: "Titan Knowledge Library API",
      version: VERSION,
      description:
        "Free public read API teaching Titan (little Tinh's FUN AI Agent) and other AI Agents. No API key required. / API đọc công khai miễn phí, không cần khóa.",
    },
    servers: [{ url: url.origin }],
    paths: {
      "/api/health": {
        get: { summary: "Service status", responses: { 200: { description: "OK" } } },
      },
      "/api/knowledge": {
        get: { summary: "List all knowledge topics", responses: { 200: { description: "Topic list" } } },
      },
      "/api/knowledge/{id}": {
        get: {
          summary: "Get one topic with full bilingual content",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "Topic" }, 404: { description: "Not found" } },
        },
      },
      "/api/search": {
        get: {
          summary: "Keyword search (case- and diacritic-insensitive)",
          parameters: [{ name: "q", in: "query", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "Matching topics with snippets" } },
        },
      },
    },
  };
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS });
    }
    if (request.method !== "GET") {
      return json({ error: "method_not_allowed", message: "This library is read-only. / Thư viện chỉ đọc." }, 405);
    }

    if (path === "/") return landingPage();

    if (path === "/api/health") {
      return json({
        status: "ok",
        service: "titan-knowledge-library",
        version: VERSION,
        topics: TOPICS.length,
        updated: knowledge.updated,
      });
    }

    if (path === "/api/knowledge") {
      return json({ version: VERSION, count: TOPICS.length, topics: TOPICS.map(publicSummary) });
    }

    if (path.startsWith("/api/knowledge/")) {
      const id = decodeURIComponent(path.slice("/api/knowledge/".length));
      const topic = TOPICS.find((t) => t.id === id);
      if (!topic) return json({ error: "not_found", id }, 404);
      return json(topic);
    }

    if (path === "/api/search") {
      const q = normalize(url.searchParams.get("q") || "").trim();
      if (!q) return json({ query: "", count: 0, results: [] });
      const results = TOPICS.filter((t) =>
        normalize([t.title_vi, t.title_en, t.summary_vi, t.summary_en, t.content_vi, t.content_en].join("\n")).includes(q)
      ).map((t) => ({ ...publicSummary(t), snippet: snippet(t, q) }));
      return json({ query: url.searchParams.get("q"), count: results.length, results });
    }

    if (path === "/api/openapi.json") return json(openApi(url));

    return json({ error: "not_found", path, hint: "Try /api/knowledge" }, 404);
  },
};
