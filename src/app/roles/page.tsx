import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Roles',
  description: 'My professional experience and the roles I have held throughout my career.',
}

interface Role {
  title: string
  company: string
  period: string
  description: string
  achievements: string[]
}

const roles: Role[] = [
  {
    title: '[Job Title]',
    company: '[Company Name]',
    period: '[Start Date] - Present',
    description: '[Placeholder: Brief description of your role and responsibilities.]',
    achievements: [
      '[Achievement 1]',
      '[Achievement 2]',
      '[Achievement 3]',
    ],
  },
  {
    title: '[Previous Job Title]',
    company: '[Company Name]',
    period: '[Start Date] - [End Date]',
    description: '[Placeholder: Brief description of your role and responsibilities.]',
    achievements: [
      '[Achievement 1]',
      '[Achievement 2]',
    ],
  },
  {
    title: '[Earlier Job Title]',
    company: '[Company Name]',
    period: '[Start Date] - [End Date]',
    description: '[Placeholder: Brief description of your role and responsibilities.]',
    achievements: [
      '[Achievement 1]',
      '[Achievement 2]',
    ],
  },
]

export default function RolesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-zinc-100 mb-4">
        Experience
      </h1>

      <p className="text-xl text-zinc-400 mb-12">
        My professional journey and the roles I&apos;ve held.
      </p>

      <div className="space-y-0">
        {roles.map((role, index) => (
          <article
            key={`${role.company}-${index}`}
            className="relative pl-8 pb-12 last:pb-0 border-l border-zinc-800"
          >
            <div className="absolute -left-1.5 top-1 w-3 h-3 bg-blue-500 rounded-full ring-4 ring-[#0a0a0a]" />

            <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors">
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-zinc-100">
                  {role.title}
                </h2>

                <p className="text-blue-400">
                  {role.company}
                </p>

                <p className="text-sm text-zinc-500 mt-1">
                  {role.period}
                </p>
              </div>

              <p className="text-zinc-400 mb-4">
                {role.description}
              </p>

              <ul className="space-y-2">
                {role.achievements.map((achievement, achievementIndex) => (
                  <li
                    key={achievementIndex}
                    className="text-zinc-400 flex items-start gap-2"
                  >
                    <span className="text-blue-400 mt-1.5 text-xs">&#9679;</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
