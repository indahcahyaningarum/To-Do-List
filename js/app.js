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

  li.addEventListener("click", (event) => {
    if (event.target === checkbox) return;
    checkbox.checked = !checkbox.checked;
    li.classList.toggle("selesai");
    perbaruiInfoJumlah();
  });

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
  input.focus();
  perbaruiInfoJumlah();
}

tombolTambah.addEventListener("click", tambahTugas);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    tambahTugas();
  }
});