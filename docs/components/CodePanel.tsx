import { Code } from '@vortexlabs/kirari-react'
import { useEffect, useRef, useState } from 'react'
import { html } from '@vortexlabs/kirari/languages/html'
import { tsx } from '@vortexlabs/kirari/languages/tsx'
import { Button, Card, CardAction, CardContent, CardHeader, CardTitle } from '../../src/index'
import { CopyIcon } from './icons.tsx'

export type SnippetLang = 'html' | 'react'

/** The syntax-highlighted snippet panel with a copy button. */
export function CodePanel({
  filename,
  snippet,
  lang,
}: {
  filename: string
  snippet: string
  lang: SnippetLang
}) {
  const [copied, setCopied] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timeout.current), [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet)
      setCopied(true)
      clearTimeout(timeout.current)
      timeout.current = setTimeout(() => setCopied(false), 1200)
    } catch {
      setCopied(false)
    }
  }
  return (
    <Card as="section" data-size="sm" aria-label="Code snippet" className="docs-code-panel mx-7 mb-7 shrink-0 max-[900px]:mx-5 max-[900px]:mb-5">
      <CardHeader data-border className='py-1 px-3'>
        <CardTitle as="h2">{filename}</CardTitle>
        <CardAction>
          <Button
            type="button"
            data-variant="ghost"
            data-size="xs"
            onClick={copy}
          >
            <CopyIcon />
            {copied ? 'Copied!' : 'Copy snippet'}
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Code
          className="sheerly-scrollbar max-h-[33vh] overflow-auto font-mono text-[13px] leading-5"
          language={lang === 'html' ? html : tsx}
        >
          {snippet}
        </Code>
      </CardContent>
    </Card>
  )
}
