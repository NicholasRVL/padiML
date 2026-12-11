function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span className="hero-badge">
          <span className="badge-dot" />
          SOLUSI CERDAS UNTUK PETANI
        </span>
        <h1>
          Rawat padi,
          <br />
          mulai dari <span>satu foto.</span>
        </h1>
        <p className="hero-description">
          Kenali kondisi tanaman padi dengan lebih mudah. Unggah foto daun dan
          siapkan pemeriksaan kesehatan padi.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#analisis">
            Coba Sekarang
            <span className="button-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="button button-quiet" href="#analisis">
            Lihat area analisis
            <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-proof">
          <span className="proof-icon" aria-hidden="true">✳</span>
          <p>Dirancang untuk mendukung pertanian yang lebih sehat</p>
        </div>
      </div>

      <div className="hero-art" aria-label="Ilustrasi tanaman padi sehat" role="img">
        <div className="art-glow" />
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-card art-card-top">
          <span className="art-status-dot" />
          <span>Perawatan lebih cermat</span>
        </div>
        <svg className="rice-illustration" viewBox="0 0 430 430" aria-hidden="true">
          <defs>
            <linearGradient id="leaf" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#b6d59a" />
              <stop offset="1" stopColor="#4a8a54" />
            </linearGradient>
            <linearGradient id="stem" x1="0" x2="1">
              <stop offset="0" stopColor="#d0df9e" />
              <stop offset="1" stopColor="#759f60" />
            </linearGradient>
          </defs>
          <ellipse cx="216" cy="359" rx="132" ry="25" fill="#b9c9a5" opacity=".24" />
          <path d="M211 345c-7-94-10-169 3-260" fill="none" stroke="url(#stem)" strokeLinecap="round" strokeWidth="8" />
          <path d="M210 304c-37-61-82-78-135-72 38 14 74 40 104 85m36-80c39-59 80-78 133-76-39 17-70 43-97 91m-40 20c-56-34-103-36-150-19 42 3 82 18 123 48" fill="none" stroke="url(#leaf)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="13" />
          <path d="M216 188c-5-53-27-91-69-119 18 41 25 77 17 111m56 2c9-54 35-91 81-113-23 39-34 74-31 108m-57-14c-22-43-54-67-98-77 31 29 49 58 54 89" fill="none" stroke="url(#leaf)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="10" />
          <path d="M209 114c-25-24-34-47-29-69m37 69c29-22 41-44 39-68m-53 53c-30-13-48-32-53-56" fill="none" stroke="#859e61" strokeLinecap="round" strokeWidth="4" />
          <g fill="#e2c47a">
            <ellipse cx="180" cy="55" rx="6" ry="11" transform="rotate(-32 180 55)" />
            <ellipse cx="183" cy="39" rx="6" ry="10" transform="rotate(-22 183 39)" />
            <ellipse cx="190" cy="29" rx="5" ry="9" transform="rotate(-14 190 29)" />
            <ellipse cx="248" cy="52" rx="6" ry="11" transform="rotate(32 248 52)" />
            <ellipse cx="254" cy="37" rx="6" ry="10" transform="rotate(22 254 37)" />
            <ellipse cx="258" cy="27" rx="5" ry="9" transform="rotate(14 258 27)" />
            <ellipse cx="145" cy="66" rx="6" ry="10" transform="rotate(-48 145 66)" />
            <ellipse cx="133" cy="54" rx="5" ry="9" transform="rotate(-48 133 54)" />
          </g>
          <path d="M148 354h134" stroke="#91a87a" strokeLinecap="round" strokeWidth="5" opacity=".65" />
        </svg>
        <div className="art-card art-card-bottom">
          <span className="mini-leaf">✳</span>
          <span><strong>Setiap daun berarti</strong><small>Jaga hasil panenmu</small></span>
        </div>
        <span className="art-sparkle sparkle-one">✳</span>
        <span className="art-sparkle sparkle-two">✦</span>
      </div>
      <div className="hero-bottom-line" />
    </section>
  )
}

export default Hero