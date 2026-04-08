const express = require('express')
const cors = require('cors')
const { execFile, exec } = require('child_process')
const fs = require('fs')
const path = require('path')
const os = require('os')
const archiver = require('archiver')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json({ limit: '50mb' }))

// Extra PATH entries where pdflatex commonly lives
const TEX_PATHS = [
  '/Library/TeX/texbin',
  '/usr/local/texlive/2026basic/bin/universal-darwin',
  '/usr/local/texlive/2026basic/bin/arm64-darwin',
  '/usr/local/texlive/2025basic/bin/universal-darwin',
  '/usr/local/texlive/2025/bin/universal-darwin',
  '/usr/local/texlive/2024/bin/universal-darwin',
  '/usr/local/texlive/2023/bin/universal-darwin',
  '/usr/local/texlive/2023/bin/x86_64-darwin',
  '/usr/local/texlive/2022/bin/x86_64-darwin',
  '/usr/local/bin',
  '/usr/bin',
].join(':')

const ENV = {
  ...process.env,
  PATH: `${process.env.PATH || ''}:${TEX_PATHS}`,
  TEXMFHOME: process.env.TEXMFHOME || '',
}

let pdflatexPath = null

function discoverPdflatex() {
  return new Promise(resolve => {
    exec('which pdflatex || command -v pdflatex 2>/dev/null', { env: ENV }, (err, stdout) => {
      const found = (!err && stdout.trim()) ? stdout.trim() : null
      if (found && found !== pdflatexPath) {
        pdflatexPath = found
        console.log(`✓ pdflatex found at: ${pdflatexPath}`)
      }
      resolve(found)
    })
  })
}

// Locate pdflatex at startup
discoverPdflatex().then(found => {
  if (!found) {
    console.warn('⚠  pdflatex not found on PATH.')
    console.warn('   Install BasicTeX:  brew install --cask basictex')
    console.warn('   Install TeX Live:  https://www.tug.org/texlive/')
    console.warn(`   Searched: ${TEX_PATHS}`)
    console.warn('   The server will keep retrying on each compile request.')
  }
})

/**
 * Compile a LaTeX string. Returns { success, pdfBuffer, log, tmpDir }.
 * Caller is responsible for cleaning up tmpDir.
 */
/**
 * Fix common Overleaf patterns that fail outside the full TeX Live environment.
 */
function preprocessSource(source) {
  // Replace common Unicode characters that pdflatex can't handle
  const unicodeMap = {
    '\u2223': '$|$',       // ∣ DIVIDES
    '\u2502': '$|$',       // │ BOX DRAWINGS LIGHT VERTICAL
    '\u00B7': '$\\cdot$',  // · MIDDLE DOT
    '\u2022': '$\\bullet$',// • BULLET
    '\u2013': '--',        // – EN DASH
    '\u2014': '---',       // — EM DASH
    '\u2018': '`',         // ' LEFT SINGLE QUOTATION
    '\u2019': "'",         // ' RIGHT SINGLE QUOTATION
    '\u201C': '``',        // " LEFT DOUBLE QUOTATION
    '\u201D': "''",        // " RIGHT DOUBLE QUOTATION
    '\u00A0': '~',         // NBSP
  }
  for (const [char, replacement] of Object.entries(unicodeMap)) {
    source = source.split(char).join(replacement)
  }

  // \vcenter{\hbox{...}} used outside math mode (common in Overleaf resume templates)
  source = source.replace(
    /\\vcenter\s*\{\\hbox\s*\{([^}]*)\}\s*\}/g,
    (_, inner) => `\\ensuremath{\\vcenter{\\hbox{${inner.replace(/\\bullet/g, '$\\bullet$')}}}}`
  )
  return source
}

