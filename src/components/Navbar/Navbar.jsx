import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header" id="beranda">
      <nav className="navbar section-wrap" aria-label="Navigasi utama">
        <a className="brand" href="#beranda" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32">
              <path d="M16 27V12m0 7c-5.3 0-8-2.8-8-7 5.3 0 8 2.3 8 7Zm0-4c0-5.2 2.7-8 8-8 0 4.7-2.7 8-8 8Z" />
              <path d="M11 27h10" />
            </svg>
          </span>
          <span>Padi<span className="brand-light">Care</span></span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-links${menuOpen ? ' is-open' : ''}`}>
          <a href="#beranda" onClick={closeMenu}>Beranda</a>
          <a href="#analisis" onClick={closeMenu}>Analisis</a>
          <a className="nav-cta" href="#analisis" onClick={closeMenu}>
            Mulai Analisis
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar