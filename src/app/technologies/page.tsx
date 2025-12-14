import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Technologies',
  description: 'The tools, languages, and frameworks I use to build software.',
}

interface TechCategory {
  name: string
  color: string
  items: string[]
}

const techStack: TechCategory[] = [
  {
    name: 'Languages',
    color: 'blue',
    items: ['TypeScript', 'JavaScript', 'HTML', 'CSS', '[Add more]'],
  },
  {
    name: 'Frontend',
    color: 'purple',
    items: ['React', 'Next.js', 'Tailwind CSS', '[Add more]'],
  },
  {
    name: 'Backend',
    color: 'green',
    items: ['Node.js', 'Express', '[Add more]'],
  },
  {
    name: 'Databases',
    color: 'orange',
    items: ['PostgreSQL', 'MongoDB', '[Add more]'],
  },
  {
    name: 'Tools & Platforms',
    color: 'cyan',
    items: ['Git', 'Docker', 'Vercel', 'AWS', '[Add more]'],
  },
  {
    name: 'Testing',
    color: 'pink',
    items: ['Jest', 'Vitest', 'Playwright', '[Add more]'],
  },
]

const colorClasses: Record<string, { bg: string; border: string; text: string }> = {
  blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400' },
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-400' },
  green: { bg: 'bg-green-500/10', border: 'border-green-500/20', text: 'text-green-400' },
  orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/20', text: 'text-orange-400' },
  cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', text: 'text-cyan-400' },
  pink: { bg: 'bg-pink-500/10', border: 'border-pink-500/20', text: 'text-pink-400' },
}

export default function TechnologiesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-zinc-100 mb-4">
        Technologies
      </h1>

      <p className="text-xl text-zinc-400 mb-12">
        The tools and frameworks I use to build modern applications.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {techStack.map((category) => {
          const colors = colorClasses[category.color]

          return (
            <div
              key={category.name}
              className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors"
            >
              <h2 className={`text-lg font-semibold mb-4 ${colors.text}`}>
                {category.name}
              </h2>

              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className={`px-3 py-1 text-sm rounded-full border ${colors.bg} ${colors.border} ${colors.text}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
