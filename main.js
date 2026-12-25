(() => {
  const WA_NUMBER = "6285815755800";
  const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

  // Wire every [data-wa] link to WhatsApp with its prefilled message
  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.href = waLink(el.dataset.wa);
    el.target = "_blank";
    el.rel = "noopener";
  });

  // ---------------- Interactive Package Duration Selector (1 Hari & 1-5 Minggu) ----------------
  document.querySelectorAll(".pkg").forEach((card) => {
    const box = card.querySelector(".pkg__durations");
    const cta = card.querySelector(".pkg__cta");
    const ctaLabel = card.querySelector(".pkg__cta-label");
    if (!box || !cta) return;

    const pkgName = box.dataset.pkg;
    const selectDuration = (pill) => {
      box.querySelectorAll(".dur-pill").forEach((b) => {
        const active = b === pill;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-checked", String(active));
      });
      const dur = pill.dataset.dur;
      const bonus = pill.dataset.noBonus ? "" : (box.dataset.bonus || "");
      if (ctaLabel) ctaLabel.textContent = pill.dataset.btn;
      const msg = `Assalamualaikum Bu Hidayah, saya mau tanya rincian & biaya untuk *${pkgName} — Paket ${dur}*${bonus}.`;
      cta.dataset.wa = msg;
      cta.href = waLink(msg);
    };

    box.addEventListener("click", (e) => {
      const pill = e.target.closest(".dur-pill");
      if (pill) selectDuration(pill);
    });

    const initial = box.querySelector(".dur-pill.is-active");
    if (initial) selectDuration(initial);
  });

  // ---------------- Treatment tabs (all paired with real curated photos) ----------------
  const TREATMENTS = [
    {
      id: "bayi",
      label: "Bayi & Newborn",
      title: "Treatment Bayi & Newborn",
      img: "assets/img/baby-spa.jpg?v=3",
      alt: "Bayi berenang ceria saat sesi Swim Baby di Poby Hidayah",
      desc: "Perawatan menyeluruh untuk bayi baru lahir hingga 12 bulan—aman, steril, dan merangsang tumbuh kembang optimal.",
      items: [
        "Paket Newborn (1 Hari & 1–5 Minggu)",
        "Massage Bayi & Swim Baby",
        "Baby Gym Ball (Stimulasi Motorik)",
        "Jemur Bayi Pagi & Oral Hygiene",
        "Tindik Bayi Steril (oleh Bidan)",
        "Hair Cut / Cukur Rambut Bayi",
        "Massage Colic & Konstipasi",
        "Massage Penambah Nafsu Makan",
      ],
    },
    {
      id: "kids",
      label: "Kids & Bapil",
      title: "Treatment Kids & Terapi Bapil",
      img: "assets/img/nebulizer-anak.jpg?v=3",
      alt: "Anak menjalani terapi uap nebulizer dengan nyaman",
      desc: "Meredakan batuk pilek tanpa drama, menenangkan anak aktif/hiperaktif, hingga perawatan spa anak yang menyenangkan.",
      items: [
        "Pediatric Massage Kids Bapil",
        "Terapi Uap / Nebulizer Anak",
        "Terapi Sinar Infra Red Bapil",
        "Massage Anak Aktif / Hiperaktif",
        "Stimulasi Gym Ball Anak",
        "Creambath & Facial Kids",
        "Manicure, Lulur & Masker Kids",
      ],
    },
    {
      id: "postnatal",
      label: "Postnatal & Nifas",
      title: "Treatment Postnatal (Ibu Nifas)",
      img: "assets/img/postnatal.jpg?v=3",
      alt: "Pemakaian bengkung pasca melahirkan bersama Bidan",
      desc: "Pendampingan pemulihan Ibu sehabis melahirkan (normal maupun operasi SC) langsung di rumah agar perut kembali kencang dan ASI lancar.",
      items: [
        "Paket Lengkap Nifas & Bayi (1 Hari & 1–5 Minggu)",
        "Massage Nifas Pemulihan Tubuh",
        "Pemakaian Bengkung (Normal / SC)",
        "Perawatan Luka Post OP / Jahitan",
        "Pijat Oksitosin & Laktasi ASI",
        "Perawatan Payudara",
        "Mandi Uap Rempah Nifas",
        "Totok Wajah Relaksasi",
      ],
    },
    {
      id: "hamil",
      label: "Ibu Hamil & Laktasi",
      title: "Treatment Ibu Hamil & Menyusui",
      img: "assets/img/ibu-hamil.jpg?v=3",
      alt: "Momen hangat Ibu dan buah hati yang tenang dan nyaman",
      desc: "Membantu Ibu hamil mengurangi pegal punggung dan mendampingi Ibu menyusui agar bebas dari sumbatan ASI.",
      items: [
        "Massage Khusus Ibu Hamil",
        "Massage Laktasi Pelancar ASI",
        "Perawatan Payudara",
        "Totok Wajah Ibu Hamil",
        "Facial Wajah & Creambath",
        "Manicure",
      ],
    },
    {
      id: "mom",
      label: "Mom's Spa & Rempah",
      title: "Mom's Spa, Uap Rempah & Pra Wedding",
      img: "assets/img/mom-spa.jpg?v=3",
      alt: "Sesi Mom Massage Tradisional yang menenangkan",
      desc: "Me-time untuk Ibu yang lelah maupun calon pengantin—memadukan pijat tradisional dan hangatnya rempah alami jahe, serai, & kunyit.",
      items: [
        "Mom Massage Tradisional",
        "Mandi Uap Rempah (Ibu Capek)",
        "Mandi Uap Ratus V",
        "Mandi Susu & Mandi Rempah",
        "Lulur & Masker Badan",
        "Totok Wajah & Creambath",
        "Manicure",
        "Paket Lengkap Pra Wedding",
      ],
    },
    {
      id: "infrared",
      label: "Infra Red & Lansia",
      title: "Terapi Sinar Infra Red (Anak & Lansia)",
      img: "assets/img/dok-infrared.jpg?v=3",
      alt: "Dokumentasi terapi sinar infra red hangat",
      desc: "Terapi sinar inframerah hangat langsung ke rumah—efektif untuk melegakan dahak anak sekaligus meredakan nyeri sendi & otot pada Lansia.",
      items: [
        "Infra Red Nyeri Sendi & Otot Lansia",
        "Mengurangi Kaku & Pegal Kram",
        "Melancarkan Peredaran Darah",
        "Meningkatkan Kualitas Tidur Lansia",
        "Infra Red Penghangat Bapil Anak",
        "Homecare Nyaman Tanpa Antre",
      ],
    },
  ];

  const tabsEl = document.querySelector(".tabs");
  const body = document.querySelector(".treat__body");
  const img = document.getElementById("treat-img");
  const $ = (id) => document.getElementById(id);

  function render(t) {
    $("treat-title").textContent = t.title;
    $("treat-badge").textContent = `${t.items.length} pilihan layanan`;
    $("treat-desc").textContent = t.desc;
    $("treat-list").innerHTML = t.items.map((i) => `<li>${i}</li>`).join("");
    $("treat-cta").href = waLink(`Assalamualaikum Bu Hidayah, saya mau tanya harga dan jadwal untuk *${t.title}*.`);
    $("treat-cta").target = "_blank";
    $("treat-cta").rel = "noopener";
    if (!img.getAttribute("src").startsWith(t.img.split("?")[0])) {
      img.src = t.img;
    } else {
      img.src = t.img;
    }
    img.alt = t.alt;
  }

  function select(id, animate = true) {
    const t = TREATMENTS.find((x) => x.id === id);
    tabsEl.querySelectorAll(".tab").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.id === id)));
    if (!animate) return render(t);
    body.classList.add("is-swapping");
    img.classList.add("is-swapping");
    setTimeout(() => {
      img.onload = () => img.classList.remove("is-swapping");
      render(t);
      body.classList.remove("is-swapping");
      if (img.complete) img.classList.remove("is-swapping");
    }, 220);
  }

  tabsEl.innerHTML = TREATMENTS.map(
    (t) => `<button class="tab" role="tab" data-id="${t.id}" aria-selected="false">${t.label}</button>`
  ).join("");
  tabsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".tab");
    if (b && b.getAttribute("aria-selected") !== "true") select(b.dataset.id);
  });
  TREATMENTS.forEach((t, i) => { if (i) new Image().src = t.img; });
  select("bayi", false);

  // ---------------- Lightbox for Dokumentasi ----------------
  const lb = $("lightbox");
  const lbImg = $("lightbox-img");
  const lbCap = $("lightbox-cap");
  const closeLb = () => { lb.hidden = true; lbImg.src = ""; };

  document.querySelectorAll(".gal, [data-full]").forEach((el) => {
    el.tabIndex = 0;
    const open = () => {
      lbImg.src = el.dataset.full;
      lbImg.alt = el.querySelector("img")?.alt || "";
      lbCap.textContent = el.dataset.cap || "";
      lb.hidden = false;
    };
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
  $("lightbox-close").addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  window.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

  // ---------------- Reveal on scroll ----------------
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  document.querySelectorAll(".reveal, .phone").forEach((el) => {
    const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains("reveal")) : [];
    const idx = sibs.indexOf(el);
    if (idx > 0) el.style.transitionDelay = `${Math.min(idx, 5) * 65}ms`;
    io.observe(el);
  });

  // ---------------- Nav border on scroll ----------------
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  $("year").textContent = new Date().getFullYear();
})();
