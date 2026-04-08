import { useState, useEffect, useRef } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

interface PreviewProps {
  pdfBase64?: string
  isCompiling: boolean
  compileFailed: boolean
}

export default function Preview({ pdfBase64, isCompiling, compileFailed }: PreviewProps) {
  const [numPages, setNumPages] = useState<number>(0)
  const [pdfData, setPdfData] = useState<{ data: Uint8Array } | null>(null)
  const [containerWidth, setContainerWidth] = useState(600)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!pdfBase64) { setPdfData(null); return }
    try {
      const binary = atob(pdfBase64)
      const bytes = new Uint8Array(binary.length)
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
      setPdfData({ data: bytes })
    } catch { setPdfData(null) }
  }, [pdfBase64])

  useEffect(() => {
    if (!containerRef.current) return
    const obs = new ResizeObserver(entries => {
      const w = entries[0]?.contentRect.width
      if (w) setContainerWidth(w - 32)
    })
    obs.observe(containerRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div className="preview-wrapper">
      <div className="preview-label">PDF Preview</div>

      <div className="preview-content" ref={containerRef}>
        {isCompiling && (
          <div className="preview-overlay">
            <div className="spinner-ring" />
            <span>Compiling…</span>
          </div>
        )}

        {!pdfData && !isCompiling && !compileFailed && (
          <div className="preview-placeholder">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <p>Click <strong>Compile</strong> to preview your PDF</p>
            <p className="hint">or enable Auto-compile for live updates</p>
          </div>
        )}

        {!pdfData && !isCompiling && compileFailed && (
          <div className="preview-placeholder error">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p>Compilation failed</p>
            <p className="hint">Check the Logs panel for details</p>
          </div>
        )}

        {pdfData && (
          <div className="pdf-pages">
            <Document
              file={pdfData}
              onLoadSuccess={({ numPages }) => setNumPages(numPages)}
              onLoadError={err => console.error('PDF load error:', err)}
              loading=""
            >
              {Array.from({ length: numPages }, (_, i) => (
                <Page
                  key={i + 1}
                  pageNumber={i + 1}
                  width={containerWidth}
                  renderTextLayer={true}
                  renderAnnotationLayer={true}
                  className="pdf-page"
                />
              ))}
            </Document>
          </div>
        )}
      </div>
    </div>
  )
}
