function Navbar() {
  return (
    <header className="site-header" id="beranda">
      <div className="navbar section-wrap">
        <a className="brand" href="#beranda">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32">
              <path d="M16 27V12m0 7c-5.3 0-8-2.8-8-7 5.3 0 8 2.3 8 7Zm0-4c0-5.2 2.7-8 8-8 0 4.7-2.7 8-8 8Z" />
              <path d="M11 27h10" />
            </svg>
          </span>
          <span>Padi<span className="brand-light">Care</span></span>
        </a>
      </div>
    </header>
  )
}

export default Navbar