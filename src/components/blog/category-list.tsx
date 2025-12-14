import Link from 'next/link'

interface CategoryListProps {
  categories: string[]
  activeCategory?: string
}

export function CategoryList({ categories, activeCategory }: CategoryListProps) {
  if (categories.length === 0) {
    return null
  }

  return (
    <div className="mb-8">
      <div className="flex flex-wrap gap-2">
        <Link
          href="/blog"
          className={`px-4 py-2 text-sm rounded-lg transition-all ${
            !activeCategory
              ? 'bg-blue-500 text-white'
              : 'bg-zinc-800 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700'
          }`}
        >
          All
        </Link>

        {categories.map((category) => {
          const isActive = activeCategory?.toLowerCase() === category.toLowerCase()

          return (
            <Link
              key={category}
              href={`/blog/category/${category}`}
              className={`px-4 py-2 text-sm rounded-lg transition-all capitalize ${
                isActive
                  ? 'bg-blue-500 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700'
              }`}
            >
              {category}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
