import { Metadata } from 'next'
import { getPaginatedPosts, getAllCategories } from '@/lib/blog'
import { PostCard } from '@/components/blog/post-card'
import { Pagination } from '@/components/blog/pagination'
import { CategoryList } from '@/components/blog/category-list'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles about software development, technology, and my experiences as a developer.',
}

const POSTS_PER_PAGE = 10

export default function BlogPage() {
  const { posts, totalPages, currentPage } = getPaginatedPosts(1, POSTS_PER_PAGE)
  const categories = getAllCategories()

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
          No posts yet. Check back soon!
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
