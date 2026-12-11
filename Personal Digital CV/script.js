(() => {
  // ===== Bilingual Dictionary (EN / ID) =====
  const i18n = {
    en: {
      skip: "Skip to content",
      menu: "Menu",
      nav_about: "About",
      nav_edu: "Education",
      nav_skills: "Skills",
      nav_exp: "Experience",
      nav_org: "Organization",
      nav_gal: "Gallery",
      nav_proj: "Projects",
      nav_cert: "Certificates",
      nav_contact: "Contact",
      status: "Open to career opportunities",
      lead: "Telecommunication Engineering student focusing on RF, instrument calibration, and networking.",
      rf_tag: "RF • CALIBRATION • NETWORKING",
      rf_tag_2: "RF • CALIBRATION • NETWORKING",
      cta_cv: "Download CV",
      cta_proj: "View projects",
      cta_contact: "Contact me",
      t_gpa: "GPA / 4.00",
      t_ccna: "Cisco Certified",
      t_intern: "Calibration Intern",
      hint: "Hover or click any node on the topology map to preview & jump.",
      topo_ready: "SELECT A NODE TO EXPLORE",
      k_about: "PROFILE & FOCUS",
      h_about: "About Me",
      about_p: "A D4 Telecommunication Engineering student at Politeknik Negeri Semarang (GPA: 3.62/4.00) with a strong interest in Radio Frequency (RF), networking, and IoT systems. Certified in BNSP RF Engineer and CCNA, with experience ranging from RF instrument calibration to organizational leadership.",
      dt_interest: "Areas of Interest",
      dd_interest: "Radio Frequency (RF), cellular communication systems, test and calibration, fiber optic networks",
      dt_strength: "Core Strengths",
      dd_strength: "Detail-oriented, procedural compliance, continuous learner, collaborative team player",
      dt_career: "Career Objective",
      dd_career: "RF Engineer / Test and Calibration Engineer in the telecommunications industry",
      k_edu: "ACADEMIC RECORD",
      h_edu: "Education",
      edu1_time: "2023 - Present",
      edu1_title: "Applied Bachelor (D4) in Telecommunication Engineering",
      edu1_desc: "Politeknik Negeri Semarang. GPA 3.62 / 4.00.",
      edu2_title: "SMA Muhammadiyah 01 Pekajangan in Pekalongan",
      edu2_desc: "Mathematics and Natural Sciences (MIPA) Major.",
      k_skills: "CORE COMPETENCIES",
      h_skills: "Skills",
      tab_tech: "Technical",
      tab_soft: "Soft Skills",
      sk_t1: "Basic Python for networking",
      sk_t2: "ISO/IEC 17025:2017 and measurement uncertainty",
      sk_t3: "RF measurement instrument calibration and operation",
      sk_t4: "Radio Frequency (RF) and cellular communication systems",
      sk_s1: "Time management",
      sk_s2: "Teamwork",
      sk_s3: "Communication",
      sk_s4: "Problem solving",
      k_exp: "FIELD & LAB WORK",
      h_exp: "Experience",
      exp1_time: "February - July 2026",
      exp1_title: "Calibration Technician (Intern)",
      exp1_li1: "Operated and calibrated spectrum analyzers, signal generators, frequency counters, as well as RF power meters and power sensors.",
      exp1_li2: "Studied fundamentals of time and frequency calibration along with measurement uncertainty evaluation.",
      exp1_li3: "Learned laboratory governance and the ISO/IEC 17025:2017 quality management system.",
      exp1_li4: "Operated EMC testing and electrical safety testing instruments.",
      k_org: "LEADERSHIP & CAMPUS",
      h_org: "Organization",
      org_sub: "Extracurricular organizational experience. Swipe or click a photo to enlarge.",
      org1_time: "2025 - Present",
      org1_title: "Human Resource Development (PSDM) Staff",
      org1_org: "PDC Central Java",
      org1_li1: "Involved in planning, selection, and recruitment of new members.",
      org1_li2: "Represented PDC as a delegate at the SAMBA KIP-K 2025 Motivational Seminar at Politeknik Negeri Semarang.",
      org1_cap1: "PDC Central Java delegates at the SAMBA KIP-K 2025 Motivational Seminar, December 20, 2025, Politeknik Negeri Semarang.",
      org2_title: "Logistics & Household Affairs Staff",
      org2_li1: "Managed and supplied logistical needs to ensure smooth execution of organizational events.",
      org2_li2: "Served as Chief Organizer for the Kamadiksi Polines Islamic Study & Iftar Gathering.",
      org2_li3: "Participated in Gelora Mahasiswa Bidikmisi and a comparative study visit to Universitas Islam Sultan Agung.",
      org2_cap1: "Gelora Mahasiswa Bidikmisi KAMADIKSI, May 31, 2025, Integrated Lecture Building, Politeknik Negeri Semarang.",
      org2_cap2: "Served as Chief Organizer for the KAMADIKSI Polines Islamic Study & Iftar Gathering.",
      org2_cap3: "Comparative study visit to Universitas Islam Sultan Agung (FORBISA x KAMADIKSI) to exchange organizational development insights.",
      k_gal: "IDTH DOCUMENTATION",
      h_gal: "Internship Gallery",
      gal_sub: "Highlights from six months at IDTH Komdigi. Swipe or click a photo to enlarge.",
      gal_cap1: "Internship Certificate: LISN Rohde & Schwarz ENV432 Calibration (Feb 9 – Jul 31, 2026)",
      gal_cap2: "Internship Certificate: Laboratory Management, QMS, and EMC & Electrical Testing (Feb 2 – Apr 20, 2026)",
      gal_cap3: "Internship Certificate: RF Measurement Instrument Operation & Calibration (May 4 – Jul 31, 2026)",
      gal_cap4: "Calibrating a Spectrum Analyzer at the IDTH Calibration Laboratory",
      gal_cap5: "Master of Ceremonies at IDTH Connect Class",
      gal_cap6: "Group documentation with fellow interns and mentor at IDTH Komdigi",
      gal_cap7: "Documentation after testing inside the Antenna Calibration Chamber",
      gal_cap8: "Documentation inside the EMC Chamber",
      k_proj: "ENGINEERING PROJECTS",
      h_proj: "Projects",
      proj_sub: "Engineering prototypes and research projects I have built. Click a photo to enlarge.",
      proj1_cap: "Sensor and control modules (Thermavisiona Sensor, Socket, Sense, Supervise) used in the research.",
      proj1_title: "Occupancy Detection-Based AC Control System",
      proj1_desc: "An automated air conditioner control system that detects human occupancy inside a room so the AC operates only when needed to optimize energy efficiency.",
      proj1_tags: "IoT, Occupancy detection, Energy efficiency, Sensors",
      proj2_cap: "Presenting the smart donation box prototype and live dashboard with the team.",
      proj2_title: "IoT-Based Smart Donation Box",
      proj2_desc: "A smart donation box prototype that digitally records incoming contributions. Data is transmitted to a realtime database and displayed on a web dashboard and mobile app for live fund monitoring.",
      proj2_tags: "IoT, Realtime database, Web dashboard, Mobile application",
      k_cert: "VERIFIED CREDENTIALS",
      h_cert: "Certificates",
      cert_sub: "Swipe or click a certificate to enlarge.",
      cert1_cap: "RF Engineer, Certificate of Competence - BNSP, valid 2025 - 2028",
      cert1_b: "RF Engineer, Certificate of Competence",
      cert1_s: "BNSP, valid 2025 - 2028",
      k_contact: "GET IN TOUCH",
      h_contact: "Contact",
      contact_p: "Feel free to reach out via email for full-time roles, career opportunities, or collaboration.",
      btn_copy: "Copy email",
      btn_send: "Send email",
      copied_btn: "Copied ✓",
      toast_copied: "Email copied: ",
      toast_manual: "Copy manually: ",
      theme_light: "Light",
      theme_dark: "Dark"
    },
    id: {
      skip: "Langsung ke konten",
      menu: "Menu",
      nav_about: "Tentang",
      nav_edu: "Pendidikan",
      nav_skills: "Keahlian",
      nav_exp: "Pengalaman",
      nav_org: "Organisasi",
      nav_gal: "Galeri",
      nav_proj: "Proyek",
      nav_cert: "Sertifikat",
      nav_contact: "Kontak",
      status: "Terbuka untuk peluang karier",
      lead: "Mahasiswi Teknik Telekomunikasi dengan fokus pada Radio Frequency (RF), kalibrasi instrumen, dan jaringan.",
      rf_tag: "RF • KALIBRASI • JARINGAN",
      rf_tag_2: "RF • KALIBRASI • JARINGAN",
      cta_cv: "Unduh CV",
      cta_proj: "Lihat proyek",
      cta_contact: "Hubungi saya",
      t_gpa: "IPK / 4.00",
      t_ccna: "Sertifikasi Cisco",
      t_intern: "Magang Kalibrasi",
      hint: "Arahkan kursor atau klik node pada peta topologi untuk pratinjau & navigasi.",
      topo_ready: "PILIH NODE UNTUK MENJELAJAH",
      k_about: "PROFIL & FOKUS",
      h_about: "Tentang Saya",
      about_p: "Mahasiswi D4 Teknik Telekomunikasi di Politeknik Negeri Semarang (IPK: 3,62/4,00) dengan minat kuat di bidang Radio Frequency (RF), jaringan komputer, dan sistem IoT. Tersertifikasi BNSP RF Engineer dan CCNA, serta berpengalaman dalam kalibrasi instrumen RF hingga kepemimpinan organisasi.",
      dt_interest: "Bidang Minat",
      dd_interest: "Radio Frequency (RF), sistem komunikasi seluler, pengujian dan kalibrasi, jaringan serat optik",
      dt_strength: "Keunggulan Utama",
      dd_strength: "Teliti dan cermat pada detail, disiplin mengikuti SOP, cepat belajar hal baru, serta mampu bekerja sama dalam tim",
      dt_career: "Tujuan Karier",
      dd_career: "RF Engineer / Test and Calibration Engineer di industri telekomunikasi",
      k_edu: "REKAM AKADEMIK",
      h_edu: "Pendidikan",
      edu1_time: "2023 - Sekarang",
      edu1_title: "Sarjana Terapan (D4) Teknik Telekomunikasi",
      edu1_desc: "Politeknik Negeri Semarang. IPK 3,62 / 4,00.",
      edu2_title: "SMA Muhammadiyah 01 Pekajangan di Pekalongan",
      edu2_desc: "Jurusan Matematika dan Ilmu Pengetahuan Alam (MIPA).",
      k_skills: "KOMPETENSI INTI",
      h_skills: "Keahlian",
      tab_tech: "Teknis",
      tab_soft: "Soft Skills",
      sk_t1: "Dasar pemrograman Python untuk jaringan",
      sk_t2: "ISO/IEC 17025:2017 dan evaluasi ketidakpastian pengukuran",
      sk_t3: "Kalibrasi dan pengoperasian instrumen ukur RF",
      sk_t4: "Radio Frequency (RF) dan sistem komunikasi seluler",
      sk_s1: "Manajemen waktu",
      sk_s2: "Kerja sama tim",
      sk_s3: "Komunikasi",
      sk_s4: "Pemecahan masalah",
      k_exp: "PENGALAMAN LAPANGAN & LAB",
      h_exp: "Pengalaman",
      exp1_time: "Februari - Juli 2026",
      exp1_title: "Teknisi Kalibrasi (Magang)",
      exp1_li1: "Mengoperasikan dan mengkalibrasi spectrum analyzer, signal generator, frequency counter, serta RF power meter dan power sensor.",
      exp1_li2: "Mempelajari dasar-dasar kalibrasi waktu dan frekuensi beserta evaluasi ketidakpastian pengukuran.",
      exp1_li3: "Mempelajari tata kelola laboratorium dan sistem manajemen mutu ISO/IEC 17025:2017.",
      exp1_li4: "Mengoperasikan instrumen pengujian EMC dan pengujian keselamatan listrik.",
      k_org: "KEPEMIMPINAN & KAMPUS",
      h_org: "Organisasi",
      org_sub: "Pengalaman organisasi kemahasiswaan. Geser atau klik foto untuk memperbesar.",
      org1_time: "2025 - Sekarang",
      org1_title: "Staf Pengembangan Sumber Daya Manusia (PSDM)",
      org1_org: "PDC Jawa Tengah",
      org1_li1: "Terlibat dalam perencanaan, seleksi, dan rekrutmen anggota baru.",
      org1_li2: "Mewakili PDC sebagai delegasi pada Seminar Motivasi SAMBA KIP-K 2025 di Politeknik Negeri Semarang.",
      org1_cap1: "Delegasi PDC Jawa Tengah pada Seminar Motivasi SAMBA KIP-K 2025, 20 Desember 2025, Politeknik Negeri Semarang.",
      org2_title: "Staf Logistik & Rumah Tangga",
      org2_li1: "Mengelola dan menyediakan kebutuhan logistik demi kelancaran pelaksanaan kegiatan organisasi.",
      org2_li2: "Menjadi Ketua Pelaksana kegiatan Kajian Islam & Buka Puasa Bersama Kamadiksi Polines.",
      org2_li3: "Berpartisipasi dalam Gelora Mahasiswa Bidikmisi dan studi banding ke Universitas Islam Sultan Agung.",
      org2_cap1: "Gelora Mahasiswa Bidikmisi KAMADIKSI, 31 Mei 2025, Gedung Kuliah Terpadu, Politeknik Negeri Semarang.",
      org2_cap2: "Ketua Pelaksana Kajian Islam & Buka Puasa Bersama KAMADIKSI Polines.",
      org2_cap3: "Kunjungan studi banding ke Universitas Islam Sultan Agung (FORBISA x KAMADIKSI) untuk bertukar wawasan pengembangan organisasi.",
      k_gal: "DOKUMENTASI IDTH",
      h_gal: "Galeri Magang",
      gal_sub: "Dokumentasi kegiatan selama enam bulan magang di IDTH Komdigi. Geser atau klik foto untuk memperbesar.",
      gal_cap1: "Sertifikat Magang: Kalibrasi LISN Rohde & Schwarz ENV432 (9 Feb – 31 Jul 2026)",
      gal_cap2: "Sertifikat Magang: Manajemen Laboratorium, SMM, serta Pengujian EMC & Kelistrikan (2 Feb – 20 Apr 2026)",
      gal_cap3: "Sertifikat Magang: Pengoperasian & Kalibrasi Instrumen Ukur Radio Frequency (4 Mei – 31 Jul 2026)",
      gal_cap4: "Mengkalibrasi Spectrum Analyzer di Laboratorium Kalibrasi IDTH",
      gal_cap5: "Pembawa Acara (MC) pada kegiatan IDTH Connect Class",
      gal_cap6: "Dokumentasi bersama rekan mahasiswa magang dan pembimbing di IDTH Komdigi",
      gal_cap7: "Dokumentasi setelah pengujian di dalam Antenna Calibration Chamber",
      gal_cap8: "Dokumentasi di dalam EMC Chamber",
      k_proj: "KARYA & PENELITIAN",
      h_proj: "Proyek",
      proj_sub: "Proyek rekayasa dan penelitian yang telah dikembangkan. Klik foto untuk memperbesar.",
      proj1_cap: "Modul sensor dan kendali (Thermavisiona Sensor, Socket, Sense, Supervise) yang digunakan dalam penelitian.",
      proj1_title: "Sistem Kendali AC Otomatis Berbasis Deteksi Keberadaan Manusia",
      proj1_desc: "Sistem kendali pendingin ruangan (AC) otomatis yang mendeteksi keberadaan manusia di dalam ruangan sehingga AC hanya beroperasi saat diperlukan untuk mengoptimalkan efisiensi energi.",
      proj1_tags: "IoT, Deteksi okupansi, Efisiensi energi, Sensor",
      proj2_cap: "Presentasi alat kotak amal pintar dan dasbor pemantauan langsung bersama tim.",
      proj2_title: "Kotak Amal Pintar Berbasis IoT",
      proj2_desc: "Perangkat kotak amal pintar yang mencatat pemasukan secara digital. Data dikirim ke database waktu nyata (realtime) dan ditampilkan pada dasbor web serta aplikasi seluler untuk pemantauan dana secara langsung.",
      proj2_tags: "IoT, Database realtime, Dasbor web, Aplikasi seluler",
      k_cert: "KREDENSIAL TERSERTIFIKASI",
      h_cert: "Sertifikat",
      cert_sub: "Geser atau klik sertifikat untuk memperbesar.",
      cert1_cap: "RF Engineer, Sertifikat Kompetensi - BNSP, berlaku 2025 - 2028",
      cert1_b: "RF Engineer, Sertifikat Kompetensi",
      cert1_s: "BNSP, berlaku 2025 - 2028",
      k_contact: "HUBUNGI SAYA",
      h_contact: "Kontak",
      contact_p: "Silakan hubungi melalui email untuk lowongan kerja, peluang karier, maupun kolaborasi.",
      btn_copy: "Salin email",
      btn_send: "Kirim email",
      copied_btn: "Tersalin ✓",
      toast_copied: "Email tersalin: ",
      toast_manual: "Salin manual: ",
      theme_light: "Terang",
      theme_dark: "Gelap"
    }
  };

  const topoNodesByLang = {
    en: [
      ["About", "about", "PROFILE & INTERESTS"],
      ["Education", "education", "POLINES D4 TELECOM"],
      ["Skills", "skills", "RF, ISO 17025 & PYTHON"],
      ["Experience", "experience", "IDTH KOMDIGI INTERN"],
      ["Organization", "organization", "PDC & KAMADIKSI"],
      ["Gallery", "gallery", "CERTIFICATES & LAB PHOTOS"],
      ["Projects", "projects", "IOT & SMART SYSTEMS"],
      ["Certificates", "certificates", "BNSP & CCNA VERIFIED"],
      ["Contact", "contact", "EMAIL & SOCIAL LINKS"]
    ],
    id: [
      ["Tentang", "about", "PROFIL & MINAT"],
      ["Pendidikan", "education", "D4 TELEKOMUNIKASI POLINES"],
      ["Keahlian", "skills", "RF, ISO 17025 & PYTHON"],
      ["Pengalaman", "experience", "MAGANG IDTH KOMDIGI"],
      ["Organisasi", "organization", "PDC & KAMADIKSI"],
      ["Galeri", "gallery", "SERTIFIKAT & FOTO LAB"],
      ["Proyek", "projects", "IOT & SISTEM CERDAS"],
      ["Sertifikat", "certificates", "BNSP & CCNA RESMI"],
      ["Kontak", "contact", "EMAIL & MEDIA SOSIAL"]
    ]
  };

  let currentLang = "en";
  try {
    const savedLang = localStorage.getItem("ka_lang");
    if (savedLang === "en" || savedLang === "id") currentLang = savedLang;
  } catch {}

  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("ka_theme"); } catch {}
  if (savedTheme === "dark" || savedTheme === "light") {
    root.dataset.theme = savedTheme;
  }

  const syncThemeLabel = () => {
    if (!themeBtn) return;
    const isDark = root.dataset.theme === "dark" || (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    const dict = i18n[currentLang];
    themeBtn.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
    themeBtn.querySelector(".theme-label").textContent = isDark ? dict.theme_light : dict.theme_dark;
  };

  const nodeTextEls = {};
  const nodeDescMap = {};

  const applyLanguage = (lang) => {
    currentLang = lang === "id" ? "id" : "en";
    root.lang = currentLang;
    try { localStorage.setItem("ka_lang", currentLang); } catch {}
    const dict = i18n[currentLang];

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-cap-key]").forEach(btn => {
      const key = btn.dataset.capKey;
      if (dict[key] !== undefined) btn.dataset.cap = dict[key];
    });

    document.querySelectorAll(".lang-btn").forEach(btn => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("on", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const nodeList = topoNodesByLang[currentLang];
    nodeList.forEach(([label, id, desc]) => {
      nodeDescMap[id] = desc;
      if (nodeTextEls[id]) nodeTextEls[id].textContent = label;
    });

    syncThemeLabel();
  };

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = root.dataset.theme === "dark" || (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
      const next = isDark ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("ka_theme", next); } catch {}
      syncThemeLabel();
    });
  }

  // Ambient sky-sparkles & telemetry constellation canvas
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    const cv = document.createElement("canvas");
    cv.id = "fxBg";
    cv.setAttribute("aria-hidden", "true");
    document.body.prepend(cv);
    const ctx = cv.getContext("2d");
    let w = 0, h = 0, dpr = 1;
    const pointer = { x: -9999, y: -9999 };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", e => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
    window.addEventListener("pointerleave", () => { pointer.x = -9999; pointer.y = -9999; });

    const count = w < 640 ? 16 : 26;
    const motes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34 - 0.08,
      r: 1.6 + Math.random() * 2.2,
      sparkle: i % 3 === 0,
      phase: Math.random() * Math.PI * 2
    }));

    const drawSparkle = (x, y, size, alpha, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * (size * 0.28), Math.sin(a + Math.PI / 4) * (size * 0.28));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = (t) => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, w, h);
        const isDark = root.dataset.theme === "dark" || (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
        const c1 = isDark ? "rgba(56, 189, 248, 0.7)" : "rgba(59, 122, 232, 0.55)";
        const c2 = isDark ? "rgba(34, 211, 238, 0.8)" : "rgba(23, 152, 220, 0.65)";
        const lineCol = isDark ? "56, 189, 248" : "59, 122, 232";

        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          const dxp = pointer.x - m.x, dyp = pointer.y - m.y;
          const distP = Math.hypot(dxp, dyp);
          if (distP > 0 && distP < 140) {
            m.x += (dxp / distP) * 0.28;
            m.y += (dyp / distP) * 0.28;
          }
          m.x += m.vx;
          m.y += m.vy;
          if (m.x < -16) m.x = w + 16;
          if (m.x > w + 16) m.x = -16;
          if (m.y < -16) m.y = h + 16;
          if (m.y > h + 16) m.y = -16;

          const twinkle = 0.45 + 0.55 * Math.sin(t * 0.0022 + m.phase);
          if (m.sparkle) {
            drawSparkle(m.x, m.y, m.r * 2.4, twinkle * 0.75, c2);
          } else {
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
            ctx.fillStyle = c1;
            ctx.globalAlpha = twinkle * 0.55;
            ctx.fill();
          }

          for (let j = i + 1; j < motes.length; j++) {
            const n = motes[j];
            const d = Math.hypot(m.x - n.x, m.y - n.y);
            if (d < 125) {
              ctx.beginPath();
              ctx.moveTo(m.x, m.y);
              ctx.lineTo(n.x, n.y);
              ctx.strokeStyle = `rgba(${lineCol}, ${(1 - d / 125) * (isDark ? 0.18 : 0.15)})`;
              ctx.lineWidth = 1;
              ctx.globalAlpha = 1;
              ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // Interactive Network Topology Map
  const NS = "http://www.w3.org/2000/svg", svg = document.getElementById("topo");
  const readout = document.querySelector("#topoReadout .tr-text");
  const nodes = topoNodesByLang[currentLang];
  const c = 210, r = 150, mk = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const pts = nodes.map((_, i) => { const t = (i / nodes.length) * 2 * Math.PI - Math.PI / 2; return [c + r * Math.cos(t), c + r * Math.sin(t)]; });
  const lines = [];
  pts.forEach((p) => { svg.appendChild(mk("line", { x1: c, y1: c, x2: p[0], y2: p[1] })); lines.push([c, c, p[0], p[1]]); });
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; svg.appendChild(mk("line", { class: "ring-edge", x1: p[0], y1: p[1], x2: q[0], y2: q[1], opacity: .45 })); });
  const map = {};
  const firePulse = (tx, ty) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const burst = mk("circle", { class: "pkt", r: 4.4, cx: c, cy: c });
    svg.appendChild(burst);
    const start = performance.now(), dur = 420;
    (function anim(now) {
      const k = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - k, 3);
      burst.setAttribute("cx", c + (tx - c) * ease);
      burst.setAttribute("cy", c + (ty - c) * ease);
      burst.setAttribute("opacity", String(1 - k * 0.4));
      if (k < 1) requestAnimationFrame(anim);
      else burst.remove();
    })(start);
  };
  nodes.forEach(([label, id, desc], i) => {
    const [x, y] = pts[i];
    nodeDescMap[id] = desc;
    const g = mk("g", { class: "node", tabindex: 0, role: "link", "aria-label": "Go to " + label });
    g.append(mk("circle", { class: "n-ping", cx: x, cy: y, r: 13 }));
    g.append(mk("circle", { class: "n", cx: x, cy: y, r: 12.5 }));
    const tx = mk("text", { x, y: y + (y > c ? 31 : -21), "text-anchor": "middle" });
    tx.textContent = label;
    nodeTextEls[id] = tx;
    g.append(tx);
    const go = () => { firePulse(x, y); document.getElementById(id).scrollIntoView({ behavior: "smooth" }); };
    const showDesc = () => { if (readout) readout.textContent = nodeDescMap[id] || desc; firePulse(x, y); };
    const resetDesc = () => { if (readout) readout.textContent = i18n[currentLang].topo_ready; };
    g.addEventListener("click", go);
    g.addEventListener("mouseenter", showDesc);
    g.addEventListener("mouseleave", resetDesc);
    g.addEventListener("focus", showDesc);
    g.addEventListener("blur", resetDesc);
    g.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), go()));
    svg.appendChild(g); map[id] = g;
  });
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lines.forEach((l, i) => {
      const p = mk("circle", { class: "pkt", r: 3.8, cx: l[0], cy: l[1] }); svg.appendChild(p);
      const dur = 2600 + i * 350, t0 = performance.now() + i * 400;
      (function step(t) { const k = (((t - t0) % dur) + dur) % dur / dur; p.setAttribute("cx", l[0] + (l[2] - l[0]) * k); p.setAttribute("cy", l[1] + (l[3] - l[1]) * k); requestAnimationFrame(step); })(t0);
    });
  }

  // Apply initial language state
  applyLanguage(currentLang);

  // scroll spy
  const links = [...document.querySelectorAll("nav a")];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    Object.entries(map).forEach(([k, g]) => g.classList.toggle("on", k === e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section").forEach(s => io.observe(s));

  // menu mobile
  const b = document.querySelector(".burger"), m = document.getElementById("menu");
  b.addEventListener("click", () => b.setAttribute("aria-expanded", m.classList.toggle("open")));
  m.addEventListener("click", () => { m.classList.remove("open"); b.setAttribute("aria-expanded", "false"); });

  // tab skill
  document.querySelectorAll(".tabs button").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach(x => x.setAttribute("aria-selected", x === btn));
    document.querySelectorAll(".skills").forEach(u => {
      const show = u.id === btn.dataset.tab;
      u.hidden = !show;
      if (show) {
        u.classList.remove("tab-anim");
        void u.offsetWidth;
        u.classList.add("tab-anim");
        [...u.children].forEach((li, idx) => { li.style.animationDelay = (idx * 55) + "ms"; });
      }
    });
  }));

  // filter proyek
  document.querySelectorAll(".chips button").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".chips button").forEach(x => x.setAttribute("aria-pressed", x === btn));
    document.querySelectorAll("#projects article").forEach(a => a.hidden = btn.dataset.f !== "all" && a.dataset.c !== btn.dataset.f);
  }));

  // salin email
  const cp = document.getElementById("copy"), toast = document.getElementById("toast");
  const cpTxt = cp.querySelector(".btn-txt");
  let cpTimer;
  cp.addEventListener("click", async () => {
    const dict = i18n[currentLang];
    try {
      await navigator.clipboard.writeText(cp.dataset.email);
      toast.textContent = dict.toast_copied + cp.dataset.email;
      cpTxt.textContent = dict.copied_btn;
      clearTimeout(cpTimer);
      cpTimer = setTimeout(() => { cpTxt.textContent = i18n[currentLang].btn_copy; }, 1800);
    }
    catch { toast.textContent = dict.toast_manual + cp.dataset.email; }
  });

  // slider foto + slide counter badge
  document.querySelectorAll("[data-slider]").forEach(sl => {
    const track = sl.querySelector(".slides"), n = track.children.length, dots = sl.querySelector(".dots");
    const idx = () => track.clientWidth ? Math.round(track.scrollLeft / track.clientWidth) : 0;
    const go = i => track.scrollTo({ left: ((i + n) % n) * track.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    if (n < 2) { sl.querySelector(".sl-nav").hidden = true; return; }
    const badge = document.createElement("span");
    badge.className = "sl-count";
    sl.appendChild(badge);
    for (let i = 0; i < n; i++) {
      const d = document.createElement("button");
      d.type = "button"; d.setAttribute("aria-label", "Photo " + (i + 1)); d.addEventListener("click", () => go(i)); dots.appendChild(d);
    }
    const mark = () => {
      const curIdx = idx();
      [...dots.children].forEach((d, i) => d.setAttribute("aria-current", i === curIdx));
      badge.textContent = String(curIdx + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0");
    };
    track.addEventListener("scroll", mark, { passive: true }); mark();
    sl.querySelector(".prev").addEventListener("click", () => go(idx() - 1));
    sl.querySelector(".next").addEventListener("click", () => go(idx() + 1));
  });

  // lightbox
  const lb = document.getElementById("lb");
  let list = [], cur = 0;
  const caption = b => b.dataset.cap || b.closest("figure")?.querySelector("figcaption")?.textContent || b.querySelector("img").alt;
  let groupShape = "portrait";
  const show = i => {
    cur = (i + list.length) % list.length;
    const im = list[cur].querySelector("img"), box = lb.querySelector("img");
    lb.dataset.shape = list[cur].dataset.shape || groupShape;
    box.src = im.src; box.alt = im.alt;
    lb.querySelector("figcaption").textContent = caption(list[cur]);
  };
  document.querySelectorAll("[data-group]").forEach(g => {
    const btns = [...g.querySelectorAll("button")];
    btns.forEach((b, i) => b.addEventListener("click", () => {
      list = btns; groupShape = g.dataset.shape || "portrait"; show(i); lb.showModal();
    }));
  });
  lb.querySelector(".lb-x").addEventListener("click", () => lb.close());
  lb.querySelector(".prev").addEventListener("click", () => show(cur - 1));
  lb.querySelector(".next").addEventListener("click", () => show(cur + 1));
  lb.addEventListener("click", e => e.target === lb && lb.close());
  lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });

  // scroll progress & navbar shadow
  const bar = document.getElementById("scrollProgress"), navEl = document.querySelector(".nav");
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (bar && max > 0) bar.style.width = ((h.scrollTop / max) * 100) + "%";
    if (navEl) navEl.classList.toggle("scrolled", h.scrollTop > 16);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // subtle cursor spotlight on cards
  document.querySelectorAll(".facts, article, .slider").forEach(card => {
    card.addEventListener("pointermove", e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
      card.style.setProperty("--my", (e.clientY - rect.top) + "px");
    });
  });

  // scroll reveal animations
  const revTargets = document.querySelectorAll("main section:not(#profile), article, .facts, .skills li, .timeline > li");
  revTargets.forEach((el, idx) => {
    el.classList.add("reveal");
    el.style.transitionDelay = Math.min((idx % 4) * 65, 195) + "ms";
  });
  const revIo = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revTargets.forEach(el => revIo.observe(el));
})();
