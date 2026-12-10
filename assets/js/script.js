/**
 * ============================================================================
 * APLIKASI UNDANGAN PERNIKAHAN DIGITAL ISLAMI - CORE LOGIC
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof WEDDING_CONFIG === "undefined") {
    console.error("File config.js tidak ditemukan atau gagal dimuat.");
    return;
  }

  const cfg = WEDDING_CONFIG;
  let isMusicPlaying = false;
  let currentLightboxIndex = 0;
  let wishesData = [];

  // ==================== 1. INISIALISASI DATA DARI CONFIG.JS ====================
  function hydrateContentFromConfig() {
    // Metadata & SEO
    document.title = cfg.meta.title;
    setAttr("meta-name-title", "content", cfg.meta.title);
    setAttr("meta-description", "content", cfg.meta.description);
    setAttr("og-title", "content", cfg.meta.title);
    setAttr("og-description", "content", cfg.meta.description);
    setAttr("og-image", "content", cfg.meta.ogImage);
    setAttr("og-url", "content", window.location.href);

    // Cover & Hero
    const coverBg = document.getElementById("cover-bg");
    const heroBg = document.getElementById("hero-bg");
    if (coverBg) coverBg.style.backgroundImage = `url('${cfg.hero.coverImage}')`;
    if (heroBg) heroBg.style.backgroundImage = `url('${cfg.hero.coverImage}')`;

    setText("cover-groom-name", cfg.couple.groom.nickname);
    setText("cover-bride-name", cfg.couple.bride.nickname);
    setText("cover-wedding-date", cfg.events.displayDateText);

    setText("hero-groom-full", cfg.couple.groom.fullName);
    setText("hero-bride-full", cfg.couple.bride.fullName);
    setText("hero-wedding-date", cfg.events.displayDateText);
    setText("hero-romantic-quote", cfg.hero.romanticQuote);
    setAttr("hero-couple-photo", "src", cfg.hero.coverImage);

    // Profil Mempelai
    setAttr("groom-photo", "src", cfg.couple.groom.photo);
    setText("groom-fullname", cfg.couple.groom.fullName);
    setText("groom-child-order", `${cfg.couple.groom.childOrder} dari`);
    setText("groom-parents", `${cfg.couple.groom.fatherName} & ${cfg.couple.groom.motherName}`);
    setAttr("groom-ig-link", "href", cfg.couple.groom.instagram);
    setText("groom-ig-handle", cfg.couple.groom.instagramHandle);

    setAttr("bride-photo", "src", cfg.couple.bride.photo);
    setText("bride-fullname", cfg.couple.bride.fullName);
    setText("bride-child-order", `${cfg.couple.bride.childOrder} dari`);
    setText("bride-parents", `${cfg.couple.bride.fatherName} & ${cfg.couple.bride.motherName}`);
    setAttr("bride-ig-link", "href", cfg.couple.bride.instagram);
    setText("bride-ig-handle", cfg.couple.bride.instagramHandle);

    // Acara
    setText("event-hijri-date", cfg.events.hijriDateText);

    setText("akad-title", cfg.events.akad.title);
    setText("akad-date", cfg.events.akad.dayDate);
    setText("akad-time", cfg.events.akad.time);
    setText("akad-venue", cfg.events.akad.venueName);
    setText("akad-address", cfg.events.akad.address);
    setAttr("akad-maps-btn", "href", cfg.events.akad.mapsUrl);

    setText("resepsi-title", cfg.events.resepsi.title);
    setText("resepsi-date", cfg.events.resepsi.dayDate);
    setText("resepsi-time", cfg.events.resepsi.time);
    setText("resepsi-venue", cfg.events.resepsi.venueName);
    setText("resepsi-address", cfg.events.resepsi.address);
    setAttr("resepsi-maps-btn", "href", cfg.events.resepsi.mapsUrl);

    // Love Story Timeline
    renderLoveStory();

    // Galeri & Video
    renderVideo();
    renderGallery();

    // Wedding Gift
    setText("gift-subtitle", cfg.weddingGift.subtitle);
    if (cfg.weddingGift.dana.enabled) {
      setText("dana-number", cfg.weddingGift.dana.number);
      setText("dana-owner", cfg.weddingGift.dana.accountName);
    } else {
      hideEl("gift-card-dana");
    }

    if (cfg.weddingGift.bri.enabled) {
      setText("bri-number", cfg.weddingGift.bri.number);
      setText("bri-owner", cfg.weddingGift.bri.accountName);
    } else {
      hideEl("gift-card-bri");
    }

    if (cfg.weddingGift.qris.enabled) {
      setText("qris-merchant", cfg.weddingGift.qris.merchantName);
      setAttr("qris-image", "src", cfg.weddingGift.qris.image);
    } else {
      hideEl("gift-card-qris");
    }

    if (cfg.weddingGift.physicalGift.enabled) {
      setText("physical-recipient", cfg.weddingGift.physicalGift.recipientName);
      setText("physical-phone", cfg.weddingGift.physicalGift.phone);
      setText("physical-address", cfg.weddingGift.physicalGift.address);
    } else {
      hideEl("gift-card-physical");
    }

    const waPhone = cfg.weddingGift.whatsappConfirmation.phone;
    const waMsg = encodeURIComponent(cfg.weddingGift.whatsappConfirmation.defaultMessage);
    setAttr("btn-confirm-gift-wa", "href", `https://wa.me/${waPhone}?text=${waMsg}`);

    // Closing & Footer
    setText("closing-prayer-text", cfg.hero.closingPrayer);
    setText("footer-couple-names", `${cfg.couple.groom.nickname} & ${cfg.couple.bride.nickname}`);

    // Musik
    const audioEl = document.getElementById("bg-music");
    const sourceEl = document.getElementById("bg-music-source");
    if (audioEl && sourceEl) {
      sourceEl.src = cfg.music.src;
      audioEl.volume = cfg.music.defaultVolume ?? 0.65;
      audioEl.load();
    }
  }

  // ==================== 2. PERSONALISASI NAMA TAMU (?to=...) ====================
  function parseGuestFromURL() {
    const params = new URLSearchParams(window.location.search);
    const rawGuest = params.get("to") || params.get("kepada") || params.get("guest");
    const guestDisplay = document.getElementById("guest-name-display");
    const rsvpNameInput = document.getElementById("rsvp-name");

    if (rawGuest && rawGuest.trim() !== "") {
      const cleanName = decodeURIComponent(rawGuest.replace(/\+/g, " ")).trim();
      if (guestDisplay) guestDisplay.textContent = cleanName;
      if (rsvpNameInput) rsvpNameInput.value = cleanName;
    }
  }

  // ==================== 3. LOADING SCREEN & BUKA UNDANGAN ====================
  window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
      setTimeout(() => preloader.classList.add("fade-out"), 550);
    }
  });

  const btnOpen = document.getElementById("btn-open-invitation");
  const coverSection = document.getElementById("cover-section");
  const mainInvitation = document.getElementById("main-invitation");
  const bottomNavbar = document.getElementById("bottom-navbar");
  const floatingControls = document.getElementById("floating-controls");

  if (btnOpen) {
    btnOpen.addEventListener("click", () => {
      if (cfg.settings.enableEnvelopeEffect && coverSection) {
        coverSection.classList.add("opening");
      }

      if (mainInvitation) mainInvitation.classList.remove("d-none");
      if (bottomNavbar) bottomNavbar.classList.remove("d-none");
      if (floatingControls) floatingControls.classList.remove("d-none");

      setTimeout(() => {
        if (coverSection) coverSection.classList.add("opened");
        document.body.classList.remove("cover-locked");

        // Inisialisasi AOS setelah konten utama tampil
        if (typeof AOS !== "undefined") {
          AOS.init({
            duration: 850,
            once: true,
            offset: 60,
            disable: () => document.body.classList.contains("reduced-motion")
          });
        }
      }, 250);

      // Mulai musik otomatis setelah interaksi pengguna (aman di Android/iOS Chrome & Safari)
      playMusic();
    });
  }

  // ==================== 4. MUSIK LATAR & VOLUME ====================
  const bgMusic = document.getElementById("bg-music");
  const btnMusicToggle = document.getElementById("btn-music-toggle");
  const musicIcon = document.getElementById("music-icon");
  const btnToggleVolume = document.getElementById("btn-toggle-volume");
  const volumePopover = document.getElementById("volume-popover");
  const volumeSlider = document.getElementById("music-volume-slider");

  function playMusic() {
    if (!bgMusic) return;
    bgMusic.play()
      .then(() => {
        isMusicPlaying = true;
        updateMusicUI();
      })
      .catch(() => {
        isMusicPlaying = false;
        updateMusicUI();
      });
  }

  function pauseMusic() {
    if (!bgMusic) return;
    bgMusic.pause();
    isMusicPlaying = false;
    updateMusicUI();
  }

  function updateMusicUI() {
    if (!musicIcon) return;
    if (isMusicPlaying) {
      musicIcon.className = "bi bi-disc-fill music-spinning";
    } else {
      musicIcon.className = "bi bi-pause-circle-fill";
    }
  }

  if (btnMusicToggle) {
    btnMusicToggle.addEventListener("click", () => {
      if (isMusicPlaying) {
        pauseMusic();
      } else {
        playMusic();
      }
    });
  }

  if (btnToggleVolume && volumePopover) {
    btnToggleVolume.addEventListener("click", () => {
      volumePopover.classList.toggle("d-none");
    });
  }

  if (volumeSlider && bgMusic) {
    volumeSlider.value = cfg.music.defaultVolume ?? 0.65;
    volumeSlider.addEventListener("input", (e) => {
      bgMusic.volume = parseFloat(e.target.value);
    });
  }

  // ==================== 5. COUNTDOWN REAL-TIME ====================
  function startCountdown() {
    const targetTime = new Date(cfg.events.countdownTarget).getTime();
    const endTime = new Date(cfg.events.eventEndTarget).getTime();

    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-minutes");
    const secsEl = document.getElementById("cd-seconds");
    const bannerEl = document.getElementById("event-status-banner");
    const statusTextEl = document.getElementById("event-status-text");

    function updateTimer() {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff > 0) {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / 1000 / 60) % 60);
        const s = Math.floor((diff / 1000) % 60);

        if (daysEl) daysEl.textContent = String(d).padStart(2, "0");
        if (hoursEl) hoursEl.textContent = String(h).padStart(2, "0");
        if (minsEl) minsEl.textContent = String(m).padStart(2, "0");
        if (secsEl) secsEl.textContent = String(s).padStart(2, "0");
      } else {
        if (daysEl) daysEl.textContent = "00";
        if (hoursEl) hoursEl.textContent = "00";
        if (minsEl) minsEl.textContent = "00";
        if (secsEl) secsEl.textContent = "00";

        if (bannerEl && statusTextEl) {
          bannerEl.classList.remove("d-none");
          if (now <= endTime) {
            statusTextEl.textContent = "Alhamdulillah, acara pernikahan sedang berlangsung hari ini. Mohon doa restu!";
          } else {
            statusTextEl.textContent = "Alhamdulillah, rangkaian acara pernikahan telah terlaksana dengan lancar. Terima kasih atas doa restu Anda.";
          }
        }
      }
    }

    updateTimer();
    setInterval(updateTimer, 1000);
  }

  // ==================== 6. SIMPAN KE GOOGLE CALENDAR ====================
  document.querySelectorAll(".btn-save-calendar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-event");
      const ev = cfg.events[type];
      if (!ev) return;

      const text = encodeURIComponent(ev.calendarTitle);
      const dates = `${ev.calendarStart}/${ev.calendarEnd}`;
      const details = encodeURIComponent(`Undangan Pernikahan ${cfg.couple.groom.fullName} & ${cfg.couple.bride.fullName}`);
      const location = encodeURIComponent(`${ev.venueName}, ${ev.address}`);
      const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${dates}&details=${details}&location=${location}`;

      window.open(gcalUrl, "_blank", "noopener,noreferrer");
    });
  });

  // ==================== 7. RENDER LOVE STORY TIMELINE ====================
  function renderLoveStory() {
    const container = document.getElementById("love-story-timeline");
    if (!container || !Array.isArray(cfg.loveStory)) return;

    container.innerHTML = cfg.loveStory
      .map((item, idx) => `
        <div class="timeline-item" data-aos="fade-up" data-aos-delay="${idx * 100}">
          <div class="timeline-dot">
            <i class="bi ${escapeHtml(item.icon || "bi-heart-fill")}"></i>
          </div>
          <div class="timeline-card">
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-1 mb-1">
              <span class="badge bg-gold-soft text-gold-dark">${escapeHtml(item.phase)}</span>
              <span class="small text-muted fw-medium">${escapeHtml(item.date)}</span>
            </div>
            <h3 class="h6 fw-bold text-sage-deep mt-2 mb-1">${escapeHtml(item.title)}</h3>
            <p class="small text-muted mb-0">${escapeHtml(item.description)}</p>
          </div>
        </div>
      `)
      .join("");
  }

  // ==================== 8. RENDER VIDEO & GALERI LIGHTBOX ====================
  function renderVideo() {
    const wrapper = document.getElementById("video-section-wrapper");
    const container = document.getElementById("video-container");
    const captionEl = document.getElementById("video-caption");

    if (!cfg.video || !cfg.video.enabled) {
      if (wrapper) wrapper.classList.add("d-none");
      return;
    }

    if (captionEl) captionEl.textContent = cfg.video.caption || "";

    if (container) {
      if (cfg.video.type === "local") {
        container.innerHTML = `
          <video controls preload="metadata" poster="${escapeHtml(cfg.video.poster || "")}" class="w-100 h-100 object-fit-cover">
            <source src="${escapeHtml(cfg.video.localSrc)}" type="video/mp4" />
            Browser Anda tidak mendukung pemutar video HTML5.
          </video>
        `;
      } else {
        const ytId = encodeURIComponent(cfg.video.youtubeId || "");
        container.innerHTML = `
          <iframe
            src="https://www.youtube.com/embed/${ytId}?rel=0"
            title="Video Prewedding"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            loading="lazy">
          </iframe>
        `;
      }
    }
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid || !Array.isArray(cfg.gallery)) return;

    grid.innerHTML = cfg.gallery
      .map((photo, idx) => `
        <div class="col-6 col-md-4" data-aos="zoom-in" data-aos-delay="${(idx % 3) * 100}">
          <div class="gallery-item-card" data-index="${idx}" role="button" tabindex="0" aria-label="Lihat foto ${idx + 1}">
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.caption || `Foto Prewedding ${idx + 1}`)}" loading="lazy" />
            <div class="gallery-hover-overlay">
              <span class="small fw-medium"><i class="bi bi-zoom-in me-1"></i>${escapeHtml(photo.caption || "")}</span>
            </div>
          </div>
        </div>
      `)
      .join("");

    const modalEl = document.getElementById("galleryLightboxModal");
    const bsModal = modalEl ? new bootstrap.Modal(modalEl) : null;

    grid.querySelectorAll(".gallery-item-card").forEach((card) => {
      const openHandler = () => {
        currentLightboxIndex = parseInt(card.getAttribute("data-index"), 10) || 0;
        updateLightboxContent();
        if (bsModal) bsModal.show();
      };
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });
    });

    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        currentLightboxIndex = (currentLightboxIndex - 1 + cfg.gallery.length) % cfg.gallery.length;
        updateLightboxContent();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        currentLightboxIndex = (currentLightboxIndex + 1) % cfg.gallery.length;
        updateLightboxContent();
      });
    }
  }

  function updateLightboxContent() {
    const item = cfg.gallery[currentLightboxIndex];
    if (!item) return;
    setAttr("lightbox-img", "src", item.src);
    setText("lightbox-caption", item.caption || "");
    setText("lightbox-counter", `${currentLightboxIndex + 1} / ${cfg.gallery.length}`);
  }

  // ==================== 9. SALIN NOMOR REKENING / DANA / ALAMAT ====================
  document.querySelectorAll(".btn-copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const label = btn.getAttribute("data-label") || "Teks";
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const textToCopy = targetEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast("success", `${label} berhasil disalin: ${textToCopy}`);
      } catch (err) {
        // Fallback untuk browser lama
        const tempInput = document.createElement("input");
        tempInput.value = textToCopy;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast("success", `${label} berhasil disalin: ${textToCopy}`);
      }
    });
  });

  // ==================== 10. BUKU TAMU & RSVP (GOOGLE SHEETS / LOCAL DEMO) ====================
  const LOCAL_STORAGE_KEY = "islamic_wedding_wishes_v1";
  const rsvpForm = document.getElementById("rsvp-form");
  const modeBadge = document.getElementById("guestbook-mode-badge");
  const btnRefreshWishes = document.getElementById("btn-refresh-wishes");

  async function loadWishes() {
    const scriptUrl = (cfg.guestbook.googleScriptUrl || "").trim();

    if (scriptUrl) {
      if (modeBadge) {
        modeBadge.textContent = "Online (Google Sheets)";
        modeBadge.className = "badge bg-success-subtle text-success border border-success-subtle small";
      }
      try {
        const res = await fetch(`${scriptUrl}?action=read`);
        const json = await res.json();
        if (json && Array.isArray(json.data)) {
          wishesData = json.data;
          renderWishes();
          return;
        }
      } catch (err) {
        console.warn("Gagal memuat dari Google Sheets, beralih ke penyimpanan lokal:", err);
      }
    } else {
      if (modeBadge) {
        modeBadge.textContent = "Mode Demo Lokal";
        modeBadge.className = "badge bg-warning-subtle text-warning-emphasis border small";
      }
    }

    // Mode Demo Lokal
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      wishesData = JSON.parse(saved);
    } else {
      wishesData = [...(cfg.guestbook.initialDemoMessages || [])];
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(wishesData));
    }
    renderWishes();
  }

  function renderWishes() {
    const container = document.getElementById("wishes-container");
    if (!container) return;

    // Hitung statistik
    const total = wishesData.length;
    const hadir = wishesData.filter((w) => w.attendance === "Hadir").length;
    const ragu = wishesData.filter((w) => w.attendance === "Masih Ragu").length;
    const tidak = wishesData.filter((w) => w.attendance === "Tidak Hadir").length;

    setText("stat-total", total);
    setText("stat-hadir", hadir);
    setText("stat-ragu", ragu);
    setText("stat-tidak", tidak);

    if (total === 0) {
      container.innerHTML = `<p class="text-center text-muted small py-4 mb-0">Belum ada ucapan. Jadilah yang pertama memberikan doa restu!</p>`;
      return;
    }

    container.innerHTML = wishesData
      .map((item) => {
        let badgeClass = "wish-badge-hadir";
        let iconClass = "bi-check-circle-fill";
        if (item.attendance === "Tidak Hadir") {
          badgeClass = "wish-badge-tidak";
          iconClass = "bi-x-circle-fill";
        } else if (item.attendance === "Masih Ragu") {
          badgeClass = "wish-badge-ragu";
          iconClass = "bi-question-circle-fill";
        }

        return `
          <div class="wish-item">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
              <strong class="text-sage-deep small">${escapeHtml(item.name)}</strong>
              <span class="badge rounded-pill ${badgeClass} tiny-note">
                <i class="bi ${iconClass} me-1"></i>${escapeHtml(item.attendance)}
              </span>
            </div>
            <p class="small text-dark mb-2">${escapeHtml(item.message)}</p>
            <div class="tiny-note text-muted">
              <i class="bi bi-clock me-1"></i>${escapeHtml(item.timestamp || "Baru saja")}
            </div>
          </div>
        `;
      })
      .join("");
  }

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("rsvp-name");
      const attendanceInput = document.getElementById("rsvp-attendance");
      const messageInput = document.getElementById("rsvp-message");
      const submitBtn = document.getElementById("btn-submit-rsvp");

      const name = nameInput.value.trim();
      const attendance = attendanceInput.value;
      const message = messageInput.value.trim();

      if (!name || !message) {
        showToast("warning", "Mohon lengkapi nama dan ucapan doa Anda.");
        return;
      }

      const nowStr = new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });

      const newEntry = { name, attendance, message, timestamp: nowStr };
      const scriptUrl = (cfg.guestbook.googleScriptUrl || "").trim();

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span>Mengirim...`;

      try {
        if (scriptUrl) {
          await fetch(scriptUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newEntry)
          });
        }

        // Simpan ke daftar lokal langsung untuk respons instan
        wishesData.unshift(newEntry);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(wishesData));
        renderWishes();

        messageInput.value = "";
        Swal.fire({
          icon: "success",
          title: "Jazakumullahu Khairan!",
          text: "Ucapan dan konfirmasi kehadiran Anda telah tersimpan.",
          confirmButtonColor: "#5F7A61"
        });
      } catch (err) {
        showToast("error", "Terjadi kesalahan saat mengirim ucapan. Silakan coba lagi.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<i class="bi bi-send-fill me-2"></i>Kirim Ucapan & Doa`;
      }
    });
  }

  if (btnRefreshWishes) {
    btnRefreshWishes.addEventListener("click", () => {
      loadWishes();
      showToast("info", "Daftar ucapan diperbarui.");
    });
  }

  // ==================== 11. BAGIKAN UNDANGAN ====================
  const shareUrl = window.location.href;
  const shareText = `Assalamu'alaikum Warahmatullahi Wabarakatuh. Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di pernikahan ${cfg.couple.groom.nickname} & ${cfg.couple.bride.nickname}. Buka undangan: ${shareUrl}`;

  document.getElementById("btn-share-wa")?.addEventListener("click", () => {
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, "_blank", "noopener,noreferrer");
  });

  document.getElementById("btn-share-fb")?.addEventListener("click", () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, "_blank", "noopener,noreferrer");
  });

  document.getElementById("btn-copy-link")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("success", "Link undangan berhasil disalin!");
    } catch {
      showToast("info", `Salin link ini: ${shareUrl}`);
    }
  });

  document.getElementById("btn-native-share")?.addEventListener("click", async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: cfg.meta.title,
          text: shareText,
          url: shareUrl
        });
      } catch (err) {
        // Pengguna membatalkan share
      }
    } else {
      navigator.clipboard?.writeText(shareUrl);
      showToast("info", "Browser tidak mendukung Web Share API. Link undangan telah disalin!");
    }
  });

  // ==================== 12. BOTTOM NAVIGATION & SCROLL SPY ====================
  const navItems = document.querySelectorAll(".bottom-nav-item");
  const sections = ["section-home", "section-couple", "section-event", "section-gallery", "section-rsvp"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = item.getAttribute("data-target");
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      navItems.forEach((nav) => nav.classList.remove("active"));
      item.classList.add("active");
    });
  });

  const btnBackToTop = document.getElementById("btn-back-to-top");
  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY;

    // Tombol kembali ke atas
    if (btnBackToTop) {
      if (scrollPos > 450) {
        btnBackToTop.classList.remove("d-none");
      } else {
        btnBackToTop.classList.add("d-none");
      }
    }

    // Active menu highlight berdasarkan posisi scroll
    const triggerPoint = scrollPos + window.innerHeight * 0.35;
    let currentSectionId = "section-home";

    sections.forEach((sec) => {
      if (sec.offsetTop <= triggerPoint) {
        currentSectionId = sec.id;
      }
    });

    navItems.forEach((item) => {
      const target = item.getAttribute("data-target");
      item.classList.toggle("active", target === currentSectionId);
    });
  }, { passive: true });

  btnBackToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ==================== 13. MODE HEMAT ANIMASI ====================
  const toggleReducedMotion = document.getElementById("toggle-reduced-motion");
  if (toggleReducedMotion) {
    if (cfg.settings.reducedMotionDefault) {
      document.body.classList.add("reduced-motion");
      toggleReducedMotion.checked = true;
    }
    toggleReducedMotion.addEventListener("change", (e) => {
      document.body.classList.toggle("reduced-motion", e.target.checked);
      showToast("info", e.target.checked ? "Mode hemat animasi diaktifkan" : "Mode animasi penuh diaktifkan");
    });
  }

  // ==================== HELPER UTILITIES ====================
  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && text !== undefined) el.textContent = text;
  }

  function setAttr(id, attr, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.setAttribute(attr, val);
  }

  function hideEl(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("d-none");
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function showToast(icon, title) {
    if (typeof Swal !== "undefined") {
      Swal.fire({
        toast: true,
        position: "top",
        icon: icon,
        title: title,
        showConfirmButton: false,
        timer: 2600,
        timerProgressBar: true
      });
    } else {
      alert(title);
    }
  }

  // ==================== EKSEKUSI AWAL ====================
  hydrateContentFromConfig();
  parseGuestFromURL();
  startCountdown();
  loadWishes();
});
