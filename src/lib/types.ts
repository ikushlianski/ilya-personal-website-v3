export interface BlogPost {
  slug: string
  title: string
  date: string
  description: string
  categories: string[]
  content: string
  featured: boolean
  draft: boolean
}

export interface PaginatedPosts {
  posts: BlogPost[]
  totalPages: number
  currentPage: number
}

export interface NavItem {
  label: string
  href: string
}
