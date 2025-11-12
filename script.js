const inputs = document.querySelectorAll("input[type=number]");
const totalElement = document.getElementById("total");
let total = 0;

function hitungTotal() {
  total = 0;
  inputs.forEach(input => {
    const jumlah = parseInt(input.value) || 0;
    const harga = parseInt(input.dataset.price);
    total += jumlah * harga;
  });
  totalElement.textContent = total.toLocaleString("id-ID");
}

inputs.forEach(input => {
  input.addEventListener("input", hitungTotal);
});

document.getElementById("pesan").addEventListener("click", () => {

  const pesanan = [...inputs]
    .filter(input => parseInt(input.value) > 0)
    .map(input => `${input.dataset.name} (${input.value}x)`)
    .join(", ");

  const metode = document.getElementById("metode").value;

  if (!pesanan) return alert("Pilih minimal 1 menu!");

  const nomorWA = "6281234567890";

  const pesan = `Halo! Saya ingin memesan:
🍴 Pesanan: ${pesanan}
💰 Total: Rp ${total.toLocaleString("id-ID")}
💳 Pembayaran: ${metode}
Terima kasih!`;

  const url = `https://wa.me/${6281224310070}?text=${encodeURIComponent(pesan)}`;
  window.open(url, "_blank");
});
