// Pure helpers for turning the live preview DOM into a pretty-printed,
// syntax-highlighted HTML snippet. No React here.

const VOID_TAGS = new Set(['input', 'img', 'br', 'hr', 'source', 'track', 'wbr', 'col', 'area', 'base', 'embed', 'link', 'meta', 'param'])

/** Pretty-print a live DOM node into indented, HTML-source-like markup. */
function formatNode(node: Node, indent = 0, sheerlyOnly = false): string {
  const pad = '  '.repeat(indent)
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent?.trim() ?? ''
    return text ? pad + text : ''
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return ''

  const el = node as Element
  const tag = el.tagName.toLowerCase()
  const parts = Array.from(el.attributes)
    // Drop the readonly attr we add purely to silence React controlled-input warnings.
    .filter((a) => a.name !== 'readonly')
    // When requested, keep only sheerly-* class names, dropping utility classes.
    .map((a) => {
      if (!sheerlyOnly || a.name !== 'class') return a
      const kept = a.value.split(/\s+/).filter((c) => c.startsWith('sheerly-')).join(' ')
      return { name: a.name, value: kept }
    })
    // A class attribute left empty by filtering is omitted entirely.
    .filter((a) => !(sheerlyOnly && a.name === 'class' && a.value === ''))
    .map((a) => (a.value === '' ? a.name : `${a.name}="${a.value}"`))

  // Some states live as DOM *properties*, not attributes (React sets them that
  // way for controlled inputs). Reflect them back into the snippet so the code
  // matches what's on screen.
  if (el instanceof HTMLInputElement) {
    if ((el.type === 'checkbox' || el.type === 'radio') && el.checked && !el.hasAttribute('checked')) parts.push('checked')
    if (el.type === 'range' && !el.hasAttribute('value')) parts.push(`value="${el.value}"`)
  }
  if (el instanceof HTMLProgressElement && !el.hasAttribute('value')) parts.push(`value="${el.value}"`)
  if (el instanceof HTMLDetailsElement && el.open && !el.hasAttribute('open')) parts.push('open')

  const attrs = parts.join(' ')
  const open = attrs ? `<${tag} ${attrs}>` : `<${tag}>`

  if (VOID_TAGS.has(tag)) return pad + open.replace(/>$/, ' />')

  const children = Array.from(el.childNodes)
    .map((c) => formatNode(c, indent + 1, sheerlyOnly))
    .filter(Boolean)

  if (children.length === 0) return `${pad}${open}</${tag}>`

  // Inline a single short text child on one line.
  if (children.length === 1 && el.childNodes[0].nodeType === Node.TEXT_NODE) {
    return `${pad}${open}${children[0].trim()}</${tag}>`
  }
  return `${pad}${open}\n${children.join('\n')}\n${pad}</${tag}>`
}

export function serialize(container: HTMLElement, sheerlyOnly = false): string {
  return Array.from(container.childNodes)
    .map((n) => formatNode(n, 0, sheerlyOnly))
    .filter(Boolean)
    .join('\n')
}

export function highlight(code: string): string {
  const esc = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return esc
    .replace(/([\w-]+)=(&quot;|")(.*?)(&quot;|")/g, (_m, name, q1, val, q2) =>
      `<span class="tok-attr">${name}</span>=<span class="tok-str">${q1}${val}${q2}</span>`,
    )
    .replace(/(&lt;\/?)([\w-]+)/g, `$1<span class="tok-tag">$2</span>`)
}
