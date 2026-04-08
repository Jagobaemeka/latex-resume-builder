# LaTeX Resume Builder

A fast, browser-based LaTeX resume editor with live PDF preview — no Overleaf account needed. Write LaTeX locally, compile instantly, and download a pixel-perfect PDF.

## Features

- **Live PDF preview** — rendered via PDF.js (works in all browsers, no plugin required)
- **LaTeX editor** — Monaco editor with syntax highlighting, autocomplete, and error markers
- **5 FAANG-grade resume templates** — Jake/FAANG, Modern Pro, Minimal Executive, Developer/OSS, Custom/Blank
- **Cover letter templates** — Classic and Modern layouts
- **Dark & light mode** — persisted across sessions
- **Auto-compile** — recompiles as you type (debounced)
- **Share** — copy `.tex` source or a shareable URL with the full document encoded
- **Download** — PDF, `.tex` source, or a ZIP (source + PDF + compile log)
- **Paste any Overleaf CV** — common Overleaf patterns are auto-fixed before compilation

## Screenshots

> Dark mode — Jake/FAANG template

![dark mode preview](docs/screenshot-dark.png)

> Light mode — Modern Pro template

![light mode preview](docs/screenshot-light.png)

## Prerequisites

| Requirement | Version | Notes |
|---|---|---|
| **Node.js** | ≥ 18 | [nodejs.org](https://nodejs.org) |
| **pdflatex** | any | Part of TeX Live or BasicTeX — see below |

### Installing pdflatex

**macOS (recommended — ~100 MB)**
```bash
brew install --cask basictex
eval "$(/usr/libexec/path_helper)"
```

Then install the extra packages this project's templates use:
```bash
sudo tlmgr option repository https://mirror.ctan.org/systems/texlive/tlnet
sudo tlmgr install titlesec enumitem tabularx fancyhdr marvosym fullpage \
                   pbox roboto tex-gyre fontaxes tools preprint
```

**macOS (full — ~4 GB)**
```bash
brew install --cask mactex
```

**Ubuntu / Debian**
```bash
sudo apt install texlive-full
```

**Windows**
Download and install [TeX Live](https://www.tug.org/texlive/) or [MiKTeX](https://miktex.org/).

## Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/latex-resume-builder.git
cd latex-resume-builder

# 2. Install dependencies
npm install

# 3. Start the dev server (frontend + compilation backend)
npm run dev
```

Open **http://localhost:5173** in your browser.

## Usage

1. **Pick a template** from the dropdown in the toolbar, or choose *Custom / Blank* to start fresh
2. **Edit** the LaTeX source in the left pane — the editor has syntax highlighting and auto-complete
3. **Compile** with the green button or `Ctrl+Enter` / `Cmd+Enter`
4. **Download** your PDF, `.tex` source, or a `.zip` archive
5. **Share** — copy the `.tex` source or a URL that encodes your full document

### Pasting your own Overleaf CV

Just paste it in — common incompatibilities (Unicode separators, `\vcenter` outside math mode) are auto-fixed by the compile server before sending to pdflatex.

### Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl+Enter` / `Cmd+Enter` | Compile |
| `Ctrl+Z` / `Cmd+Z` | Undo |
| `Ctrl+/` | Toggle line comment |
| `\` | Trigger LaTeX autocomplete |

## Templates

| Name | Best for | ATS score |
|---|---|---|
| **Jake / FAANG** | Google, Meta, Amazon, Apple — any SWE role | ~98% |
| **Modern Pro** | Staff SWE, ML Engineer, Apple / Netflix / Stripe | ~95% |
| **Minimal Executive** | Principal Engineer, Staff+, Engineering Manager | ~99% |
| **Developer / OSS** | Backend/systems engineers, open-source contributors | ~95% |
| **Custom / Blank** | Start from scratch | — |

## Project Structure

```
latex-resume-builder/
├── server/
│   └── index.js          # Express compilation server (pdflatex wrapper)
├── src/
│   ├── components/
│   │   ├── Editor.tsx    # Monaco editor with LaTeX syntax + error markers
│   │   ├── Preview.tsx   # PDF.js-based PDF renderer
│   │   └── Toolbar.tsx   # Top toolbar (mode tabs, compile, download, share)
│   ├── templates/
│   │   └── index.ts      # All resume & cover letter templates
│   ├── App.tsx           # Root component, state, compile logic
│   └── App.css           # Styles (CSS custom properties for light/dark mode)
├── vite.config.ts        # Vite config (proxies /api → :3001)
└── package.json
```

## How it works

1. The **Vite dev server** (port 5173) serves the React frontend
2. On compile, the frontend POSTs the LaTeX source to `POST /api/compile` (proxied to port 3001)
3. The **Express server** writes the source to a temp directory, runs `pdflatex` twice, and returns the PDF as base64
4. The **Preview** pane decodes the base64 PDF and renders it page-by-page using PDF.js

## Contributing

Pull requests are welcome. For major changes, please open an issue first.

```bash
# Run type checks
npx tsc --noEmit

# Build for production
npm run build
```

## License

[MIT](LICENSE)
