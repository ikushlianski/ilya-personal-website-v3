import Link from 'next/link'
import { NavItem } from '@/lib/types'

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Technologies', href: '/technologies' },
  { label: 'Projects', href: '/projects' },
  { label: 'Roles', href: '/roles' },
  { label: 'CV', href: '/cv' },
  { label: 'Blog', href: '/blog' },
]

export function Navigation() {
  return (
    <nav className="flex flex-wrap gap-1 md:gap-2">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="px-3 py-1.5 text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 rounded-lg transition-all"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}
