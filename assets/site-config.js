/*
 * Thông tin bản phát hành và đường dẫn dùng chung cho landing page.
 * Khi ra bản mới, chỉ cần sửa các giá trị trong tệp này (và tên tệp Portable
 * nếu tên artifact thay đổi), sau đó tải lại trang.
 */
window.SITE_CONFIG = {
  version: "1.0.3",
  releaseDate: "11/11/2026",
  fileSize: "113 MB",
  sha256: "CBB0AFDBD001BBDAD29EF3CEE2955061451CD657E089D6AB7B25CC8427071E1D",

  // Ứng dụng web đã deploy trên GitHub Pages của repo SGKAPP.
  appUrl: "https://lllt2klll-droid.github.io/SGKAPP/?app=1",

  // Trang phát hành chứa bộ cài Setup và bản Portable.
  releaseUrl: "https://github.com/lllt2klll-droid/book-update/releases",

  // Tải trực tiếp bản Setup 1.0.3 (bộ cài, tự tạo shortcut trên Desktop
  // kèm icon ứng dụng). GitHub Pages không nên chứa file .exe ~100 MB,
  // vì vậy file được phát hành qua GitHub Releases.
  // Lưu ý: tên asset trên GitHub dùng dấu chấm, không dùng dấu cách.
  setupUrl:
    "https://github.com/lllt2klll-droid/book-update/releases/download/v1.0.3/SGK.Teacher.Workspace.Setup.1.0.3.exe",

  // Bản Portable (chạy một file, không cài đặt) vẫn có trên trang phát hành.
  portableUrl:
    "https://github.com/lllt2klll-droid/book-update/releases/download/v1.0.3/SGK.Teacher.Workspace.Portable.1.0.3.exe",

  changelog: [
    "Trợ lý giọng nói mèo nổi trong app — gọi và điều khiển bằng giọng nói",
    "Đọc sách bằng giọng nói: lật trang, tìm kiếm, điều khiển trình đọc",
    "Tìm kiếm toàn cục nhanh hơn trong mọi thư mục sách",
    "Giao diện trợ lý AI tinh chỉnh, hiển thị tốt hơn trên mọi màn hình",
    "Sửa lỗi và ổn định tổng thể",
  ],
};
