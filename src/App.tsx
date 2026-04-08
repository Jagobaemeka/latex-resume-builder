import { useState, useEffect, useRef, useCallback } from 'react'
import { Allotment } from 'allotment'
import 'allotment/dist/style.css'
import Editor from './components/Editor'
import Preview from './components/Preview'
import Toolbar from './components/Toolbar'
import { resumeTemplates, coverLetterTemplates } from './templates'
import './App.css'

export interface CompileError {
  message: string
  line?: number
  type: 'error' | 'warning'
}

export interface CompileResult {
  success: boolean
  pdfBase64?: string
  log: string
  errors: CompileError[]
}

export type DocMode = 'resume' | 'cover-letter'

function parseLatexLog(log: string): CompileError[] {
  const result: CompileError[] = []
  const lines = log.split('\n')
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (line.startsWith('!')) {
      const message = line.slice(2).trim()
      let lineNum: number | undefined
      for (let j = i + 1; j < Math.min(i + 8, lines.length); j++) {
        const m = lines[j].match(/^l\.(\d+)/)
        if (m) { lineNum = parseInt(m[1]); break }
      }
      if (message) result.push({ message, line: lineNum, type: 'error' })
    } else if (/\bWarning\b/.test(line)) {
      const m = line.match(/Warning:\s*(.+)/)
      if (m) result.push({ message: m[1].trim(), type: 'warning' })
    }
  }
  return result
}

