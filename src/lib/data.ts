/**
 * In-memory data store for Phase 2.
 * Will be replaced by Prisma ORM queries in Phase 3.
 */

// --- Types ---
export interface MenuItem {
  id: string;
  title: string;
  description: string;
  price: number;
  category: "espresso" | "cold-brew" | "pastries";
  tag: string;
  image: string;
  isAvailable: boolean;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  published: boolean;
  createdAt: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  guestCount: number;
  note: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
  createdAt: string;
}

// --- In-memory stores ---
let menuItems: MenuItem[] = [
  {
    id: "menu-1",
    title: "Kyoto Cold Brew",
    description: "Cà phê nhỏ giọt chậm 12 tiếng qua tháp thủy tinh, mang vị dịu nhẹ, thanh khiết và hậu vị ngọt.",
    price: 65000,
    category: "cold-brew",
    tag: "Signature",
    image: "/images/menu/kyoto-cold-brew.png",
    isAvailable: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "menu-2",
    title: "Tokyo Latte (Oat Milk)",
    description: "Espresso phối hợp sữa yến mạch béo nhẹ và xi-rô phong tự nhiên nguyên chất.",
    price: 70000,
    category: "espresso",
    tag: "Popular",
    image: "/images/menu/tokyo-latte.png",
    isAvailable: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "menu-3",
    title: "Smoky Mocha",
    description: "Sự hòa quyện giữa espresso chất lượng, chocolate đen nguyên chất và một chút hương khói nhẹ từ gỗ thông đỏ.",
    price: 75000,
    category: "espresso",
    tag: "Unique",
    image: "/images/menu/smoky-mocha.png",
    isAvailable: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "menu-4",
    title: "Classic Espresso",
    description: "Single hoặc Double shot Espresso chiết xuất từ hạt Robusta rang mộc, đậm đà nguyên bản.",
    price: 45000,
    category: "espresso",
    tag: "Classic",
    image: "/images/menu/classic-espresso.png",
    isAvailable: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "menu-5",
    title: "Honey Tonic Brew",
    description: "Cold Brew pha trộn cùng nước tonic sủi tăm mát lạnh và một thìa mật ong rừng tự nhiên.",
    price: 68000,
    category: "cold-brew",
    tag: "Refreshing",
    image: "/images/menu/honey-tonic-brew.png",
    isAvailable: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "menu-6",
    title: "Matcha Croissant",
    description: "Bánh sừng bò ngàn lớp nướng giòn rụm với nhân kem trà xanh Uji Matcha đậm vị Nhật Bản.",
    price: 50000,
    category: "pastries",
    tag: "Bakery",
    image: "/images/menu/matcha-croissant.png",
    isAvailable: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "menu-7",
    title: "Black Sesame Tart",
    description: "Đế tart giòn nhân kem mè đen nướng thơm bùi, phủ một lớp kem phô mai nhẹ.",
    price: 55000,
    category: "pastries",
    tag: "Bakery",
    image: "/images/menu/black-sesame-tart.png",
    isAvailable: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "menu-8",
    title: "Castella Sponge Cake",
    description: "Bánh bông lan Castella mật ong kiểu Nhật Bản siêu mềm mịn, ngọt thanh ăn kèm kem tươi.",
    price: 48000,
    category: "pastries",
    tag: "Classic",
    image: "/images/menu/matcha-croissant.png",
    isAvailable: true,
    createdAt: new Date().toISOString(),
  },
];

let blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    title: "Nghệ thuật nhỏ giọt chậm của Kyoto Cold Brew",
    slug: "nghe-thuat-nho-giot-cham-kyoto-cold-brew",
    excerpt: "Khám phá câu chuyện đằng sau bình thủy tinh pha chế 12 tiếng kiểu Nhật và tại sao nó lại tạo ra tách cà phê trong vắt tinh khiết nhất.",
    content: "Khác với phương pháp ủ lạnh ngâm thông thường, Kyoto Cold Brew sử dụng một quy trình độc đáo gọi là nhỏ giọt lạnh chậm. Phương pháp này sử dụng một hệ thống tháp thủy tinh cao cấp, nơi từng giọt nước đá lạnh được điều chỉnh nhỏ xuống một cách đều đặn qua một lớp cà phê xay mịn trong suốt nhiều giờ liền.",
    category: "Brewing Guide",
    image: "/images/blog/cold-brew-guide.png",
    published: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "blog-2",
    title: "Triết lý Tối giản và Sự yên bình trong tâm hồn",
    slug: "triet-ly-toi-gian-su-yen-binh-tam-hon",
    excerpt: "Phong cách tối giản của Nhật Bản (Ma) không chỉ là nghệ thuật sắp đặt không gian, mà còn là cách chúng ta tĩnh lặng giữa nhịp sống vội vã.",
    content: "Trong tiếng Nhật, khái niệm 'Ma' nói về khoảng trống hoặc sự trống trải có mục đích. Không gian tại Midnight Brew được thiết kế trọn vẹn theo tinh thần này.",
    category: "Philosophy",
    image: "/images/blog/japanese-minimalism.png",
    published: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "blog-3",
    title: "Nhật ký Cú đêm: Thói quen thưởng cà phê khi thành phố lên đèn",
    slug: "nhat-ky-cu-dem-thuong-ca-phe-dem-ha-noi",
    excerpt: "Tại sao ngày càng nhiều người tìm đến những quán cà phê tối giản hoạt động xuyên đêm để tìm kiếm cảm hứng sáng tạo và sự tập trung tuyệt đối.",
    content: "Khi thành phố chìm vào bóng tối, đó cũng là lúc một bộ phận cư dân đô thị bắt đầu ngày làm việc mới của họ hoặc đơn giản là tìm kiếm một góc riêng tư.",
    category: "Lifestyle",
    image: "/images/gallery/interior-01.png",
    published: true,
    createdAt: new Date().toISOString(),
  },
];

