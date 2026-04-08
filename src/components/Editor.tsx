import { useRef, useEffect } from 'react'
import MonacoEditor from '@monaco-editor/react'
import type { OnMount } from '@monaco-editor/react'
import type * as MonacoNS from 'monaco-editor'
import type { CompileError } from '../App'

interface EditorProps {
  value: string
  onChange: (value: string) => void
  errors: CompileError[]
  colorMode?: 'dark' | 'light'
}

function setupLatex(monaco: typeof MonacoNS) {
  if ((monaco.languages.getLanguages() as { id: string }[]).find(l => l.id === 'latex')) return

  monaco.languages.register({ id: 'latex' })

  monaco.languages.setMonarchTokensProvider('latex', {
    defaultToken: '',
    tokenizer: {
      root: [
        // Line comments
        [/%.*$/, 'comment'],
        // Environment begin/end
        [/\\(begin|end)\{[^}]*\}/, 'keyword.control'],
        // Commands
        [/\\[a-zA-Z@*]+/, 'keyword'],
        // Display math $$...$$
        [/\$\$/, { token: 'string.math', next: '@displaymath' }],
        // Inline math $...$
        [/\$/, { token: 'string.math', next: '@inlinemath' }],
        // Curly braces
        [/[{}]/, 'delimiter.curly'],
        // Square brackets
        [/[\[\]]/, 'delimiter.square'],
        // Numbers
        [/[0-9]+/, 'number'],
        // Special chars
        [/[&_^~#]/, 'operator'],
        // Strings in quotes
        [/``|''/, 'string.quote'],
      ],
      displaymath: [
        [/\$\$/, { token: 'string.math', next: '@pop' }],
        [/[^$]+/, 'string.math'],
      ],
      inlinemath: [
        [/\$/, { token: 'string.math', next: '@pop' }],
        [/[^$\n]+/, 'string.math'],
      ],
    },
  })

  monaco.editor.defineTheme('latex-light', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '6a9955', fontStyle: 'italic' },
      { token: 'keyword.control', foreground: '7c3aed', fontStyle: 'bold' },
      { token: 'keyword', foreground: '0070c1', fontStyle: 'bold' },
      { token: 'string.math', foreground: 'a31515' },
      { token: 'string.quote', foreground: 'a31515' },
      { token: 'delimiter.curly', foreground: 'b5860d' },
      { token: 'delimiter.square', foreground: '800080' },
      { token: 'number', foreground: '098658' },
      { token: 'operator', foreground: '333333' },
    ],
    colors: {
      'editor.background': '#ffffff',
      'editor.lineHighlightBackground': '#f5f5f5',
      'editorGutter.background': '#ffffff',
      'editorLineNumber.foreground': '#aaaaaa',
      'editorLineNumber.activeForeground': '#333333',
    },
  })

  monaco.editor.defineTheme('latex-dark', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '6A9955', fontStyle: 'italic' },
      { token: 'keyword.control', foreground: 'C586C0', fontStyle: 'bold' },
      { token: 'keyword', foreground: '569CD6', fontStyle: 'bold' },
      { token: 'string.math', foreground: 'CE9178' },
      { token: 'string.quote', foreground: 'CE9178' },
      { token: 'delimiter.curly', foreground: 'FFD700' },
      { token: 'delimiter.square', foreground: 'DA70D6' },
      { token: 'number', foreground: 'B5CEA8' },
      { token: 'operator', foreground: 'D4D4D4' },
    ],
    colors: {
      'editor.background': '#1e1e1e',
      'editor.lineHighlightBackground': '#2a2a2a',
      'editorGutter.background': '#1e1e1e',
      'editorLineNumber.foreground': '#555555',
      'editorLineNumber.activeForeground': '#c5c5c5',
    },
  })

  // Basic autocomplete for common LaTeX commands
  monaco.languages.registerCompletionItemProvider('latex', {
    triggerCharacters: ['\\'],
    provideCompletionItems(model, position) {
      const word = model.getWordUntilPosition(position)
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn - 1, // include the backslash
        endColumn: position.column,
      }
      const commands = [
        'textbf', 'textit', 'underline', 'emph',
        'section', 'subsection', 'subsubsection',
        'begin', 'end', 'item', 'label', 'ref',
        'includegraphics', 'caption', 'footnote',
        'hfill', 'vspace', 'hspace', 'newline', 'noindent',
        'textcolor', 'colorbox', 'fbox',
        'href', 'url',
        'left(', 'right)', 'left[', 'right]', 'left\\{', 'right\\}',
        'frac', 'sqrt', 'sum', 'int', 'prod',
        'alpha', 'beta', 'gamma', 'delta', 'epsilon', 'theta', 'lambda', 'mu',
        'cdot', 'cdots', 'ldots',
        'documentclass', 'usepackage', 'begin{document}', 'end{document}',
        'begin{itemize}', 'end{itemize}', 'begin{enumerate}', 'end{enumerate}',
        'begin{tabular}', 'end{tabular}', 'begin{center}', 'end{center}',
        'begin{equation}', 'end{equation}',
      ]
      return {
        suggestions: commands.map(cmd => ({
          label: '\\' + cmd,
          kind: monaco.languages.CompletionItemKind.Function,
          insertText: cmd,
          range,
        })),
      }
    },
  })
}

