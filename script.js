(() => {
  "use strict";

  const PROJECTS = {
    alfazza: {
      id: "alfazza",
      name: "Al-Fazza Bakery",
      repoFullName: "Zsxam/probstat-al-fazza",
      repoUrl: "https://github.com/Zsxam/probstat-al-fazza",
      title: "Al-Fazza Bakery: Platform Pemesanan, POS, dan Pelacakan Kurir",
      screenshots: [
        {
          label: "Beranda",
          src: "assets/projects/alfazza-home.jpg",
          width: 1024,
          height: 462,
          alt: "Tangkapan layar halaman beranda Al-Fazza Bakery dengan navigasi Beranda, Kategori, Custom Cake, Lacak Pesanan, Tentang Kami, dan ikon keranjang belanja",
          caption: "Halaman beranda Al-Fazza Bakery dengan navigasi katalog, custom cake, lacak pesanan, dan keranjang belanja."
        },
        {
          label: "Tentang Kami",
          src: "assets/projects/alfazza-about.jpg",
          width: 1024,
          height: 461,
          alt: "Tangkapan layar halaman Tentang Kami Al-Fazza Bakery bertajuk Hangat dari Dapur Keluarga dan bagian Sejarah Al-Fazza Bakery",
          caption: "Halaman Tentang Kami yang memuat cerita, visi misi, dan sejarah Al-Fazza Bakery."
        }
      ],
      narrative: [
        "Al-Fazza Bakery dirancang sebagai aplikasi web menyeluruh untuk toko roti dan kue. Sisi pelanggan menangani katalog produk, keranjang belanja berbasis sesi, pemesanan kue kustom (bentuk, rasa, isian, tema), pembayaran melalui Midtrans Sandbox, hingga pelacakan pesanan secara langsung lewat nomor invoice.",
        "Di balik tampilan pelanggan, sistem ini memisahkan operasional ke dalam tiga ruang kerja terautentikasi: Dashboard Admin untuk katalog, stok, penugasan kurir, dan ekspor laporan; Panel Kasir untuk pemesanan meja via QR dan transaksi di tempat; serta Panel Kurir untuk pembaruan lokasi pengantaran hari yang sama."
      ],
      ledger: [
        { label: "Repositori", code: "Zsxam/probstat-al-fazza" },
        { label: "Backend", text: "Laravel 12, PHP 8.2+, Blade Templates" },
        { label: "Frontend", text: "Tailwind CSS 4, Vite 7, JavaScript, Axios" },
        {
          label: "Pembayaran",
          text: "Midtrans PHP SDK (QRIS, GoPay, ShopeePay, Virtual Account)"
        },
        {
          label: "Notifikasi & Laporan",
          text: "Web Push (minishlink/web-push), Ekspor PDF (laravel-dompdf) dan Excel"
        },
        {
          label: "Konteks",
          text: "UAS Pemrograman Web (Semester 4), Tim PancongMan, RPL UPI Kampus Cibiru"
        }
      ],
      archTitle: "Empat ruang kerja di dalam satu basis kode",
      archIntro:
        "Pilih peran di bawah atau saring berdasarkan nama fitur dan rute Laravel yang tersedia pada routes/web.php Al-Fazza Bakery.",
      searchPlaceholder: "Contoh: Midtrans, /lacak, PDF, QR...",
      roles: [
        { id: "all", label: "Semua Peran" },
        { id: "customer", label: "Pelanggan" },
        { id: "admin", label: "Admin CMS" },
        { id: "kasir", label: "Kasir / POS" },
        { id: "kurir", label: "Kurir" }
      ],
      modules: [
        {
          role: "customer",
          roleLabel: "Pelanggan",
          title: "Katalog Produk, Kategori, dan Detail",
          summary:
            "Menampilkan katalog roti, kue, pastry, dan cookies dengan penyaringan kategori, halaman detail produk, dan keranjang belanja dinamis berbasis sesi.",
          routes: ["GET /", "GET /kategori", "GET /detail/{id}"],
          keywords: "blade tailwind produk katalog kategori detail keranjang session"
        },
        {
          role: "customer",
          roleLabel: "Pelanggan",
          title: "Checkout Midtrans & Pemesanan Kue Kustom",
          summary:
            "Pelanggan dapat memesan kue spesial berdasarkan bentuk, rasa, isian, dan tema, lalu membayar melalui Midtrans Sandbox (QRIS, GoPay, ShopeePay, Virtual Account).",
          routes: ["TransactionController", "PaymentCallbackController", "midtrans-php"],
          keywords: "midtrans pembayaran qris gopay shopeepay virtual account custom cake"
        },
        {
          role: "customer",
          roleLabel: "Pelanggan",
          title: "Pelacakan Pesanan Live, Web Push, dan Ulasan",
          summary:
            "Pelanggan melacak status pesanan dan posisi kurir same-day memakai nomor invoice, berlangganan notifikasi Web Push, serta mengirim ulasan setelah pesanan diterima.",
          routes: [
            "GET /lacak/{invoice}",
            "GET /api/tracking/{invoice}",
            "POST /lacak/{invoice}/push-subscribe",
            "POST /lacak/{invoice}/ulasan"
          ],
          keywords: "tracking lacak live map same-day web push notifikasi ulasan review invoice"
        },
        {
          role: "admin",
          roleLabel: "Admin CMS",
          title: "Dashboard Admin, Produk, dan Manajemen Stok",
          summary:
            "Ruang kerja terproteksi middleware role admin untuk memantau ringkasan operasional, mengelola CRUD produk, dan mencatat penambahan stok inventaris.",
          routes: [
            "GET /admin/dashboard",
            "GET /admin/produk",
            "POST /admin/produk",
            "GET /admin/stok"
          ],
          keywords: "admin dashboard crud produk inventaris stok auth role"
        },
        {
          role: "admin",
          roleLabel: "Admin CMS",
          title: "Manajemen Pesanan, Penugasan Kurir, dan Resi",
          summary:
            "Admin mengecek pesanan masuk, memperbarui status pesanan, menugaskan kurir internal, memperbarui resi ekspedisi, dan memantau panel lokasi kurir.",
          routes: [
            "GET /admin/pesanan",
            "PUT /admin/pesanan/{id}/status",
            "PUT /admin/pesanan/{id}/assign-courier",
            "PUT /admin/pesanan/{id}/resi"
          ],
          keywords: "pesanan order assign courier kurir resi ekspedisi status"
        },
        {
          role: "admin",
          roleLabel: "Admin CMS",
          title: "Laporan Penjualan PDF & Excel dan Kelola Kurir",
          summary:
            "Menyediakan laporan penjualan yang dapat diekspor ke PDF (laravel-dompdf) dan Excel, serta pengelolaan akun dan status aktif kurir internal.",
          routes: [
            "GET /admin/laporan",
            "GET /admin/laporan/pdf",
            "GET /admin/laporan/excel",
            "GET /admin/kurir"
          ],
          keywords: "laporan report pdf dompdf excel ekspor kurir internal"
        },
        {
          role: "kasir",
          roleLabel: "Kasir / POS",
          title: "Point of Sales, QR Order Meja, dan Pembayaran Kasir",
          summary:
            "Menangani transaksi langsung di toko melalui dashboard kasir, pemesanan mandiri pelanggan dari meja via QR, pengelolaan meja, pembayaran, dan laporan penjualan kasir.",
          routes: [
            "Kasir/DashboardController",
            "Kasir/QrOrderController",
            "Kasir/TableController",
            "Kasir/PaymentController",
            "Kasir/SalesReportController"
          ],
          keywords: "kasir pos qr order meja table payment self order laporan"
        },
        {
          role: "kurir",
          roleLabel: "Kurir",
          title: "Dashboard Pengantaran & Pembaruan Lokasi Real-Time",
          summary:
            "Kurir internal melihat daftar pengantaran aktif, mengirim koordinat lokasi pengantaran agar tampil di halaman lacak pelanggan, dan menandai pengiriman selesai.",
          routes: [
            "GET /kurir/dashboard",
            "GET /kurir/antar/{id}",
            "POST /kurir/antar/{id}/lokasi",
            "POST /kurir/antar/{id}/selesai"
          ],
          keywords: "kurir delivery antar lokasi tracking real-time selesai"
        }
      ],
      setupIntro:
        "Langkah instalasi di bawah diringkas langsung dari README.md repositori Zsxam/probstat-al-fazza. Prasyarat lokal: PHP 8.2+, MySQL (XAMPP), Composer, Node.js, dan Git.",
      setupSteps: [
        {
          heading: "Clone dan pasang dependensi:",
          code: "git clone https://github.com/Zsxam/probstat-al-fazza.git\ncd probstat-al-fazza\ncomposer install\nnpm install && npm run build"
        },
        {
          heading: "Siapkan konfigurasi lingkungan:",
          text: "Salin .env.example menjadi .env, arahkan DB_DATABASE=alfazza_db ke MySQL lokal, lalu isi kunci Midtrans Sandbox dan SMTP email."
        },
        {
          heading: "Buat kunci aplikasi dan isi database:",
          code: "php artisan key:generate\nphp artisan migrate:fresh --seed\nphp artisan serve"
        }
      ]
    },

    kabiru: {
      id: "kabiru",
      name: "Kabiru Blok Coding",
      repoFullName: "bukanfufufafa/gamifikasi-kabiru",
      repoUrl: "https://github.com/bukanfufufafa/gamifikasi-kabiru",
      title: "Kabiru: Side Quest Blok Coding Berbasis Blockly dan Three.js",
      screenshots: [
        {
          label: "SD Awal (1-3)",
          src: "assets/projects/kabiru-sd-awal.png",
          width: 1024,
          height: 596,
          alt: "Tangkapan layar Kabiru Side Quest jenjang SD Awal kelas 1 sampai 3 menampilkan quest Robot Pengantar Bekal dan Studio Musik Pola",
          caption: "Tampilan pilihan quest jenjang SD Awal (Kelas 1 sampai 3): Robot Pengantar Bekal dan Studio Musik Pola."
        },
        {
          label: "SD Akhir (4-6)",
          src: "assets/projects/kabiru-sd-akhir.png",
          width: 1024,
          height: 549,
          alt: "Tangkapan layar Kabiru Side Quest jenjang SD Akhir kelas 4 sampai 6 menampilkan quest Misi Bank Sampah dan Petani Blok",
          caption: "Tampilan pilihan quest jenjang SD Akhir (Kelas 4 sampai 6): Misi Bank Sampah dan Petani Blok."
        },
        {
          label: "SMP (7-9)",
          src: "assets/projects/kabiru-smp.jpg",
          width: 1024,
          height: 642,
          alt: "Tangkapan layar Kabiru Side Quest jenjang SMP kelas 7 sampai 9 menampilkan quest Ekspedisi Robot Penjelajah dan Laboratorium Lampu Pintar",
          caption: "Tampilan pilihan quest jenjang SMP (Kelas 7 sampai 9): Ekspedisi Robot Penjelajah dan Laboratorium Lampu Pintar."
        }
      ],
      narrative: [
        "Kabiru: Side Quest Blok Coding adalah modul front-end mandiri berbasis HTML, CSS, JavaScript, Blockly lokal, dan Three.js r128 lokal yang dapat dimainkan secara offline tanpa proses build maupun instalasi npm. Suara pada aktivitas musik dibangkitkan langsung lewat Web Audio API tanpa layanan eksternal.",
        "Modul ini memuat 6 quest berjenjang dari SD awal (kelas 1 sampai 3), SD akhir (kelas 4 sampai 6), hingga SMP (kelas 7 sampai 9) dengan total 20 tantangan dan 1 contoh. Selain arena 3D dan panel DOM interaktif, repositori ini dilengkapi pengujian logika Node.js, pengujian UI Playwright, serta bundler 3-file untuk impor ke Kabiru Game Module Studio."
      ],
      ledger: [
        { label: "Repositori", code: "bukanfufufafa/gamifikasi-kabiru" },
        {
          label: "Teknologi Inti",
          text: "HTML, CSS, Vanilla JavaScript, Blockly lokal, Three.js r128 lokal, Web Audio"
        },
        {
          label: "Konten Quest",
          text: "6 quest (SD 1-3, SD 4-6, SMP 7-9), total 20 tantangan dan 1 contoh"
        },
        {
          label: "Sistem Penilaian",
          text: "1 sampai 5 bintang berdasarkan jumlah blok terhubung (starThresholds) dan XP misi 20 sampai 150 EXP"
        },
        {
          label: "Ekspor CMS",
          text: "Bundler 3-file siap impor (scripts/export-kabiru.mjs) sekitar 1,46 MB tanpa CDN eksternal"
        },
        {
          label: "Pengujian",
          text: "Validasi logika Node.js (tests/check-levels.js) dan Playwright (@playwright/test)"
        }
      ],
      archTitle: "Enam quest, mesin blok coding, dan eksportir CMS",
      archIntro:
        "Pilih kategori di bawah atau saring berdasarkan nama quest, jenjang, atau berkas modul pada repositori bukanfufufafa/gamifikasi-kabiru.",
      searchPlaceholder: "Contoh: Blockly, Three.js, Lampu, Playwright...",
      roles: [
        { id: "all", label: "Semua Bagian" },
        { id: "quests", label: "Quest SD & SMP" },
        { id: "engine", label: "Engine & Editor" },
        { id: "tooling", label: "Ekspor & Pengujian" }
      ],
      modules: [
        {
          role: "quests",
          roleLabel: "Quest SD Awal (1-3)",
          title: "Robot Pengantar Bekal & Studio Musik Pola",
          summary:
            "Melatih berhitung, menjumlah, perencanaan pengiriman, serta pola musik AB/AAB/ABC dengan urutan keluaran dan perulangan yang dapat diselesaikan dengan atau tanpa audio.",
          routes: ["quest: bekal", "quest: musik", "Web Audio API"],
          keywords: "sd awal bekal musik pola ab aab abc urutan perulangan audio"
        },
        {
          role: "quests",
          roleLabel: "Quest SD Akhir (4-6)",
          title: "Misi Bank Sampah & Petani Blok",
          summary:
            "Melatih klasifikasi material sampah dengan kondisi serta navigasi rute, pengulangan, dan sensor pada arena 3D Petani Blok.",
          routes: ["quest: sampah", "quest: petani", "Three.js r128"],
          keywords: "sd akhir bank sampah klasifikasi kondisi petani blok rute sensor 3d"
        },
        {
          role: "quests",
          roleLabel: "Quest SMP (7-9)",
          title: "Ekspedisi Robot Penjelajah & Lab Lampu Pintar",
          summary:
            "Melatih koordinat Kartesius dan perencanaan rute, serta logika Boolean DAN/ATAU dan percabangan dengan pengujian otomatis di 2, 4, atau 8 kombinasi skenario masukan.",
          routes: ["quest: ekspedisi", "quest: lampu", "Boolean DAN/ATAU"],
          keywords: "smp ekspedisi robot kartesius lampu pintar boolean dan atau skenario"
        },
        {
          role: "engine",
          roleLabel: "Engine & Editor",
          title: "Editor Blockly, Interpreter, dan Progres Bintang",
          summary:
            "Menghubungkan workspace Blockly lokal dengan interpreter eksekusi program, penjaga loop, penyimpanan progres lokal, serta penilaian 1 sampai 5 bintang lewat ambang batas jumlah blok.",
          routes: ["js/editor.js", "js/interpreter.js", "js/progress.js", "js/config.js"],
          keywords: "blockly editor interpreter starThresholds bintang xp progress"
        },
        {
          role: "engine",
          roleLabel: "Engine & Editor",
          title: "Arena 3D Three.js dan Panel Aktivitas DOM",
          summary:
            "Merender dunia 3D untuk quest robot dan petani memakai Three.js lokal serta panel DOM terpisah untuk aktivitas musik dan lampu pintar agar berjalan ringan secara offline.",
          routes: ["js/world.js", "js/view.js", "js/activity-view.js", "js/main.js"],
          keywords: "three.js arena 3d dom offline webgl activity view"
        },
        {
          role: "tooling",
          roleLabel: "Ekspor & Pengujian",
          title: "Eksportir 3-File Kabiru CMS & Suite Pengujian",
          summary:
            "Membundel 1 level, 1 quest, atau seluruh 20 level menjadi 3 berkas (index.html, style.css, script.js) untuk Kabiru Game Module Studio, terverifikasi lewat check-levels.js dan Playwright.",
          routes: [
            "scripts/export-kabiru.mjs",
            "tests/check-levels.js",
            "tests/studio-musik.spec.js"
          ],
          keywords: "export bundler cms monaco playwright test check-levels dist"
        }
      ],
      setupIntro:
        "Langkah menjalankan dan mengekspor modul di bawah diringkas langsung dari README.md repositori bukanfufufafa/gamifikasi-kabiru. Tidak perlu build npm hanya untuk memainkannya secara lokal.",
      setupSteps: [
        {
          heading: "Clone dan jalankan server statis lokal:",
          code: "git clone https://github.com/bukanfufufafa/gamifikasi-kabiru.git\ncd gamifikasi-kabiru\npython3 -m http.server 8000"
        },
        {
          heading: "Buka di browser (offline-ready):",
          text: "Akses http://localhost:8000. Seluruh aset Blockly dan Three.js tersedia lokal di folder lib/ tanpa ketergantungan CDN."
        },
        {
          heading: "Validasi logika dan ekspor paket Kabiru CMS (opsional, Node.js 20+):",
          code: "node tests/check-levels.js\nnpm run export:kabiru"
        }
      ]
    }
  };

  const reducedMotionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

  function runWithViewTransition(updateFn, transitionTarget) {
    if (!document.startViewTransition || reducedMotionMedia.matches) {
      updateFn();
      return;
    }

    if (transitionTarget) {
      transitionTarget.classList.add("is-transitioning");
    }

    const transition = document.startViewTransition(() => {
      updateFn();
    });

    if (transitionTarget) {
      transition.finished.finally(() => {
        transitionTarget.classList.remove("is-transitioning");
      });
    }
  }

  // 1. Theme toggle following Modern Web Guidance two-state divergence logic
  const themeToggle = document.getElementById("themeToggle");
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredScheme() {
    try {
      const value = localStorage.getItem("color-scheme");
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function applyScheme(stored) {
    if (metaScheme) {
      metaScheme.content = stored ?? "light dark";
    }
    if (stored === "light" || stored === "dark") {
      document.documentElement.dataset.theme = stored;
    } else {
      delete document.documentElement.dataset.theme;
    }
  }

  function getRenderedScheme() {
    const stored = getStoredScheme();
    if (stored) return stored;
    return darkMedia.matches ? "dark" : "light";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentRendered = getRenderedScheme();
      const target = currentRendered === "dark" ? "light" : "dark";
      const systemScheme = darkMedia.matches ? "dark" : "light";

      runWithViewTransition(() => {
        try {
          if (target === systemScheme) {
            localStorage.removeItem("color-scheme");
            applyScheme(null);
          } else {
            localStorage.setItem("color-scheme", target);
            applyScheme(target);
          }
        } catch {
          applyScheme(target);
        }
      });
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      applyScheme(getStoredScheme());
    }
  });

  // 2. Mobile navigation drawer
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");

  function setMobileMenu(open) {
    if (!mobileMenuBtn || !mobileNavDrawer) return;
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileNavDrawer.hidden = !open;
  }

  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileNavDrawer.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setMobileMenu(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        mobileMenuBtn.getAttribute("aria-expanded") === "true"
      ) {
        setMobileMenu(false);
        mobileMenuBtn.focus();
      }
    });
  }

  // 3. Multi-project Case Study & Architecture Explorer
  const projectSwitchBtns = Array.from(
    document.querySelectorAll(".project-switch-btn")
  );
  const roadmapSelectBtns = Array.from(
    document.querySelectorAll("[data-select-project]")
  );
  const projectTitleEl = document.getElementById("projectTitle");
  const projectNarrativeEl = document.getElementById("projectNarrative");
  const projectRepoLinkEl = document.getElementById("projectRepoLink");
  const projectLedgerEl = document.getElementById("projectLedger");
  const ledgerTitleEl = document.getElementById("ledgerTitle");
  const archTitleEl = document.getElementById("archTitle");
  const archIntroEl = document.getElementById("archIntro");
  const roleTabsContainer = document.getElementById("roleTabs");
  const moduleList = document.getElementById("moduleList");
  const moduleSearch = document.getElementById("moduleSearch");
  const resultsSummary = document.getElementById("resultsSummary");
  const emptyState = document.getElementById("emptyState");
  const emptyStateText = document.getElementById("emptyStateText");
  const resetFilterBtn = document.getElementById("resetFilterBtn");
  const panelModules = document.getElementById("panel-modules");
  const syncRepoBtn = document.getElementById("syncRepoBtn");
  const repoSyncState = document.getElementById("repoSyncState");
  const setupDialogProject = document.getElementById("setupDialogProject");
  const setupDialogIntro = document.getElementById("setupDialogIntro");
  const setupDialogSteps = document.getElementById("setupDialogSteps");
  const setupDialogRepoLink = document.getElementById("setupDialogRepoLink");
  const galleryStageBtn = document.getElementById("galleryStageBtn");
  const galleryMainImg = document.getElementById("galleryMainImg");
  const galleryCaption = document.getElementById("galleryCaption");
  const galleryThumbs = document.getElementById("galleryThumbs");
  const lightboxDialog = document.getElementById("lightboxDialog");
  const closeLightboxDialog = document.getElementById("closeLightboxDialog");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  let activeProjectKey = "alfazza";
  let activeSlideIndex = 0;
  let activeRole = "all";
  let searchQuery = "";
  const repoCache = {};

  function getActiveProject() {
    return PROJECTS[activeProjectKey] || PROJECTS.alfazza;
  }

  function applySlide(slide) {
    if (!galleryMainImg || !galleryCaption || !slide) return;
    galleryMainImg.src = slide.src;
    galleryMainImg.alt = slide.alt;
    galleryMainImg.width = slide.width;
    galleryMainImg.height = slide.height;
    galleryCaption.textContent = slide.caption;
  }

  function renderGallery(project) {
    if (!galleryThumbs || !project.screenshots || project.screenshots.length === 0) return;
    const currentSlide = project.screenshots[activeSlideIndex] || project.screenshots[0];
    applySlide(currentSlide);

    galleryThumbs.innerHTML = "";
    project.screenshots.forEach((slide, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-thumb-btn";
      btn.setAttribute("aria-pressed", String(idx === activeSlideIndex));
      btn.textContent = slide.label;

      btn.addEventListener("click", () => {
        if (idx === activeSlideIndex) return;
        activeSlideIndex = idx;
        Array.from(galleryThumbs.children).forEach((child, childIdx) => {
          child.setAttribute("aria-pressed", String(childIdx === activeSlideIndex));
        });
        if (galleryMainImg && !reducedMotionMedia.matches) {
          galleryMainImg.classList.add("is-swapping");
          setTimeout(() => {
            applySlide(slide);
            galleryMainImg.classList.remove("is-swapping");
          }, 120);
        } else {
          applySlide(slide);
        }
      });

      galleryThumbs.appendChild(btn);
    });
  }

  function renderLedger(project) {
    if (!projectLedgerEl) return;
    projectLedgerEl.innerHTML = "";

    const fragment = document.createDocumentFragment();
    project.ledger.forEach((row) => {
      const div = document.createElement("div");
      div.className = "ledger-row";

      const dt = document.createElement("dt");
      dt.textContent = row.label;

      const dd = document.createElement("dd");
      if (row.code) {
        const code = document.createElement("code");
        code.textContent = row.code;
        dd.appendChild(code);
      } else {
        dd.textContent = row.text;
      }

      div.append(dt, dd);
      fragment.appendChild(div);
    });

    projectLedgerEl.appendChild(fragment);
  }

  function renderRoleTabs(project) {
    if (!roleTabsContainer) return;
    roleTabsContainer.innerHTML = "";

    const tabs = [];
    project.roles.forEach((role, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "role-tab";
      btn.setAttribute("role", "tab");
      btn.id = `tab-${role.id}`;
      btn.dataset.role = role.id;
      const isSelected = role.id === activeRole;
      btn.setAttribute("aria-selected", String(isSelected));
      btn.setAttribute("aria-controls", "panel-modules");
      btn.tabIndex = isSelected ? 0 : -1;
      btn.textContent = role.label;

      btn.addEventListener("click", () => selectRoleTab(btn, tabs));
      btn.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          tabs[nextIndex].focus();
          selectRoleTab(tabs[nextIndex], tabs);
        }
      });

      tabs.push(btn);
      roleTabsContainer.appendChild(btn);
    });
  }

  function selectRoleTab(selectedBtn, allTabs) {
    activeRole = selectedBtn.dataset.role || "all";
    allTabs.forEach((btn) => {
      const selected = btn === selectedBtn;
      btn.setAttribute("aria-selected", String(selected));
      btn.tabIndex = selected ? 0 : -1;
    });
    if (panelModules) {
      panelModules.setAttribute("aria-labelledby", selectedBtn.id);
    }
    renderModules();
  }

  function renderModules() {
    if (!moduleList || !resultsSummary || !emptyState) return;
    const project = getActiveProject();
    const normalized = searchQuery.trim().toLowerCase();

    const filtered = project.modules.filter((item) => {
      const matchesRole = activeRole === "all" || item.role === activeRole;
      if (!matchesRole) return false;
      if (!normalized) return true;

      const haystack = [
        item.roleLabel,
        item.title,
        item.summary,
        item.routes.join(" "),
        item.keywords
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalized);
    });

    moduleList.innerHTML = "";

    if (filtered.length === 0) {
      resultsSummary.textContent = `Menampilkan 0 modul untuk ${project.name}.`;
      if (emptyStateText) {
        emptyStateText.textContent = `Tidak ada fitur atau rute yang cocok dengan kata kunci "${searchQuery.trim()}" pada proyek ${project.name}.`;
      }
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    resultsSummary.textContent = `Menampilkan ${filtered.length} dari ${project.modules.length} modul arsitektur ${project.name}.`;

    const fragment = document.createDocumentFragment();
    filtered.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = "module-item is-entering";
      li.style.setProperty("--item-index", String(index));

      const top = document.createElement("div");
      top.className = "module-item-top";

      const title = document.createElement("h3");
      title.textContent = item.title;

      const roleTag = document.createElement("span");
      roleTag.className = "module-role";
      roleTag.textContent = item.roleLabel;

      top.append(title, roleTag);

      const desc = document.createElement("p");
      desc.textContent = item.summary;

      const routeWrap = document.createElement("div");
      routeWrap.className = "route-tags";
      item.routes.forEach((route) => {
        const code = document.createElement("code");
        code.textContent = route;
        routeWrap.appendChild(code);
      });

      li.append(top, desc, routeWrap);
      fragment.appendChild(li);
    });

    moduleList.appendChild(fragment);
  }

  function renderSetupDialog(project) {
    if (setupDialogProject) {
      setupDialogProject.textContent = project.name;
    }
    if (setupDialogIntro) {
      setupDialogIntro.textContent = project.setupIntro;
    }
    if (setupDialogRepoLink) {
      setupDialogRepoLink.href = project.repoUrl;
    }
    if (setupDialogSteps) {
      setupDialogSteps.innerHTML = "";
      project.setupSteps.forEach((step) => {
        const li = document.createElement("li");
        const strong = document.createElement("strong");
        strong.textContent = step.heading;
        li.appendChild(strong);

        if (step.text) {
          li.appendChild(document.createTextNode(" " + step.text));
        }
        if (step.code) {
          const pre = document.createElement("pre");
          const code = document.createElement("code");
          code.textContent = step.code;
          pre.appendChild(code);
          li.appendChild(pre);
        }
        setupDialogSteps.appendChild(li);
      });
    }
  }

  function renderRepoSyncBox(project) {
    if (!repoSyncState || !syncRepoBtn) return;
    const cached = repoCache[project.id];

    if (cached) {
      repoSyncState.innerHTML = "";
      repoSyncState.appendChild(buildRepoMetaGrid(cached));
      syncRepoBtn.textContent = "Muat ulang info";
      return;
    }

    syncRepoBtn.textContent = "Muat info terbaru";
    repoSyncState.innerHTML = `<p class="state-note">Data di atas diambil langsung dari berkas konfigurasi dan rute repositori <code>${project.repoFullName}</code>. Tekan tombol untuk mengambil pembaruan langsung dari GitHub API.</p>`;
  }

  function buildRepoMetaGrid(metaInfo) {
    const meta = document.createElement("div");
    meta.className = "sync-meta";

    const items = [
      ["Bahasa utama", metaInfo.language],
      ["Cabang utama", metaInfo.branch],
      ["Pembaruan terakhir", metaInfo.updatedDate]
    ];

    items.forEach(([label, value]) => {
      const box = document.createElement("div");
      const span = document.createElement("span");
      span.textContent = label;
      const strong = document.createElement("strong");
      strong.textContent = value;
      box.append(span, strong);
      meta.appendChild(box);
    });

    return meta;
  }

  function selectProject(projectKey) {
    if (!PROJECTS[projectKey]) return;
    activeProjectKey = projectKey;
    activeSlideIndex = 0;
    activeRole = "all";
    searchQuery = "";

    const project = getActiveProject();

    projectSwitchBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.project === projectKey));
    });

    if (projectTitleEl) {
      projectTitleEl.textContent = project.title;
    }
    if (projectNarrativeEl) {
      projectNarrativeEl.innerHTML = "";
      project.narrative.forEach((paragraph) => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        projectNarrativeEl.appendChild(p);
      });
    }
    if (projectRepoLinkEl) {
      projectRepoLinkEl.href = project.repoUrl;
    }
    if (ledgerTitleEl) {
      ledgerTitleEl.textContent = `Spesifikasi Teknis ${project.name}`;
    }
    if (archTitleEl) {
      archTitleEl.textContent = project.archTitle;
    }
    if (archIntroEl) {
      archIntroEl.textContent = project.archIntro;
    }
    if (moduleSearch) {
      moduleSearch.value = "";
      moduleSearch.placeholder = project.searchPlaceholder;
    }

    renderGallery(project);
    renderLedger(project);
    renderRepoSyncBox(project);
    renderRoleTabs(project);
    renderModules();
    renderSetupDialog(project);
  }

  const caseGridEl = document.querySelector(".case-grid");

  projectSwitchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetKey = btn.dataset.project;
      if (targetKey && targetKey !== activeProjectKey) {
        runWithViewTransition(() => selectProject(targetKey), caseGridEl);
      }
    });
  });

  roadmapSelectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetKey = btn.dataset.selectProject;
      if (targetKey) {
        runWithViewTransition(() => selectProject(targetKey), caseGridEl);
        const section = document.getElementById("proyek");
        if (section) {
          section.scrollIntoView({ behavior: reducedMotionMedia.matches ? "auto" : "smooth" });
        }
      }
    });
  });

  if (moduleSearch) {
    moduleSearch.addEventListener("input", (event) => {
      searchQuery = event.target.value;
      renderModules();
    });
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", () => {
      searchQuery = "";
      activeRole = "all";
      if (moduleSearch) {
        moduleSearch.value = "";
      }
      renderRoleTabs(getActiveProject());
      renderModules();
      if (moduleSearch) {
        moduleSearch.focus();
      }
    });
  }

  // 4. Live GitHub Repository Metadata Sync (R-27: loading, data, and error states)
  async function fetchRepoMetadata() {
    if (!syncRepoBtn || !repoSyncState) return;
    const project = getActiveProject();
    syncRepoBtn.disabled = true;
    syncRepoBtn.textContent = "Memuat...";
    repoSyncState.innerHTML = `<p class="sync-loading">Mengambil metadata terbaru dari GitHub API untuk ${project.repoFullName}...</p>`;

    try {
      const response = await fetch(
        `https://api.github.com/repos/${project.repoFullName}`,
        {
          headers: { Accept: "application/vnd.github+json" }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const updatedDate = data.updated_at
        ? new Intl.DateTimeFormat("id-ID", {
            dateStyle: "medium"
          }).format(new Date(data.updated_at))
        : "Tidak tersedia";

      const metaInfo = {
        language: data.language || "PHP / TypeScript",
        branch: data.default_branch || "main",
        updatedDate
      };

      repoCache[project.id] = metaInfo;
      if (activeProjectKey === project.id) {
        repoSyncState.innerHTML = "";
        repoSyncState.appendChild(buildRepoMetaGrid(metaInfo));
      }
    } catch (error) {
      if (activeProjectKey === project.id) {
        repoSyncState.innerHTML = "";
        const errBox = document.createElement("div");
        errBox.className = "sync-error";
        errBox.textContent = `Gagal mengambil data langsung dari GitHub (${error.message}). Periksa koneksi internet atau batas permintaan GitHub API, lalu coba tekan tombol muat ulang.`;
        repoSyncState.appendChild(errBox);
      }
    } finally {
      syncRepoBtn.disabled = false;
      syncRepoBtn.textContent = "Muat ulang info";
    }
  }

  if (syncRepoBtn) {
    syncRepoBtn.addEventListener("click", fetchRepoMetadata);
  }

  // 5. Native Setup & Lightbox Dialogs with light-dismiss + Safari fallback (Modern Web Guidance)
  function attachLightDismissFallback(dialogEl) {
    if (!dialogEl || "closedBy" in HTMLDialogElement.prototype) return;
    dialogEl.addEventListener("click", (event) => {
      if (event.target !== dialogEl) return;
      const rect = dialogEl.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialogEl.close();
      }
    });
  }

  const setupDialog = document.getElementById("setupDialog");
  const openSetupDialog = document.getElementById("openSetupDialog");
  const closeSetupDialog = document.getElementById("closeSetupDialog");

  if (setupDialog && openSetupDialog) {
    openSetupDialog.addEventListener("click", () => {
      renderSetupDialog(getActiveProject());
      setupDialog.showModal();
    });
  }

  if (setupDialog && closeSetupDialog) {
    closeSetupDialog.addEventListener("click", () => {
      setupDialog.close();
    });
  }

  attachLightDismissFallback(setupDialog);

  if (lightboxDialog && galleryStageBtn) {
    galleryStageBtn.addEventListener("click", () => {
      const project = getActiveProject();
      const slide = project.screenshots[activeSlideIndex] || project.screenshots[0];
      if (!slide) return;
      if (lightboxTitle) {
        lightboxTitle.textContent = `${project.name}: ${slide.label}`;
      }
      if (lightboxImg) {
        lightboxImg.src = slide.src;
        lightboxImg.alt = slide.alt;
        lightboxImg.width = slide.width;
        lightboxImg.height = slide.height;
      }
      if (lightboxCaption) {
        lightboxCaption.textContent = slide.caption;
      }
      lightboxDialog.showModal();
    });
  }

  if (lightboxDialog && closeLightboxDialog) {
    closeLightboxDialog.addEventListener("click", () => {
      lightboxDialog.close();
    });
  }

  attachLightDismissFallback(lightboxDialog);

  // 6. Scroll reveal (MOTION 3, strictly guarded by prefers-reduced-motion)
  const revealEls = document.querySelectorAll(".reveal");

  if (reducedMotionMedia.matches || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // 7. Header scroll state, scroll-progress fallback, and active nav scroll-spy
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const supportsScrollTimeline =
    typeof CSS !== "undefined" &&
    CSS.supports &&
    CSS.supports("animation-timeline", "scroll()");

  let scrollTicking = false;
  function updateScrollEffects() {
    scrollTicking = false;
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    }
    if (scrollProgress && !supportsScrollTimeline && !reducedMotionMedia.matches) {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  const navLinks = Array.from(document.querySelectorAll(".nav-list a[href^='#']"));
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length === 0) return;

        const activeId = `#${visible[0].target.id}`;
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === activeId) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4] }
    );
    trackedSections.forEach((sec) => spyObserver.observe(sec));
  }

  // 8. Contact clipboard copy buttons with live announcement
  const copyButtons = Array.from(document.querySelectorAll(".copy-btn"));
  const copyStatus = document.getElementById("copyStatus");

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      const defaultLabel = btn.dataset.label || "Salin";
      if (!value) return;

      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
          copied = true;
        }
      } catch {
        copied = false;
      }

      if (!copied) {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        document.body.removeChild(temp);
      }

      btn.textContent = copied ? "Tersalin" : "Gagal menyalin";
      if (copyStatus) {
        copyStatus.textContent = copied
          ? `${value} berhasil disalin ke papan klip.`
          : `Gagal menyalin ${value}.`;
      }

      setTimeout(() => {
        btn.textContent = defaultLabel;
      }, 2000);
    });
  });

  // Initial render
  selectProject("alfazza");
})();
