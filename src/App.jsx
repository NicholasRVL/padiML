import { useEffect, useState } from 'react'
import Hero from './components/Hero/Hero.jsx'
import ImagePreview from './components/ImageSection/ImagePreview.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Prediction from './components/Prediction/Prediction.jsx'
import UploadImage from './components/UploadImage/UploadImage.jsx'
import './App.css'

const MAX_FILE_SIZE = 10 * 1024 * 1024

function App() {
  const [file, setFile] = useState(null)
  const [imageUrl, setImageUrl] = useState('')
  const [error, setError] = useState('')
  const [analysisMessage, setAnalysisMessage] = useState('')

  useEffect(() => {
    if (!file) {
      setImageUrl('')
      return undefined
    }

    const url = URL.createObjectURL(file)
    setImageUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const handleFileSelect = (selectedFile) => {
    setError('')
    setAnalysisMessage('')

    if (!selectedFile) return
    if (!selectedFile.type.startsWith('image/')) {
      setError('File yang dipilih bukan gambar. Gunakan format JPG, PNG, atau WEBP.')
      return
    }
    if (selectedFile.size > MAX_FILE_SIZE) {
      setError('Ukuran gambar terlalu besar. Maksimal ukuran file adalah 10 MB.')
      return
    }

    setFile(selectedFile)
  }

  const handleRemoveImage = () => {
    setFile(null)
    setError('')
    setAnalysisMessage('')
  }

  const handleAnalyze = () => {
    if (!file) return
    setAnalysisMessage(
      'Gambar siap diproses. Sambungkan endpoint model prediksi untuk mendapatkan hasil diagnosis.',
    )
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="dashboard-main section-wrap">
        <Hero />

        <section className="workspace" id="analisis">
          <div className="section-heading">
            <div>
              <span className="eyebrow">MULAI DARI SINI</span>
              <h2>Analisis kesehatan tanaman</h2>
              <p>Unggah foto daun padi untuk menyiapkan pemeriksaan.</p>
            </div>
            <span className="privacy-note">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 2.5 16 5v4.7c0 3.7-2.5 6.2-6 7.8-3.5-1.6-6-4.1-6-7.8V5l6-2.5Z" />
                <path d="m7.5 9.8 1.7 1.7 3.5-3.7" />
              </svg>
              Foto hanya diproses di sesi ini
            </span>
          </div>

          <div className="analysis-grid">
            <div className="upload-column">
              {file ? (
                <ImagePreview
                  fileName={file.name}
                  imageUrl={imageUrl}
                  onRemove={handleRemoveImage}
                />
              ) : (
                <UploadImage
                  error={error}
                  onFileSelect={handleFileSelect}
                />
              )}
              {error && file && <p className="form-error" role="alert">{error}</p>}
              <div className="upload-hint">
                <span>Format JPG, PNG, WEBP</span>
                <span>Maks. 10 MB</span>
              </div>
            </div>

            <Prediction
              hasImage={Boolean(file)}
              message={analysisMessage}
              onAnalyze={handleAnalyze}
            />
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
