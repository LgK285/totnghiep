# Thiệp mời tốt nghiệp

Website thiệp mời điện tử (React + Vite + Tailwind CSS).

## Chạy dự án

```bash
npm install
npm run dev
```

Mở địa chỉ Vite in ra (thường là `http://localhost:5173`).

Build sản phẩm:

```bash
npm run build
npm run preview
```

## Chỉnh nội dung

Mọi thông tin thiệp nằm trong `src/data/invitation.js`:

- tên người tốt nghiệp
- trường, ngày giờ (`Asia/Ho_Chi_Minh`)
- địa điểm, lời mời, lịch trình
- danh sách ảnh, RSVP, nhạc nền

Dữ liệu hiện tại là **mẫu**, không phải thông tin sự kiện thật.

## Ảnh

Đặt ảnh vào `public/images` rồi cập nhật `src` trong `invitation.js`. Gợi ý tên file:

- `graduate-hero.jpg`
- `graduate-01.jpg` … `graduate-05.jpg`

## Nhạc nền

Thêm file vào `public/audio`, rồi trong `invitation.js`:

```js
music: { enabled: true, src: '/audio/ten-file.mp3', label: 'Nhạc nền' }
```

Nhạc chỉ phát khi khách bấm nút.

## RSVP

Form chỉ xử lý trên trình duyệt. Hàm gửi nằm ở `src/lib/rsvp.js` để sau này nối API.
