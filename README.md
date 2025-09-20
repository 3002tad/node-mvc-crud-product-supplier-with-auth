# MVC CRUD App (Express + EJS + MongoDB)

## Cài đặt
```bash
npm install
cp .env.example .env   # chỉnh MONGO_URI và SESSION_SECRET nếu cần
node app.js
```
Truy cập: http://localhost:3000

## Tài khoản
- Vào `/auth/register` để tạo tài khoản. Sau khi đăng nhập mới thao tác CRUD với Nhà cung cấp & Sản phẩm.

## Tính năng
- Trang chủ có menu theo **nhà cung cấp** và **thanh tìm kiếm** theo tên sản phẩm.
- Auth: đăng ký, đăng nhập, quên mật khẩu (demo), đăng xuất. Lưu phiên bằng **session + cookie**.
- CRUD đầy đủ cho **Suppliers** và **Products** (bắt buộc đăng nhập).
- Giao diện **Bootstrap 5** + **EJS**.
