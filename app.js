const app = document.querySelector("#app");

const icons = {
  logo: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>',
  overview: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.7"/></svg>',
  patients: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="9" cy="8" r="3.5" stroke="currentColor" stroke-width="1.7"/><path d="M3 19.5c.6-3.1 2.6-4.7 6-4.7s5.4 1.6 6 4.7M17 7a3 3 0 0 1 0 5.8M18 15c1.8.5 2.8 2 3 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  add: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M7.5 3.5v3M16.5 3.5v3M4 9.5h16M8 13h2M14 13h2M8 16.5h2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 8.8c0 5-8.2 10-8.2 10s-8.2-5-8.2-10A4.3 4.3 0 0 1 12 6.2a4.3 4.3 0 0 1 8.2 2.6Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M5 12h4l1.5-3 2.5 6 1.5-3H19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" stroke-width="1.7"/><path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 8.5a6 6 0 0 0-12 0c0 7-2.5 7-2.5 8.5h17C20.5 15.5 18 15.5 18 8.5ZM10 20h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 17l5-5-5-5M15 12H3M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="2.5" stroke="currentColor" stroke-width="1.7"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v3h16v-3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  patient: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c.7-4.3 3.3-6.5 8-6.5s7.3 2.2 8 6.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="4.5" width="14" height="17" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M9 4.5v-1h6v1M8.5 10h7M8.5 14h7M8.5 18h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
};

const initialPatients = [
  { name: "Nadia Putri", id: "PSN-2026-0841", phone: "0812-3456-7890", date: "18 Des 2026", doctor: "dr. Maya S.", status: "Selesai", gender: "Perempuan", birthDate: "1992-03-14", address: "Bandung", notes: "Kontrol rutin" },
  { name: "Rizky Pratama", id: "PSN-2026-0840", phone: "0813-8211-5064", date: "18 Des 2026", doctor: "dr. Andi P.", status: "Menunggu", gender: "Laki-laki", birthDate: "1988-08-22", address: "Cimahi", notes: "" },
  { name: "Siti Rahmawati", id: "PSN-2026-0839", phone: "0857-1200-4192", date: "17 Des 2026", doctor: "dr. Maya S.", status: "Selesai", gender: "Perempuan", birthDate: "1995-01-09", address: "Bandung", notes: "" },
  { name: "Budi Santoso", id: "PSN-2026-0838", phone: "0821-9900-2311", date: "17 Des 2026", doctor: "dr. Andi P.", status: "Selesai", gender: "Laki-laki", birthDate: "1979-11-02", address: "Sumedang", notes: "Alergi debu" },
];
let patients = [...initialPatients];
let activeView = "overview";
let searchTerm = "";

function renderLogin() {
  app.innerHTML = `
    <section class="login-screen">
      <aside class="login-art">
        <div class="art-content">
          <div class="brand"><span class="brand-mark">${icons.logo}</span>carely</div>
          <p class="art-eyebrow">Klinik lebih terorganisir</p>
          <h1 class="art-title">Perawatan baik dimulai dari perhatian.</h1>
          <p class="art-description">Kelola informasi pasien dan aktivitas klinik dalam satu ruang yang sederhana, aman, dan mudah digunakan.</p>
          <div class="art-note"><span>${icons.heart}</span> Mendampingi setiap langkah menuju sehat.</div>
        </div>
      </aside>
      <section class="login-panel">
        <div class="login-box">
          <div class="brand"><span class="brand-mark">${icons.logo}</span>carely</div>
          <p class="eyebrow">Selamat datang kembali</p>
          <h2 class="login-title">Masuk ke akun Anda</h2>
          <p class="login-subtitle">Silakan masuk untuk melanjutkan ke dashboard klinik.</p>
          <form id="login-form" novalidate>
            <div class="field"><label for="email">Alamat email</label><input id="email" name="email" type="email" placeholder="nama@klinik.id" autocomplete="username" required /></div>
            <div class="field"><label for="password">Kata sandi</label><div class="input-wrap"><input id="password" name="password" type="password" placeholder="Masukkan kata sandi" autocomplete="current-password" required /><button class="toggle-password" type="button" aria-label="Tampilkan kata sandi">${icons.eye}</button></div></div>
            <div class="login-options"><label class="remember"><input type="checkbox" name="remember" /> Ingat saya</label><button class="text-button" type="button" data-action="forgot">Lupa kata sandi?</button></div>
            <button class="primary-button login-submit" type="submit">Masuk ke dashboard <span aria-hidden="true">→</span></button>
            <p class="form-error" id="login-error" role="alert"></p>
          </form>
          <div class="demo-hint"><strong>Akun demo</strong><br />Email: admin@klinik.id &nbsp;·&nbsp; Kata sandi: sehat123</div>
          <p class="login-footer">© 2025 Carely Clinic. Dibuat untuk pengalaman klinik yang lebih baik.</p>
        </div>
      </section>
    </section>`;

  document.querySelector("#login-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    const error = document.querySelector("#login-error");
    if (email === "admin@klinik.id" && password === "sehat123") {
      activeView = "overview";
      renderDashboard();
      return;
    }
    error.textContent = "Email atau kata sandi belum sesuai. Coba gunakan akun demo.";
  });
  document.querySelector(".toggle-password").addEventListener("click", (event) => {
    const input = document.querySelector("#password");
    const visible = input.type === "password";
    input.type = visible ? "text" : "password";
    event.currentTarget.setAttribute("aria-label", visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");
  });
  document.querySelector('[data-action="forgot"]').addEventListener("click", () => showToast("Fitur pemulihan kata sandi tersedia pada versi klinik."));
}

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function patientRow(patient) {
  const row = document.createElement("tr");
  const cells = [];
  const patientCell = document.createElement("td");
  const identity = document.createElement("div");
  identity.className = "patient-cell";
  const avatar = document.createElement("span");
  avatar.className = "avatar";
  avatar.textContent = initials(patient.name);
  const name = document.createElement("span");
  name.textContent = patient.name;
  identity.append(avatar, name);
  patientCell.append(identity);
  cells.push(patientCell);
  [patient.id, patient.phone, patient.date, patient.doctor].forEach((value) => {
    const cell = document.createElement("td");
    cell.textContent = value;
    cells.push(cell);
  });
  const statusCell = document.createElement("td");
  const status = document.createElement("span");
  status.className = `status${patient.status === "Menunggu" ? " pending" : ""}`;
  status.textContent = patient.status;
  statusCell.append(status);
  cells.push(statusCell);
  row.append(...cells);
  return row;
}

