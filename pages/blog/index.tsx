import Layout from '../../components/Layout'
import PostCard from '../../components/PostCard'
import { getAllPosts } from '../../lib/posts'
import { GetStaticProps } from 'next'

export default function Blog({ posts }: { posts: any[] }) {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Blog</h1>
      <div className="grid gap-4">
        {posts.map(p => <PostCard key={p.slug} post={p} />)}
      </div>
    </Layout>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  const posts = getAllPosts().map(p => ({
    slug: p.slug,
    data: p.data,
    excerpt: p.excerpt
  }))
  return { props: { posts } }
}
