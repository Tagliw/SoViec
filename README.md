# Sổ Việc 1.0.0

Quản lý công văn, giao việc và theo dõi lịch họp. Sổ Việc lưu hồ sơ và bản ghi trên máy, hỗ trợ lập biên bản, xử lý PDF và định dạng tài liệu Word.

[Trang giới thiệu](https://tagliw.github.io/SoViec/) · [Tải bản 1.0.0](https://github.com/Tagliw/SoViec/releases/tag/v1.0.0) · [Mã SHA-256](SHA256SUMS.txt)

## Chọn bộ cài

| Hệ điều hành | Tệp trong mục Assets |
| --- | --- |
| Windows 10/11 x64 | `SoViec-1.0.0-Setup.exe` |
| macOS trên Apple Silicon | `SoViec-1.0.0-macos-arm64.pkg` hoặc `SoViec-1.0.0-macos-arm64.dmg` |
| Linux x86_64 đầy đủ | `SoViec-1.0.0-linux-x64-setup.tar.gz` |
| Linux x86_64 không kèm mô hình chép lời và tóm tắt | `SoViec-1.0.0-linux-amd64.deb` hoặc `SoViec-1.0.0-linux-x64.AppImage` |

Sao lưu dữ liệu trước khi cập nhật. Đối chiếu mã SHA-256 trước khi chạy bộ cài.

- **Windows** mở tệp EXE. Bộ cài kiểm tra WebView2 và Visual C++ x64. Có thể cần quyền quản trị khi bổ sung thư viện.
- **macOS** mở tệp PKG hoặc dùng DMG để kéo ứng dụng vào Applications. Khuyến nghị macOS 14 trở lên.
- **Linux** giải nén gói đầy đủ, vào thư mục `SoViec-Setup` rồi chạy `./setup-linux.sh`. Có thể cần kết nối mạng để bổ sung thư viện.

## Trang web

Kho này chứa mã trang giới thiệu. Để tải ứng dụng, chọn bộ cài trong Releases. Để xem trang tại chỗ, mở `index.html`. Khi mở bằng tệp cục bộ, các liên kết bộ cài trỏ tới thư mục SoViec-1.0.0-Windows, SoViec-1.0.0-macOS và SoViec-1.0.0-Linux đặt cạnh thư mục website.

Mã trang web dùng [giấy phép MIT](LICENSE). Các thành phần bên thứ ba giữ giấy phép riêng trong bộ cài.

© 2026 Đoàn Nhật Minh