let reservations: Reservation[] = [
  {
    id: "res-1",
    name: "Trần Thị B",
    email: "tranb@example.com",
    phone: "0912345678",
    date: "2026-05-20",
    timeSlot: "19:30 - 21:00",
    guestCount: 2,
    note: "",
    status: "PENDING",
    createdAt: new Date().toISOString(),
  },
  {
    id: "res-2",
    name: "Phạm Văn C",
    email: "phamc@example.com",
    phone: "0987654321",
    date: "2026-05-20",
    timeSlot: "21:00 - 22:30",
    guestCount: 4,
    note: "Bàn cạnh cửa sổ",
    status: "PENDING",
    createdAt: new Date().toISOString(),
  },
  {
    id: "res-3",
    name: "Lê Thị D",
    email: "led@example.com",
    phone: "0905556667",
    date: "2026-05-20",
    timeSlot: "22:30 - 00:00",
    guestCount: 1,
    note: "",
    status: "PENDING",
    createdAt: new Date().toISOString(),
  },
];

// --- CRUD helpers ---
let menuCounter = menuItems.length;
let blogCounter = blogPosts.length;
let resCounter = reservations.length;

// Menu
export const menuStore = {
  getAll: () => menuItems,
  getById: (id: string) => menuItems.find((item) => item.id === id),
  create: (data: Omit<MenuItem, "id" | "createdAt">) => {
    menuCounter++;
    const newItem: MenuItem = { ...data, id: `menu-${menuCounter}`, createdAt: new Date().toISOString() };
    menuItems.push(newItem);
    return newItem;
  },
  update: (id: string, data: Partial<Omit<MenuItem, "id" | "createdAt">>) => {
    const index = menuItems.findIndex((item) => item.id === id);
    if (index === -1) return null;
    menuItems[index] = { ...menuItems[index], ...data };
    return menuItems[index];
  },
  delete: (id: string) => {
    const index = menuItems.findIndex((item) => item.id === id);
    if (index === -1) return false;
    menuItems.splice(index, 1);
    return true;
  },
};

// Blog
export const blogStore = {
  getAll: () => blogPosts,
  getById: (id: string) => blogPosts.find((post) => post.id === id),
  getBySlug: (slug: string) => blogPosts.find((post) => post.slug === slug),
  create: (data: Omit<BlogPost, "id" | "createdAt">) => {
    blogCounter++;
    const newPost: BlogPost = { ...data, id: `blog-${blogCounter}`, createdAt: new Date().toISOString() };
    blogPosts.push(newPost);
    return newPost;
  },
  update: (id: string, data: Partial<Omit<BlogPost, "id" | "createdAt">>) => {
    const index = blogPosts.findIndex((post) => post.id === id);
    if (index === -1) return null;
    blogPosts[index] = { ...blogPosts[index], ...data };
    return blogPosts[index];
  },
  delete: (id: string) => {
    const index = blogPosts.findIndex((post) => post.id === id);
    if (index === -1) return false;
    blogPosts.splice(index, 1);
    return true;
  },
};

// Reservations
export const reservationStore = {
  getAll: () => reservations,
  getById: (id: string) => reservations.find((res) => res.id === id),
  create: (data: Omit<Reservation, "id" | "createdAt" | "status">) => {
    resCounter++;
    const newRes: Reservation = { ...data, id: `res-${resCounter}`, status: "PENDING", createdAt: new Date().toISOString() };
    reservations.push(newRes);
    return newRes;
  },
  updateStatus: (id: string, status: Reservation["status"]) => {
    const index = reservations.findIndex((res) => res.id === id);
    if (index === -1) return null;
    reservations[index] = { ...reservations[index], status };
    return reservations[index];
  },
  delete: (id: string) => {
    const index = reservations.findIndex((res) => res.id === id);
    if (index === -1) return false;
    reservations.splice(index, 1);
    return true;
  },
};
