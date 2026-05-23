// Fungsi untuk membuka dan menutup Sidebar Navigasi
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const hamburger = document.getElementById('hamburger');
  
  if (sidebar && overlay) {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
    if (hamburger) hamburger.classList.toggle('open');
  }
}

// Fungsi untuk mengganti halaman (Dashboard / Menu Penyuluhan)
function showPage(pageId) {
  // 1. Menghapus kelas active dan MENYEMBUNYIKAN semua halaman secara paksa
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
    page.style.display = 'none'; 
  });
  
  // 2. Menghapus kelas active dari semua item sidebar
  document.querySelectorAll('.sidebar-item').forEach(item => {
    item.classList.remove('active');
  });

  // 3. Mengaktifkan dan MENAMPILKAN halaman yang dipilih
  const targetPage = document.getElementById('page-' + pageId);
  if (targetPage) {
    targetPage.classList.add('active');
    targetPage.style.display = 'block'; // Memaksa halaman muncul di layar
    window.scrollTo(0, 0); // Otomatis scroll kembali ke atas halaman

    // ========================================================
    // PERBAIKAN LOGIKA RESET: KEMBALI KE KONDISI AWAL (BELUM DIKLIK)
    // ========================================================
    
    // Tampilkan kembali text petunjuk/hint agar user tahu harus klik kartu
    const hint = document.getElementById('hint-' + pageId);
    if (hint) {
      hint.style.display = 'block';
    }

    // SEMBUNYIKAN SEMUA penjelasan tab panel (User harus klik kartu lagi dari awal)
    document.querySelectorAll(`.tab-panel[data-menu="${pageId}"]`).forEach(panel => {
      panel.classList.remove('active');
      panel.style.display = 'none';
    });
    
    // ========================================================
  }

  // 4. Menandai menu aktif pada sidebar
  const sidebarItems = document.querySelectorAll('.sidebar-item');
  sidebarItems.forEach(item => {
    if (item.getAttribute('onclick') && item.getAttribute('onclick').includes(pageId)) {
      item.classList.add('active');
    }
  });

  // 5. Tutup sidebar otomatis setelah memilih halaman jika di perangkat mobile
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const hamburger = document.getElementById('hamburger');
  if (sidebar && sidebar.classList.contains('open')) {
    sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('show');
    if (hamburger) hamburger.classList.remove('open');
  }
}

// Fungsi penanganan sistem Tab (Overview Cards)
function switchTab(menuId, tabIndex) {
  // 1. Menyembunyikan hint instruksi klik kartu pertama kali
  const hint = document.getElementById('hint-' + menuId);
  if (hint) hint.style.display = 'none';

  // 2. Menonaktifkan dan MENYEMBUNYIKAN tab panel aktif sebelumnya pada menu terkait
  document.querySelectorAll(`.tab-panel[data-menu="${menuId}"]`).forEach(panel => {
    panel.classList.remove('active');
    panel.style.display = 'none';
  });

  // 3. Mengaktifkan dan MENAMPILKAN panel konten yang sesuai dengan indeks tab
  const targetPanel = document.querySelector(`.tab-panel[data-menu="${menuId}"][data-idx="${tabIndex}"]`);
  if (targetPanel) {
    targetPanel.classList.add('active');
    targetPanel.style.display = 'block'; // Memaksa konten kartu muncul
  }
}

// Memastikan saat pertama kali web dibuka, halaman dashboard langsung tampil
document.addEventListener("DOMContentLoaded", function() {
  showPage('dashboard');
});

// Fungsi untuk membuka modal
function openModal() {
    const modal = document.getElementById('modalTentang');
    modal.style.display = 'flex'; // Mengubah display menjadi flex
}

// Fungsi untuk menutup modal
function closeModal() {
    const modal = document.getElementById('modalTentang');
    modal.style.display = 'none'; // Mengubah display menjadi none
}