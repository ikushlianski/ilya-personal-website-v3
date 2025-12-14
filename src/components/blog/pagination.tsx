import Link from 'next/link'

interface PaginationProps {
  currentPage: number
  totalPages: number
  basePath?: string
}

export function Pagination({
  currentPage,
  totalPages,
  basePath = '/blog',
}: PaginationProps) {
  if (totalPages <= 1) {
    return null
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav className="flex items-center justify-center gap-2 mt-12">
      {currentPage > 1 && (
        <Link
          href={currentPage === 2 ? basePath : `${basePath}/page/${currentPage - 1}`}
          className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
        >
          &larr; Previous
        </Link>
      )}

      <div className="flex gap-1">
        {pages.map((page) => {
          const href = page === 1 ? basePath : `${basePath}/page/${page}`
          const isActive = page === currentPage

          return (
            <Link
              key={page}
              href={href}
              className={`w-10 h-10 flex items-center justify-center text-sm font-medium rounded-lg transition-all ${
                isActive
                  ? 'bg-blue-500 text-white'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
              }`}
            >
              {page}
            </Link>
          )
        })}
      </div>

      {currentPage < totalPages && (
        <Link
          href={`${basePath}/page/${currentPage + 1}`}
          className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
        >
          Next &rarr;
        </Link>
      )}
    </nav>
  )
}