function filteredPatients() {
  const query = searchTerm.toLocaleLowerCase("id-ID");
  return patients.filter((patient) =>
    [patient.name, patient.id, patient.phone, patient.doctor].some((value) => value.toLocaleLowerCase("id-ID").includes(query)),
  );
}

function renderPatientRows() {
  const body = document.querySelector("#patient-rows");
  if (!body) return;
  body.replaceChildren();
  const results = filteredPatients();
  results.forEach((patient) => body.append(patientRow(patient)));
  if (results.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.className = "empty-state";
    cell.colSpan = 6;
    cell.textContent = "Data pasien tidak ditemukan.";
    row.append(cell);
    body.append(row);
  }
}

function statCard(label, value, change, icon, tone = "") {
  return `<article class="stat-card"><div class="stat-top"><span class="stat-label">${label}</span><span class="stat-icon ${tone}">${icon}</span></div><p class="stat-value">${value}</p><div class="stat-change">${change}</div></article>`;
}

function dashboardContent() {
  if (activeView === "new-patient") return patientFormPage();
  if (activeView === "patients") return patientsPage();
  return overviewPage();
}

function overviewPage() {
  const bars = [42, 63, 48, 76, 55, 88, 65, 73, 52, 94, 70, 82];
  const chart = bars.map((height, index) => `<div class="chart-group"><div class="bar-pair"><span class="bar" style="height:${Math.round(height * .57)}%"></span><span class="bar primary" style="height:${height}%"></span></div><span class="chart-label">${["1", "3", "5", "7", "9", "11", "13", "15", "17", "19", "21", "23"][index]}</span></div>`).join("");
  return `
    <div class="page-heading"><div><p class="eyebrow">Jumat, 18 Desember 2026</p><h1>Selamat pagi, Admin 👋</h1><p>Berikut ringkasan aktivitas klinik Anda hari ini.</p></div><div class="heading-actions"><button class="secondary-button" data-action="export">${icons.download} Ekspor laporan</button><button class="primary-button" data-view="new-patient">${icons.add} Pasien baru</button></div></div>
    <section class="stats-grid">
      ${statCard("Total pasien", patients.length + 1240, '<strong>↑ 12,8%</strong> dari bulan lalu', icons.patients)}
      ${statCard("Kunjungan hari ini", "24", '<strong>↑ 8,2%</strong> dari kemarin', icons.calendar, "orange")}
      ${statCard("Menunggu pemeriksaan", "06", '<span class="orange-text">3 pasien dalam antrean</span>', icons.clipboard, "blue")}
      ${statCard("Kepuasan pasien", "98,5%", '<strong>↑ 2,4%</strong> dari bulan lalu', icons.heart, "purple")}
    </section>
    <section class="dashboard-grid">
      <article class="panel"><div class="panel-header"><div><h2>Ringkasan kunjungan</h2><p>Aktivitas pasien selama bulan ini</p></div><select class="period-select" aria-label="Periode"><option>Desember 2026</option><option>November 2026</option></select></div><div class="chart-area" aria-label="Grafik jumlah kunjungan per tanggal">${chart}</div><div class="chart-legend"><span><i class="legend-dot"></i>Kunjungan selesai</span><span><i class="legend-dot light"></i>Jadwal baru</span></div></article>
      <article class="panel"><div class="panel-header"><div><h2>Jadwal hari ini</h2><p>6 janji temu terjadwal</p></div><button class="text-button" data-view="patients">Lihat semua</button></div><div class="appointment-list">
        ${appointment("09.00", "Nadia Putri", "Konsultasi umum · dr. Maya S.", "Selesai")}
        ${appointment("09.30", "Rizky Pratama", "Pemeriksaan rutin · dr. Andi P.", "Menunggu")}
        ${appointment("10.00", "Siti Rahmawati", "Kontrol lanjutan · dr. Maya S.", "Menunggu")}
        ${appointment("10.30", "Budi Santoso", "Konsultasi umum · dr. Andi P.", "Selesai")}
      </div></article>
    </section>
    ${patientTable("Pasien terbaru", "Pasien yang baru terdaftar di klinik", patients.slice(0, 4))}
  `;
}