type CompileStatus = 'idle' | 'compiling' | 'success' | 'error'

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    (localStorage.getItem('theme') as 'dark' | 'light') ?? 'dark'
  )

  const toggleTheme = useCallback(() => {
    setTheme(t => {
      const next = t === 'dark' ? 'light' : 'dark'
      localStorage.setItem('theme', next)
      return next
    })
  }, [])

  const [docMode, setDocMode] = useState<DocMode>('resume')

  // Separate source & template per mode
  const [resumeSource, setResumeSource] = useState(resumeTemplates[0].content)
  const [coverSource, setCoverSource] = useState(coverLetterTemplates[0].content)
  const [selectedResumeTemplate, setSelectedResumeTemplate] = useState(resumeTemplates[0].id)
  const [selectedCoverTemplate, setSelectedCoverTemplate] = useState(coverLetterTemplates[0].id)

  const source = docMode === 'resume' ? resumeSource : coverSource
  const setSource = docMode === 'resume' ? setResumeSource : setCoverSource
  const templates = docMode === 'resume' ? resumeTemplates : coverLetterTemplates
  const selectedTemplate = docMode === 'resume' ? selectedResumeTemplate : selectedCoverTemplate
  const setSelectedTemplate = docMode === 'resume' ? setSelectedResumeTemplate : setSelectedCoverTemplate

  const [compileResult, setCompileResult] = useState<CompileResult | null>(null)
  const [compileStatus, setCompileStatus] = useState<CompileStatus>('idle')
  const [autoCompile, setAutoCompile] = useState(true)
  const [showLog, setShowLog] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const logEndRef = useRef<HTMLDivElement>(null)

  const compile = useCallback(async (src: string) => {
    setCompileStatus('compiling')
    try {
      const res = await fetch('/api/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source: src }),
      })
      const data: { success: boolean; pdf?: string; log?: string } = await res.json()
      const errors = parseLatexLog(data.log ?? '')
      setCompileResult({
        success: data.success,
        pdfBase64: data.pdf,
        log: data.log ?? '',
        errors,
      })
      setCompileStatus(data.success ? 'success' : 'error')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error'
      setCompileResult({
        success: false,
        log: `Connection error: ${msg}\n\nMake sure the server is running (npm run dev).`,
        errors: [{ message: 'Could not reach the compilation server', type: 'error' }],
      })
      setCompileStatus('error')
    }
  }, [])

  const handleSourceChange = useCallback((value: string) => {
    setSource(value)
    if (autoCompile) {
      if (debounceRef.current) clearTimeout(debounceRef.current)
      debounceRef.current = setTimeout(() => compile(value), 1800)
    }
  }, [autoCompile, compile, setSource])

  const handleCompile = useCallback(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    compile(source)
  }, [compile, source])

  const handleTemplateChange = useCallback((templateId: string) => {
    const tpl = templates.find(t => t.id === templateId)
    if (!tpl) return
    setSelectedTemplate(templateId)
    setSource(tpl.content)
    if (autoCompile) compile(tpl.content)
  }, [autoCompile, compile, templates, setSelectedTemplate, setSource])

  const handleModeChange = useCallback((mode: DocMode) => {
    setDocMode(mode)
    setCompileResult(null)
    setCompileStatus('idle')
    // Auto-compile the new mode's source
    const src = mode === 'resume' ? resumeSource : coverSource
    if (autoCompile) {
      if (debounceRef.current) clearTimeout(debounceRef.current)
      debounceRef.current = setTimeout(() => compile(src), 300)
    }
  }, [autoCompile, compile, resumeSource, coverSource])

  // Keyboard shortcut: Ctrl+Enter / Cmd+Enter
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault()
        handleCompile()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handleCompile])

  const handleCopySource = useCallback(() => {
    navigator.clipboard.writeText(source).catch(() => {})
  }, [source])

  const handleShareUrl = useCallback(() => {
    try {
      const encoded = btoa(unescape(encodeURIComponent(source)))
      const url = `${window.location.origin}${window.location.pathname}#share=${encoded}`
      navigator.clipboard.writeText(url).catch(() => {})
    } catch { /* ignore */ }
  }, [source])

  // Restore shared source from URL hash on mount
  useEffect(() => {
    const hash = window.location.hash
    if (hash.startsWith('#share=')) {
      try {
        const decoded = decodeURIComponent(escape(atob(hash.slice(7))))
        setResumeSource(decoded)
        compile(decoded)
        return
      } catch { /* invalid hash */ }
    }
    compile(source) // eslint-disable-line react-hooks/exhaustive-deps
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Scroll log to bottom on new output
  useEffect(() => {
    if (showLog) logEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [compileResult?.log, showLog])

  const downloadPdf = useCallback(() => {
    if (!compileResult?.pdfBase64) return
    const binary = atob(compileResult.pdfBase64)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
    const blob = new Blob([bytes], { type: 'application/pdf' })
    const filename = docMode === 'resume' ? 'resume.pdf' : 'cover-letter.pdf'
    triggerDownload(URL.createObjectURL(blob), filename)
  }, [compileResult, docMode])

  const downloadTex = useCallback(() => {
    const blob = new Blob([source], { type: 'text/plain' })
    const filename = docMode === 'resume' ? 'resume.tex' : 'cover-letter.tex'
    triggerDownload(URL.createObjectURL(blob), filename)
  }, [source, docMode])

  const downloadZip = useCallback(async () => {
    try {
      const res = await fetch('/api/export/zip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source, docMode }),
      })
      if (!res.ok) return
      const blob = await res.blob()
      const filename = docMode === 'resume' ? 'resume.zip' : 'cover-letter.zip'
      triggerDownload(URL.createObjectURL(blob), filename)
    } catch { /* ignore */ }
  }, [source, docMode])

  const errorCount = compileResult?.errors.filter(e => e.type === 'error').length ?? 0
  const warnCount  = compileResult?.errors.filter(e => e.type === 'warning').length ?? 0

  return (
    <div className={`app ${theme}`}>
      <Toolbar
        docMode={docMode}
        onDocModeChange={handleModeChange}
        isCompiling={compileStatus === 'compiling'}
        autoCompile={autoCompile}
        onAutoCompileChange={setAutoCompile}
        onCompile={handleCompile}
        onDownloadPdf={downloadPdf}
        onDownloadTex={downloadTex}
        onDownloadZip={downloadZip}
        onCopySource={handleCopySource}
        onShareUrl={handleShareUrl}
        theme={theme}
        onToggleTheme={toggleTheme}
        canDownloadPdf={!!compileResult?.pdfBase64}
        templates={templates}
        selectedTemplate={selectedTemplate}
        onTemplateChange={handleTemplateChange}
        compileStatus={compileStatus}
      />

      <div className="editor-preview-row">
        <Allotment defaultSizes={[50, 50]}>
          <Allotment.Pane minSize={280}>
            <Editor
              value={source}
              onChange={handleSourceChange}
              errors={compileResult?.errors ?? []}
              colorMode={theme}
            />
          </Allotment.Pane>
          <Allotment.Pane minSize={280}>
            <Preview
              pdfBase64={compileResult?.pdfBase64}
              isCompiling={compileStatus === 'compiling'}
              compileFailed={compileStatus === 'error'}
            />
          </Allotment.Pane>
        </Allotment>
      </div>

      {/* Log panel */}
      {showLog && (
        <div className="log-panel">
          <div className="log-header">
            <span className="log-title">Compilation Log</span>
            <div className="log-badges">
              {errorCount > 0 && (
                <span className="badge error">{errorCount} error{errorCount !== 1 ? 's' : ''}</span>
              )}
              {warnCount > 0 && (
                <span className="badge warning">{warnCount} warning{warnCount !== 1 ? 's' : ''}</span>
              )}
            </div>
            <button className="log-close" onClick={() => setShowLog(false)} title="Close log">×</button>
          </div>
          <pre className="log-body">
            {compileResult?.log || 'No log output yet. Compile your document first.'}
            <div ref={logEndRef} />
          </pre>
          {(compileResult?.errors.length ?? 0) > 0 && (
            <div className="error-list">
              {compileResult!.errors.map((e, i) => (
                <div key={i} className={`error-item ${e.type}`}>
                  <span className="error-icon">{e.type === 'error' ? '●' : '◐'}</span>
                  <span className="error-msg">{e.message}</span>
                  {e.line && <span className="error-line">line {e.line}</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Status bar */}
      <div className="status-bar">
        <button
          className={`status-log-btn ${showLog ? 'active' : ''}`}
          onClick={() => setShowLog(v => !v)}
        >
          Logs {showLog ? '▼' : '▲'}
        </button>

        <div className="status-indicators">
          <span className={`status-dot ${compileStatus}`} />
          <span className="status-text">
            {compileStatus === 'compiling' && 'Compiling…'}
            {compileStatus === 'success' && 'Compiled successfully'}
            {compileStatus === 'error' && 'Compilation error'}
            {compileStatus === 'idle' && 'Ready'}
          </span>
        </div>

        <div className="status-counts">
          {errorCount > 0 && (
            <span className="status-badge error" onClick={() => setShowLog(true)}>
              {errorCount} error{errorCount !== 1 ? 's' : ''}
            </span>
          )}
          {warnCount > 0 && (
            <span className="status-badge warning" onClick={() => setShowLog(true)}>
              {warnCount} warning{warnCount !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        <span className="status-hint">Ctrl+Enter to compile</span>
      </div>
    </div>
  )
}

function triggerDownload(url: string, filename: string) {
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}
