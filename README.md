# RAN BAND — Biên Hòa Memory Archive

Website tĩnh lưu giữ kỉ niệm của band nhạc tại Biên Hòa, thiết kế tối ưu để đẩy lên **GitHub** và triển khai miễn phí trên **Vercel**.

## Cấu trúc thư mục

- `index.html` — Trang Landing Page chính (Semantic HTML5)
- `styles/main.css` — Giao diện hiện đại (CSS Layers, Container Queries, Native Dialog Lightbox)
- `scripts/data.js` — **File dữ liệu trung tâm** (tên band, kỉ niệm, timeline, thành viên, setlist)
- `scripts/main.js` — Xử lý lọc kỉ niệm, lightbox xem ảnh, và trình phát setlist
- `assets/images/` — Thư mục chứa ảnh của band
- `vercel.json` — Cấu hình cache & security headers cho Vercel

## Cách tùy chỉnh nhanh

1. Thay ảnh thật của band vào thư mục `assets/images/`.
2. Mở `scripts/data.js` để cập nhật tên band, danh sách kỉ niệm, mốc thời gian, thành viên và setlist.
3. Nếu có file thu âm `.mp3`, đặt vào `assets/audio/` và điền đường dẫn vào trường `audioSrc` trong `SETLIST`.

## Đẩy lên GitHub & nối vào Vercel

```bash
git init
git add .
git commit -m "feat: initial RAN BAND Bien Hoa landing page"
git branch -M main
git remote add origin https://github.com/<username>/<repo-name>.git
git push -u origin main
```

Sau đó vào [Vercel](https://vercel.com), chọn **Add New Project** → chọn repo GitHub vừa tạo → bấm **Deploy** (không cần cấu hình build command vì đây là web tĩnh thuần HTML/CSS/JS).
