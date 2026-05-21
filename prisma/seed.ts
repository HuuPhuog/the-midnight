import "dotenv/config";
import { PrismaClient, Role, MenuCategory, ReservationStatus } from "../src/generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { hashSync } from "bcryptjs";

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // Clean existing data
  await prisma.reservation.deleteMany();
  await prisma.blog.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.user.deleteMany();

  // =============================================
  // 1. Create Users
  // =============================================
  const adminUser = await prisma.user.create({
    data: {
      name: "Admin Midnight Brew",
      email: "admin@midnightbrew.com",
      passwordHash: hashSync("admin123", 10),
      role: Role.ADMIN,
    },
  });

  const guestUser = await prisma.user.create({
    data: {
      name: "Nguyễn Văn A",
      email: "guest@example.com",
      passwordHash: hashSync("guest123", 10),
      role: Role.USER,
    },
  });

  console.log(`✅ Created ${2} users`);

  // =============================================
  // 2. Create Menu Items
  // =============================================
  const menuItems = await prisma.menuItem.createMany({
    data: [
      {
        title: "Kyoto Cold Brew",
        description: "Cà phê nhỏ giọt chậm 12 tiếng qua tháp thủy tinh, mang vị dịu nhẹ, thanh khiết và hậu vị ngọt.",
        price: 65000,
        category: MenuCategory.COLD_BREW,
        tag: "Signature",
        image: "/images/menu/kyoto-cold-brew.png",
        isAvailable: true,
      },
      {
        title: "Tokyo Latte (Oat Milk)",
        description: "Espresso phối hợp sữa yến mạch béo nhẹ và xi-rô phong tự nhiên nguyên chất.",
        price: 70000,
        category: MenuCategory.ESPRESSO,
        tag: "Popular",
        image: "/images/menu/tokyo-latte.png",
        isAvailable: true,
      },
      {
        title: "Smoky Mocha",
        description: "Sự hòa quyện giữa espresso chất lượng, chocolate đen nguyên chất và một chút hương khói nhẹ từ gỗ thông đỏ.",
        price: 75000,
        category: MenuCategory.ESPRESSO,
        tag: "Unique",
        image: "/images/menu/smoky-mocha.png",
        isAvailable: true,
      },
      {
        title: "Classic Espresso",
        description: "Single hoặc Double shot Espresso chiết xuất từ hạt Robusta rang mộc, đậm đà nguyên bản.",
        price: 45000,
        category: MenuCategory.ESPRESSO,
        tag: "Classic",
        image: "/images/menu/classic-espresso.png",
        isAvailable: true,
      },
      {
        title: "Honey Tonic Brew",
        description: "Cold Brew pha trộn cùng nước tonic sủi tăm mát lạnh và một thìa mật ong rừng tự nhiên.",
        price: 68000,
        category: MenuCategory.COLD_BREW,
        tag: "Refreshing",
        image: "/images/menu/honey-tonic-brew.png",
        isAvailable: true,
      },
      {
        title: "Matcha Croissant",
        description: "Bánh sừng bò ngàn lớp nướng giòn rụm với nhân kem trà xanh Uji Matcha đậm vị Nhật Bản.",
        price: 50000,
        category: MenuCategory.PASTRIES,
        tag: "Bakery",
        image: "/images/menu/matcha-croissant.png",
        isAvailable: true,
      },
      {
        title: "Black Sesame Tart",
        description: "Đế tart giòn nhân kem mè đen nướng thơm bùi, phủ một lớp kem phô mai nhẹ.",
        price: 55000,
        category: MenuCategory.PASTRIES,
        tag: "Bakery",
        image: "/images/menu/black-sesame-tart.png",
        isAvailable: true,
      },
      {
        title: "Castella Sponge Cake",
        description: "Bánh bông lan Castella mật ong kiểu Nhật Bản siêu mềm mịn, ngọt thanh ăn kèm kem tươi.",
        price: 48000,
        category: MenuCategory.PASTRIES,
        tag: "Classic",
        image: "/images/menu/matcha-croissant.png",
        isAvailable: true,
      },
    ],
  });

  console.log(`✅ Created ${menuItems.count} menu items`);

  // =============================================
  // 3. Create Blog Posts
  // =============================================
  const blog1 = await prisma.blog.create({
    data: {
      title: "Nghệ thuật nhỏ giọt chậm của Kyoto Cold Brew",
      slug: "nghe-thuat-nho-giot-cham-kyoto-cold-brew",
      excerpt: "Khám phá câu chuyện đằng sau bình thủy tinh pha chế 12 tiếng kiểu Nhật.",
      content: "Khác với phương pháp ủ lạnh ngâm thông thường (immersion cold brew), Kyoto Cold Brew sử dụng một quy trình độc đáo gọi là nhỏ giọt lạnh chậm (slow drip). Phương pháp này sử dụng một hệ thống tháp thủy tinh cao cấp, nơi từng giọt nước đá lạnh được điều chỉnh nhỏ xuống một cách đều đặn qua một lớp cà phê xay mịn trong suốt nhiều giờ liền.\n\nỞ Midnight Brew, tháp thủy tinh của chúng tôi nhỏ giọt với tốc độ chính xác: 1 giọt mỗi 1.5 giây. Quy trình này kéo dài liên tục từ 12 đến 15 tiếng.",
      category: "Brewing Guide",
      image: "/images/blog/cold-brew-guide.png",
      published: true,
      authorId: adminUser.id,
    },
  });

  const blog2 = await prisma.blog.create({
    data: {
      title: "Triết lý Tối giản và Sự yên bình trong tâm hồn",
      slug: "triet-ly-toi-gian-su-yen-binh-tam-hon",
      excerpt: "Phong cách tối giản của Nhật Bản (Ma) không chỉ là nghệ thuật sắp đặt không gian.",
      content: "Trong tiếng Nhật, khái niệm 'Ma' (間) nói về khoảng trống hoặc sự trống trải có mục đích. Trong kiến trúc hay phong cách sống, 'Ma' không có nghĩa là sự thiếu thốn, mà là việc tạo khoảng không để những thứ thực sự quan trọng được nổi bật.\n\nKhông gian tại Midnight Brew được thiết kế trọn vẹn theo tinh thần này.",
      category: "Philosophy",
      image: "/images/blog/japanese-minimalism.png",
      published: true,
      authorId: adminUser.id,
    },
  });

  const blog3 = await prisma.blog.create({
    data: {
      title: "Nhật ký Cú đêm: Thói quen thưởng cà phê khi thành phố lên đèn",
      slug: "nhat-ky-cu-dem-thuong-ca-phe-dem-ha-noi",
      excerpt: "Tại sao ngày càng nhiều người tìm đến những quán cà phê tối giản hoạt động xuyên đêm.",
      content: "Khi thành phố chìm vào bóng tối, đó cũng là lúc một bộ phận cư dân đô thị bắt đầu ngày làm việc mới của họ hoặc đơn giản là tìm kiếm một góc riêng tư.\n\nMidnight Brew được sinh ra để trở thành nơi nương náu cho những tâm hồn cú đêm ấy.",
      category: "Lifestyle",
      image: "/images/gallery/interior-01.png",
      published: true,
      authorId: adminUser.id,
    },
  });

  console.log(`✅ Created 3 blog posts`);

  // =============================================
  // 4. Create Reservations
  // =============================================
  const reservations = await prisma.reservation.createMany({
    data: [
      {
        name: "Trần Thị B",
        email: "tranb@example.com",
        phone: "0912345678",
        date: "2026-05-20",
        timeSlot: "19:30 - 21:00",
        guestCount: 2,
        note: "",
        status: ReservationStatus.PENDING,
        userId: guestUser.id,
      },
      {
        name: "Phạm Văn C",
        email: "phamc@example.com",
        phone: "0987654321",
        date: "2026-05-20",
        timeSlot: "21:00 - 22:30",
        guestCount: 4,
        note: "Bàn cạnh cửa sổ",
        status: ReservationStatus.PENDING,
      },
      {
        name: "Lê Thị D",
        email: "led@example.com",
        phone: "0905556667",
        date: "2026-05-20",
        timeSlot: "22:30 - 00:00",
        guestCount: 1,
        note: "",
        status: ReservationStatus.PENDING,
      },
    ],
  });

  console.log(`✅ Created ${reservations.count} reservations`);
  console.log("\n🎉 Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
