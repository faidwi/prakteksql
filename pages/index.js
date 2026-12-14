import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function Home() {
  const router = useRouter();
  const [mode, setMode] = useState("rentan");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [company, setCompany] = useState("PT Karya Bundo");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => setCompany(data.company || "PT Karya Bundo"));
  }, []);

  useEffect(() => {
    if (!router.isReady) return;
    if (router.query.mode === "aman" || router.query.mode === "rentan") {
      setMode(router.query.mode);
    }
  }, [router.isReady, router.query.mode]);

  function handleSwitchMode(targetMode) {
    setMode(targetMode);
    setResult(null);
  }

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

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        window.alert(
          `Server error (${res.status}). Login tidak bisa diproses.\n${text.slice(
            0,
            300
          )}`
        );
        setResult({ sql: null, error: `HTTP ${res.status}` });
        return;
      }

      const data = await res.json();
      setResult(data);

      if (data.success) {
        window.alert(`Login berhasil. Selamat datang, ${data.user}!`);
      } else if (data.reason === "wrong_password") {
        window.alert("Password salah.");
      } else {
        window.alert("Username tidak ditemukan.");
      }
    } catch (err) {
      window.alert(`Terjadi kesalahan: ${err.message}`);
      setResult({ sql: null, error: err.message });
    } finally {
      setLoading(false);
    }
  }

  const isSafe = mode === "aman";

  return (
    <>
      <Navbar company={company} />
      <div className="hero">
        <div className="login-shell">
          <div className="login-panel-brand">
            <h2>{company}</h2>
            <p>
              Sistem Informasi Internal Perusahaan. Akses data karyawan, slip
              gaji, dan pengajuan cuti dalam satu portal.
            </p>
            <ul className="brand-points">
              <li>Akses cepat &amp; terpusat</li>
              <li>Data karyawan real-time</li>
              <li>Layanan 24/7</li>
            </ul>
          </div>

          <div className="login-panel-form">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px",
                gap: "8px",
              }}
            >
              <h2 className="form-title" style={{ margin: 0 }}>
                Login
              </h2>

              <div
                style={{
                  display: "flex",
                  background: "#f1f5f9",
                  padding: "3px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                }}
              >
                <button
                  type="button"
                  onClick={() => handleSwitchMode("rentan")}
                  style={{
                    padding: "5px 10px",
                    fontSize: "12px",
                    fontWeight: "600",
                    borderRadius: "4px",
                    border: "none",
                    cursor: "pointer",
                    margin: 0,
                    width: "auto",
                    background: !isSafe ? "#dc2626" : "transparent",
                    color: !isSafe ? "#ffffff" : "#475569",
                  }}
                >
                  Mode Rentan
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchMode("aman")}
                  style={{
                    padding: "5px 10px",
                    fontSize: "12px",
                    fontWeight: "600",
                    borderRadius: "4px",
                    border: "none",
                    cursor: "pointer",
                    margin: 0,
                    width: "auto",
                    background: isSafe ? "#16a34a" : "transparent",
                    color: isSafe ? "#ffffff" : "#475569",
                  }}
                >
                  Mode Aman
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Nama Karyawan</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <label>ID Karyawan / Password</label>
              <div style={{ position: "relative", width: "100%" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingRight: "42px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword
                      ? "Sembunyikan password"
                      : "Tampilkan password"
                  }
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    color: "#173256",
                    cursor: "pointer",
                    padding: "4px",
                    width: "auto",
                    margin: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {showPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>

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
                  {result.params
                    ? `\nParameter: ${JSON.stringify(result.params)}`
                    : ""}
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
              <Link href="/settings">Atur Nama, ID &amp; Perusahaan</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
