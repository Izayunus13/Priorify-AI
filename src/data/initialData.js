// Deadline contoh dihitung dari hari ini agar demo tidak pernah terlihat terlambat.
function deadlineIn(days, time) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return `${date.toLocaleDateString("sv-SE")}T${time}`; // sv-SE menulis tanggal sebagai YYYY-MM-DD
}

export const initialTasks = [
  {
    id: 1,
    title: "Proposal Tugas Besar AI",
    course: "Kecerdasan Buatan",
    deadline: deadlineIn(2, "23:59"),
    estimate: 4,
    difficulty: "Sulit",
    importance: "Tinggi",
    status: "Belum dikerjakan",
    notes: "Harus ada latar belakang, solusi, fitur utama, dan rencana prototype.",
  },
  {
    id: 2,
    title: "PPT Presentasi Priorify AI",
    course: "Kecerdasan Buatan",
    deadline: deadlineIn(4, "20:00"),
    estimate: 2,
    difficulty: "Sedang",
    importance: "Tinggi",
    status: "Belum dikerjakan",
    notes: "Berisi masalah, solusi, demo prototype, penggunaan AI, dan validasi.",
  },
  {
    id: 3,
    title: "Revisi Laporan Jaringan Komputer",
    course: "Jaringan Komputer",
    deadline: deadlineIn(8, "23:59"),
    estimate: 3,
    difficulty: "Sedang",
    importance: "Sedang",
    status: "Sedang dikerjakan",
    notes: "Rapikan tabel IP, subnet, dan konfigurasi Cisco Packet Tracer.",
  },
];

export const initialSlots = [
  {
    id: 1,
    day: "Senin",
    start: "19:00",
    end: "21:00",
    note: "Waktu kosong setelah kuliah",
  },
  {
    id: 2,
    day: "Selasa",
    start: "15:00",
    end: "17:00",
    note: "Sela jadwal kuliah",
  },
  {
    id: 3,
    day: "Rabu",
    start: "20:00",
    end: "22:00",
    note: "Belajar malam",
  },
];