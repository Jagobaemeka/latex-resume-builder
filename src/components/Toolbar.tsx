import { useState, useRef, useEffect } from 'react'
import type { Template } from '../templates'
import type { DocMode } from '../App'

interface ToolbarProps {
  docMode: DocMode
  onDocModeChange: (mode: DocMode) => void
  isCompiling: boolean
  autoCompile: boolean
  onAutoCompileChange: (v: boolean) => void
  onCompile: () => void
  onDownloadPdf: () => void
  onDownloadTex: () => void
  onDownloadZip: () => void
  onCopySource: () => void
  onShareUrl: () => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  canDownloadPdf: boolean
  templates: Template[]
  selectedTemplate: string
  onTemplateChange: (id: string) => void
  compileStatus: 'idle' | 'compiling' | 'success' | 'error'
}

export default function Toolbar({
  docMode, onDocModeChange,
  isCompiling, autoCompile, onAutoCompileChange,
  onCompile, onDownloadPdf, onDownloadTex, onDownloadZip,
  onCopySource, onShareUrl,
  theme, onToggleTheme,
  canDownloadPdf, templates, selectedTemplate, onTemplateChange,
  compileStatus,
}: ToolbarProps) {
  const [shareOpen, setShareOpen] = useState(false)
  const [copied, setCopied] = useState<'source' | 'url' | null>(null)
  const shareRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!shareOpen) return
    const handler = (e: MouseEvent) => {
      if (shareRef.current && !shareRef.current.contains(e.target as Node))
        setShareOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [shareOpen])

  const handleCopy = (type: 'source' | 'url') => {
    if (type === 'source') onCopySource()
    else onShareUrl()
    setCopied(type)
    setTimeout(() => setCopied(null), 1800)
    setShareOpen(false)
  }
  return (
    <header className="toolbar">
      {/* Left: logo + mode tabs + template picker */}
      <div className="toolbar-section toolbar-left">
        <div className="logo">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
          <span className="logo-text">LaTeX Resume Builder</span>
        </div>

        <button
          className="theme-btn"
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </button>

        <div className="divider" />

        {/* Document type tabs */}
        <div className="doc-tabs">
          <button
            className={`doc-tab ${docMode === 'resume' ? 'active' : ''}`}
            onClick={() => onDocModeChange('resume')}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            Resume
          </button>
          <button
            className={`doc-tab ${docMode === 'cover-letter' ? 'active' : ''}`}
            onClick={() => onDocModeChange('cover-letter')}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            Cover Letter
          </button>
        </div>

        <div className="divider" />

        <div className="template-picker">
          <label htmlFor="template-select" className="picker-label">Template</label>
          <select
            id="template-select"
            className="template-select"
            value={selectedTemplate}
            onChange={e => onTemplateChange(e.target.value)}
          >
            {templates.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Center: compile controls */}
      <div className="toolbar-section toolbar-center">
        <label className="toggle-label">
          <span className="toggle-track">
            <input
              type="checkbox"
              className="toggle-input"
              checked={autoCompile}
              onChange={e => onAutoCompileChange(e.target.checked)}
            />
            <span className="toggle-thumb" />
          </span>
          <span>Auto-compile</span>
        </label>

        <button
          className={`compile-btn ${compileStatus}`}
          onClick={onCompile}
          disabled={isCompiling}
          title="Compile LaTeX (Ctrl+Enter)"
        >
          {isCompiling ? (
            <>
              <span className="spin-icon">⟳</span>
              Compiling…
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Compile
            </>
          )}
        </button>
      </div>

      {/* Right: share + download options */}
      <div className="toolbar-section toolbar-right">
        {/* Share button */}
        <div className="share-wrap" ref={shareRef}>
          <button
            className={`share-btn ${copied ? 'copied' : ''}`}
            onClick={() => setShareOpen(v => !v)}
            title="Share or copy source"
          >
            {copied ? (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
                </svg>
                Share
              </>
            )}
          </button>
          {shareOpen && (
            <div className="share-dropdown">
              <button className="share-item" onClick={() => handleCopy('source')}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                Copy .tex source
              </button>
              <button className="share-item" onClick={() => handleCopy('url')}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                </svg>
                Copy share link
              </button>
            </div>
          )}
        </div>

        <div className="divider" />
        <span className="download-label">Download</span>
        <div className="download-group">
          <button
            className="dl-btn pdf"
            onClick={onDownloadPdf}
            disabled={!canDownloadPdf}
            title="Download compiled PDF"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            PDF
          </button>
          <button
            className="dl-btn tex"
            onClick={onDownloadTex}
            title="Download LaTeX source (.tex)"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            .tex
          </button>
          <button
            className="dl-btn zip"
            onClick={onDownloadZip}
            title="Download ZIP archive (source + PDF + log)"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            .zip
          </button>
        </div>
      </div>
    </header>
  )
}
