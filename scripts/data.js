/**
 * Dữ liệu trung tâm của Band nhạc.
 * Bạn chỉ cần chỉnh sửa file này để cập nhật tên band, kỉ niệm, thành viên và setlist
 * mà không cần đụng vào HTML/CSS.
 */

export const BAND_INFO = {
  name: "RAN BAND",
  city: "Biên Hòa, Đồng Nai",
  foundedYear: 2022,
  tagline: "Âm nhạc từ Biên Hòa — Lưu giữ từng khoảnh khắc",
  description:
    "Nơi gom nhặt những đêm tập muộn, những sân khấu nhỏ ven sông Đồng Nai và những bản nhạc chúng ta đã chơi cùng nhau.",
  email: "ranband.bienhoa@example.com",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    github: "https://github.com",
  },
};

export const MEMORIES = [
  {
    id: "mem-01",
    title: "Đêm diễn đầu tiên tại sân khấu nhỏ",
    date: "14/10/2023",
    location: "Phố đi bộ Nguyễn Văn Trị, Biên Hòa",
    category: "live",
    categoryLabel: "Live Show",
    image: "assets/images/hero-stage.jpg",
    caption:
      "Ánh đèn vàng hắt lên từ mép sân khấu, cả nhóm run nhưng khi tiếng guitar đầu tiên vang lên thì mọi thứ vỡ òa.",
    featured: true,
  },
  {
    id: "mem-02",
    title: "Những đêm tập khuya ở phòng thu ngõ nhỏ",
    date: "02/06/2023",
    location: "Tân Tiến, Biên Hòa",
    category: "rehearsal",
    categoryLabel: "Phòng Tập",
    image: "assets/images/memory-rehearsal.jpg",
    caption:
      "Dây jack chằng chịt, ly trà đá tan hết nước và 4 tiếng lặp đi lặp lại đúng một đoạn bridge cho tới khi ưng ý.",
    featured: false,
  },
  {
    id: "mem-03",
    title: "Đêm Acoustic bên bờ sông Đồng Nai",
    date: "20/01/2024",
    location: "Cù Lao Phố, Biên Hòa",
    category: "acoustic",
    categoryLabel: "Acoustic",
    image: "assets/images/memory-acoustic.jpg",
    caption:
      "Gió sông mát rượi, không loa công suất lớn, chỉ có thùng guitar gỗ, trống cajon và những người bạn hát theo tới khuya.",
    featured: false,
  },
  {
    id: "mem-04",
    title: "Soundcheck dưới ánh đèn tungsten",
    date: "18/05/2024",
    location: "Khu phức hợp Biên Hòa",
    category: "rehearsal",
    categoryLabel: "Phòng Tập",
    image: "assets/images/memory-rehearsal.jpg",
    caption:
      "Chỉnh từng nấc amp để tìm lại đúng chất âm mộc mạc cho setlist mùa hè.",
    featured: false,
  },
  {
    id: "mem-05",
    title: "Encore cuối đêm mưa",
    date: "09/09/2024",
    location: "Quảng trường Sông Phố",
    category: "live",
    categoryLabel: "Live Show",
    image: "assets/images/hero-stage.jpg",
    caption:
      "Trời lất phất mưa nhưng khán giả vẫn đứng lại. Bài hát cuối cùng kéo dài hơn 7 phút vì không ai muốn tắt nhạc.",
    featured: false,
  },
  {
    id: "mem-06",
    title: "Buổi chiều ngẫu hứng cuối tuần",
    date: "12/11/2024",
    location: "Công viên Biên Hùng",
    category: "acoustic",
    categoryLabel: "Acoustic",
    image: "assets/images/memory-acoustic.jpg",
    caption:
      "Mang theo đúng hai cây đàn và một cuốn sổ chép hợp âm, vậy là thành một buổi chiều đáng nhớ.",
    featured: false,
  },
];

export const TIMELINE = [
  {
    year: "2022",
    title: "Buổi Jam đầu tiên ở Biên Hòa",
    location: "Quán cà phê nhỏ đường Võ Thị Sáu",
    description:
      "4 người bạn gặp nhau qua một buổi giao lưu âm nhạc cuối tuần và quyết định lập nhóm chơi cùng nhau.",
  },
  {
    year: "2023",
    title: "Phòng tập cố định & những bản thu demo",
    location: "Phường Tân Tiến, Biên Hòa",
    description:
      "Tự dựng góc tập nhỏ, gom góp từng chiếc micro, pedal và thu lại những bản demo đầu tay bằng điện thoại.",
  },
  {
    year: "2024",
    title: "Chuỗi đêm nhạc Acoustic & Indie Night",
    location: "Ven sông Đồng Nai & các tụ điểm trẻ",
    description:
      "Tham gia hơn 10 đêm nhạc cộng đồng, kết nối thêm nhiều bạn trẻ yêu nhạc sống tại Biên Hòa.",
  },
  {
    year: "2025+",
    title: "Lưu trữ kỉ niệm & chặng đường mới",
    location: "Biên Hòa — Online Archive",
    description:
      "Xây dựng ngôi nhà chung trên web để giữ lại từng bức ảnh, bản thu và câu chuyện của cả band.",
  },
];

export const MEMBERS = [
  {
    name: "Minh Quân",
    role: "Vocal / Rhythm Guitar",
    gear: "Fender Telecaster • Acoustic",
    quote: "Chỉ cần đúng nhịp và thật lòng, bài nào cũng sẽ chạm.",
    initials: "MQ",
  },
  {
    name: "Hoàng Nam",
    role: "Lead Guitar",
    gear: "Stratocaster • Analog Delay",
    quote: "Một câu riff hay có thể cứu cả một ngày dài.",
    initials: "HN",
  },
  {
    name: "Khánh Duy",
    role: "Bass Guitar",
    gear: "Jazz Bass • Warm Preamp",
    quote: "Giữ nền cho anh em bay, đó là niềm vui của bass.",
    initials: "KD",
  },
  {
    name: "Tuấn Kiệt",
    role: "Drums / Cajon",
    gear: "Snare Maple • Meinl Cajon",
    quote: "Đếm 1-2-3-4 và mọi thứ bắt đầu.",
    initials: "TK",
  },
];

export const SETLIST = [
  {
    id: "track-1",
    title: "Chiều Sông Đồng Nai (Demo)",
    meta: "Original • Acoustic / Indie",
    duration: "03:42",
    chordFreqs: [220, 277.18, 329.63, 440], // A major warm pad
    audioSrc: "", // Thêm đường dẫn file .mp3 nếu có (vd: "assets/audio/demo1.mp3")
  },
  {
    id: "track-2",
    title: "Đèn Vàng Ngõ Nhỏ",
    meta: "Live Rehearsal • Indie Rock",
    duration: "04:15",
    chordFreqs: [196, 246.94, 293.66, 392], // G major
    audioSrc: "",
  },
  {
    id: "track-3",
    title: "Biên Hòa Đêm Mưa",
    meta: "Acoustic Session • Ballad",
    duration: "03:58",
    chordFreqs: [164.81, 196, 246.94, 329.63], // E minor
    audioSrc: "",
  },
  {
    id: "track-4",
    title: "Hẹn Nhau Sân Khấu Cũ",
    meta: "Encore • Full Band",
    duration: "04:50",
    chordFreqs: [174.61, 220, 261.63, 349.23], // F major
    audioSrc: "",
  },
];
