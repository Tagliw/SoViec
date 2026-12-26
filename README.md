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
- **Windows** cần .NET Framework 4.8 và Edge WebView2. Từ 0.1.1, bản x64 kèm Tesseract với dữ liệu vie và eng. Bản x86 cần cài Tesseract riêng. Một số thao tác PDF cần Poppler trong PATH. Bộ cài chưa ký Authenticode.
- **Linux** dùng `sudo apt install ./soviec_0.1.1_amd64.deb` hoặc thay amd64 bằng arm64. Để tự chọn ổ cài, chạy `python3 ./soviec_0.1.1_amd64.run` bằng tài khoản thường với PyGObject, GTK 3, WebKitGTK 4.1 hoặc 4.0 từ 2.36, Tesseract và Poppler đã cài.

Đóng ứng dụng và sao lưu dữ liệu trước khi cập nhật. Tệp `SHA256SUMS.txt` chứa mã kiểm tra các gói tải xuống. Hai mục Source code do GitHub tạo chỉ chứa tài liệu của kho này.

Từ 0.1.1, để thử nhận dạng chữ viết tay tiếng Việt, tải thêm `SoViec-VietOCR.svocr` trong Assets. Chọn chế độ chữ viết tay trong Scan và nạp gói mỗi phiên. Cần WebView hỗ trợ WebAssembly SIMD. Nên khoanh riêng từng dòng và so lại kết quả với bản gốc.

## Tính năng

- **Scan & PDF** quét nhiều trang, nhận diện chữ, tách nền, gộp, tách và nén PDF.
- **Format** định dạng văn bản hành chính, xem trước trang A4 và xuất Word.
- **Lịch công tác** sắp xếp lịch, đặt nhắc việc và theo dõi sự kiện.
- **Quản lý** ghi biên bản, giao việc, điểm danh và tổng hợp báo cáo.

## Giấy phép

Sổ Việc sử dụng [giấy phép MIT](LICENSE). Các thành phần bên thứ ba giữ giấy phép riêng, xem `THIRD-PARTY.txt` trong bản phát hành.

© 2026 Đoàn Nhật Minh
