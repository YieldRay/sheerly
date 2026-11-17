export const DARK_STORAGE_KEY = 'sheerly-dark'
export const THEME_STORAGE_KEY = 'sheerly-theme'

export function readDarkOverride(): boolean | null {
  try {
    const val = localStorage.getItem(DARK_STORAGE_KEY)
    return val === '1' ? true : val === '0' ? false : null
  } catch {
    return null
  }
}

export function writeDarkOverride(override: boolean | null): void {
  try {
    if (override === null) localStorage.removeItem(DARK_STORAGE_KEY)
    else localStorage.setItem(DARK_STORAGE_KEY, override ? '1' : '0')
  } catch {
    /* storage unavailable */
  }
}

export function resolveThemeName(value: string | null): string {
  const available = Array.from(document.querySelectorAll<HTMLLinkElement>('link[data-theme-name]'))
    .some((link) => link.dataset.themeName === value)
  return value && available ? value : 'default'
}

export function readStoredTheme(): string {
  try {
    return resolveThemeName(localStorage.getItem(THEME_STORAGE_KEY))
  } catch {
    return 'default'
  }
}

export function writeStoredTheme(theme: string): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    /* storage unavailable */
  }
}

export function applyTheme(theme: string): void {
  document.querySelectorAll<HTMLLinkElement>('link[data-theme-name]').forEach((link) => {
    link.disabled = link.dataset.themeName !== theme
  })
}

export function applyColorScheme(override: boolean | null, systemDark: boolean): boolean {
  const dark = override ?? systemDark
  document.documentElement.classList.toggle('dark', dark)
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
  if (meta) meta.content = override === null ? 'light dark' : override ? 'dark' : 'light'
  return dark
}

export function initThemeControls({
  themeSelect,
  darkToggle,
  onUpdate,
}: {
  themeSelect?: HTMLSelectElement | null
  darkToggle?: HTMLElement | null
  onUpdate?: () => void
} = {}): void {
  const mqDark = window.matchMedia('(prefers-color-scheme: dark)')

  const syncControls = (dark: boolean, theme: string) => {
    if (darkToggle instanceof HTMLInputElement) darkToggle.checked = dark
    else if (darkToggle) darkToggle.setAttribute('aria-pressed', String(dark))
    if (themeSelect) {
      themeSelect.value = Array.from(themeSelect.options).some((o) => o.value === theme) ? theme : 'default'
    }
  }

  const syncAll = () => {
    const theme = readStoredTheme()
    applyTheme(theme)
    const dark = applyColorScheme(readDarkOverride(), mqDark.matches)
    syncControls(dark, theme)
    onUpdate?.()
  }

  syncAll()

  mqDark.addEventListener('change', () => {
    if (readDarkOverride() !== null) return
    const dark = applyColorScheme(null, mqDark.matches)
    syncControls(dark, themeSelect?.value ?? readStoredTheme())
    onUpdate?.()
  })

  if (themeSelect) {
    themeSelect.addEventListener('change', () => {
      applyTheme(themeSelect.value)
      writeStoredTheme(themeSelect.value)
      onUpdate?.()
    })
  }

  if (darkToggle) {
    const eventName = darkToggle instanceof HTMLInputElement ? 'change' : 'click'
    darkToggle.addEventListener(eventName, () => {
      const nextDark = darkToggle instanceof HTMLInputElement
        ? darkToggle.checked
        : !document.documentElement.classList.contains('dark')
      const override = nextDark === mqDark.matches ? null : nextDark
      const dark = applyColorScheme(override, mqDark.matches)
      writeDarkOverride(override)
      syncControls(dark, themeSelect?.value ?? readStoredTheme())
      onUpdate?.()
    })
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== null && event.key !== THEME_STORAGE_KEY && event.key !== DARK_STORAGE_KEY) return
    if (event.storageArea !== localStorage) return
    syncAll()
  })
}
