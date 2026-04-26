/* ============================================================
   THE WEDDING — SUPER PREMIUM INVITATION SCRIPT
   Fitur: Loading, URL Param, RSVP, localStorage, Countdown,
          Scroll Animation, Music, Smooth Scroll, Navbar
   ============================================================ */

// ==================== DOM ELEMENTS ====================
const loader = document.getElementById("loader");
const coverSection = document.getElementById("cover");
const openBtn = document.getElementById("openBtn");
const mainContent = document.getElementById("mainContent");
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicIcon = document.getElementById("musicIcon");
const musicControl = document.getElementById("musicControl");
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toastMsg");
const rsvpForm = document.getElementById("rsvpForm");
const guestList = document.getElementById("guestList");
const clearBtn = document.getElementById("clearBtn");

// ==================== UTILITY FUNCTIONS ====================

/**
 * Tampilkan toast notification
 * @param {string} message - Pesan yang ditampilkan
 */
function showToast(message) {
  toastMsg.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/**
 * Format waktu ke string HH:MM
 * @param {Date} date - Objek Date
 * @returns {string} Waktu terformat
 */
function formatTime(date) {
  return date.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Format tanggal ke string Indonesia
 * @param {Date} date - Objek Date
 * @returns {string} Tanggal terformat
 */
function formatDate(date) {
  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ==================== URL PARAMETER — NAMA TAMU ====================

/**
 * Ambil parameter 'to' dari URL untuk nama tamu
 * Contoh: website.com/?to=Budi → "Budi"
 */
function getGuestName() {
  const params = new URLSearchParams(window.location.search);
  const guestName = params.get("to");
  const guestElement = document.getElementById("guestName");

  if (guestName && guestName.trim() !== "") {
    // Capitalize setiap kata
    const formatted = guestName
      .trim()
      .split(/\s+/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
    guestElement.textContent = formatted;
  } else {
    guestElement.textContent = "Tamu Undangan";
  }
}

// ==================== LOADING SCREEN ====================

/**
 * Simulasikan loading screen, lalu sembunyikan
 */
function hideLoader() {
  // Minimal 2 detik loading untuk efek dramatis
  setTimeout(() => {
    loader.classList.add("hidden");
    // Hapus dari DOM setelah transisi selesai
    setTimeout(() => {
      loader.style.display = "none";
    }, 800);
  }, 2000);
}

// ==================== BUKA UNDANGAN ====================

/**
 * Event handler untuk tombol "Buka Undangan"
 * - Menutup cover section
 * - Menampilkan navbar
 * - Menampilkan kontrol musik
 * - Mulai memutar musik
 * - Mengaktifkan scroll
 */
function openInvitation() {
  coverSection.classList.add("opened");
  navbar.classList.add("visible");
  musicControl.style.display = "block";
  document.body.classList.remove("no-scroll");

  // Mulai musik
  playMusic();

  // Trigger scroll animations setelah cover terbuka
  setTimeout(() => {
    triggerScrollAnimations();
  }, 500);
}

// ==================== BACKGROUND MUSIC ====================

let isMusicPlaying = false;

/**
 * Play musik latar
 */
function playMusic() {
  bgMusic.volume = 0.3; // Volume 30% agar tidak terlalu keras
  bgMusic
    .play()
    .then(() => {
      isMusicPlaying = true;
      musicBtn.classList.add("playing");
      musicIcon.className = "fa-solid fa-music";
    })
    .catch(() => {
      // Autoplay diblokir browser, user harus klik manual
      isMusicPlaying = false;
      musicBtn.classList.remove("playing");
      musicIcon.className = "fa-solid fa-volume-xmark";
    });
}

/**
 * Toggle play/pause musik
 */
function toggleMusic() {
  if (isMusicPlaying) {
    bgMusic.pause();
    isMusicPlaying = false;
    musicBtn.classList.remove("playing");
    musicIcon.className = "fa-solid fa-volume-xmark";
  } else {
    bgMusic
      .play()
      .then(() => {
        isMusicPlaying = true;
        musicBtn.classList.add("playing");
        musicIcon.className = "fa-solid fa-music";
      })
      .catch(() => {
        showToast("Gagal memutar musik");
      });
  }
}

// ==================== NAVBAR ====================

/**
 * Toggle mobile navigation menu
 */
function toggleNav() {
  navToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
}

/**
 * Tutup mobile menu saat link diklik
 */
function closeNav() {
  navToggle.classList.remove("active");
  navMenu.classList.remove("active");
}

/**
 * Scroll handler untuk navbar
 * - Tambahkan class 'scrolled' saat scroll ke bawah
 * - Highlight link aktif berdasarkan section yang terlihat
 */
function handleNavScroll() {
  const scrollY = window.scrollY;

  // Navbar background saat scroll
  if (scrollY > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Highlight active nav link
  const sections = document.querySelectorAll("section[id]");
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

// ==================== COUNTDOWN TIMER ====================

/**
 * Setup countdown ke tanggal acara
 * Ganti tanggal di bawah sesuai kebutuhan
 */
function setupCountdown() {
  // === GANTI TANGGAL ACARA DI SINI ===
  const weddingDate = new Date("2025-03-15T08:00:00").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
      // Acara sudah lewat
      document.getElementById("cdDays").textContent = "00";
      document.getElementById("cdHours").textContent = "00";
      document.getElementById("cdMinutes").textContent = "00";
      document.getElementById("cdSeconds").textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Pad dengan nol jika < 10
    document.getElementById("cdDays").textContent = String(days).padStart(
      2,
      "0",
    );
    document.getElementById("cdHours").textContent = String(hours).padStart(
      2,
      "0",
    );
    document.getElementById("cdMinutes").textContent = String(minutes).padStart(
      2,
      "0",
    );
    document.getElementById("cdSeconds").textContent = String(seconds).padStart(
      2,
      "0",
    );
  }

  // Update setiap detik
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ==================== SCROLL ANIMATIONS (Intersection Observer) ====================

/**
 * Setup Intersection Observer untuk animasi saat scroll
 * Elemen dengan class .fade-up, .fade-left, .fade-right
 * akan muncul saat masuk viewport
 */
function setupScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Hanya animasi sekali, unobserve setelah terlihat
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe semua elemen animasi
  const animatedElements = document.querySelectorAll(
    ".fade-up, .fade-left, .fade-right",
  );
  animatedElements.forEach((el) => {
    observer.observe(el);
  });
}

/**
 * Trigger ulang animasi (dipanggil setelah cover terbuka)
 */
function triggerScrollAnimations() {
  const animatedElements = document.querySelectorAll(
    ".fade-up, .fade-left, .fade-right",
  );
  animatedElements.forEach((el) => {
    // Reset state agar animasi bisa dipicu ulang
    el.classList.remove("visible");
    // Force reflow
    void el.offsetWidth;
  });

  // Setup observer baru
  setupScrollAnimations();
}

// ==================== RSVP & BUKU TAMU (localStorage) ====================

/**
 * Key untuk localStorage
 */
const STORAGE_KEY = "wedding_rsvp_data";

/**
 * Ambil data RSVP dari localStorage
 * @returns {Array} Array data tamu
 */
function getRSVPData() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading RSVP data:", error);
    return [];
  }
}

/**
 * Simpan data RSVP ke localStorage
 * @param {Array} data - Array data tamu
 */
function saveRSVPData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving RSVP data:", error);
    showToast("Gagal menyimpan data");
  }
}

/**
 * Render daftar tamu di buku tamu
 */
function renderGuestList() {
  const data = getRSVPData();
  const guestListContainer = document.getElementById("guestList");

  if (data.length === 0) {
    guestListContainer.innerHTML = `
      <p class="guest-empty">
        <i class="fa-regular fa-comment-dots"></i>
        Belum ada ucapan. Jadilah yang pertama!
      </p>
    `;
    updateStats(data);
    return;
  }

  // Urutkan dari yang terbaru
  const sortedData = [...data].reverse();

  guestListContainer.innerHTML = sortedData
    .map(
      (guest) => `
    <div class="guest-card">
      <div class="guest-card-header">
        <span class="guest-card-name">${escapeHtml(guest.name)}</span>
        <span class="guest-card-status ${getStatusClass(guest.status)}">
          ${escapeHtml(guest.status)}
        </span>
      </div>
      ${
        guest.guests
          ? `<p class="guest-card-meta"><i class="fa-solid fa-users"></i> ${guest.guests} orang</p>`
          : ""
      }
      ${
        guest.message
          ? `<p class="guest-card-message">"${escapeHtml(guest.message)}"</p>`
          : ""
      }
      <p class="guest-card-time">
        ${formatDate(new Date(guest.timestamp))} • ${formatTime(
          new Date(guest.timestamp),
        )}
      </p>
    </div>
  `,
    )
    .join("");

  updateStats(data);
}

/**
 * Update statistik tamu
 * @param {Array} data - Array data tamu
 */
function updateStats(data) {
  document.getElementById("statTotal").textContent = data.length;
  document.getElementById("statHadir").textContent = data.filter(
    (g) => g.status === "Hadir",
  ).length;
  document.getElementById("statTidak").textContent = data.filter(
    (g) => g.status === "Tidak Hadir",
  ).length;
}

/**
 * Dapatkan class CSS berdasarkan status kehadiran
 * @param {string} status - Status kehadiran
 * @returns {string} Class name
 */
function getStatusClass(status) {
  switch (status) {
    case "Hadir":
      return "hadir";
    case "Tidak Hadir":
      return "tidak";
    case "Masih Ragu":
      return "ragu";
    default:
      return "";
  }
}

/**
 * Escape HTML untuk mencegah XSS
 * @param {string} str - String yang akan di-escape
 * @returns {string} String yang sudah di-escape
 */
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/**
 * Handle submit form RSVP
 */
function handleRSVPSubmit(e) {
  e.preventDefault();

  const name = document.getElementById("rsvpName").value.trim();
  const guests = document.getElementById("rsvpGuests").value;
  const status = document.getElementById("rsvpStatus").value;
  const message = document.getElementById("rsvpMessage").value.trim();

  // Validasi
  if (!name) {
    showToast("Silakan masukkan nama Anda");
    return;
  }
  if (!guests) {
    showToast("Silakan pilih jumlah tamu");
    return;
  }
  if (!status) {
    showToast("Silakan pilih status kehadiran");
    return;
  }

  // Buat data tamu baru
  const newGuest = {
    id: Date.now(),
    name: name,
    guests: guests,
    status: status,
    message: message,
    timestamp: new Date().toISOString(),
  };

  // Simpan ke localStorage
  const data = getRSVPData();
  data.push(newGuest);
  saveRSVPData(data);

  // Reset form
  rsvpForm.reset();

  // Re-render daftar tamu
  renderGuestList();

  // Tampilkan notifikasi
  showToast("Terima kasih! RSVP Anda telah terkirim 🎉");
}

/**
 * Hapus semua data RSVP
 */
function clearAllData() {
  if (
    confirm(
      "Yakin ingin menghapus semua data tamu? Tindakan ini tidak bisa dibatalkan.",
    )
  ) {
    localStorage.removeItem(STORAGE_KEY);
    renderGuestList();
    showToast("Semua data telah dihapus");
  }
}

// ==================== COPY TO CLIPBOARD ====================

/**
 * Copy teks ke clipboard
 * @param {string} text - Teks yang akan di-copy
 */
function copyToClipboard(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      showToast("Nomor rekening berhasil disalin! 📋");
    })
    .catch(() => {
      // Fallback untuk browser lama
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showToast("Nomor rekening berhasil disalin! 📋");
    });
}

