import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about Ilya Kushlianski - background, interests, and what drives me as a software engineer.',
}

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-zinc-100 mb-8">
        About Me
      </h1>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-zinc-100 mb-4">
              Who I Am
            </h2>

            <p className="text-zinc-400 leading-relaxed">
              [Placeholder: Write a brief introduction about yourself - your background,
              where you&apos;re from, and what got you into software engineering.]
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-100 mb-4">
              My Journey
            </h2>

            <p className="text-zinc-400 leading-relaxed">
              [Placeholder: Describe your career journey - how you started, key milestones,
              and what you&apos;ve learned along the way.]
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-100 mb-4">
              What Drives Me
            </h2>

            <p className="text-zinc-400 leading-relaxed">
              [Placeholder: Share your motivations, what excites you about technology,
              and the problems you enjoy solving.]
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-100 mb-4">
              Outside of Work
            </h2>

            <p className="text-zinc-400 leading-relaxed">
              [Placeholder: Share your hobbies, interests outside of programming,
              and what you do in your free time.]
            </p>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
            <h3 className="text-sm font-medium text-zinc-400 mb-4 uppercase tracking-wider">
              Quick Facts
            </h3>

            <ul className="space-y-3 text-zinc-300">
              <li className="flex items-center gap-2">
                <span className="text-blue-400">-</span> Location: [City, Country]
              </li>

              <li className="flex items-center gap-2">
                <span className="text-blue-400">-</span> Experience: [X] years
              </li>

              <li className="flex items-center gap-2">
                <span className="text-blue-400">-</span> Focus: Web Development
              </li>
            </ul>
          </div>

          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
            <h3 className="text-sm font-medium text-zinc-400 mb-4 uppercase tracking-wider">
              Connect
            </h3>

            <div className="space-y-2">
              <a
                href="https://github.com/ikushlianski"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-zinc-300 hover:text-blue-400 transition-colors"
              >
                GitHub &rarr;
              </a>

              <a
                href="https://linkedin.com/in/ikushlianski"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-zinc-300 hover:text-blue-400 transition-colors"
              >
                LinkedIn &rarr;
              </a>

              <a
                href="mailto:your@email.com"
                className="block text-zinc-300 hover:text-blue-400 transition-colors"
              >
                Email &rarr;
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
