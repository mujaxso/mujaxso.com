import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export type Author = {
  name?: string
  twitter?: string
  github?: string
  [key: string]: any
}

export type Post = {
  slug: string
  data: {
    title?: string
    date?: string
    author?: Author
    [key: string]: any
  }
  content: string
  excerpt?: string
}

const postsDir = path.join(process.cwd(), 'content', 'posts')

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDir)) return []
  const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.mdx'))
  const posts: Post[] = files.map(filename => {
    const filePath = path.join(postsDir, filename)
    const source = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(source)
    const slug = filename.replace(/\.mdx$/, '')
    const excerpt = content.split('\n').find(line => line.trim().length > 0) || ''
    return { slug, data: data as any, content, excerpt }
  })
  posts.sort((a,b) => {
    const da = a.data.date || ''
    const db = b.data.date || ''
    return db.localeCompare(da)
  })
  return posts
}

export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(postsDir, `${slug}.mdx`)
  if (!fs.existsSync(fullPath)) return null
  const source = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(source)
  return { slug, data: data as any, content, excerpt: '' }
}
