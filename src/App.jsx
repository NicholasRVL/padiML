import { useRef, useState } from 'react'
import Hero from './components/Hero/Hero.jsx'
import ImagePreview from './components/ImageSection/ImagePreview.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Prediction from './components/Prediction/Prediction.jsx'
import UploadImage from './components/UploadImage/UploadImage.jsx'
import './App.css'

const MAX_FILE_SIZE = 10 * 1024 * 1024
const ACCEPTED_IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp'])
const PREDICT_ENDPOINT = 'https://padi-api-beta.vercel.app/predict'

function App() {
  const [file, setFile] = useState(null)
  const [imageUrl, setImageUrl] = useState('')
  const [error, setError] = useState('')
  const [prediction, setPrediction] = useState(null)
  const [hasPrediction, setHasPrediction] = useState(false)
  const [analysisError, setAnalysisError] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const requestController = useRef(null)

  const handleFileSelect = (selectedFile) => {
    setError('')
    setPrediction(null)
    setHasPrediction(false)
    setAnalysisError(null)

    if (!selectedFile) return
    const extension = selectedFile.name.slice(selectedFile.name.lastIndexOf('.')).toLowerCase()
    if (!ACCEPTED_IMAGE_EXTENSIONS.has(extension)) {
      setError('Format file tidak didukung. Gunakan JPG, JPEG, PNG, atau WEBP.')
      return
    }
    if (selectedFile.size > MAX_FILE_SIZE) {
      setError('Ukuran gambar terlalu besar. Maksimal ukuran file adalah 10 MB.')
      return
    }

    if (imageUrl) URL.revokeObjectURL(imageUrl)
    requestController.current?.abort()
    requestController.current = null
    setIsAnalyzing(false)
    setImageUrl(URL.createObjectURL(selectedFile))
    setFile(selectedFile)
  }

  const handleRemoveImage = () => {
    requestController.current?.abort()
    requestController.current = null
    setIsAnalyzing(false)
    if (imageUrl) URL.revokeObjectURL(imageUrl)
    setImageUrl('')
    setFile(null)
    setError('')
    setPrediction(null)
    setHasPrediction(false)
    setAnalysisError(null)
  }

  const handleAnalyze = async () => {
    if (!file) return
    const controller = new AbortController()
    requestController.current?.abort()
    requestController.current = controller
    setIsAnalyzing(true)
    setPrediction(null)
    setHasPrediction(false)
    setAnalysisError(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch(PREDICT_ENDPOINT, {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      })
      const responseText = await response.text()
      let responseData = null

      if (responseText) {
        try {
          responseData = JSON.parse(responseText)
        } catch {
          responseData = responseText
        }
      }

      if (!response.ok) {
        setAnalysisError({
          status: response.status,
          data: responseData,
        })
        return
      }

      setPrediction(responseData)
      setHasPrediction(true)
    } catch (requestError) {
      if (requestError.name !== 'AbortError') {
        setAnalysisError({ message: requestError.message })
      }
    } finally {
      if (requestController.current === controller) {
        requestController.current = null
        setIsAnalyzing(false)
      }
    }
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="dashboard-main section-wrap">
        <Hero />

        <section className="workspace" id="analisis">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Pemeriksaan</span>
              <h2>Kirim foto daun padi</h2>
              <p>Pilih gambar untuk meminta hasil dari layanan prediksi.</p>
            </div>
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
              isAnalyzing={isAnalyzing}
              result={prediction}
              hasResult={hasPrediction}
              error={analysisError}
              onAnalyze={handleAnalyze}
            />
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
