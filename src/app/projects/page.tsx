import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'A showcase of projects I have worked on throughout my career.',
}

interface Project {
  title: string
  description: string
  technologies: string[]
  link?: string
  github?: string
}

const projects: Project[] = [
  {
    title: '[Project Name 1]',
    description: '[Placeholder: Describe what this project does, your role, and the impact it had.]',
    technologies: ['React', 'TypeScript', 'Node.js'],
    link: 'https://example.com',
    github: 'https://github.com/example',
  },
  {
    title: '[Project Name 2]',
    description: '[Placeholder: Describe what this project does, your role, and the impact it had.]',
    technologies: ['Next.js', 'PostgreSQL', 'Tailwind'],
  },
  {
    title: '[Project Name 3]',
    description: '[Placeholder: Describe what this project does, your role, and the impact it had.]',
    technologies: ['Vue.js', 'Express', 'MongoDB'],
  },
]

export default function ProjectsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-zinc-100 mb-4">
        Projects
      </h1>

      <p className="text-xl text-zinc-400 mb-12">
        A selection of projects I&apos;ve built and contributed to.
      </p>

      <div className="grid gap-6">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-all"
          >
            <h2 className="text-xl font-semibold text-zinc-100 mb-2 group-hover:text-blue-400 transition-colors">
              {project.title}
            </h2>

            <p className="text-zinc-400 mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-sm bg-zinc-800 text-zinc-300 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              {project.link && (
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-zinc-400 hover:text-blue-400 transition-colors"
                >
                  Live Demo &rarr;
                </Link>
              )}

              {project.github && (
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-zinc-400 hover:text-blue-400 transition-colors"
                >
                  Source Code &rarr;
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
