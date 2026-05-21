# Midnight Brew ☕ - Hệ thống Quản lý & Website Quán Cà phê Fullstack

**Midnight Brew** là một dự án website giới thiệu thương hiệu và hệ thống quản lý quán cà phê toàn diện (Fullstack), được xây dựng theo phong cách quán cà phê đêm Nhật Bản tối giản (**Minimal Japanese Night Cafe**). Dự án sở hữu giao diện người dùng đậm chất điện ảnh (cinematic), mượt mà, đồng thời tích hợp đầy đủ hệ thống quản trị chuyên nghiệp ở phía sau.

Dự án này được thiết kế như một sản phẩm chuẩn production, hoàn hảo cho mục đích học tập, phỏng vấn và chứng minh năng lực phát triển ứng dụng web fullstack hiện đại.

---

## 📌 Ý nghĩa đồ án

1. **Trải nghiệm Cinematic UX/UI độc đáo**: Thay vì các giao diện quán cà phê truyền thống, đồ án mô phỏng không gian ấm cúng, sang trọng và tĩnh lặng của một quán cà phê đêm Nhật Bản qua tông màu ấm (Beige, Warm Orange, Dark Brown) kết hợp với các hiệu ứng hạt lơ lửng, mouse glow và hiệu ứng cuộn trang mượt mà.
2. **Hệ thống hóa quy trình vận hành**: Giúp tự động hóa việc đặt bàn trực tuyến, quản lý thực đơn linh hoạt và chia sẻ câu chuyện qua blog, giảm thiểu thủ tục thủ công cho chủ quán.
3. **Thực hành công nghệ tiên phong**: Đồ án áp dụng những công nghệ web mới nhất bao gồm **Next.js 16**, **React 19**, **TailwindCSS v4**, và **NextAuth v5 (Beta)**, giúp giải quyết các bài toán về tối ưu SEO, Server-Side Rendering (SSR), Server Actions và phân quyền người dùng phức tạp.

---

## 🛠 Công nghệ sử dụng (Tech Stack)

### Frontend
- **Next.js 16 (App Router)**: Tận dụng cơ chế React Server Components (RSC) để tối ưu SEO, hiệu năng tải trang vượt trội.
- **React 19**: Sử dụng các tính năng mới nhất của React bao gồm hooks tối ưu hóa trạng thái và render.
- **TailwindCSS v4**: Sử dụng engine CSS thế hệ mới nhanh hơn, quản lý theme bằng CSS variables hiện đại.
- **Framer Motion**: Xử lý các hiệu ứng chuyển trang, hoạt ảnh cuộn và các hiệu ứng động mượt mà.
- **Shadcn UI & Base UI**: Bộ thư viện component UI chất lượng cao, dễ tùy biến và tuân thủ các tiêu chuẩn Accessibility (A11y).
- **Lucide React**: Thư viện icon phong phú, sắc nét và nhẹ.

### Backend & Database
- **Next.js Server Actions & API Routes**: Đảm nhận vai trò xử lý logic ở phía server, bảo mật thông tin và giao tiếp trực tiếp với database.
- **Prisma ORM**: Trình ánh xạ quan hệ đối tượng mạnh mẽ giúp truy vấn cơ sở dữ liệu an toàn kiểu (type-safe) bằng TypeScript.
- **PostgreSQL**: Hệ quản trị cơ sở dữ liệu quan hệ mạnh mẽ, lưu trữ bền vững thông tin thực đơn, đặt bàn, bài viết và người dùng.
- **NextAuth.js v5 (Beta)**: Hệ thống xác thực bảo mật thông tin phiên qua JSON Web Tokens (JWT).
- **Zod**: Thư viện xác thực schema dữ liệu đầu vào chặt chẽ từ phía Client đến Server.
- **Bcryptjs**: Mã hóa mật khẩu người dùng trước khi lưu trữ vào cơ sở dữ liệu.
- **Resend**: Tích hợp gửi email xác nhận đặt bàn tự động (tuỳ chọn cấu hình).

---

## 🚀 Các tính năng chính

### 1. Giao diện khách hàng (Public Website)
- **Trang chủ (Cinematic Landing Page)**: Trải nghiệm không gian quán với hiệu ứng ánh sáng chuột (mouse glow), bụi hạt lơ lửng (floating particles), và các thẻ menu chuyển động khi cuộn.
- **Thực đơn trực quan (Dynamic Menu)**: Bộ lọc phân loại danh mục sản phẩm (Espresso, Cold Brew, Pastries). Hiển thị trực quan thông tin chi tiết, giá tiền (VND) và thẻ trạng thái còn/hết hàng (`isAvailable`).
- **Đặt bàn trực tuyến (Online Table Reservation)**: Khách hàng điền thông tin (họ tên, email, SĐT, ngày giờ, số khách, ghi chú). Hệ thống tự động kiểm tra tính hợp lệ và lưu trữ vào database.
- **Blog chia sẻ (Coffee Stories)**: Nơi chia sẻ các bài viết về nghệ thuật pha chế, văn hóa cà phê Nhật Bản. Hỗ trợ lọc bài viết theo chủ đề.

