# SGK Landing Page — Hành trang Tiểu học 1.0.3

Landing page tĩnh, tách riêng khỏi thư mục `SÁCH - Copy` để đưa lên GitHub Pages.
Trang giới thiệu ứng dụng, cho tải bản **1.0.3** cho Windows và mở ứng dụng web.

## Nội dung thư mục

```text
SGK-Landing-Page/
├─ index.html                     # Trang chính
├─ favicon.ico / favicon.svg
├─ assets/
│  ├─ app.js                      # Menu mobile, hiệu ứng reveal, cập nhật link
│  ├─ site-config.js              # Phiên bản, link tải, changelog — sửa ở đây
│  ├─ styles.css                  # Giao diện landing page
│  ├─ icon-512.png
│  └─ landing-*.png               # Ảnh chụp ứng dụng
├─ .github/workflows/pages.yml    # Tự động deploy GitHub Pages
├─ .nojekyll                      # Giữ nguyên file bắt đầu bằng dấu chấm
└─ README.md
```

## Xem thử trên máy

Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy một web server tĩnh:

```bash
cd D:\cloud\Desktop\Desktop\SGK-Landing-Page
python -m http.server 8080
```

Sau đó mở `http://localhost:8080`.

## Đưa lên GitHub Pages

### Cách 1 — Tạo repo mới và upload bằng giao diện GitHub

1. Tạo repository mới (public), ví dụ `SGK-Landing-Page`.
2. Bấm **Add file → Upload files**, kéo toàn bộ nội dung thư mục này vào.
   - Nhớ upload cả thư mục `assets` và `.github`.
   - Nếu `.nojekyll` không được upload, vào **Add file → Create new file**, đặt tên `.nojekyll`, để trống nội dung rồi commit.
3. Vào **Settings → Pages**.
4. Ở **Build and deployment**, chọn **Deploy from a branch**.
5. Chọn branch `main`, thư mục `/ (root)`, bấm **Save**.
6. Chờ 1–2 phút. Địa chỉ có dạng:
   `https://<tên-tài-khoản>.github.io/SGK-Landing-Page/`

### Cách 2 — Dùng Git trên máy

```bash
cd D:\cloud\Desktop\Desktop\SGK-Landing-Page
git init -b main
git add .
git commit -m "Landing page SGK 1.0.3"
git remote add origin https://github.com/lllt2klll-droid/SGK-Landing-Page.git
git push -u origin main
```

Sau đó vào **Settings → Pages**, chọn **Deploy from a branch → main → / (root)**.

### Cách 3 — Deploy tự động bằng GitHub Actions

Repo đã có sẵn `.github/workflows/pages.yml`.

1. Vào **Settings → Pages**.
2. Ở **Build and deployment**, chọn **Source: GitHub Actions**.
3. Push lên branch `main`; workflow sẽ tự build và deploy.

## Cập nhật khi ra bản mới

Mở `assets/site-config.js` và sửa:

```js
version: "1.0.4",
releaseDate: "...",
fileSize: "...",
sha256: "...",
portableUrl: ".../releases/download/v1.0.4/SGK.Teacher.Workspace.Portable.1.0.4.exe",
changelog: [ ... ],
```

Các vị trí hiển thị phiên bản và link tải trong `index.html` sẽ tự cập nhật khi tải lại trang
(nhớ sửa cả `href` dự phòng trong `index.html` nếu đổi phiên bản).
Tên asset trên GitHub Releases dùng dấu chấm (`SGK.Teacher.Workspace.Portable.1.0.3.exe`),
**không dùng dấu cách** — dùng sai tên sẽ bị lỗi 404.

## Lưu ý về file tải xuống

- File Portable 1.0.3 nặng khoảng **100 MB**, vượt giới hạn file của GitHub Pages/repo thường.
  Vì vậy file `.exe` **không đặt trong thư mục này**; nút tải trỏ tới GitHub Releases của repo
  [`book-update`](https://github.com/lllt2klll-droid/book-update/releases).
- Nút **Tải Portable 1.0.3** dùng link trực tiếp, ghim đúng bản phát hành:
  `https://github.com/lllt2klll-droid/book-update/releases/download/v1.0.3/SGK.Teacher.Workspace.Portable.1.0.3.exe`
- Nút **Trang phát hành & bộ cài Setup** trỏ tới
  `https://github.com/lllt2klll-droid/book-update/releases`.
- Nút **Ứng dụng web** trỏ tới `https://lllt2klll-droid.github.io/SGKAPP/?app=1`.
  Nếu deploy app ở địa chỉ khác, sửa `appUrl` trong `assets/site-config.js`.

## Bản quyền

© 2026 Nguyễn Tuấn. Bản quyền thuộc về tác giả.