export default function Editor({ value, onChange, errors, colorMode = 'dark' }: EditorProps) {
  const editorRef = useRef<MonacoNS.editor.IStandaloneCodeEditor | null>(null)
  const monacoRef = useRef<typeof MonacoNS | null>(null)

  const monacoTheme = colorMode === 'light' ? 'latex-light' : 'latex-dark'

  const handleMount: OnMount = (editor, monaco) => {
    editorRef.current = editor
    monacoRef.current = monaco
    setupLatex(monaco)
    monaco.editor.setTheme(monacoTheme)
  }

  // Switch theme when colorMode changes
  useEffect(() => {
    monacoRef.current?.editor.setTheme(monacoTheme)
  }, [monacoTheme])

  // Update error markers when errors change
  useEffect(() => {
    const editor = editorRef.current
    const monaco = monacoRef.current
    if (!editor || !monaco) return
    const model = editor.getModel()
    if (!model) return

    const markers: MonacoNS.editor.IMarkerData[] = errors
      .filter(e => e.line !== undefined)
      .map(e => ({
        startLineNumber: e.line!,
        endLineNumber: e.line!,
        startColumn: 1,
        endColumn: model.getLineMaxColumn(e.line!),
        message: e.message,
        severity:
          e.type === 'error'
            ? monaco.MarkerSeverity.Error
            : monaco.MarkerSeverity.Warning,
      }))

    monaco.editor.setModelMarkers(model, 'latex-compiler', markers)
  }, [errors])

  return (
    <div className="editor-wrapper">
      <div className="editor-label">LaTeX Source</div>
      <MonacoEditor
        height="100%"
        language="latex"
        theme={monacoTheme}
        value={value}
        onChange={v => onChange(v ?? '')}
        onMount={handleMount}
        options={{
          fontSize: 14,
          lineHeight: 22,
          fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', Consolas, monospace",
          fontLigatures: true,
          wordWrap: 'on',
          minimap: { enabled: true, scale: 1 },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          insertSpaces: true,
          renderLineHighlight: 'all',
          folding: true,
          lineNumbers: 'on',
          glyphMargin: true,
          lineDecorationsWidth: 8,
          renderValidationDecorations: 'on',
          bracketPairColorization: { enabled: true },
          guides: { bracketPairs: true, indentation: true },
          suggest: { showKeywords: true, showSnippets: true },
          quickSuggestions: { strings: true, comments: false, other: true },
          scrollbar: {
            verticalScrollbarSize: 8,
            horizontalScrollbarSize: 8,
          },
          padding: { top: 12, bottom: 12 },
        }}
      />
    </div>
  )
}
