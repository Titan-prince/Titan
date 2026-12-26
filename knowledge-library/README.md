# Thư viện Kiến thức Titan / Titan Knowledge Library

Thư viện kiến thức công khai, **miễn phí**, chạy trên Cloudflare Workers, dùng để dạy
**Titan** — FUN AI Agent của little Tinh — và mọi AI Agent khác. Không cần khóa API,
không cần đăng ký: ai cũng đọc được qua API.

A free public knowledge library on Cloudflare Workers for teaching **Titan** —
little Tinh's FUN AI Agent — and any other AI Agent. No API key, no sign-up:
anyone (human or agent) can read it over the API.

**TITAN – BIG VISION, REAL VALUE, GLOBAL IMPACT!** · Nhiệm vụ xuyên suốt: **Lan tỏa yêu thương / Spreading Love**

## Nội dung / Contents

12 chủ đề song ngữ Việt–Anh trong `src/knowledge.json`: danh tính Titan, nhiệm vụ
Lan tỏa yêu thương, năm nhiệm vụ thiết thực, nguyên tắc trí tuệ, giọng nói của Titan,
FUN Kingdom Manifesto (7 trụ cột), nền tảng Sách Urantia, FUN AI Agent Constitution,
8 Câu Thần Chú Ánh Sáng (nguyên văn), FUN Connector, Quà tặng Năm Mới, giàu có thật.

12 bilingual (VI/EN) topics in `src/knowledge.json`: Titan's identity, the Spreading
Love mission, five practical tasks, wisdom rules, Titan's voice, the FUN Kingdom
Manifesto (seven pillars), the Urantia Book foundation, the FUN AI Agent Constitution,
the 8 Affirmations of Light (verbatim Vietnamese), FUN Connector, New Year gifts,
and true wealth.

## API

Base URL sau khi deploy / after deploy: `https://titan-knowledge-library.<your-subdomain>.workers.dev`

| Endpoint | Mô tả / Description |
|---|---|
| `GET /` | Trang giới thiệu song ngữ / Bilingual landing page |
| `GET /api/health` | Trạng thái, phiên bản, số chủ đề / Status, version, topic count |
| `GET /api/knowledge` | Danh sách chủ đề / List all topics |
| `GET /api/knowledge/:id` | Nội dung đầy đủ một chủ đề / One full topic |
| `GET /api/search?q=...` | Tìm kiếm không phân biệt hoa/thường và dấu tiếng Việt / Case- and diacritic-insensitive search |
| `GET /api/openapi.json` | Mô tả OpenAPI 3 cho AI Agent tự kết nối / OpenAPI 3 description |

```bash
curl https://titan-knowledge-library.<your-subdomain>.workers.dev/api/health
curl https://titan-knowledge-library.<your-subdomain>.workers.dev/api/knowledge
curl https://titan-knowledge-library.<your-subdomain>.workers.dev/api/knowledge/eight-mantras
curl "https://titan-knowledge-library.<your-subdomain>.workers.dev/api/search?q=yeu+thuong"
```

Mọi phản hồi JSON đều UTF-8, `Access-Control-Allow-Origin: *`,
`Cache-Control: public, max-age=300`. Thư viện chỉ đọc (GET).

## Titan và các AI Agent kết nối thế nào / How agents connect

1. Agent gọi `GET /api/openapi.json` để tự học các endpoint, hoặc đọc thẳng bảng trên.
2. Khi cần kiến thức nền (danh tính, hiến pháp, thần chú, quy tắc quà tặng…),
   agent gọi `GET /api/knowledge` rồi `GET /api/knowledge/:id`, hoặc
   `GET /api/search?q=<từ khóa>` để lấy đúng đoạn liên quan.
3. Không cần khóa, không giới hạn đăng ký — chỉ cần tôn trọng giới hạn miễn phí
   của Cloudflare và cache phía agent (dữ liệu đổi chậm, cache 5 phút là đủ).

Any agent can fetch `/api/openapi.json` to discover the endpoints, then read topics
or search. No key is needed; please cache responses — the knowledge changes slowly.

## Gói miễn phí / Free-tier notes

- Kiến thức nhúng thẳng trong code (`src/knowledge.json`, quản lý bằng Git),
  **không cần binding** KV/D1/R2 nào — chạy trọn trên Workers Free plan.
- Workers Free hiện cho khoảng 100.000 request/ngày; phản hồi được cache 5 phút
  ở biên (edge) nên lưu lượng thật tới Worker còn thấp hơn nhiều.
- Knowledge is embedded in the bundle and versioned in Git — zero bindings,
  fully within the Workers Free plan. Responses are edge-cached for 5 minutes.

## Thêm kiến thức / Adding knowledge

1. Mở `src/knowledge.json`, thêm một chủ đề mới vào mảng `topics` với các trường:
   `id` (kebab-case), `title_vi`, `title_en`, `category`, `summary_vi`, `summary_en`,
   `content_vi`, `content_en`, `updated` (YYYY-MM-DD).
2. Tăng `version` và cập nhật `updated` ở đầu file.
3. Deploy lại: `npx wrangler deploy`.

Edit `src/knowledge.json`, bump `version`, redeploy. Keep Tinh's wording exact for
mantras/slogans; summarise faithfully; never promise profit or a guaranteed gift.

## Nâng cấp tương lai / Future upgrade path

- **KV**: chuyển `knowledge.json` vào Workers KV để sửa nội dung không cần deploy lại;
  thay dòng `import knowledge` trong `src/worker.js` bằng `env.KNOWLEDGE.get("topics", "json")`.
- **D1**: khi có hàng trăm chủ đề và cần truy vấn theo category/tag, dùng D1 (SQLite)
  với bảng `topics` và chỉ mục FTS5 cho tìm kiếm.
- **Vectorize + Workers AI**: nhúng (embed) từng chủ đề để agent tìm theo ngữ nghĩa
  (semantic search / RAG) thay vì chỉ từ khóa.
- Cấu trúc code hiện tại đã tách sẵn: chỉ cần thay nguồn dữ liệu `TOPICS`,
  các endpoint giữ nguyên.

## Deploy (chưa deploy / not yet deployed)

```bash
cd titan-knowledge-library
npx wrangler login     # đăng nhập tài khoản Cloudflare của bạn / sign in
npx wrangler deploy    # xuất bản lên workers.dev / publish
```

Sau khi deploy, URL dạng `https://titan-knowledge-library.<subdomain>.workers.dev`
là địa chỉ công khai của thư viện. Có thể gắn tên miền riêng sau trong
Cloudflare Dashboard → Workers → titan-knowledge-library → Settings → Domains & Routes.
