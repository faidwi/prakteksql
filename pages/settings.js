import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function Settings() {
  const [username, setUsername] = useState("");
  const [npm, setNpm] = useState("");
  const [company, setCompany] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        setUsername(data.username || "");
        setNpm(data.npm || "");
        setCompany(data.company || "");
      });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaved(false);
    await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, npm, company }),
    });
    setSaved(true);
  }

  return (
    <>
      <Navbar company={company || "PT Karya Bundo"} />
      <div className="page">
        <h1>Atur Nama, ID &amp; Perusahaan</h1>
        <p>
          Nilai ini dipakai sebagai satu-satunya akun demo di tabel{" "}
          <code>demo_users</code>, dan nama perusahaan yang ditampilkan di
          halaman login.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Nama Perusahaan</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <label>Nama Karyawan (Username)</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label>ID Karyawan (Password)</label>
          <input
            type="text"
            value={npm}
            onChange={(e) => setNpm(e.target.value)}
          />

          <button type="submit">Simpan</button>
        </form>

        {saved && <div className="alert-success">Tersimpan.</div>}

        <div className="tabs">
          <Link href="/">&larr; Kembali ke halaman login</Link>
        </div>
      </div>
    </>
  );
}
