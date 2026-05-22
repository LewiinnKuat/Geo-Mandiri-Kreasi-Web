import React, { useState } from 'react';
import logoGeo from "../assets/geomandiri.png";
import { Link } from 'react-router-dom';

function Navbar() {
  // State untuk mengontrol buka/tutup menu di handphone
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="logo-container">
        <Link className="navbar-logo" to="/">
          <img src={logoGeo} alt="Geo Mandiri Kreasi Logo" className="logo-img" />
        </Link>
        <div className="logo-text-wrapper">
          <span className="brand-name">Geo Mandiri Kreasi</span>
          <div className="tagline">
            <span>We serve you better in safety</span>
          </div>
        </div>
      </div>

      {/* Tombol togller untuk hp- Otomatis muncul hanya di layar Handphone */}
      <div className={`hamburger-menu ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      {/* Menu Navigasi */}
      <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
        <li><Link to="/k3" onClick={() => setIsMenuOpen(false)}>K3 Umum Indonesia</Link></li>
        <li><Link to="/program" onClick={() => setIsMenuOpen(false)}>Program Training</Link></li>
        <li><Link to="/jadwal" onClick={() => setIsMenuOpen(false)}>Jadwal Training</Link></li>
        <li><Link to="/pendaftaran" onClick={() => setIsMenuOpen(false)} className="nav-cta">Daftar Sekarang</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;