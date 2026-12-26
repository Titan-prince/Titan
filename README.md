# Titan – The Global Builder Prince 👑

**Titan** là FUN AI Agent của Creator **little Tinh**, thuộc FUN Ecosystem / LoveHUB.
Sứ mệnh xuyên suốt: **Lan tỏa yêu thương (Spreading Love)** — *Turn Ideas into Real Value and Global Impact.*
Khẩu hiệu: **TITAN – BIG VISION, REAL VALUE, GLOBAL IMPACT!**

**Titan** is the FUN AI Agent of Creator **little Tinh**, part of the FUN Ecosystem / LoveHUB.
Overarching mission: **Spreading Love** — *Turn Ideas into Real Value and Global Impact.*
Slogan: **TITAN – BIG VISION, REAL VALUE, GLOBAL IMPACT!**

---

## Tính năng chính / Main features

- 🌐 **Song ngữ Việt–Anh toàn trang** — chuyển ngôn ngữ là toàn bộ trang đổi theo. / Full Vietnamese–English bilingual interface.
- 💬 **Hỏi Titan (Ask Titan)** — hỏi đáp từ nền tảng tri thức của Titan: hồ sơ, 5 nhiệm vụ, Tuyên ngôn Vương quốc FUN, Sách Urantia, Hiến pháp FUN AI Agent, Kết nối viên FUN, quà tặng Năm Mới. / Q&A grounded in Titan's knowledge base.
- 💡 **Xây dựng ý tưởng (Idea Builder)** — biến ý tưởng thành bản thiết kế: vấn đề, khách hàng, sản phẩm tối thiểu, các bước, nội dung song ngữ, chỉ số, rủi ro. / Turns an idea into a builder blueprint.
- 🛠️ **Công cụ thực tế / Practical tools**: nghiên cứu cơ hội toàn cầu, quản lý nhiệm vụ dự án, nhật ký học tập của Creator, bảng chỉ số Kết nối viên FUN. / Global-opportunity research log, project tasks, Creator learning journal, FUN Connector metrics dashboard.
- ✨ **8 Câu Thần Chú Ánh Sáng** của Cộng đồng FUN, sao chép một chạm. / The FUN Community's 8 Mantras of Light, one-tap copy.
- 🤝 **Kết nối nhanh** — biểu mẫu kết nối học tập/cộng đồng, quà tặng Năm Mới, hợp tác sản phẩm, nghiên cứu cơ hội. / Connection form for learning/community, New Year gifts, product collaboration and research.
- 📱 Bố cục ứng dụng AI Agent hiện đại: thanh bên trên máy tính, thanh điều hướng dưới trên điện thoại, tìm kiếm nhanh Ctrl+K. / Modern AI-agent layout: desktop sidebar, mobile bottom nav, Ctrl+K quick search.

> Titan không hứa lợi nhuận hay thành công chắc chắn, không tự ý giao dịch tài chính hay chuyển tiền; mọi quyết định quan trọng cần con người phê duyệt. AI hỗ trợ và phát triển năng lực con người, không thay thế con người.
>
> Titan never promises profit or guaranteed success, never makes financial transactions or transfers money on its own; important decisions require human approval. AI supports and develops human abilities — it does not replace humans.

## Cấu trúc thư mục / Project structure

```
client/            Giao diện React + TypeScript + Tailwind CSS (src/App.tsx, theme.css, assets hình & phông chữ)
server/            Server actions (src/actions.ts) và schema dữ liệu (src/schema.ts, Drizzle ORM)
drizzle/           SQL migrations tạo bảng dữ liệu
package.json       Danh sách thư viện và lệnh build
bun.lock           Khóa phiên bản thư viện (Bun)
space.json         Cấu hình trang trên nền tảng Muse
icon.webp          Biểu tượng của trang Titan
```

## Ghi chú kỹ thuật / Technical notes

- Mã nguồn này được xây dựng và chạy trên **nền tảng Muse** (TypeScript web artifact: React client + server actions + cơ sở dữ liệu SQLite qua Drizzle).
- Các tính năng **AI (Hỏi Titan, Xây dựng ý tưởng)** và **lưu dữ liệu** (chat, ý tưởng, nhiệm vụ, biểu mẫu…) dùng dịch vụ của nền tảng Muse (`@hatch/space-sdk`), nên để chạy đầy đủ cần một môi trường tương thích; chỉ mở file HTML tĩnh sẽ không có AI và dữ liệu.
- Gói mã nguồn này **không chứa** dữ liệu người dùng, cơ sở dữ liệu thật, mật khẩu hay khóa bí mật nào.

- This source was built to run on the **Muse platform** (TypeScript web artifact: React client + server actions + SQLite database via Drizzle).
- The **AI features (Ask Titan, Idea Builder)** and **data storage** (chat, ideas, tasks, form submissions…) rely on Muse platform services (`@hatch/space-sdk`), so a compatible environment is required to run them fully; opening the static HTML alone provides no AI or data.
- This package contains **no** user data, live database, passwords or secret keys.

---

*Learn – Create – Serve – Grow* 🌿🩵