function appointment(time, name, detail, status) {
  return `<div class="appointment"><span class="appointment-time">${time}</span><div class="appointment-details"><strong>${name}</strong><span>${detail}</span></div><span class="status${status === "Menunggu" ? " pending" : ""}">${status}</span></div>`;
}

function patientTable(title, description, rows) {
  return `<section class="panel table-panel"><div class="panel-header table-heading"><div><h2>${title}</h2><p>${description}</p></div><div class="table-tools"><label class="search-box">${icons.search}<input id="patient-search" type="search" placeholder="Cari pasien..." aria-label="Cari pasien" /></label><button class="secondary-button" data-view="patients">Lihat semua</button></div></div><div class="table-wrap"><table><thead><tr><th>Nama pasien</th><th>ID pasien</th><th>No. telepon</th><th>Tanggal daftar</th><th>Dokter</th><th>Status</th></tr></thead><tbody id="patient-rows"></tbody></table></div></section>`;
}

function patientsPage() {
  return `<div class="page-heading"><div><p class="eyebrow">Manajemen data</p><h1>Data pasien</h1><p>Kelola informasi dan riwayat pendaftaran pasien.</p></div><div class="heading-actions"><button class="primary-button" data-view="new-patient">${icons.add} Tambah pasien</button></div></div>${patientTable("Semua pasien", `${patients.length} pasien terdaftar`, patients)}`;
}

function patientFormPage() {
  return `<div class="page-heading"><div><p class="eyebrow">Manajemen data</p><h1>Tambah pasien baru</h1><p>Lengkapi informasi pasien untuk membuat pendaftaran baru.</p></div></div>
    <form class="panel form-panel" id="patient-form">
      <h2 class="form-section-title"><span>1</span> Informasi pribadi</h2>
      <div class="patient-form-grid">
        <div class="field"><label for="patient-name">Nama lengkap *</label><input id="patient-name" name="name" placeholder="Nama sesuai identitas" required /></div>
        <div class="field"><label for="patient-phone">Nomor telepon *</label><input id="patient-phone" name="phone" type="tel" placeholder="08xx-xxxx-xxxx" required /></div>
        <div class="field"><label for="patient-birth">Tanggal lahir *</label><input id="patient-birth" name="birthDate" type="date" required /></div>
        <div class="field"><label for="patient-gender">Jenis kelamin *</label><select id="patient-gender" name="gender" required><option value="">Pilih jenis kelamin</option><option>Perempuan</option><option>Laki-laki</option></select></div>
        <div class="field span-two"><label for="patient-address">Alamat</label><input id="patient-address" name="address" placeholder="Alamat lengkap pasien" /></div>
      </div>
      <h2 class="form-section-title" style="margin-top:28px"><span>2</span> Informasi kunjungan</h2>
      <div class="patient-form-grid">
        <div class="field"><label for="patient-doctor">Dokter tujuan *</label><select id="patient-doctor" name="doctor" required><option value="">Pilih dokter</option><option>dr. Maya S.</option><option>dr. Andi P.</option><option>dr. Rina K.</option></select></div>
        <div class="field"><label for="patient-visit">Tanggal kunjungan *</label><input id="patient-visit" name="visitDate" type="date" required /></div>
        <div class="field span-two"><label for="patient-notes">Keluhan atau catatan</label><textarea id="patient-notes" name="notes" placeholder="Tuliskan keluhan utama atau informasi tambahan..."></textarea></div>
      </div>
      <div class="form-footer"><button class="secondary-button" type="button" data-view="patients">Batal</button><button class="primary-button" type="submit">${icons.check} Simpan data pasien</button></div>
    </form>`;
}

