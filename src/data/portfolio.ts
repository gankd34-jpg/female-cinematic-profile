export type PhotoCategory = "Chân dung" | "Phim cuộn" | "Ánh sáng đỏ";

export type PhotoLayout = "wide" | "portrait" | "square" | "offset";

export type Photo = {
  id: number;
  src: string;
  alt: string;
  title: string;
  note: string;
  category: PhotoCategory;
  layout: PhotoLayout;
  position?: string;
};

// Thay src bằng đường dẫn ảnh của bạn, rồi sửa chú thích ngay tại đây.
export const photos: Photo[] = [
  {
    id: 1,
    src: "https://images.pexels.com/photos/15215638/pexels-photo-15215638.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Chân dung trong căn phòng ấm ánh đèn vàng",
    title: "Một chiều rất nhẹ",
    note: "Ánh đèn vàng, những phút thật chậm",
    category: "Phim cuộn",
    layout: "wide",
    position: "center 42%",
  },
  {
    id: 2,
    src: "https://images.pexels.com/photos/6910347/pexels-photo-6910347.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Cô gái ngồi bên cửa sổ trong một chiếc xe cổ",
    title: "Bên khung cửa cũ",
    note: "Một nơi chốn để nhìn ra ngoài",
    category: "Chân dung",
    layout: "portrait",
    position: "center 38%",
  },
  {
    id: 3,
    src: "https://images.pexels.com/photos/18096529/pexels-photo-18096529.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Người phụ nữ cầm máy ảnh phong cách cổ điển",
    title: "Tự họa, bằng ánh sáng",
    note: "Một lần thử nhìn mình khác đi",
    category: "Phim cuộn",
    layout: "square",
    position: "center 34%",
  },
  {
    id: 4,
    src: "https://images.pexels.com/photos/31095830/pexels-photo-31095830.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Chân dung bên gương với điểm nhấn màu đỏ",
    title: "Đỏ như một ký ức",
    note: "Sắc đỏ còn ở lại sau khung hình",
    category: "Ánh sáng đỏ",
    layout: "portrait",
    position: "center 42%",
  },
  {
    id: 5,
    src: "https://images.pexels.com/photos/3394808/pexels-photo-3394808.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Người phụ nữ trong chiếc váy nâu ở buổi tiệc vintage",
    title: "Không vội",
    note: "Một buổi chiều không có lịch hẹn",
    category: "Phim cuộn",
    layout: "square",
    position: "center 32%",
  },
  {
    id: 6,
    src: "https://images.pexels.com/photos/40271682/pexels-photo-40271682.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Chân dung đen trắng trước bức tường có kết cấu",
    title: "Sau lớp hạt film",
    note: "Một khoảng lặng không cần màu sắc",
    category: "Chân dung",
    layout: "portrait",
    position: "center 30%",
  },
  {
    id: 7,
    src: "https://images.pexels.com/photos/41295129/pexels-photo-41295129.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Cô gái đeo kính râm và cầm máy ảnh vintage",
    title: "Ngày màu xanh",
    note: "Một chút ngẫu hứng giữa phố",
    category: "Ánh sáng đỏ",
    layout: "wide",
    position: "center 35%",
  },
  {
    id: 8,
    src: "https://images.pexels.com/photos/33271599/pexels-photo-33271599.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Chân dung thời trang với máy ảnh giữa phố",
    title: "Không hẹn trước",
    note: "Một ngày để mình đi thật chậm",
    category: "Chân dung",
    layout: "offset",
    position: "center 28%",
  },
  {
    id: 9,
    src: "https://images.pexels.com/photos/18466231/pexels-photo-18466231.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Chân dung tóc nâu trong ánh sáng lúc chạng vạng",
    title: "Thành phố lên đèn",
    note: "Khoảnh khắc ở giữa ngày và đêm",
    category: "Ánh sáng đỏ",
    layout: "portrait",
    position: "center 35%",
  },
  {
    id: 10,
    src: "https://images.pexels.com/photos/15650017/pexels-photo-15650017.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Chân dung trong chiếc áo khoác dưới ánh sáng màu",
    title: "Một khoảng lặng",
    note: "Những ngày trời trở lạnh",
    category: "Chân dung",
    layout: "square",
    position: "center 33%",
  },
  {
    id: 11,
    src: "https://images.pexels.com/photos/18532186/pexels-photo-18532186.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Chân dung nữ với bóng đổ đỏ trong studio",
    title: "Màu của bóng tối",
    note: "Một chút kịch tính, vừa đủ thôi",
    category: "Ánh sáng đỏ",
    layout: "portrait",
    position: "center 30%",
  },
  {
    id: 12,
    src: "https://images.pexels.com/photos/29180239/pexels-photo-29180239.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Chân dung nghệ thuật của một cô gái vào ban đêm",
    title: "Đêm cũng dịu dàng",
    note: "Một tông màu mình muốn giữ lại",
    category: "Phim cuộn",
    layout: "offset",
    position: "center 35%",
  },
  {
    id: 13,
    src: "https://images.pexels.com/photos/40808878/pexels-photo-40808878.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    alt: "Chân dung nghệ thuật với ánh sáng màu và máy ảnh",
    title: "Thì thầm cùng ánh sáng",
    note: "Thử nghiệm với sắc hồng và bóng tối",
    category: "Ánh sáng đỏ",
    layout: "wide",
    position: "center 40%",
  },
];

export const filmRows = [
  [1, 5, 8, 3, 11, 6, 4, 9],
  [9, 7, 2, 12, 10, 5, 1, 3],
  [4, 3, 10, 8, 6, 12, 7, 13],
];

export const profile = {
  name: "ngô tường vi",
  descriptor: "NHẬT KÝ HÌNH ẢNH CÁ NHÂN",
  archiveTitle: "Tôi, qua từng khung hình.",
  archiveDescription:
    "Một cuốn nhật ký bằng hình ảnh — gom lại những sắc màu, tâm trạng và phiên bản rất riêng của mình.",
  aboutTitle: "Nơi tôi được là mình.",
  aboutParagraphs: [
    "Không phải lúc nào cũng cần một lý do để chụp lại mình. Có khi chỉ là chút nắng trên vai, một màu son yêu thích, hay phiên bản muốn giữ lại của ngày hôm ấy.",
    "Đây là cuốn nhật ký đang mở: những bức ảnh tự chụp, những lần thử màu và các khoảnh khắc nhỏ xíu mà mình không muốn quên.",
  ],
  email: "",
  instagramUrl: "",
};

export const photoFilters = [
  "Tất cả",
  "Chân dung",
  "Phim cuộn",
  "Ánh sáng đỏ",
] as const;