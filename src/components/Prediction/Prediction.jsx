function formatValue(value) {
  if (typeof value === 'string') return value
  return JSON.stringify(value, null, 2)
}

function getResultRows(result) {
  if (Array.isArray(result)) {
    return result.map((value, index) => [String(index), value])
  }
  if (result !== null && typeof result === 'object') {
    return Object.entries(result)
  }
  return [['', result]]
}

function Prediction({ hasImage, isAnalyzing, result, hasResult, error, onAnalyze }) {
  const status = isAnalyzing
    ? 'Mengirim gambar'
    : error
      ? 'Permintaan gagal'
      : hasResult
        ? 'Analisis selesai'
        : 'Menunggu gambar'

  return (
    <aside className="prediction-card" aria-live="polite">
      <div className="prediction-card-top">
        <span className="prediction-icon" aria-hidden="true">
          <svg viewBox="0 0 28 28">
            <path d="M14 23V12m0 6c-4.5 0-6.8-2.3-6.8-5.9 4.5 0 6.8 2 6.8 5.9Zm0-3.5c0-4.4 2.3-6.8 6.8-6.8 0 4-2.3 6.8-6.8 6.8Z" />
            <path d="M10 23h8" />
          </svg>
        </span>
        <span className="model-status"><i /> {status}</span>
      </div>
      <h3>{hasResult ? 'Hasil pemeriksaan' : 'Pemeriksaan daun padi'}</h3>
      <p className="prediction-description">
        Hasil ditampilkan langsung dari endpoint prediksi. Unggah foto daun
        padi dan jalankan pemeriksaan untuk melihat data yang dikembalikan API.
      </p>
      <div className="prediction-divider" />
      {hasResult && (
        <div className="prediction-results">
          <table>
            <thead>
              <tr><th>Key dari API</th><th>Nilai</th></tr>
            </thead>
            <tbody>
              {getResultRows(result).map(([key, value], index) => (
                <tr key={`${key}-${index}`}>
                  <th scope="row">{key}</th>
                  <td><pre>{formatValue(value)}</pre></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {error && (
        <div className="prediction-error" role="alert">
          <strong>
            {error.status
              ? `Endpoint mengembalikan HTTP ${error.status}.`
              : 'Tidak dapat menghubungi endpoint.'}
          </strong>
          {error.data !== null && error.data !== undefined && (
            <pre>{formatValue(error.data)}</pre>
          )}
          {error.message && <pre>{error.message}</pre>}
        </div>
      )}
      {!hasResult && !error && (
        <div className="prediction-checklist">
          <div><span className="checkmark">✓</span> Format JPG, PNG, atau WEBP</div>
          <div><span className="checkmark">✓</span> Maksimal ukuran 10 MB</div>
        </div>
      )}
      <button
        type="button"
        className="button button-primary analyze-button"
        disabled={!hasImage || isAnalyzing}
        onClick={onAnalyze}
      >
        {isAnalyzing ? 'Memeriksa gambar…' : 'Analisis daun'}
        <span aria-hidden="true">→</span>
      </button>
      <p className="analysis-message" role="status">
        {isAnalyzing
          ? 'Gambar sedang dikirim ke layanan prediksi.'
          : hasResult
            ? 'Respons API ditampilkan sesuai data yang diterima.'
            : error
              ? 'Periksa respons endpoint di atas, lalu coba lagi jika diperlukan.'
              : 'Pilih foto untuk mengaktifkan pemeriksaan.'}
      </p>
    </aside>
  )
}

export default Prediction