# UMC — Vũ trụ ký ức

Prototype WebGL 2 tương tác theo đặc tả “Vũ trụ ký ức — 5 cảnh V2 Modern 3D”. Ứng dụng dùng một canvas Three.js xuyên suốt 55 giây, có ba chế độ Cinematic, Explore và Operator.

## Chạy local

Yêu cầu Node.js 20+.

```bash
npm install
npm run dev
```

Kiểm tra và build:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run preview -- --host 127.0.0.1
```

Output tĩnh nằm trong `dist/`, phù hợp Cloudflare Pages hoặc local HTTP server. Không mở trực tiếp bằng `file://`.

## Triển khai

- Repository: `https://github.com/vudui6789-byte/hoiuc`
- Production: `https://hoiuc.pages.dev`
- Cloudflare Pages tự động build nhánh `main` bằng `npm run build` và publish thư mục `dist`.

## Chế độ vận hành

- **Cinematic:** tự chạy timeline 55 giây. `Space` pause/resume, `R` replay, `F` fullscreen.
- **Explore:** kéo để nhìn, `W/A/S/D` hoặc phím mũi tên để di chuyển, `Space/Shift` để lên/xuống, click sao hoặc dùng danh sách bàn phím để mở ký ức, `Esc` để đóng.
- **Operator:** play/pause/replay, seek, jump scene, quality preset, mute và test cue.

## Thay nội dung chính thức

1. Đặt ảnh đã duyệt vào `public/assets/photos/` và cập nhật `public/memories.json`.
2. Đặt logo chính thức vào `public/assets/brand/`; thay plane DEMO trong `src/scene/FinalMark.tsx` bằng texture logo giữ đúng tỷ lệ.
3. Đặt nhạc 55 giây vào `public/assets/audio/` và nối Web Audio clock trong `src/audio/ShowClock.ts`.
4. Chỉ điền năm, caption và thành tựu sau khi UMC xác nhận.
5. Chạy lại toàn bộ gate và rehearsal trên đúng máy/LED/loa sân khấu.

## Trạng thái

Đây là **prototype kỹ thuật**, chưa phải production-ready vì chưa có ảnh lịch sử, logo, nhạc, thông số LED và kiểm thử thiết bị thật. Những khung hiện tại đều mang nhãn DEMO; không có lịch sử UMC nào được tự suy diễn.
