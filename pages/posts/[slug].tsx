import { getPostBySlug, getAllPosts } from '../../lib/posts'
import { serialize } from 'next-mdx-remote/serialize'
import { MDXRemote } from 'next-mdx-remote'
import Layout from '../../components/Layout'
import { GetStaticPaths, GetStaticProps } from 'next'

type Props = {
  source: any
  frontMatter: any
}

export default function PostPage({ source, frontMatter }: Props) {
  return (
    <Layout>
      <article className="prose lg:prose-xl mx-auto">
        <h1>{frontMatter.title}</h1>
        <p className="text-sm text-gray-500 mb-2">{frontMatter.date}</p>

        {frontMatter.author && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            By {frontMatter.author.name}{' '}
            {frontMatter.author.twitter && (
              <a href={frontMatter.author.twitter} className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Twitter</a>
            )}
            {frontMatter.author.github && (
              <>
                {' | '}
                <a href={frontMatter.author.github} className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">GitHub</a>
              </>
            )}
          </p>
        )}

        <MDXRemote {...source} />
      </article>
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = getAllPosts()
  return {
    paths: posts.map(p => ({ params: { slug: p.slug } })),
    fallback: false
  }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string
  const post = getPostBySlug(slug)
  if (!post) return { notFound: true }
  const mdxSource = await serialize(post.content, { scope: post.data })
  return {
    props: {
      source: mdxSource,
      frontMatter: post.data
    }
  }
}
