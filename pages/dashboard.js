import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const router = useRouter();
  const [company, setCompany] = useState("PT Karya Bundo");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => setCompany(data.company || "PT Karya Bundo"));
  }, []);

  // Not ready yet (first render before query params are parsed)
  if (!router.isReady) return null;

  const { user = "Pengguna", mode = "rentan" } = router.query;
  const isSafe = mode === "aman";

  return (
    <div className="page">
      {isSafe ? (
        <span className="badge badge-safe">VERSI AMAN - DEMO TUGAS 3</span>
      ) : (
        <span className="badge badge-danger">VERSI RENTAN - DEMO TUGAS 3</span>
      )}

      <h1 className="company-name">{company}</h1>
      <p className="subtitle">Dashboard Internal Karyawan</p>

      <div className="dashboard-card">
        <p>
          Selamat datang, <strong>{user}</strong>.
        </p>
        <p>Anda berhasil masuk ke sistem internal perusahaan.</p>

        <ul className="dashboard-list">
          <li>Data Karyawan</li>
          <li>Slip Gaji</li>
          <li>Pengajuan Cuti</li>
          <li>Dokumen Internal</li>
        </ul>
      </div>

      <div className="tabs">
        <Link href="/">&larr; Logout / Kembali ke Login</Link>
      </div>

      <p className="note">
        Halaman ini hanya simulasi untuk demo Tugas 3 (SQL Injection). Tidak
        ada data perusahaan sungguhan di sini.
      </p>
    </div>
  );
}
