import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <section className="mb-20">
        <div className="inline-block px-3 py-1 mb-6 text-sm text-blue-400 bg-blue-400/10 rounded-full border border-blue-400/20">
          Software Engineer
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-zinc-100 mb-6 leading-tight">
          Hi, I&apos;m{' '}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Ilya Kushlianski
          </span>
        </h1>

        <p className="text-xl text-zinc-400 mb-10 max-w-2xl leading-relaxed">
          Building elegant solutions to complex problems. Welcome to my digital space
          where I share thoughts on technology, software craftsmanship, and everything in between.
        </p>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/about"
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-all hover:shadow-lg hover:shadow-blue-500/25"
          >
            About me
          </Link>

          <Link
            href="/blog"
            className="px-6 py-3 border border-zinc-700 hover:border-zinc-600 text-zinc-100 rounded-lg font-medium hover:bg-zinc-800/50 transition-all"
          >
            Read my blog
          </Link>

          <Link
            href="/cv"
            className="px-6 py-3 text-zinc-400 hover:text-zinc-100 font-medium transition-colors"
          >
            Download CV &rarr;
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <Link
          href="/technologies"
          className="group p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:border-zinc-700 hover:bg-zinc-900 transition-all"
        >
          <div className="w-10 h-10 mb-4 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center">
            <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>

          <h2 className="text-lg font-semibold text-zinc-100 mb-2 group-hover:text-purple-400 transition-colors">
            Technologies
          </h2>

          <p className="text-zinc-500 text-sm">
            The tools and frameworks I use to build modern applications.
          </p>
        </Link>

        <Link
          href="/projects"
          className="group p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:border-zinc-700 hover:bg-zinc-900 transition-all"
        >
          <div className="w-10 h-10 mb-4 rounded-lg bg-gradient-to-br from-green-500/20 to-green-500/5 flex items-center justify-center">
            <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>

          <h2 className="text-lg font-semibold text-zinc-100 mb-2 group-hover:text-green-400 transition-colors">
            Projects
          </h2>

          <p className="text-zinc-500 text-sm">
            A showcase of work I&apos;ve built and contributed to.
          </p>
        </Link>

        <Link
          href="/roles"
          className="group p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:border-zinc-700 hover:bg-zinc-900 transition-all"
        >
          <div className="w-10 h-10 mb-4 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-500/5 flex items-center justify-center">
            <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>

          <h2 className="text-lg font-semibold text-zinc-100 mb-2 group-hover:text-orange-400 transition-colors">
            Experience
          </h2>

          <p className="text-zinc-500 text-sm">
            My professional journey and the roles I&apos;ve held.
          </p>
        </Link>
      </section>
    </div>
  )
}
