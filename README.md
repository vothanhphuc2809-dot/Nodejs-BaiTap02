Node.js HTTP Server

1. Giới thiệu
- Dự án xây dựng một HTTP Server bằng Node.js thuần, không sử dụng framework hay thư viện bên ngoài.

- Server có nhiệm vụ lắng nghe tại địa chỉ localhost:3000 và trả về một trang HTML hiển thị thông tin tên sinh viên khi người dùng truy cập.

2. Yêu cầu
Sử dụng Node.js thuần.
Tạo HTTP Server bằng module http có sẵn của Node.js.
Server chạy tại cổng 3000.
Khi truy cập http://localhost:3000, hiển thị trang HTML chứa tên sinh viên.
Đẩy mã nguồn dự án lên GitHub.

4. Cấu trúc dự án
text
nodejs-http-server/
├── server.js
└── README.md

5. Hướng dẫn cài đặt và chạy

Bước 1: Cài đặt Node.js

Tải và cài đặt Node.js tại: https://nodejs.org/

Bước 2: Clone dự án

bash
git clone <link-github-cua-ban>


Bước 3: Di chuyển vào thư mục dự án

bash
cd nodejs-http-server


Bước 4: Khởi chạy HTTP Server

bash
node server.js


Bước 5: Truy cập trình duyệt

Mở đường dẫn:

http://localhost:3000

5. Kết quả

Khi truy cập http://localhost:3000, trình duyệt sẽ hiển thị trang HTML với nội dung:

Tên sinh viên: [Nhập tên sinh viên]
Thông báo: HTTP Server đang hoạt động thành công.
6. Công nghệ sử dụng
Node.js: Môi trường chạy JavaScript phía máy chủ.
HTTP Module: Module có sẵn của Node.js dùng để tạo HTTP Server.
HTML: Ngôn ngữ đánh dấu dùng để hiển thị nội dung trang web.
Git & GitHub: Quản lý và lưu trữ mã nguồn.
7. Đẩy mã nguồn lên GitHub

Thực hiện các lệnh sau trong thư mục dự án:

bash
git init
git add .
git commit -m "Create Node.js HTTP Server"
git branch -M main
git remote add origin <link-repository-github>
git push -u origin main

8. Kết luận

Đã xây dựng HTTP Server bằng Node.js thuần, sử dụng module http để xử lý yêu cầu từ trình duyệt. Server hoạt động tại localhost:3000 và trả về trang HTML hiển thị tên sinh viên theo yêu cầu bài tập.
