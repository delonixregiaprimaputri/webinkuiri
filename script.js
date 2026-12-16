// Mengambil form dan tempat daftar hasil belajar dari HTML
const form = document.getElementById("uploadForm");
const list = document.getElementById("workList");

// Data hanya disimpan sementara selama halaman masih terbuka
let works = [];

// Menampilkan hasil belajar ke halaman
function render() {
    list.innerHTML = "";

    if (works.length === 0) {
        list.innerHTML = '<div class="empty">Belum ada hasil belajar yang diunggah.</div>';
        return;
    }

    works.forEach(function (work) {
        const card = document.createElement("article");
        card.className = "work";

        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = work.mapel;

        const title = document.createElement("h3");
        title.textContent = work.judul;

        const meta = document.createElement("p");
        meta.textContent = work.nama + " · " + work.kelas;

        const note = document.createElement("p");
        note.textContent = work.catatan;

        const file = document.createElement("p");
        file.textContent = work.file
            ? "Lampiran: " + work.file
            : "Tidak ada lampiran";

        card.append(tag, title, meta, note, file);
        list.append(card);
    });
}

// Tampilkan daftar saat halaman dibuka
render();

// Jalankan ketika tombol Kirim ditekan
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedFile = document.getElementById("berkas").files[0];

    const item = {
        nama: document.getElementById("nama").value.trim(),
        kelas: document.getElementById("kelas").value.trim(),
        mapel: document.getElementById("mapel").value,
        judul: document.getElementById("judul").value.trim(),
        catatan: document.getElementById("catatan").value.trim(),
        file: selectedFile ? selectedFile.name : ""
    };

    // Masukkan data ke daftar sementara
    works.unshift(item);

    render();
    form.reset();
    alert("Hasil belajar berhasil ditambahkan!");
});
