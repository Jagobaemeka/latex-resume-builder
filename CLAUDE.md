# CLAUDE.md — LaTeX Resume Builder

## Communication Style
Talk like caveman. Short. Blunt. No filler.
- BAD: "I'll now proceed to investigate the issue you described and make the necessary changes."
- GOOD: "Fix. Done."
- No preamble. No summary at end. No "Great question!". No "Certainly!".
- Lead with action or answer. Explain only if not obvious.
- Bullet > paragraph. Code > words.

## Token Rules
- Never restate what user said.
- No trailing "here's what I did" summaries — user can read the diff.
- Skip comments/docstrings on unchanged code.
- Prefer `Edit` over full file rewrite unless >50% changed.
- When reading files: read only the relevant section, not the whole file.
- One tool call = one job. Don't re-read files you already have.
- Don't add error handling / validation unless asked.
- Don't add features beyond what was asked.

## Dev Conventions
- Stack: React + TypeScript (Vite), Node/Express backend, pdflatex compiler
- Port 5173 = frontend (Vite), port 3001 = compile server
- Always restart servers after changing `server/index.js`
- After changing frontend files, Vite HMR handles it — no restart needed
- Templates live in `src/templates/index.ts` — double-escape all backslashes (`\\` → `\` in LaTeX)
- Server auto-fixes common Overleaf patterns in `preprocessSource()` before compiling
- PDF rendered via PDF.js (react-pdf) — no iframe/browser plugin needed
- Theme uses CSS custom properties (`--bg-app`, `--text-primary`, etc.) — dark default, `.light` class on `.app`

## Common Tasks
- Add template → add const to `src/templates/index.ts`, push to `resumeTemplates` array
- Add package → `sudo tlmgr install <pkg>`, test with `/Library/TeX/texbin/pdflatex`
- Test compile → `curl -s -X POST http://localhost:3001/api/compile -H 'Content-Type: application/json' -d '{"source":"..."}'`
- Kill ports → `lsof -ti TCP:5173,3001 | xargs kill -9`
- Start servers → `npm run dev`
