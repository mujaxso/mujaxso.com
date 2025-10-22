# Next.js + Tailwind + MDX Blog (TypeScript, pnpm)

## Setup

1. Install dependencies:
```bash
pnpm install
```

2. Run dev server:
```bash
pnpm dev
```

Project highlights:
- Next.js (pages router) with TypeScript
- MDX posts in `content/posts/*.mdx` (frontmatter supports `author`)
- TailwindCSS with dark mode (class strategy) and ThemeToggle component
- Portfolio home page (`/`) and Blog index (`/blog`)
- Example posts included

How to create a new post:
1. Add a file to `content/posts/` named `your-slug.mdx`
2. Use frontmatter:
---
title: "Post Title"
date: "2025-10-22"
author:
  name: "John Doe"
  twitter: "https://twitter.com/johndoe"
  github: "https://github.com/johndoe"
---
3. Start dev server (`pnpm dev`) and visit `/blog` or `/posts/your-slug`

