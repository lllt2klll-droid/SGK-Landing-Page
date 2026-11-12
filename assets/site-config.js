/*
 * Thông tin bản phát hành và đường dẫn dùng chung cho landing page.
 * Khi ra bản mới, chỉ cần sửa các giá trị trong tệp này (và tên tệp Portable
 * nếu tên artifact thay đổi), sau đó tải lại trang.
 */
window.SITE_CONFIG = {
  version: "1.0.3",
  releaseDate: "11/11/2026",
  fileSize: "100 MB",
  sha256: "982B4423B881B3D3E7B37F12C580702183EF9509D01E30665607623AA73FBB61",

  // Ứng dụng web đã deploy trên GitHub Pages của repo SGKAPP.
  appUrl: "https://lllt2klll-droid.github.io/SGKAPP/?app=1",

  // Trang phát hành chứa bộ cài Setup và bản Portable.
  releaseUrl: "https://github.com/lllt2klll-droid/book-update/releases",

  // Tải trực tiếp bản Portable 1.0.3. GitHub Pages không nên chứa file .exe
  // ~100 MB, vì vậy file được phát hành qua GitHub Releases.
  // Lưu ý: tên asset trên GitHub dùng dấu chấm, không dùng dấu cách.
  portableUrl:
    "https://github.com/lllt2klll-droid/book-update/releases/download/v1.0.3/SGK.Teacher.Workspace.Portable.1.0.3.exe",

  changelog: [
    "Thêm nhiều sách cùng lúc: chọn hoặc kéo-thả tối đa 60 file mỗi lần",
    "Bảng thêm hàng loạt: xem tiến trình, sửa tiêu đề từng file, thử lại file lỗi",
    "PDF trên máy có thể chọn “Chỉ liên kết file gốc” cho cả loạt — không sao chép",
    "Tự gợi ý tiêu đề, lớp, môn cho từng file khi thêm hàng loạt",
    "Giữ nguyên luồng xem trước khi chỉ thêm một sách",
  ],
};
