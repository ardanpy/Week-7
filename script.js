// Saat halaman pertama kali dibuka
window.onload = function() {
  alert("Selamat datang di Delicieux! 🍽️");
};

// Fungsi kirim pesanan
function kirimPesanan() {
  const nama = document.getElementById("nama").value.trim();
  const menu = document.getElementById("menuMakanan").value.trim();
  const jumlah = parseInt(document.getElementById("jumlah").value);
  const hasil = document.getElementById("hasil");

  if (!nama || !menu || isNaN(jumlah) || jumlah <= 0) {
    hasil.innerHTML = "<p class='error'>⚠️ Mohon isi semua data dengan benar!</p>";
    return false;
  }

  hasil.innerHTML = `
    <div class="hasil-box">
      <h3>Terima kasih, ${nama}! 🙌</h3>
      <p>Pesanan Anda: <b>${menu}</b></p>
      <p>Jumlah: <b>${jumlah}</b></p>
      <p>Pesanan sedang diproses. Mohon tunggu beberapa saat!</p>
    </div>
  `;

  alert(`Pesanan untuk ${menu} sebanyak ${jumlah} telah diterima!`);
  return false;
}
