import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostBySlug, getAllSlugs } from '@/lib/blog'
import { remark } from 'remark'
import html from 'remark-html'
import rehypeHighlight from 'rehype-highlight'
import { rehype } from 'rehype'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getAllSlugs()

  return slugs.map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: post.title,
    description: post.description,
  }
}

async function markdownToHtml(markdown: string) {
  const remarkResult = await remark().use(html).process(markdown)
  const rehypeResult = await rehype()
    .use(rehypeHighlight)
    .process(remarkResult.toString())

  return rehypeResult.toString()
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const contentHtml = await markdownToHtml(post.content)

  return (
    <article className="max-w-3xl mx-auto px-4 py-16">
      <header className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {post.categories.map((category) => (
            <Link
              key={category}
              href={`/blog/category/${category.toLowerCase()}`}
              className="text-sm px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full hover:bg-blue-500/20 transition-colors"
            >
              {category}
            </Link>
          ))}
        </div>

        <h1 className="text-4xl font-bold text-zinc-100 mb-4">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 text-zinc-500">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
        </div>
      </header>

      <div
        className="prose prose-invert max-w-none prose-headings:text-zinc-100 prose-p:text-zinc-400 prose-a:text-blue-400 prose-strong:text-zinc-100 prose-code:text-zinc-300 prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-800 prose-blockquote:border-zinc-700 prose-blockquote:text-zinc-400 prose-li:text-zinc-400"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />

      <footer className="mt-12 pt-8 border-t border-zinc-800">
        <Link
          href="/blog"
          className="text-zinc-400 hover:text-blue-400 transition-colors"
        >
          &larr; Back to all posts
        </Link>
      </footer>
    </article>
  )
}
