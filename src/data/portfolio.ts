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
    src: "./photos/photo-01.jpg",
    alt: "Khung hình Ngô Tường Vi 01",
    title: "Một chiều rất nhẹ",
    note: "Ánh sáng dịu và những phút thật chậm",
    category: "Phim cuộn",
    layout: "wide",
    position: "center 35%",
  },
  {
    id: 2,
    src: "./photos/photo-02.jpg",
    alt: "Khung hình Ngô Tường Vi 02",
    title: "Bên khung cửa cũ",
    note: "Một khoảng lặng rất riêng",
    category: "Chân dung",
    layout: "portrait",
    position: "center 35%",
  },
  {
    id: 3,
    src: "./photos/photo-03.jpg",
    alt: "Khung hình Ngô Tường Vi 03",
    title: "Tự họa bằng ánh sáng",
    note: "Một lần thử nhìn mình khác đi",
    category: "Phim cuộn",
    layout: "square",
    position: "center 32%",
  },
  {
    id: 4,
    src: "./photos/photo-04.jpg",
    alt: "Khung hình Ngô Tường Vi 04",
    title: "Đỏ như một ký ức",
    note: "Sắc ấm còn ở lại sau khung hình",
    category: "Ánh sáng đỏ",
    layout: "portrait",
    position: "center 35%",
  },
  {
    id: 5,
    src: "./photos/photo-05.jpg",
    alt: "Khung hình Ngô Tường Vi 05",
    title: "Không vội",
    note: "Một buổi chiều không có lịch hẹn",
    category: "Phim cuộn",
    layout: "square",
    position: "center 32%",
  },
  {
    id: 6,
    src: "./photos/photo-06.jpg",
    alt: "Khung hình Ngô Tường Vi 06",
    title: "Sau lớp hạt film",
    note: "Khoảnh khắc giữ lại cho riêng mình",
    category: "Chân dung",
    layout: "portrait",
    position: "center 30%",
  },
  {
    id: 7,
    src: "./photos/photo-07.jpg",
    alt: "Khung hình Ngô Tường Vi 07",
    title: "Ánh chiều nghiêng",
    note: "Một chút ngẫu hứng giữa ngày",
    category: "Ánh sáng đỏ",
    layout: "wide",
    position: "center 35%",
  },
  {
    id: 8,
    src: "./photos/photo-08.jpg",
    alt: "Khung hình Ngô Tường Vi 08",
    title: "Không hẹn trước",
    note: "Một ngày để mình đi thật chậm",
    category: "Chân dung",
    layout: "offset",
    position: "center 30%",
  },
  {
    id: 9,
    src: "./photos/photo-09.jpg",
    alt: "Khung hình Ngô Tường Vi 09",
    title: "Thành phố lên đèn",
    note: "Khoảnh khắc ở giữa ngày và đêm",
    category: "Ánh sáng đỏ",
    layout: "portrait",
    position: "center 35%",
  },
  {
    id: 10,
    src: "./photos/photo-10.jpg",
    alt: "Khung hình Ngô Tường Vi 10",
    title: "Một khoảng lặng",
    note: "Những sắc màu muốn giữ lại",
    category: "Chân dung",
    layout: "wide",
    position: "center 33%",
  },
];

export const filmRows = [
  [1, 5, 8, 3, 10, 6, 4, 9],
  [9, 7, 2, 10, 5, 1, 3, 6],
  [4, 3, 10, 8, 6, 2, 7, 1],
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
