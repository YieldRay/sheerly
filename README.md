# Sheerly

[![](https://badgen.net/packagephobia/install/sheerly)](https://packagephobia.com/result?p=sheerly)
[![](https://img.shields.io/npm/v/sheerly)](https://www.npmjs.com/package/sheerly)

A minimal, CSS-only component library.

## Install

```sh
npm install sheerly
```

React wrappers require React 19 (an optional peer dependency). The CSS entry has no dependencies.

## Usage

### React

```tsx
import "sheerly/lib/index.css";
import { Alert, AlertDescription, AlertTitle } from "sheerly";

export default function App() {
  return (
    <Alert data-variant="success" role="alert">
      <AlertTitle>Sheerly loaded!</AlertTitle>
      <AlertDescription>You are now using Sheerly!</AlertDescription>
    </Alert>
  );
}
```

### Plain HTML

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sheerly</title>
    <link href="https://cdn.jsdelivr.net/npm/sheerly/lib/index.css" rel="stylesheet" />
    <link
      href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div class="sheerly-alert" data-variant="success" role="alert">
      <div class="sheerly-alert-title">Sheerly loaded!</div>
      <div class="sheerly-alert-description">You are now using Sheerly!</div>
    </div>
  </body>
</html>
```

## Recommended styles

Sheerly styles its components; these page-level defaults let tokens drive the surrounding canvas, native UI, and scrollbars.

### Document head

```html
<meta name="color-scheme" content="light dark" />
<meta name="text-scale" content="scale" />
```

### Page canvas

```css
body {
  background-color: var(--sheerly-background);
  color: var(--sheerly-foreground);
  font-family: var(--sheerly-font-sans);
  letter-spacing: var(--sheerly-tracking-normal);
  -webkit-font-smoothing: antialiased;
}
```

### Scrollbars

Use the thin, theme-tinted scrollbar treatment for the document and any custom overflow container:

```css
html {
  scrollbar-width: thin;
  scrollbar-color: oklch(from var(--sheerly-foreground) l c h / 20%) transparent;
}

@supports selector(::-webkit-scrollbar) {
  html {
    scrollbar-width: auto;
    scrollbar-color: auto;
  }

  html::-webkit-scrollbar {
    width: calc(var(--sheerly-spacing) * 2);
    height: calc(var(--sheerly-spacing) * 2);
  }

  html::-webkit-scrollbar-track {
    background: transparent;
  }

  html::-webkit-scrollbar-thumb {
    border: 2px solid transparent;
    border-radius: var(--sheerly-radius-full);
    background-clip: padding-box;
    background-color: oklch(from var(--sheerly-foreground) l c h / 20%);
  }

  html::-webkit-scrollbar-thumb:hover {
    background-color: oklch(from var(--sheerly-foreground) l c h / 35%);
  }

  html::-webkit-scrollbar-corner {
    background: transparent;
  }
}
```
