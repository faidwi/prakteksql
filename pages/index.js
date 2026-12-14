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

  // Mode is picked via a URL query (?mode=aman), not a visible toggle,
  // so the page reads like a normal company login screen.
  useEffect(() => {
    if (!router.isReady) return;
    setMode(router.query.mode === "aman" ? "aman" : "rentan");
  }, [router.isReady, router.query.mode]);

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

      // Server bisa saja crash (mis. file wasm tidak ketemu di server) dan
      // mengirim halaman error HTML, bukan JSON. Cek status + tangkap
      // kegagalan parse supaya tetap ada pemberitahuan, bukan diam saja.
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

      // Native browser popup, like a real site's login feedback.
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
            <h2 className="form-title">Login</h2>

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
                  style={{ paddingRight: "56px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    color: "#173256",
                    fontWeight: "600",
                    fontSize: "12px",
                    cursor: "pointer",
                    padding: "4px",
                    width: "auto",
                    margin: 0,
                  }}
                >
                  {showPassword ? "Hide" : "Show"}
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
