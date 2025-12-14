import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPostsByCategory, getAllCategories } from '@/lib/blog'
import { PostCard } from '@/components/blog/post-card'
import { CategoryList } from '@/components/blog/category-list'

interface PageProps {
  params: Promise<{ category: string }>
}

export async function generateStaticParams() {
  const categories = getAllCategories()

  return categories.map((category) => ({
    category,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params
  const formattedCategory = category.charAt(0).toUpperCase() + category.slice(1)

  return {
    title: `${formattedCategory} Posts`,
    description: `Blog posts in the ${formattedCategory} category`,
  }
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params
  const posts = getPostsByCategory(category)
  const allCategories = getAllCategories()

  if (!allCategories.includes(category.toLowerCase())) {
    notFound()
  }

  const formattedCategory = category.charAt(0).toUpperCase() + category.slice(1)

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
        {formattedCategory}
      </h1>

      <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8">
        {posts.length} {posts.length === 1 ? 'post' : 'posts'} in this category
      </p>

      <CategoryList categories={allCategories} activeCategory={category} />

      {posts.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">
          No posts in this category yet.
        </p>
      ) : (
        <div className="grid gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
