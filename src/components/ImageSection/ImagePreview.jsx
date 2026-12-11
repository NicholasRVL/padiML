function ImagePreview({ fileName, imageUrl, onRemove }) {
  return (
    <div className="image-preview-card">
      <div className="preview-heading">
        <div>
          <span className="eyebrow">PRATINJAU GAMBAR</span>
          <h3>Foto siap diperiksa</h3>
        </div>
        <button
          type="button"
          className="icon-button remove-button"
          onClick={onRemove}
          aria-label="Hapus gambar"
          title="Hapus gambar"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 6h12m-10 0 .7 10h6.6L14 6m-6-2h4m-3 5v4m2-4v4" />
          </svg>
        </button>
      </div>
      <div className="preview-image-wrap">
        <img src={imageUrl} alt={`Pratinjau ${fileName}`} />
        <span className="preview-ready"><i /> Gambar terunggah</span>
      </div>
      <div className="file-details">
        <span className="file-type-icon">IMG</span>
        <span className="file-name" title={fileName}>{fileName}</span>
        <span className="file-check" aria-label="Berhasil">✓</span>
      </div>
    </div>
  )
}

export default ImagePreview