async function compileLaTeX(source) {
  source = preprocessSource(source)
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'latex-'))
  const texFile = path.join(tmpDir, 'document.tex')
  const pdfFile = path.join(tmpDir, 'document.pdf')
  const logFile = path.join(tmpDir, 'document.log')

  fs.writeFileSync(texFile, source, 'utf-8')

  const runPdflatex = () =>
    new Promise(resolve => {
      const args = [
        '-interaction=nonstopmode',
        '-halt-on-error',
        `-output-directory=${tmpDir}`,
        texFile,
      ]
      execFile(pdflatexPath, args, { timeout: 45_000, env: ENV }, () => resolve())
    })

  // Run twice so \ref / \tableofcontents resolve correctly
  await runPdflatex()
  await runPdflatex()

  const success = fs.existsSync(pdfFile)
  const log = fs.existsSync(logFile) ? fs.readFileSync(logFile, 'utf-8') : ''
  const pdfBuffer = success ? fs.readFileSync(pdfFile) : null

  return { success, pdfBuffer, log, tmpDir }
}

function cleanup(dir) {
  try { fs.rmSync(dir, { recursive: true, force: true }) } catch { /* ignore */ }
}

/* ── POST /api/compile ─────────────────────────────────────── */
app.post('/api/compile', async (req, res) => {
  const { source } = req.body
  if (!source) return res.status(400).json({ success: false, log: 'No source provided.' })

  // Re-try discovery in case it was installed after server start
  if (!pdflatexPath) await discoverPdflatex()

  if (!pdflatexPath) {
    return res.json({
      success: false,
      pdf: null,
      log: [
        '! pdflatex is not installed or not found on PATH.',
        '',
        'On macOS (recommended — ~100 MB):',
        '  brew install --cask basictex',
        '  eval "$(/usr/libexec/path_helper)"',
        '',
        'Full MacTeX (~4 GB):',
        '  https://www.tug.org/mactex/',
        '',
        'On Ubuntu/Debian:',
        '  sudo apt install texlive-full',
        '',
        'On Windows:',
        '  https://www.tug.org/texlive/',
      ].join('\n'),
    })
  }

  let tmpDir
  try {
    const result = await compileLaTeX(source)
    tmpDir = result.tmpDir
    res.json({
      success: result.success,
      pdf: result.pdfBuffer ? result.pdfBuffer.toString('base64') : null,
      log: result.log,
    })
  } catch (err) {
    res.json({ success: false, pdf: null, log: String(err) })
  } finally {
    if (tmpDir) cleanup(tmpDir)
  }
})

/* ── POST /api/export/zip ──────────────────────────────────── */
app.post('/api/export/zip', async (req, res) => {
  const { source, docMode } = req.body
  if (!source) return res.status(400).json({ error: 'No source provided.' })

  const baseName = docMode === 'cover-letter' ? 'cover-letter' : 'resume'

  if (!pdflatexPath) await discoverPdflatex()

  let tmpDir
  try {
    let pdfBuffer = null
    let log = ''

    if (pdflatexPath) {
      const result = await compileLaTeX(source)
      tmpDir = result.tmpDir
      pdfBuffer = result.pdfBuffer
      log = result.log
    }

    res.setHeader('Content-Type', 'application/zip')
    res.setHeader('Content-Disposition', `attachment; filename="${baseName}.zip"`)

    const archive = archiver('zip', { zlib: { level: 9 } })
    archive.on('error', err => { throw err })
    archive.pipe(res)

    archive.append(source, { name: `${baseName}.tex` })
    if (pdfBuffer) archive.append(pdfBuffer, { name: `${baseName}.pdf` })
    if (log) archive.append(log, { name: 'compile.log' })

    await archive.finalize()
  } catch (err) {
    if (!res.headersSent) res.status(500).json({ error: String(err) })
  } finally {
    if (tmpDir) cleanup(tmpDir)
  }
})

/* ── GET /api/health ───────────────────────────────────────── */
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, pdflatex: pdflatexPath ?? null })
})

app.listen(PORT, () => {
  console.log(`\nLaTeX Resume Builder — compilation server`)
  console.log(`Listening on http://localhost:${PORT}`)
  console.log(`Frontend dev server should run on http://localhost:5173\n`)
})