function renderDashboard() {
  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar" id="sidebar">
        <div class="brand"><span class="brand-mark">${icons.logo}</span>carely</div>
        <p class="nav-caption">Menu utama</p>
        <nav class="side-nav" aria-label="Navigasi utama">
          <button class="nav-link ${activeView === "overview" ? "active" : ""}" data-view="overview">${icons.overview} Ringkasan</button>
          <button class="nav-link ${activeView === "patients" ? "active" : ""}" data-view="patients">${icons.patients} Data pasien <span class="nav-count">${patients.length}</span></button>
          <button class="nav-link ${activeView === "new-patient" ? "active" : ""}" data-view="new-patient">${icons.add} Tambah pasien</button>
        </nav>
        <div class="sidebar-spacer"></div>
        <div class="help-card"><strong>Mode demo</strong><p>Data hanya tersimpan sementara di halaman. Jangan masukkan data pasien sebenarnya.</p></div>
        <div class="profile-row"><span class="avatar">AD</span><div class="profile-meta"><strong>Admin Klinik</strong><span>Administrator</span></div><button class="logout-button" data-action="logout" aria-label="Keluar">${icons.logout}</button></div>
      </aside>
      <section class="main-area">
        <header class="topbar"><div class="topbar-left"><button class="mobile-menu" data-action="menu" aria-label="Buka menu">${icons.menu}</button><div class="breadcrumb">Carely <strong>/ ${activeView === "overview" ? "Ringkasan" : activeView === "patients" ? "Data pasien" : "Tambah pasien"}</strong></div></div><div class="topbar-actions"><button class="icon-button" aria-label="Notifikasi"><span class="notification-dot"></span>${icons.bell}</button><div class="welcome-user"><span class="avatar">AD</span><div><strong>Admin Klinik</strong><span>Administrator</span></div></div></div></header>
        <main class="content">${dashboardContent()}</main>
      </section>
    </div>`;
  bindDashboardEvents();
  if (activeView === "overview" || activeView === "patients") {
    renderPatientRows();
    document.querySelector("#patient-search")?.addEventListener("input", (event) => {
      searchTerm = event.currentTarget.value;
      renderPatientRows();
      const currentSearch = document.querySelector("#patient-search");
      currentSearch?.focus();
      if (currentSearch) currentSearch.setSelectionRange(searchTerm.length, searchTerm.length);
    });
  }
}

function bindDashboardEvents() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      activeView = button.dataset.view;
      searchTerm = "";
      renderDashboard();
    });
  });
  document.querySelector('[data-action="logout"]').addEventListener("click", renderLogin);
  document.querySelector('[data-action="menu"]').addEventListener("click", openMobileMenu);
  document.querySelector('[data-action="export"]')?.addEventListener("click", exportPatients);
  document.querySelector("#patient-form")?.addEventListener("submit", savePatient);
}

function openMobileMenu() {
  const sidebar = document.querySelector("#sidebar");
  const backdrop = document.createElement("div");
  backdrop.className = "sidebar-backdrop";
  backdrop.addEventListener("click", () => {
    sidebar.classList.remove("open");
    backdrop.remove();
  });
  document.body.append(backdrop);
  sidebar.classList.add("open");
  sidebar.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", () => backdrop.remove(), { once: true }));
}

function savePatient(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const nextId = `PSN-2026-${String(842 + patients.length - initialPatients.length).padStart(4, "0")}`;
  const dateValue = data.visitDate ? new Date(`${data.visitDate}T00:00:00`) : new Date();
  patients.unshift({
    name: data.name.trim(),
    id: nextId,
    phone: data.phone.trim(),
    date: dateValue.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }),
    doctor: data.doctor,
    status: "Menunggu",
    gender: data.gender,
    birthDate: data.birthDate,
    address: data.address.trim(),
    notes: data.notes.trim(),
  });
  searchTerm = "";
  activeView = "patients";
  renderDashboard();
  showToast("Data pasien berhasil ditambahkan.");
}

function exportPatients() {
  const rows = [["ID Pasien", "Nama", "Telepon", "Tanggal daftar", "Dokter", "Status"], ...patients.map(({ id, name, phone, date, doctor, status }) => [id, name, phone, date, doctor, status])];
  const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  link.download = "data-pasien-carely.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

let toastTimer;
function showToast(message) {
  document.querySelector(".toast")?.remove();
  clearTimeout(toastTimer);
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.innerHTML = `${icons.check}<span></span>`;
  toast.querySelector("span").textContent = message;
  document.body.append(toast);
  toastTimer = setTimeout(() => toast.remove(), 3200);
}

renderLogin();
