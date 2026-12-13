import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function Home() {
  const router = useRouter();
  const [mode, setMode] = useState("rentan");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [company, setCompany] = useState("PT Karya Bundo");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => setCompany(data.company || "PT Karya Bundo"));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, username, password }),
      });
      const data = await res.json();
      setResult(data);
    } finally {
      setLoading(false);
    }
  }

  const isSafe = mode === "aman";

  return (
    <div className="page">
      {isSafe ? (
        <span className="badge badge-safe">VERSI AMAN - DEMO TUGAS 3</span>
      ) : (
        <span className="badge badge-danger">VERSI RENTAN - DEMO TUGAS 3</span>
      )}

      <h1 className="company-name">{company}</h1>
      <p className="subtitle">
        Portal Internal Perusahaan &mdash; Silakan login untuk mengakses
        sistem.
      </p>

      <h2 className="form-title">
        {isSafe
          ? "Login (Dengan Proteksi SQL Injection)"
          : "Login (Tanpa Proteksi SQL Injection)"}
      </h2>

      <form onSubmit={handleSubmit}>
        <label>Nama Karyawan</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>ID Karyawan / Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Memproses..." : "Login"}
        </button>
      </form>

      {result && (
        <>
          <div className={`result-box ${isSafe ? "safe" : ""}`}>
            Query yang dijalankan:
            {"\n"}
            {result.sql}
            {result.params ? `\nParameter: ${JSON.stringify(result.params)}` : ""}
            {result.error ? `\n\nSQL Error: ${result.error}` : ""}
          </div>

          {result.success ? (
            <div className="alert-success">
              LOGIN BERHASIL sebagai: <strong>{result.user}</strong>
              <div>
                <button
                  type="button"
                  className="go-dashboard"
                  onClick={() =>
                    router.push(
                      `/dashboard?user=${encodeURIComponent(
                        result.user
                      )}&mode=${mode}`
                    )
                  }
                >
                  Masuk ke Dashboard &rarr;
                </button>
              </div>
            </div>
          ) : (
            <div className="alert-fail">Login gagal / ditolak.</div>
          )}
        </>
      )}

      <div className="tabs">
        <button
          type="button"
          className={mode === "rentan" ? "active" : "secondary"}
          onClick={() => {
            setMode("rentan");
            setResult(null);
          }}
        >
          Mode Rentan
        </button>
        <button
          type="button"
          className={mode === "aman" ? "active safe" : "secondary"}
          onClick={() => {
            setMode("aman");
            setResult(null);
          }}
        >
          Mode Aman
        </button>
        <Link href="/settings">Atur Nama, ID &amp; Perusahaan</Link>
      </div>

      <p className="note">
        Demo untuk Tugas 3 (SQL Injection). Perusahaan dan data pada halaman
        ini fiktif, dibuat hanya untuk keperluan praktik.
      </p>
    </div>
  );
}
