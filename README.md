# Sổ Việc

Bộ công cụ văn phòng tích hợp, hỗ trợ xử lý tài liệu, quản lý công việc và lập lịch công tác.

**[Tải Sổ Việc cho macOS, Windows và Linux](https://github.com/Tagliw/SoViec/releases/latest)**

Trong mục **Assets**, chọn tệp phù hợp với máy của bạn.

| Hệ điều hành | Bộ cài |
| --- | --- |
| Mac chip M | `SoViec.dmg` |
| Mac Intel | `SoViec-Intel.dmg` |
| Windows 64 bit | `SoViec-Setup-x64.exe` |
| Windows 32 bit | `SoViec-Setup-x86.exe` |
| Debian và Ubuntu | `.deb` cho amd64 hoặc arm64 |
| Linux tùy chọn thư mục | `.run` cho amd64 hoặc arm64 |

## Cài đặt

- **macOS** mở tệp DMG và chạy trình cài đặt. Yêu cầu macOS 11 trở lên với chip M, 13 trở lên với Intel. Bản ký cục bộ, chưa được Apple công chứng.
- **Windows** cần .NET Framework 4.8 và Edge WebView2. Để nhận diện chữ tiếng Việt và xử lý PDF, cài Tesseract với dữ liệu vie, eng và Poppler trong PATH. Bộ cài chưa ký Authenticode.
- **Linux** dùng `sudo apt install ./soviec_0.1.0_amd64.deb` hoặc thay amd64 bằng arm64. Để tự chọn ổ cài, chạy `python3 ./soviec_0.1.0_amd64.run` bằng tài khoản thường với PyGObject, GTK 3, WebKitGTK 4.1 hoặc 4.0 từ 2.36, Tesseract và Poppler đã cài.

Đóng ứng dụng và sao lưu dữ liệu trước khi cập nhật. Tệp `SHA256SUMS.txt` chứa mã kiểm tra các gói tải xuống. Hai mục Source code do GitHub tạo chỉ chứa tài liệu của kho này.

## Lưu ý trước khi cài hoặc cập nhật

- **Bảo vệ dữ liệu.** Đóng Sổ Việc và các bộ cài khác. Sao lưu `data.json` trong thư mục dữ liệu đã chọn. Nếu ổ cũ đang ngắt kết nối, hãy gắn lại trước khi tiếp tục. Chọn nơi lưu mới khi chưa có ổ cũ có thể khiến lịch và hồ sơ hiện trống.
- **Windows báo “Access denied”.** Dùng tài khoản thường và chọn thư mục ứng dụng trống trong `%LOCALAPPDATA%\Programs\SoViec` khi cài mới. Khi cập nhật, dùng thư mục bản cũ. Kiểm tra quyền ghi ở cả thư mục ứng dụng và dữ liệu. Tránh cài vào `Program Files` hoặc ổ chỉ đọc. Nếu tệp đang được sử dụng, đóng ứng dụng giữ tệp rồi thử lại.
- **Linux báo “Permission denied”.** Với bản `.run`, dùng tài khoản thường và lệnh Python ở trên. Chọn `~/.local/opt/SoViec` nếu ổ USB không cho chạy chương trình. Có thể lưu dữ liệu riêng trên ổ có quyền ghi. Bản `.deb` cần quyền quản trị để cài qua APT. Không chạy ứng dụng bằng sudo.
- **Kiểm tra tệp tải về.** So sánh kết quả `Get-FileHash .\SoViec-Setup-x64.exe -Algorithm SHA256` trong PowerShell hoặc `sha256sum soviec_0.1.0_amd64.run` trên Linux với đúng tên tệp trong bảng mã của cùng bản phát hành. Nếu mã khác, dừng cài đặt. Mã khớp không thay thế chữ ký nhà phát hành.
- **Nếu máy chặn ứng dụng**, giữ nguyên các biện pháp bảo vệ và liên hệ quản trị viên nếu máy do cơ quan quản lý. Khi báo lỗi, ghi phiên bản hệ điều hành, tên bộ cài, bước gặp lỗi và nguyên văn thông báo. Che thông tin cá nhân và không gửi tệp dữ liệu.

## Tính năng

- **Scan & PDF** quét nhiều trang, nhận diện chữ, tách nền, gộp, tách và nén PDF.
- **Format** định dạng văn bản hành chính, xem trước trang A4 và xuất Word.
- **Lịch công tác** sắp xếp lịch, đặt nhắc việc và theo dõi sự kiện.
- **Quản lý** ghi biên bản, giao việc, điểm danh và tổng hợp báo cáo.

© 2026 Đoàn Nhật Minh
