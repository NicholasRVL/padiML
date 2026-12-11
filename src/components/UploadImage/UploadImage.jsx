import { useRef, useState } from 'react'

function UploadImage({ error, onFileSelect }) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFiles = (files) => {
    if (files && files[0]) onFileSelect(files[0])
  }

  return (
    <div
      className={`upload-dropzone${isDragging ? ' is-dragging' : ''}${error ? ' has-error' : ''}`}
      onDragOver={(event) => {
        event.preventDefault()
        setIsDragging(true)
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(event) => {
        event.preventDefault()
        setIsDragging(false)
        handleFiles(event.dataTransfer.files)
      }}
    >
      <input
        ref={inputRef}
        className="visually-hidden"
        id="rice-image"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        aria-label="Pilih foto daun padi"
        onChange={(event) => {
          handleFiles(event.target.files)
          event.target.value = ''
        }}
      />
      <div className="upload-icon" aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <path d="M24 31V11m0 0-8 8m8-8 8 8" />
          <path d="M11 29v8a3 3 0 0 0 3 3h20a3 3 0 0 0 3-3v-8" />
        </svg>
      </div>
      <h3>Unggah foto daun padi</h3>
      <p>Tarik dan lepas gambar ke sini, atau pilih dari perangkatmu.</p>
      <button
        type="button"
        className="button button-outline"
        onClick={() => inputRef.current?.click()}
      >
        Pilih gambar
      </button>
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  )
}

export default UploadImage