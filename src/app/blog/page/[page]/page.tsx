import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPaginatedPosts, getAllPosts, getAllCategories } from '@/lib/blog'
import { PostCard } from '@/components/blog/post-card'
import { Pagination } from '@/components/blog/pagination'
import { CategoryList } from '@/components/blog/category-list'

interface PageProps {
  params: Promise<{ page: string }>
}

const POSTS_PER_PAGE = 10

export async function generateStaticParams() {
  const allPosts = getAllPosts()
  const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE)

  return Array.from({ length: totalPages }, (_, i) => ({
    page: String(i + 1),
  })).filter((p) => p.page !== '1')
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { page } = await params

  return {
    title: `Blog - Page ${page}`,
    description: `Blog posts, page ${page}`,
  }
}

export default async function BlogPaginatedPage({ params }: PageProps) {
  const { page } = await params
  const pageNumber = parseInt(page, 10)

  if (isNaN(pageNumber) || pageNumber < 1) {
    notFound()
  }

  const { posts, totalPages, currentPage } = getPaginatedPosts(
    pageNumber,
    POSTS_PER_PAGE
  )
  const categories = getAllCategories()

  if (pageNumber > totalPages && totalPages > 0) {
    notFound()
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
        Blog
      </h1>

      <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8">
        Thoughts on software development, technology, and more.
      </p>

      <CategoryList categories={categories} />

      {posts.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">
          No posts on this page.
        </p>
      ) : (
        <>
          <div className="grid gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>

          <Pagination currentPage={currentPage} totalPages={totalPages} />
        </>
      )}
    </div>
  )
}
