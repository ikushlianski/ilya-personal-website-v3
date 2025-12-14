import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { BlogPost, PaginatedPosts } from './types'

const postsDirectory = path.join(process.cwd(), 'blog-posts')

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)
  const posts = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      return getPostBySlug(slug)
    })
    .filter((post): post is BlogPost => post !== null && !post.draft)
    .sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()))

  return posts
}

export function getPostBySlug(slug: string): BlogPost | null {
  const fullPath = path.join(postsDirectory, `${slug}.md`)

  if (!fs.existsSync(fullPath)) {
    return null
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  return {
    slug,
    title: data.title || 'Untitled',
    date: data.date || new Date().toISOString(),
    description: data.description || '',
    categories: data.categories || [],
    content,
    featured: data.featured || false,
    draft: data.draft || false,
  }
}

export function getPostsByCategory(category: string): BlogPost[] {
  const posts = getAllPosts()

  return posts.filter((post) =>
    post.categories.some(
      (cat) => cat.toLowerCase() === category.toLowerCase()
    )
  )
}

export function getAllCategories(): string[] {
  const posts = getAllPosts()
  const categoriesSet = new Set<string>()

  posts.forEach((post) => {
    post.categories.forEach((category) => {
      categoriesSet.add(category.toLowerCase())
    })
  })

  return Array.from(categoriesSet).sort()
}

export function getPaginatedPosts(
  page: number,
  perPage: number = 10
): PaginatedPosts {
  const allPosts = getAllPosts()
  const totalPages = Math.ceil(allPosts.length / perPage)
  const startIndex = (page - 1) * perPage
  const posts = allPosts.slice(startIndex, startIndex + perPage)

  return {
    posts,
    totalPages,
    currentPage: page,
  }
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)

  return fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => fileName.replace(/\.md$/, ''))
}