// ==================== PARALLAX EFFECT ====================

/**
 * Parallax effect untuk background sections
 */
function handleParallax() {
  const scrollY = window.scrollY;

  // Hero parallax
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg) {
    heroBg.style.transform = `scale(1.1) translateY(${scrollY * 0.3}px)`;
  }

  // Event parallax
  const eventBg = document.querySelector(".event-bg");
  if (eventBg) {
    const eventSection = document.querySelector(".event-section");
    if (eventSection) {
      const rect = eventSection.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (rect.top / window.innerHeight) * 50;
        eventBg.style.transform = `translateY(${offset}px)`;
      }
    }
  }
}

// ==================== INITIALIZE APP ====================

/**
 * Inisialisasi semua fitur saat halaman dimuat
 */
function init() {
  // 1. Ambil nama tamu dari URL
  getGuestName();

  // 2. Sembunyikan loading screen
  hideLoader();

  // 3. Lock scroll saat cover masih terbuka
  document.body.classList.add("no-scroll");

  // 4. Setup countdown timer
  setupCountdown();

  // 5. Setup scroll animations
  setupScrollAnimations();

  // 6. Render data tamu dari localStorage
  renderGuestList();

  // ==================== EVENT LISTENERS ====================

  // Tombol buka undangan
  openBtn.addEventListener("click", openInvitation);

  // Toggle musik
  musicBtn.addEventListener("click", toggleMusic);

  // Toggle navigasi mobile
  navToggle.addEventListener("click", toggleNav);

  // Tutup menu saat link diklik
  navLinks.forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  // Scroll handler (navbar + parallax)
  window.addEventListener(
    "scroll",
    () => {
      handleNavScroll();
      handleParallax();
    },
    { passive: true },
  );

  // Form RSVP submit
  rsvpForm.addEventListener("submit", handleRSVPSubmit);

  // Tombol reset data
  clearBtn.addEventListener("click", clearAllData);

  // Tombol copy rekening
  document.querySelectorAll(".btn-copy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      copyToClipboard(target);
    });
  });

  // Tutup menu mobile saat klik di luar
  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("active") &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeNav();
    }
  });
}

// Jalankan saat DOM siap
document.addEventListener("DOMContentLoaded", init);
