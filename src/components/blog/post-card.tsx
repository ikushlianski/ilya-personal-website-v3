import Link from 'next/link'
import { BlogPost } from '@/lib/types'

interface PostCardProps {
  post: BlogPost
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="group p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:border-zinc-700 hover:bg-zinc-900 transition-all">
      <div className="flex flex-wrap gap-2 mb-3">
        {post.categories.map((category) => (
          <Link
            key={category}
            href={`/blog/category/${category.toLowerCase()}`}
            className="text-xs px-2.5 py-1 text-blue-400 bg-blue-400/10 rounded-full border border-blue-400/20 hover:bg-blue-400/20 transition-colors"
          >
            {category}
          </Link>
        ))}
      </div>

      <Link href={`/blog/${post.slug}`}>
        <h2 className="text-xl font-semibold text-zinc-100 mb-2 group-hover:text-blue-400 transition-colors">
          {post.title}
        </h2>
      </Link>

      <p className="text-zinc-400 mb-4 line-clamp-2">
        {post.description}
      </p>

      <div className="flex items-center justify-between">
        <time
          dateTime={post.date}
          className="text-sm text-zinc-500"
        >
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </time>

        <Link
          href={`/blog/${post.slug}`}
          className="text-sm font-medium text-zinc-400 hover:text-blue-400 transition-colors"
        >
          Read more &rarr;
        </Link>
      </div>
    </article>
  )
}
