/* ============================================
   src/constants/testimonials.ts
   DATA TESTIMONIAL RABIKU.COM
   ============================================ */

/* ============================================
   TESTIMONIAL TYPES
   ============================================ */
export interface Testimonial {
  id: number;
  name: string;
  couple: string;
  date: string;
  rating: number;
  text: string;
  image: string;
}

/* ============================================
   HELPER GAMBAR DUMMY (SEMENTARA)
   ============================================ */
const dummyImage = (n: number) =>
  `/dummy-image/testimonial/dummy-testimonial (${n}).jpg`;

/* ============================================
   TESTIMONIAL DATA
   ============================================ */
export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Fitri & Yusuf",
    couple: "Fitri & Yusuf",
    date: "Senin, 12 Januari 2026",
    rating: 5,
    text: "Mudah dipakai, tidak perlu keahlian khusus. Tampilan sederhana, panduan jelas, cukup isi data lalu susun, siapa saja bisa membuat undangan yang rapi tanpa paham pemrograman. Sangat cocok untuk pemula.",
    image: dummyImage(7),
  },
  {
    id: 2,
    name: "Ayu & Rizki",
    couple: "Ayu & Rizki",
    date: "Minggu, 15 Maret 2026",
    rating: 5,
    text: "Website pernikahan kami jadi sangat elegan dengan Rabiku. Prosesnya cepat dan mudah, hasilnya memuaskan. Tamu undangan juga bilang tampilannya keren dan informatif.",
    image: dummyImage(3),
  },
  {
    id: 3,
    name: "Sari & Andi",
    couple: "Sari & Andi",
    date: "Sabtu, 22 Februari 2026",
    rating: 4,
    text: "Sangat membantu untuk pernikahan kami yang sederhana. Fitur RSVP dan galeri foto sangat berguna. Harga terjangkau dengan kualitas yang premium.",
    image: dummyImage(10),
  },
  {
    id: 4,
    name: "Dewi & Budi",
    couple: "Dewi & Budi",
    date: "Jumat, 5 Juni 2026",
    rating: 5,
    text: "Rabiku benar-benar memudahkan kami dalam membuat undangan digital. Desainnya elegan dan mudah diedit. Kami sangat merekomendasikan Rabiku untuk pasangan lain.",
    image: dummyImage(1),
  },
  {
    id: 5,
    name: "Rina & Dodi",
    couple: "Rina & Dodi",
    date: "Kamis, 10 April 2026",
    rating: 5,
    text: "Pelayanan yang ramah dan profesional. Website pernikahan kami jadi lebih modern dan menarik. Terima kasih Rabiku!",
    image: dummyImage(5),
  },
  {
    id: 6,
    name: "Tika & Gilang",
    couple: "Tika & Gilang",
    date: "Rabu, 3 Maret 2026",
    rating: 4,
    text: "Kami sangat puas dengan hasilnya. Tema yang dipilih sangat sesuai dengan konsep pernikahan kami. Semua fitur berfungsi dengan baik.",
    image: dummyImage(9),
  },
  {
    id: 7,
    name: "Nina & Fajar",
    couple: "Nina & Fajar",
    date: "Selasa, 18 Agustus 2026",
    rating: 5,
    text: "Rabiku memberikan pengalaman yang luar biasa. Undangan digital kami terlihat mewah dan profesional. Tamu kami juga sangat terkesan.",
    image: dummyImage(2),
  },
  {
    id: 8,
    name: "Lia & Dika",
    couple: "Lia & Dika",
    date: "Senin, 25 Oktober 2026",
    rating: 5,
    text: "Sangat direkomendasikan untuk pasangan yang ingin membuat website pernikahan dengan mudah dan hasil yang memukau. Terima kasih Rabiku!",
    image: dummyImage(8),
  },
  {
    id: 9,
    name: "Maya & Raka",
    couple: "Maya & Raka",
    date: "Minggu, 15 November 2026",
    rating: 5,
    text: "Proses pembuatan sangat mudah dan cepat. Hasil website pernikahan kami sangat elegan dan sesuai dengan keinginan kami. Pelayanan customer service juga sangat membantu.",
    image: dummyImage(4),
  },
  {
    id: 10,
    name: "Putri & Ardi",
    couple: "Putri & Ardi",
    date: "Sabtu, 12 Desember 2026",
    rating: 5,
    text: "Rabiku menjadi solusi terbaik untuk undangan digital kami. Desain yang elegan, fitur lengkap, dan harga yang terjangkau. Kami sangat puas!",
    image: dummyImage(6),
  },
];
