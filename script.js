// DATABASE MATERI (Sesuaikan subject dengan data-subject di HTML: Math, Physics, Chemistry, English)
const materials = [
  {
    id: 1,
    subject: "Math",
    type: "Bank Soal + Pembahasan",
    title: "Latihan Soal Eksponen & Logaritma (Persiapan Ujian)",
    description: "15 soal tipe HOTS beserta langkah penyelesaian cepat dan sifat-sifat dasar logaritma.",
    author: "Kontributor Angkatan",
    content: "Ringkasan Sifat Penting:\n1. a^m × a^n = a^(m+n)\n2. ^a log(b × c) = ^a log b + ^a log c\n\nContoh Soal:\nJika 2^x = 8, maka x = 3. Gunakan sifat basis sama untuk menyederhanakan persamaan eksponen kompleks.",
    fileUrl: "https://google.com"
  },
  {
    id: 2,
    subject: "Physics",
    type: "Rangkuman Materi",
    title: "Catatan Lengkap Pengukuran & Angka Penting",
    description: "Cara membaca jangka sorong, mikrometer sekrup, dan aturan pembulatan angka penting.",
    author: "Kontributor Angkatan",
    content: "Aturan Angka Penting:\n- Semua angka bukan nol adalah angka penting.\n- Angka nol di antara angka bukan nol adalah angka penting (contoh: 205 memiliki 3 AP).\n- Pada perkalian/pembagian, hasil mengikuti jumlah AP paling sedikit.",
    fileUrl: "https://google.com"
  },
  {
    id: 3,
    subject: "Chemistry",
    type: "Bank Soal",
    title: "Struktur Atom & Konfigurasi Elektron (Bohr & Mekanika Kuantum)",
    description: "Kumpulan soal penentuan bilangan kuantum, golongan, dan periode unsur.",
    author: "Kontributor Angkatan",
    content: "Urutan Pengisian Subkulit (Aufbau):\n1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶ ...\n\nTips: Pastikan menghitung elektron valensi dari kulit terluar (n terbesar) untuk menentukan periode.",
    fileUrl: "https://google.com"
  },
  {
    id: 4,
    subject: "English",
    type: "Catatan Grammar",
    title: "Tenses & Structure Cheat Sheet untuk Teks Deskriptif & Narasi",
    description: "Pola kalimat yang paling sering keluar di ulangan harian dan tips menulis paragraf rapi.",
    author: "Kontributor Angkatan",
    content: "Simple Present Tense (Fakta & Kebiasaan):\nSubject + V1 (s/es)\n\nSimple Past Tense (Kejadian Lampau):\nSubject + V2\n\nGunakan transition words seperti 'Furthermore', 'However', dan 'Consequently' untuk meningkatkan nilai esai.",
    fileUrl: "https://google.com"
  }
];

// Elemen DOM
const grid = document.getElementById("materialGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("previewModal");
const closeModalBtn = document.getElementById("closeModal");

// Default mengikuti tombol aktif pertama ("All")
let currentSubject = "All";

// Render kartu materi ke halaman
function renderCards() {
  const keyword = searchInput.value.toLowerCase();
  grid.innerHTML = "";

  const filtered = materials.filter((item) => {
    const matchSubject = currentSubject === "All" || item.subject === currentSubject;
    const matchSearch =
      item.title.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword) ||
      item.subject.toLowerCase().includes(keyword);
    return matchSubject && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="empty-msg">Materi tidak ditemukan. Coba kata kunci lain!</p>`;
    return;
  }

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div>
        <div class="badge-row">
          <span class="badge">${item.subject}</span>
          <span class="type-tag">${item.type}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
      <div class="card-footer">
        <span>Oleh: ${item.author}</span>
        <button class="btn-open" data-id="${item.id}">Open Note</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Buka modal pratinjau
function openModal(id) {
  const item = materials.find((m) => m.id === Number(id));
  if (!item) return;

  document.getElementById("modalSubject").textContent = item.subject;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalBody").textContent = item.content;
  document.getElementById("modalLink").href = item.fileUrl;
  modal.classList.add("show");
}

// Event delegation untuk tombol "Open Note"
grid.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-open")) {
    openModal(e.target.dataset.id);
  }
});

// Tutup modal
closeModalBtn.addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
  }
});

// Pencarian real-time
searchInput.addEventListener("input", renderCards);

// Filter tombol mata pelajaran
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentSubject = btn.dataset.subject;
    renderCards();
  });
});

// Inisialisasi tampilan awal
renderCards();
