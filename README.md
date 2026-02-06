# 🎉 Website Chúc Sinh Nhật Interactive 3D

Một website sinh nhật đặc biệt với bánh sinh nhật 3D tương tác và khả năng quản lý ảnh.

## ✨ Tính Năng

- **🎂 Bánh Sinh Nhật 3D** - Bánh sinh nhật 3D tương tác với:
  - 3 tầng bánh với frosting đỏ
  - 5 nến sáng với hiệu ứng ánh sáng
  - Quay tự động và có thể điều khiển bằng chuột

- **📸 Quản Lý Ảnh** - Tải ảnh từ máy của bạn:
  - Tải nhiều ảnh cùng lúc
  - Xem trước ảnh được chọn với kích thước lớn
  - Xóa ảnh riêng lẻ hoặc xóa tất cả
  - Giao diện thân thiện và đẹp mắt

- **🎊 Hiệu Ứng Confetti** - Hiệu ứng pháo hoa tự động khi trang tải

- **📱 Responsive Design** - Tương thích với tất cả kích thước thiết bị

## 🚀 Cách Bắt Đầu

### Điều kiện tiên quyết
- Node.js 18 hoặc cao hơn
- npm hoặc yarn

### Cài đặt và chạy

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem website.

## 📦 Dependencies Chính

- **Next.js 16** - React framework
- **React Three Fiber** - 3D graphics với Three.js
- **@react-three/drei** - Tiện ích cho Three Fiber
- **Three.js** - 3D library
- **Tailwind CSS** - Styling

## 🎨 Tùy Chỉnh

### Thay đổi màu sắc bánh
Chỉnh sửa file `app/components/BirthdayCake.tsx`:
- Thay đổi giá trị màu trong `meshStandardMaterial`

### Thay đổi thời gian confetti
Chỉnh sửa file `app/components/Confetti.tsx`:
- Thay đổi giá trị timeout (hiện tại là 5000ms)

### Thay đổi thông điệp
Chỉnh sửa file `app/page.tsx`:
- Cập nhật text trong các thẻ `<h1>` và `<p>`

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
