import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";

const MENU_ITEMS = [
  { icon: "⌂", label: "Dashboard", active: true },
  { icon: "👥", label: "Data Karyawan" },
  { icon: "💰", label: "Slip Gaji" },
  { icon: "📅", label: "Pengajuan Cuti" },
  { icon: "📄", label: "Dokumen Internal" },
  { icon: "⚙", label: "Pengaturan" },
];

export default function Dashboard() {
  const router = useRouter();
  const [company, setCompany] = useState("PT Karya Bundo");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => setCompany(data.company || "PT Karya Bundo"));
  }, []);

  if (!router.isReady) return null;

  const { user = "Pengguna" } = router.query;

  return (
    <>
      <Navbar company={company} />
      <div className="dash-shell">
        <aside className="sidebar">
          <div className="sidebar-user">
            <div className="sidebar-avatar">
              {String(user).charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="sidebar-user-name">{user}</div>
              <div className="sidebar-user-role">Karyawan</div>
            </div>
          </div>
          <nav className="sidebar-menu">
            {MENU_ITEMS.map((item) => (
              <div
                key={item.label}
                className={`sidebar-item ${item.active ? "active" : ""}`}
              >
                <span className="sidebar-icon">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </nav>
          <Link href="/" className="sidebar-logout">
            &larr; Logout
          </Link>
        </aside>

        <main className="dash-main">
          <h1 className="dash-title">Selamat datang, {user}</h1>
          <p className="subtitle-plain">
            Ringkasan aktivitas Anda hari ini di {company}.
          </p>

          <div className="stat-grid">
            <div className="stat-card">
              <div className="stat-label">Sisa Cuti</div>
              <div className="stat-value">12 Hari</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Slip Gaji Terbaru</div>
              <div className="stat-value">Nov 2026</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Status Kepegawaian</div>
              <div className="stat-value">Aktif</div>
            </div>
          </div>

          <div className="dashboard-card">
            <h3>Pengumuman Terbaru</h3>
            <ul className="dashboard-list">
              <li>Jadwal libur akhir tahun sudah terbit, cek menu Dokumen Internal.</li>
              <li>Pengajuan cuti bulan Desember ditutup tanggal 20.</li>
              <li>Slip gaji bulan ini sudah bisa diunduh.</li>
            </ul>
          </div>
        </main>
      </div>

      <p className="note dash-note">
        Halaman ini hanya simulasi untuk demo Tugas 3 (SQL Injection). Tidak
        ada data perusahaan sungguhan di sini.
      </p>
    </>
  );
}
