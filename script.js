/* ===== Penjaga halaman ===== */
const halaman = document.body.dataset.halaman;

if (halaman === 'beranda') {
  if (sessionStorage.getItem('sudahMasuk') !== 'ya') {
    window.location.href = 'login.html';
  } else {
    document.getElementById('namaUser').textContent = sessionStorage.getItem('namaUser') || 'Mahasiswa';
  }
}

if (halaman === 'login' && sessionStorage.getItem('sudahMasuk') === 'ya') {
  window.location.href = 'beranda.html';
}

/* ===== Halaman login ===== */
function masuk(e) {
  e.preventDefault();
  const user = document.getElementById('user').value.trim();
  const pass = document.getElementById('pass').value.trim();
  if (!user || !pass) { alert('Username dan password wajib diisi.'); return false; }
  // Akun contoh (ganti sesuai kebutuhan)
  const USERNAME = 'mahasiswa';
  const PASSWORD = '12345';
  if (user !== USERNAME || pass !== PASSWORD) {
    alert('Username atau password salah.');
    return false;
  }
  sessionStorage.setItem('sudahMasuk', 'ya');
  sessionStorage.setItem('namaUser', user);
  window.location.href = 'beranda.html';
  return false;
}

/* ===== Halaman beranda ===== */
function keluar() {
  sessionStorage.clear();
  window.location.href = 'login.html';
}

function ke(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

function simpan() {
  if (!document.getElementById('nama').value.trim() || !document.getElementById('nim').value.trim()) {
    alert('Nama lengkap dan NIM wajib diisi.');
    return;
  }
  alert('Biodata berhasil disimpan.');
}

function fotoDipilih() {
  if (document.getElementById('fileFoto').files.length) {
    document.getElementById('titikFoto').classList.add('ok');
  }
}

function pilihMetode(el) {
  document.querySelectorAll('.pilih').forEach(p => p.classList.remove('dipilih'));
  el.classList.add('dipilih');
}

function bayar() {
  const metode = document.querySelector('.pilih.dipilih');
  if (!metode) { alert('Pilih metode pembayaran dulu.'); return; }
  const s = document.getElementById('status');
  s.textContent = 'Lunas';
  s.classList.add('lunas');
  alert('Pembayaran dengan ' + metode.textContent + ' berhasil.');
}
