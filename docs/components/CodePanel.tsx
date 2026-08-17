import { highlight } from '../lib/serialize.ts'
import { CopyIcon } from './icons.tsx'

export type SnippetLang = 'html' | 'react'

/** The syntax-highlighted snippet panel with a copy button. */
export function CodePanel({
  filename,
  snippet,
  copied,
  onCopy,
}: {
  filename: string
  snippet: string
  copied: boolean
  onCopy: () => void
}) {
  return (
    <div className="mx-7 mb-7 shrink-0 overflow-hidden rounded-xl border border-docs-border bg-docs-panel max-[900px]:mx-5 max-[900px]:mb-5">
      <div className="flex items-center justify-between border-b border-docs-border px-4 py-3 gap-4 max-[900px]:px-3 max-[900px]:py-2">
        <span className="font-mono text-[13px] text-docs-fg">{filename}</span>
        <button
          className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent font-sans text-[12px] text-docs-muted transition-colors duration-100 hover:text-docs-fg leading-2.5"
          onClick={onCopy}
        >
          <CopyIcon className="shrink-0" />
          {copied ? 'Copied' : 'Copy snippet'}
        </button>
      </div>
      <pre className="max-h-[33vh] overflow-auto px-[18px] py-4">
        <code className="whitespace-pre font-mono text-[13px] leading-5 text-docs-fg" dangerouslySetInnerHTML={{ __html: highlight(snippet) }} />
      </pre>
    </div>
  )
}
