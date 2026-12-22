import type { Component, ComponentDocs } from '../src/utils/docs-kit.ts'

const modules = import.meta.glob<{ default: ComponentDocs }>('../src/*.docs.tsx', { eager: true })

export const components: Component[] = Object.entries(modules)
  .map(([path, module]) => ({
    slug: (path.split('/').pop() ?? '').slice(0, -'.docs.tsx'.length),
    ...module.default,
  }))
  .sort((a, b) => a.name.localeCompare(b.name))
