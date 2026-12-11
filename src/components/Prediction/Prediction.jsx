function Prediction({ hasImage, message, onAnalyze }) {
  return (
    <aside className="prediction-card" aria-live="polite">
      <div className="prediction-card-top">
        <span className="prediction-icon" aria-hidden="true">
          <svg viewBox="0 0 28 28">
            <path d="M14 23V12m0 6c-4.5 0-6.8-2.3-6.8-5.9 4.5 0 6.8 2 6.8 5.9Zm0-3.5c0-4.4 2.3-6.8 6.8-6.8 0 4-2.3 6.8-6.8 6.8Z" />
            <path d="M10 23h8" />
          </svg>
        </span>
        <span className="model-status"><i /> Model belum terhubung</span>
      </div>
      <h3>Siap untuk memulai?</h3>
      <p className="prediction-description">
        Unggah foto daun terlebih dahulu. Pemeriksaan otomatis akan tersedia
        setelah layanan model prediksi terhubung.
      </p>
      <div className="prediction-divider" />
      <div className="prediction-checklist">
        <div><span className="checkmark">✓</span> Gambar terlihat jelas</div>
        <div><span className="checkmark">✓</span> Fokus pada satu daun</div>
        <div><span className="checkmark">✓</span> Pencahayaan cukup</div>
      </div>
      <button
        type="button"
        className="button button-primary analyze-button"
        disabled={!hasImage}
        onClick={onAnalyze}
      >
        Siapkan analisis
        <span aria-hidden="true">↗</span>
      </button>
      <p className="analysis-message" role="status">
        {message || 'Belum ada gambar yang dipilih.'}
      </p>
    </aside>
  )
}

export default Prediction