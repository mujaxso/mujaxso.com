import Link from 'next/link'
import React from 'react'

type PostSummary = {
  slug: string
  data: { title?: string; date?: string; author?: { name?: string } }
  excerpt?: string
}

export default function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="border rounded-md p-4 bg-white dark:bg-gray-800 shadow-sm">
      <h2 className="text-xl font-semibold">
        <Link href={`/posts/${post.slug}`} className="text-blue-600 hover:underline">
          {post.data.title}
        </Link>
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400">{post.data.date} {post.data.author?.name ? `• ${post.data.author.name}` : ''}</p>
      <p className="mt-2 text-gray-700 dark:text-gray-300">{post.excerpt}</p>
    </article>
  )
}
