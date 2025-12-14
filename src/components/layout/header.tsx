import Link from 'next/link'
import { Navigation } from './navigation'

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/50 bg-[#0a0a0a]/80 backdrop-blur-xl">
      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <Link
          href="/"
          className="text-xl font-semibold text-zinc-100 hover:text-blue-400 transition-colors"
        >
          Ilya Kushlianski
        </Link>

        <Navigation />
      </div>
    </header>
  )
}
