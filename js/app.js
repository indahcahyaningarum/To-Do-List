const input = document.querySelector("#inputTugas");
const tombolTambah = document.querySelector("#tombolTambah");
const daftar = document.querySelector("#daftarTugas");
const infoJumlah = document.querySelector("#infoJumlah");

function perbaruiInfoJumlah() {
  const semuaItem = daftar.querySelectorAll(".item-tugas");
  let belumSelesai = 0;

  semuaItem.forEach((item) => {
    if (!item.classList.contains("selesai")) {
      belumSelesai++;
    }
  });

  infoJumlah.textContent = `${belumSelesai} tugas tersisa`;
}

function tambahTugas() {
  // Gunakan trim() agar input yang hanya berisi spasi tidak ikut ditambahkan ke daftar
  const teks = input.value.trim();
  if (teks === "") return;

  const li = document.createElement("li");
  li.classList.add("item-tugas");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("cek-tugas");

  const spanTeks = document.createElement("span");
  spanTeks.classList.add("teks-tugas");
  spanTeks.textContent = teks;

  const tombolHapus = document.createElement("button");
  tombolHapus.type = "button";
  tombolHapus.classList.add("tombol-hapus");
  tombolHapus.textContent = "Hapus";

  checkbox.addEventListener("change", () => {
    li.classList.toggle("selesai");
    perbaruiInfoJumlah();
  });

  // Abaikan klik langsung pada checkbox agar status selesai tidak ter-toggle dua kali
  li.addEventListener("click", (event) => {
    if (event.target === checkbox) return;
    checkbox.checked = !checkbox.checked;
    li.classList.toggle("selesai");
    perbaruiInfoJumlah();
  });

  // Hentikan event bubbling agar klik tombol Hapus tidak memicu event klik pada elemen li
  tombolHapus.addEventListener("click", (event) => {
    event.stopPropagation();
    li.remove();
    perbaruiInfoJumlah();
  });

  li.appendChild(checkbox);
  li.appendChild(spanTeks);
  li.appendChild(tombolHapus);
  daftar.appendChild(li);

  input.value = "";
  // Kembalikan fokus ke input agar pengguna bisa langsung mengetik tugas berikutnya tanpa klik ulang
  input.focus();
  input.focus();
  perbaruiInfoJumlah();
}

tombolTambah.addEventListener("click", tambahTugas);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    tambahTugas();
  }
});