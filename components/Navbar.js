export default function Navbar({ company }) {
  const initial = (company || "P").trim().charAt(0).toUpperCase();
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="navbar-logo">{initial}</span>
          <span className="navbar-company">{company}</span>
        </div>
        <nav className="navbar-links">
          <span>Beranda</span>
          <span>Profil</span>
          <span>Kontak</span>
        </nav>
      </div>
    </header>
  );
}