### 2. Hệ thống quản trị (Admin Dashboard)
Chỉ tài khoản có quyền `ADMIN` mới có thể truy cập thông qua cơ chế bảo vệ Route của Middleware:
- **Tổng quan dữ liệu (Analytics Overview)**: Hiển thị nhanh số lượng món trong menu, số lượt đặt bàn (chờ duyệt/đã duyệt), bài viết và số lượng tài khoản đăng ký.
- **Quản lý thực đơn (CRUD Menu)**: Thêm món mới, cập nhật giá, hình ảnh, thay đổi trạng thái còn hàng hay hết hàng.
- **Quản lý đặt bàn (Reservation System)**: Danh sách đặt bàn chi tiết kèm chức năng phê duyệt trạng thái nhanh (`PENDING` -> `CONFIRMED` hoặc `CANCELLED`).
- **Quản lý bài viết (CRUD Blog)**: Viết bài mới với nội dung định dạng phong phú (Rich Text/HTML), tải lên hình ảnh thu nhỏ (thumbnail), chỉnh sửa và thiết lập trạng thái ẩn/hiện (xuất bản hoặc bản nháp).
- **Quản lý tài khoản (User Management)**: Theo dõi danh sách thành viên đăng ký và phân quyền quản trị nhanh chóng.

---

## 🗄️ Kiến trúc Cơ sở dữ liệu (Database Schema)

Dữ liệu được lưu trữ trong cơ sở dữ liệu PostgreSQL gồm 4 bảng chính với mối quan hệ chặt chẽ:

- **User**: Lưu trữ thông tin người dùng (`id`, `name`, `email`, `passwordHash`, `role` (ADMIN/USER), `createdAt`, `updatedAt`). Một người dùng có thể có nhiều bài viết (`Blog`) và nhiều đơn đặt bàn (`Reservation`).
- **MenuItem**: Lưu trữ thực đơn của quán (`id`, `title`, `description`, `price` (VND), `category` (ESPRESSO, COLD_BREW, PASTRIES), `tag`, `image`, `isAvailable`).
- **Blog**: Lưu trữ các bài viết (`id`, `title`, `slug`, `excerpt`, `content`, `category`, `image`, `published`, `authorId` liên kết với bảng `User`).
- **Reservation**: Lưu trữ thông tin đặt bàn của khách (`id`, `name`, `email`, `phone`, `date`, `timeSlot`, `guestCount`, `note`, `status` (PENDING, CONFIRMED, CANCELLED), `userId` liên kết tùy chọn với `User`).

---

## 📂 Cấu trúc thư mục dự án

```bash
src/
├── app/
│   ├── (public)/          # Các trang công khai (Home, Menu, Reservation, Blog, Login)
│   ├── admin/             # Dashboard quản trị (CRUD Menu, Blogs, Reservations, Users)
│   ├── api/               # API endpoints
│   ├── actions/           # Next.js Server Actions xử lý logic database
│   ├── layout.tsx         # Layout tổng thể dự án
│   └── globals.css        # Cấu hình CSS chung và các hiệu ứng
├── components/            # Các React component dùng chung (navbar, footer, ui components)
├── lib/                   # Cấu hình Prisma client, NextAuth và các tiện ích kết nối
├── prisma/                # Schema định nghĩa database và file Seed dữ liệu mẫu
└── generated/             # Các file Prisma Client tự động sinh ra sau khi push schema
```

---

## 🚀 Hướng dẫn cài đặt và Chạy thử local

### 1. Yêu cầu hệ thống
- Đã cài đặt **Node.js** (Khuyên dùng v18+)
- Có sẵn hệ quản trị cơ sở dữ liệu **PostgreSQL**

### 2. Các bước thiết lập

**Bước 1: Clone dự án về máy**
```bash
git clone https://github.com/HuuPhuog/the-midnight.git
cd the-midnight
```

**Bước 2: Cài đặt các thư viện phụ thuộc**
```bash
npm install
```

**Bước 3: Thiết lập các biến môi trường**
Tạo file `.env` ở thư mục gốc của dự án và điền các thông tin sau:
```env
# URL kết nối cơ sở dữ liệu PostgreSQL
DATABASE_URL="postgresql://username:password@localhost:5432/midnight_brew?schema=public"

# Khóa bí mật dùng cho mã hóa phiên NextAuth (Có thể sinh ngẫu nhiên bằng lệnh: openssl rand -base64 32)
NEXTAUTH_SECRET="your-super-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

**Bước 4: Đồng bộ cấu trúc Database & Tạo dữ liệu mẫu**
Đẩy cấu trúc bảng lên PostgreSQL bằng Prisma:
```bash
npx prisma db push
```

Chạy script seed để tạo tài khoản quản trị mẫu và các món ăn/bài viết mẫu sẵn có:
```bash
npm run db:seed
```
*(Tài khoản admin mặc định được tạo trong file `prisma/seed.ts` để bạn đăng nhập thử nghiệm)*

**Bước 5: Khởi động Server phát triển**
```bash
npm run dev
```
Mở trình duyệt truy cập: [http://localhost:3000](http://localhost:3000) để trải nghiệm ứng dụng.

---

## 👨‍💻 Tác giả
Dự án được xây dựng bởi **Hữu Phương**.
Chúc bạn có những trải nghiệm tuyệt vời cùng tách cà phê tại **Midnight Brew**! ☕
