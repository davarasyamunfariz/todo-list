const input = document.getElementById("input-tugas");
const tombol = document.getElementById("tambah-tambah");
const daftar = document.getElementById("Daftar");

let tugas = [];

// BARU: bagian filter (di bawah let tugas)
let filterSaatIni = "semua";
const tombolFilter = document.querySelectorAll("#filter button");

tombolFilter.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterSaatIni = btn.dataset.filter;

    tombolFilter.forEach(function (b) {
      b.classList.remove("dipilih");
    });
    btn.classList.add("dipilih");

    tampilkan();
  });
});

function simpan() {
  localStorage.setItem("tugas", JSON.stringify(tugas));
}

function muat() {
  const data = localStorage.getItem("tugas");
  if (data) {
    tugas = JSON.parse(data);
  }
}

function tampilkan() {
  daftar.innerHTML = "";

  tugas.forEach(function (item, index) {
    // BARU: dua baris ini paling atas di dalam forEach
    if (filterSaatIni === "aktif" && item.selesai) return;
    if (filterSaatIni === "selesai" && !item.selesai) return;

    const li = document.createElement("li");
    if (item.selesai) {
      li.classList.add("selesai");
    }

    const span = document.createElement("span");
    span.textContent = item.teks;
    span.addEventListener("click", function () {
      tugas[index].selesai = !tugas[index].selesai;
      simpan();
      tampilkan();
    });

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";
    tombolHapus.addEventListener("click", function () {
      tugas.splice(index, 1);
      simpan();
      tampilkan();
    });

    li.appendChild(span);
    li.appendChild(tombolHapus);
    daftar.appendChild(li);
  });
}

function tambahTugas() {
  const teks = input.value.trim();

  if (teks === "") {
    return;
  }

  tugas.push({ teks: teks, selesai: false });
  simpan();
  tampilkan();

  input.value = "";
  input.focus();
}

tombol.addEventListener("click", tambahTugas);

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    tambahTugas();
  }
});

muat();
tampilkan();