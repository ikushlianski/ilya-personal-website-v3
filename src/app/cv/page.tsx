import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'CV',
  description: 'Download my CV or view my professional summary.',
}

export default function CVPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-zinc-100 mb-2">
            Curriculum Vitae
          </h1>

          <p className="text-xl text-zinc-400">
            A summary of my professional background.
          </p>
        </div>

        <a
          href="/cv.pdf"
          download
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-all hover:shadow-lg hover:shadow-blue-500/25"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download PDF
        </a>
      </div>

      <p className="text-sm text-zinc-500 mb-8">
        [Add your CV PDF to /public/cv.pdf]
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <section className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
          <h2 className="text-lg font-semibold text-zinc-100 mb-4">
            Summary
          </h2>

          <p className="text-zinc-400 leading-relaxed">
            [Placeholder: Write a professional summary - 2-3 sentences about your
            experience, expertise, and what you bring to the table.]
          </p>
        </section>

        <section className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
          <h2 className="text-lg font-semibold text-zinc-100 mb-4">
            Education
          </h2>

          <div>
            <h3 className="font-medium text-zinc-100">
              [Degree Name]
            </h3>

            <p className="text-zinc-400">
              [University Name]
            </p>

            <p className="text-sm text-zinc-500">
              [Graduation Year]
            </p>
          </div>
        </section>

        <section className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
          <h2 className="text-lg font-semibold text-zinc-100 mb-4">
            Core Skills
          </h2>

          <div className="flex flex-wrap gap-2">
            {['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'AWS', '[Add more]'].map(
              (skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-sm bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full"
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </section>

        <section className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
          <h2 className="text-lg font-semibold text-zinc-100 mb-4">
            Languages
          </h2>

          <ul className="space-y-2 text-zinc-400">
            <li className="flex justify-between">
              <span>[Language 1]</span>
              <span className="text-zinc-500">Native</span>
            </li>

            <li className="flex justify-between">
              <span>[Language 2]</span>
              <span className="text-zinc-500">Fluent</span>
            </li>

            <li className="flex justify-between">
              <span>[Language 3]</span>
              <span className="text-zinc-500">Conversational</span>
            </li>
          </ul>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-zinc-800">
        <p className="text-zinc-500">
          For more details, check out my{' '}
          <Link href="/roles" className="text-blue-400 hover:underline">
            professional experience
          </Link>{' '}
          or{' '}
          <Link href="/projects" className="text-blue-400 hover:underline">
            projects
          </Link>.
        </p>
      </div>
    </div>
  )
}
